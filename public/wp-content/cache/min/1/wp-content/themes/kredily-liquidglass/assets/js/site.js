(function() {
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var clockEl = document.getElementById('env-clock'),
        weatherEl = document.getElementById('env-weather'),
        sceneEl = document.getElementById('env-scene'),
        sourceEl = document.getElementById('env-source'),
        sceneMode = document.getElementById('scene-mode'),
        weatherMode = document.getElementById('weather-mode');

    function buildPills(id, vals, onPick) {
        var c = document.getElementById(id);
        if (!c) return;
        vals.forEach(function(v) {
            var b = document.createElement('button');
            b.className = 'lg-env-pill';
            b.textContent = v;
            b.dataset.val = v;
            b.onclick = function() {
                onPick(v)
            };
            c.appendChild(b)
        })
    }

    function markActive(id, val) {
        document.querySelectorAll('#' + id + ' .lg-env-pill').forEach(function(p) {
            p.classList.toggle('active', p.dataset.val === val)
        })
    }
    if (window.KredilyTheme) {
        buildPills('scene-pills', KredilyTheme.SCENES, function(v) {
            KredilyTheme.setScene(v);
            if (sceneMode) sceneMode.textContent = '(manual)'
        });
        buildPills('weather-pills', KredilyTheme.WEATHERS, function(v) {
            KredilyTheme.setWeather(v);
            if (weatherMode) weatherMode.textContent = '(manual)'
        });
        var resetBtn = document.getElementById('reset-auto');
        if (resetBtn) resetBtn.onclick = function() {
            KredilyTheme.setScene(null);
            KredilyTheme.setWeather(null);
            if (sceneMode) sceneMode.textContent = '(auto)';
            if (weatherMode) weatherMode.textContent = '(auto)'
        };

        function render(s) {
            var _fc = document.getElementById('env-fab-clock');
            if (_fc) _fc.textContent = s.clock;
            if (clockEl) clockEl.textContent = s.clock;
            if (weatherEl) weatherEl.textContent = s.weather;
            if (sceneEl) sceneEl.textContent = s.scene;
            if (sourceEl) sourceEl.textContent = s.source === 'live' ? 'live weather' : s.source === 'manual' ? 'preview' : 'time-based';
            markActive('scene-pills', s.scene);
            markActive('weather-pills', s.weather)
        }
        KredilyTheme.init({
            weather: !0,
            onChange: render
        });
        render(KredilyTheme.getState())
    }(function() {
        var wrap = document.getElementById('envWrap'),
            fab = document.getElementById('envFab'),
            closeb = document.getElementById('envClose');
        if (!wrap || !fab) return;

        function openEnv() {
            wrap.classList.add('open');
            fab.setAttribute('aria-expanded', 'true')
        }

        function closeEnv() {
            wrap.classList.remove('open');
            fab.setAttribute('aria-expanded', 'false')
        }
        fab.addEventListener('click', openEnv);
        if (closeb) closeb.addEventListener('click', closeEnv);
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') closeEnv()
        })
    })();
    var hdr = document.getElementById('hdr');
    if (hdr) {
        var onScroll = function() {
            hdr.classList.toggle('scrolled', window.scrollY > 12)
        };
        window.addEventListener('scroll', onScroll, {
            passive: !0
        });
        onScroll()
    }(function() {
        var track = document.getElementById('annTrack'),
            bar = document.getElementById('announce'),
            close = document.getElementById('annClose');
        if (close && bar) {
            close.addEventListener('click', function() {
                bar.classList.add('hidden')
            })
        }
        if (!track || reduce) return;
        var msgs = track.querySelectorAll('.ann-msg'),
            i = 0;
        setInterval(function() {
            if (bar.classList.contains('hidden')) return;
            msgs[i].classList.remove('on');
            i = (i + 1) % msgs.length;
            msgs[i].classList.add('on')
        }, 4200)
    })();
    var drawer = document.getElementById('drawer'),
        tog = document.getElementById('navToggle'),
        cls = document.getElementById('dClose');

    function openD() {
        drawer.classList.add('open');
        document.body.classList.add('drawer-open');
        tog.setAttribute('aria-expanded', 'true');
        document.body.style.overflow = 'hidden'
    }

    function closeD() {
        drawer.classList.remove('open');
        document.body.classList.remove('drawer-open');
        tog.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = ''
    }
    if (tog && drawer) {
        tog.addEventListener('click', openD);
        if (cls) cls.addEventListener('click', closeD);
        drawer.addEventListener('click', function(e) {
            if (e.target === drawer) closeD()
        });
        drawer.querySelectorAll('a').forEach(function(a) {
            a.addEventListener('click', closeD)
        })
    }

    function formatLakh(n) {
        return (n / 100000).toFixed(1) + ' L'
    }

    function animCount(el) {
        var target = parseFloat(el.getAttribute('data-count'));
        if (isNaN(target)) return;
        var fmt = el.getAttribute('data-format');
        var suffix = el.getAttribute('data-suffix') || '';
        var final = el.textContent;
        var dur = 1400,
            start = null;

        function step(ts) {
            if (!start) start = ts;
            var p = Math.min((ts - start) / dur, 1);
            var e = 1 - Math.pow(1 - p, 3);
            var v = target * e;
            if (fmt === 'lakh') {
                el.textContent = formatLakh(v)
            } else {
                el.textContent = Math.round(v).toLocaleString('en-IN') + suffix
            }
            if (p < 1) {
                requestAnimationFrame(step)
            } else {
                el.textContent = final
            }
        }
        if (reduce) {
            el.textContent = final;
            return
        }
        requestAnimationFrame(step)
    }
    var revealed = new WeakSet();
    if ('IntersectionObserver' in window && !reduce) {
        var io = new IntersectionObserver(function(entries) {
            entries.forEach(function(en) {
                if (en.isIntersecting && !revealed.has(en.target)) {
                    revealed.add(en.target);
                    en.target.classList.add('in');
                    en.target.querySelectorAll && en.target.querySelectorAll('[data-count]').forEach(animCount);
                    if (en.target.matches('[data-count]')) animCount(en.target);
                    io.unobserve(en.target)
                }
            })
        }, {
            threshold: .18,
            rootMargin: '0px 0px -8% 0px'
        });
        document.querySelectorAll('.reveal').forEach(function(el) {
            io.observe(el)
        })
    } else {
        document.querySelectorAll('.reveal').forEach(function(el) {
            el.classList.add('in')
        });
        document.querySelectorAll('[data-count]').forEach(function(el) {
            el.textContent = el.textContent
        })
    }

    function hydrateMarquee(mq) {
        var track = mq.querySelector('.marquee-track');
        var imgs = [].slice.call(mq.querySelectorAll('img[data-mq-src]'));
        var pending = imgs.map(function(img) {
            img.loading = 'eager';
            img.src = img.getAttribute('data-mq-src');
            img.removeAttribute('data-mq-src');
            return img.decode ? img.decode().catch(function() {}) : Promise.resolve()
        });

        function start() {
            if (!track) {
                return
            }
            mq.classList.add('is-live');
            track.style.willChange = 'transform';
            track.style.animationPlayState = 'running'
        }
        var done = !1;
        var go = function() {
            if (!done) {
                done = !0;
                start()
            }
        };
        if (window.Promise) {
            Promise.all(pending).then(go);
            setTimeout(go, 2500)
        } else {
            go()
        }
    }

    function initMarquees() {
        document.querySelectorAll('.marquee').forEach(function(mq) {
            if (!mq.querySelector('img[data-mq-src]')) {
                return
            }
            if ('IntersectionObserver' in window) {
                var mio = new IntersectionObserver(function(entries) {
                    entries.forEach(function(en) {
                        if (en.isIntersecting) {
                            hydrateMarquee(mq);
                            mio.disconnect()
                        }
                    })
                }, {
                    rootMargin: '150px 0px'
                });
                mio.observe(mq)
            } else {
                hydrateMarquee(mq)
            }
        })
    }

    function afterLoad(fn) {
        if (document.readyState === 'complete') {
            ('requestIdleCallback' in window) ? requestIdleCallback(fn, {
                timeout: 1500
            }): setTimeout(fn, 200)
        } else {
            addEventListener('load', function() {
                ('requestIdleCallback' in window) ? requestIdleCallback(fn, {
                    timeout: 1500
                }): setTimeout(fn, 200)
            }, {
                once: !0
            })
        }
    }
    afterLoad(initMarquees);

    function runPayroll() {
        var pct = document.getElementById('runPct'),
            rail = document.getElementById('payRail');
        if (!rail) return;
        var steps = rail.querySelectorAll('.rstep');

        function setStates(val) {
            pct.textContent = val + '%';
            steps.forEach(function(s) {
                var at = parseInt(s.getAttribute('data-at'), 10);
                s.classList.remove('active', 'done');
                if (val >= at) {
                    s.classList.add('done')
                }
            });
            for (var i = 0; i < steps.length; i++) {
                if (!steps[i].classList.contains('done')) {
                    steps[i].classList.add('active');
                    break
                }
            }
        }
        if (reduce) {
            setStates(100);
            pct.textContent = '100%';
            return
        }
        var t0 = performance.now(),
            dur = 3400;

        function tick(ts) {
            var p = Math.min((ts - t0) / dur, 1),
                val = Math.round((1 - Math.pow(1 - p, 3)) * 100);
            setStates(val);
            if (p < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
    }

    function typeAI() {
        var el = document.getElementById('aiAns');
        if (!el) return;
        var full = 'Your PF liability for June is ₹4,28,500 — ready to file by the 14th.';
        var htmlFull = "Your PF liability for June is <b>₹4,28,500</b> — ready to file by the 14th.";
        if (reduce) {
            el.innerHTML = htmlFull + '<span class="cursor"></span>';
            return
        }
        var i = 0;

        function step() {
            i++;
            var slice = full.slice(0, i);
            el.innerHTML = slice.replace('₹4,28,500', '<b>₹4,28,500</b>') + '<span class="cursor"></span>';
            if (i < full.length) setTimeout(step, 24 + Math.random() * 28)
        }
        setTimeout(step, 600)
    }
    window.addEventListener('load', function() {
        setTimeout(function() {
            runPayroll();
            typeAI()
        }, 500)
    });
    var wizSteps = document.getElementById('wizSteps');
    if (wizSteps) {
        function playWizard() {
            var fill = document.getElementById('wizFill'),
                timer = document.getElementById('wizTimer');
            var steps = wizSteps.querySelectorAll('.wstep');
            if (reduce) {
                fill.style.width = '100%';
                steps.forEach(function(s) {
                    s.classList.add('done');
                    var ws = s.querySelector('.ws');
                    if (ws) ws.textContent = 'Done'
                });
                if (timer) timer.textContent = 'Ready';
                return
            }
            requestAnimationFrame(function() {
                fill.style.width = '100%'
            });
            var t0 = performance.now(),
                dur = 2600;

            function tick(ts) {
                var p = Math.min((ts - t0) / dur, 1),
                    val = Math.round((1 - Math.pow(1 - p, 3)) * 100);
                if (timer) {
                    var mins = Math.max(0, Math.round(8 * (1 - p)));
                    timer.textContent = mins > 0 ? ('~' + mins + ' min left') : 'Ready'
                }
                steps.forEach(function(s) {
                    var at = parseInt(s.getAttribute('data-at'), 10);
                    s.classList.remove('active');
                    if (val >= at) {
                        if (!s.classList.contains('done')) {
                            s.classList.add('done');
                            var ws = s.querySelector('.ws');
                            if (ws) ws.textContent = 'Done'
                        }
                    }
                });
                for (var i = 0; i < steps.length; i++) {
                    if (!steps[i].classList.contains('done')) {
                        steps[i].classList.add('active');
                        break
                    }
                }
                if (p < 1) requestAnimationFrame(tick)
            }
            requestAnimationFrame(tick)
        }
        if ('IntersectionObserver' in window && !reduce) {
            var wio = new IntersectionObserver(function(es) {
                es.forEach(function(e) {
                    if (e.isIntersecting) {
                        playWizard();
                        wio.disconnect()
                    }
                })
            }, {
                threshold: .4
            });
            wio.observe(wizSteps)
        } else {
            playWizard()
        }
    }
    var aiChat = document.getElementById('aiChat');
    if (aiChat) {
        function playChat() {
            var bubbles = aiChat.querySelectorAll('.bubble');
            if (reduce) {
                bubbles.forEach(function(b) {
                    b.classList.add('show');
                    b.querySelectorAll('.vfill').forEach(function(f) {
                        f.style.width = f.getAttribute('data-w') + '%'
                    })
                });
                return
            }
            bubbles.forEach(function(b, i) {
                setTimeout(function() {
                    b.classList.add('show');
                    var vizfills = b.querySelectorAll('.vfill');
                    if (vizfills.length) {
                        setTimeout(function() {
                            vizfills.forEach(function(f) {
                                f.style.width = f.getAttribute('data-w') + '%'
                            })
                        }, 220)
                    }
                }, i * 700)
            })
        }
        if ('IntersectionObserver' in window && !reduce) {
            var cio = new IntersectionObserver(function(es) {
                es.forEach(function(e) {
                    if (e.isIntersecting) {
                        playChat();
                        cio.disconnect()
                    }
                })
            }, {
                threshold: .4
            });
            cio.observe(aiChat)
        } else {
            playChat()
        }
    }(function() {
        document.querySelectorAll('.mod-layout').forEach(function(dg) {
            var rail = dg.querySelector('.mod-rail'),
                stage = dg.querySelector('.acc-stage');
            if (!rail || !stage) return;
            var tab = stage.querySelector('.shot-chrome .tab');
            var items = rail.querySelectorAll('.mod-item');

            function activate(item) {
                var id = item.getAttribute('data-mod');
                items.forEach(function(it) {
                    var on = it === item;
                    it.classList.toggle('on', on);
                    var b = it.querySelector('.mod-tab');
                    if (b) {
                        b.setAttribute('aria-selected', on ? 'true' : 'false');
                        b.setAttribute('aria-expanded', on ? 'true' : 'false')
                    }
                    var body = it.querySelector('.mod-body');
                    if (body) body.style.maxHeight = on ? (body.scrollHeight + 'px') : '0px'
                });
                stage.querySelectorAll('.acc-shot').forEach(function(s) {
                    s.classList.toggle('on', s.id === id)
                });
                var b = item.querySelector('.mod-tab');
                if (tab && b) tab.textContent = b.getAttribute('data-label') || b.textContent
            }
            items.forEach(function(it) {
                it.querySelector('.mod-tab').addEventListener('click', function() {
                    activate(it)
                })
            });

            function initFirst() {
                var first = rail.querySelector('.mod-item.on') || items[0];
                activate(first)
            }
            if (document.readyState === 'complete') initFirst();
            else window.addEventListener('load', initFirst)
        })
    })();
    (function() {
        var tabs = document.getElementById('personaTabs');
        if (!tabs) return;
        var btns = tabs.querySelectorAll('.persona-tab');
        btns.forEach(function(b) {
            b.addEventListener('click', function() {
                var id = b.getAttribute('data-panel');
                btns.forEach(function(x) {
                    x.classList.toggle('on', x === b);
                    x.setAttribute('aria-selected', x === b ? 'true' : 'false')
                });
                document.querySelectorAll('.persona-panel').forEach(function(p) {
                    p.classList.toggle('on', p.id === id)
                })
            })
        })
    })();
    (function() {
        var track = document.getElementById('tgTrack'),
            prev = document.getElementById('tgPrev'),
            next = document.getElementById('tgNext');
        if (!track || !prev || !next) return;

        function step() {
            var card = track.querySelector('.tcard');
            return card ? card.getBoundingClientRect().width + 18 : 360
        }
        prev.addEventListener('click', function() {
            track.scrollBy({
                left: -step(),
                behavior: 'smooth'
            })
        });
        next.addEventListener('click', function() {
            track.scrollBy({
                left: step(),
                behavior: 'smooth'
            })
        });
        if (reduce) return;
        var paused = !1,
            stopped = !1;
        track.addEventListener('mouseenter', function() {
            paused = !0
        });
        track.addEventListener('mouseleave', function() {
            paused = !1
        });
        track.addEventListener('pointerdown', function() {
            stopped = !0
        });
        [prev, next].forEach(function(b) {
            b.addEventListener('click', function() {
                stopped = !0
            })
        });
        setInterval(function() {
            if (paused || stopped || document.hidden) return;
            var r = track.getBoundingClientRect();
            if (r.bottom < 0 || r.top > window.innerHeight) return;
            if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 8) {
                track.scrollTo({
                    left: 0,
                    behavior: 'smooth'
                })
            } else {
                track.scrollBy({
                    left: step(),
                    behavior: 'smooth'
                })
            }
        }, 4000)
    })();
    (function() {
        var quotes = document.querySelectorAll('.tcard .tq');
        if (!quotes.length) return;
        quotes.forEach(function(q) {
            q.classList.add('clamped');
            if (q.scrollHeight - q.clientHeight < 4) {
                q.classList.remove('clamped');
                return
            }
            var btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'tq-more';
            btn.setAttribute('aria-expanded', 'false');
            btn.textContent = 'Read more';
            btn.addEventListener('click', function() {
                var open = q.classList.toggle('clamped') === !1;
                btn.setAttribute('aria-expanded', open ? 'true' : 'false');
                btn.textContent = open ? 'Show less' : 'Read more'
            });
            q.parentNode.insertBefore(btn, q.nextSibling)
        })
    })()
})()