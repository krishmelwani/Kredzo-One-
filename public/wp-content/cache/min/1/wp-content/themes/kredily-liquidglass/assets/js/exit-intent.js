(function() {
    var root = document.getElementById('kxi');
    if (!root) {
        return
    }
    var preview = /[?&#]kxi=preview\b/.test(location.href);
    var STORE_SEEN = 'kredily:kxi:seen';
    var STORE_DONE = 'kredily:kxi:done';
    var SEEN_DAYS = 7;
    var DONE_DAYS = 90;
    var DWELL_MS = 15000;
    var SCROLL_PCT = 25;
    var variant = root.getAttribute('data-variant') || 'default';
    var behavior = root.getAttribute('data-behavior') || 'signup';
    var captureId = parseInt(root.getAttribute('data-capture-id') || '0', 10);
    var signupUrl = root.getAttribute('data-signup-url') || '';
    var card = root.querySelector('.kxi-card');
    var form = root.querySelector('.kxi-form');
    var done = root.querySelector('.kxi-done');
    var errEl = root.querySelector('.kxi-error');
    var cta = root.querySelector('.kxi-cta');
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var shown = !1;
    var lastFocus = null;

    function readTs(key) {
        try {
            return parseInt(window.localStorage.getItem(key) || '0', 10) || 0
        } catch (e) {
            return 0
        }
    }

    function writeTs(key) {
        try {
            window.localStorage.setItem(key, String(Date.now()))
        } catch (e) {}
    }

    function withinDays(ts, days) {
        return ts > 0 && (Date.now() - ts) < days * 86400000
    }
    if (!preview && (withinDays(readTs(STORE_DONE), DONE_DAYS) || withinDays(readTs(STORE_SEEN), SEEN_DAYS))) {
        return
    }

    function track(event, extra) {
        var payload = {
            event: event,
            exit_variant: variant,
            exit_behavior: behavior
        };
        if (extra) {
            for (var k in extra) {
                if (Object.prototype.hasOwnProperty.call(extra, k)) {
                    payload[k] = extra[k]
                }
            }
        }(window.dataLayer = window.dataLayer || []).push(payload)
    }
    var armed = preview;
    var dwellDone = !1;
    var scrollDone = !1;

    function pageScrolls() {
        return (document.documentElement.scrollHeight - window.innerHeight) > 240
    }

    function checkArmed() {
        armed = preview || (dwellDone && (scrollDone || !pageScrolls()))
    }
    setTimeout(function() {
        dwellDone = !0;
        checkArmed()
    }, DWELL_MS);

    function onScrollDepth() {
        var max = document.documentElement.scrollHeight - window.innerHeight;
        if (max <= 0) {
            scrollDone = !0
        } else if (((window.scrollY || window.pageYOffset) / max) * 100 >= SCROLL_PCT) {
            scrollDone = !0
        }
        if (scrollDone) {
            window.removeEventListener('scroll', onScrollDepth);
            checkArmed()
        }
    }
    window.addEventListener('scroll', onScrollDepth, {
        passive: !0
    });
    onScrollDepth();

    function busy() {
        var a = document.activeElement;
        if (a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)) {
            return !0
        }
        if (document.querySelector('.drawer.open, .kxi.is-open')) {
            return !0
        }
        return !1
    }
    var FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]),select,textarea,[tabindex]:not([tabindex="-1"])';

    function open(reason) {
        if (shown || !armed || busy()) {
            return
        }
        shown = !0;
        if (!preview) {
            writeTs(STORE_SEEN)
        }
        lastFocus = document.activeElement;
        root.hidden = !1;
        root.classList.add('is-open');
        if (reduce) {
            root.classList.add('no-anim')
        }
        document.body.classList.add('kxi-locked');
        if (card) {
            card.setAttribute('tabindex', '-1');
            card.focus()
        }
        track('exit_intent_shown', {
            exit_trigger: reason
        })
    }

    function close(reason) {
        if (!root.classList.contains('is-open')) {
            return
        }
        root.classList.remove('is-open');
        document.body.classList.remove('kxi-locked');
        var hide = function() {
            root.hidden = !0
        };
        if (reduce) {
            hide()
        } else {
            setTimeout(hide, 220)
        }
        if (lastFocus && lastFocus.focus) {
            lastFocus.focus()
        }
        track('exit_intent_dismissed', {
            exit_dismiss: reason || 'close'
        })
    }
    root.addEventListener('click', function(e) {
        if (e.target.closest && e.target.closest('[data-kxi-close]')) {
            close('button')
        }
    });
    document.addEventListener('keydown', function(e) {
        if (!root.classList.contains('is-open')) {
            return
        }
        if (e.key === 'Escape') {
            close('escape');
            return
        }
        if (e.key !== 'Tab') {
            return
        }
        var items = Array.prototype.filter.call(card.querySelectorAll(FOCUSABLE), function(el) {
            return el.offsetParent !== null || el === document.activeElement
        });
        if (!items.length) {
            return
        }
        var first = items[0],
            last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus()
        }
    });
    var fine = !window.matchMedia || window.matchMedia('(hover:hover) and (pointer:fine)').matches;
    if (fine) {
        document.addEventListener('mouseout', function(e) {
            if (e.relatedTarget || e.toElement) {
                return
            }
            if ((e.clientY || 0) > 24) {
                return
            }
            open('mouse_leave')
        })
    } else {
        var lastY = window.scrollY || 0,
            lastT = Date.now(),
            deepest = 0;
        window.addEventListener('scroll', function() {
            var y = window.scrollY || 0,
                t = Date.now(),
                dt = t - lastT;
            var max = document.documentElement.scrollHeight - window.innerHeight;
            if (max > 0) {
                deepest = Math.max(deepest, (y / max) * 100)
            }
            if (dt > 0 && dt < 600 && deepest >= 40 && (lastY - y) > 260 && y < 400) {
                open('scroll_up')
            }
            lastY = y;
            lastT = t
        }, {
            passive: !0
        })
    }

    function val(name) {
        var el = form.querySelector('[name="' + name + '"]');
        return el ? el.value.trim() : ''
    }

    function fail(msg, name) {
        if (errEl) {
            errEl.textContent = msg;
            errEl.hidden = !1
        }
        var el = name && form.querySelector('[name="' + name + '"]');
        if (el) {
            el.focus()
        }
        return !1
    }

    function dial() {
        var m = val('country_code').match(/\+(\d+)/);
        return m ? '+' + m[1] : '+91'
    }

    function maxLen() {
        return dial() === '+91' ? 10 : 15
    }

    function valid() {
        if (errEl) {
            errEl.hidden = !0
        }
        if (val('name').length < 2) {
            return fail('Please tell us your name.', 'name')
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val('email'))) {
            return fail('Please enter a valid email address.', 'email')
        }
        if (dial() === '+91') {
            if (!/^[6-9]\d{9}$/.test(val('mobile'))) {
                return fail('Please enter a 10-digit Indian mobile number.', 'mobile')
            }
        } else if (!/^\d{6,15}$/.test(val('mobile'))) {
            return fail('Please enter a valid phone number (6–15 digits).', 'mobile')
        }
        if (!val('company_size')) {
            return fail('Please select number of employees.', 'company_size')
        }
        return !0
    }

    function capture() {
        if (!captureId || !window.fetch || !window.FormData) {
            return
        }
        try {
            var fd = new FormData();
            fd.append('_wpcf7', String(captureId));
            fd.append('_wpcf7_unit_tag', 'wpcf7-f' + captureId + '-o1');
            fd.append('leadsquared-FirstName', val('name'));
            fd.append('leadsquared-EmailAddress', val('email'));
            fd.append('leadsquared-Phone', val('mobile') ? dial() + val('mobile') : '');
            fd.append('country-code', dial());
            fd.append('company-size', val('company_size'));
            fd.append('source-url', location.href);
            fd.append('form-location', 'exit_intent_' + variant);
            fetch('/wp-json/contact-form-7/v1/contact-forms/' + captureId + '/feedback', {
                method: 'POST',
                body: fd,
                keepalive: !0
            }).catch(function() {})
        } catch (e) {}
    }
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            if (!valid()) {
                return
            }
            if (cta) {
                cta.disabled = !0;
                cta.classList.add('is-busy')
            }
            writeTs(STORE_DONE);
            capture();
            track('exit_intent_submit');
            if (behavior === 'signup' && signupUrl) {
                var sep = signupUrl.indexOf('?') === -1 ? '?' : '&';
                var q = sep + 'name=' + encodeURIComponent(val('name')) + '&email=' + encodeURIComponent(val('email')) + '&mobile=' + encodeURIComponent(val('mobile')) + '&country_code=' + encodeURIComponent(dial());
                window.location.href = signupUrl + q;
                return
            }
            form.hidden = !0;
            if (done) {
                done.hidden = !1;
                done.focus()
            }
        });
        var tel = form.querySelector('[name="mobile"]');
        var ccEl = form.querySelector('[name="country_code"]');
        if (tel) {
            tel.addEventListener('input', function() {
                tel.value = tel.value.replace(/\D/g, '').slice(0, maxLen())
            });
            if (ccEl) {
                ccEl.addEventListener('change', function() {
                    tel.maxLength = maxLen();
                    tel.value = tel.value.replace(/\D/g, '').slice(0, maxLen())
                });
                tel.maxLength = maxLen()
            }
        }
    }
})()