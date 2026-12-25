/* ============================================================================
   Kai — Kredily's assistant for the public marketing website (kredily.com).

   Self-contained embeddable widget: no dependencies, no cookies, no site CSS
   assumptions (static light Kredily theme; structure adapted from the
   help-center support-chat.js, minus the scene/weather tokens).

   Embed:
     <script>window.KREDILY_KAI={endpoint:"https://<kai-host>/ai/website"};</script>
     <script src="https://<kai-host>/ai/website/widget.js?ver=1" defer></script>

   Thread continuity: the server's HMAC-signed conversation_token is kept in
   localStorage; a 403 means forged/expired — drop it and start fresh.
   ========================================================================== */
(function() {
    "use strict";
    if (window.__kredilyKaiWidget) return;
    window.__kredilyKaiWidget = true;

    var cfg = window.KREDILY_KAI || {};
    var BASE = (cfg.endpoint || "https://kai.kredily.com/ai/website").replace(/\/$/, "");
    var TOKEN_KEY = "kredily_kai_token";
    // Cross-page continuity: transcript + open-state live alongside the thread
    // token, so navigating the site never visually resets the conversation.
    var HIST_KEY = "kredily_kai_hist",
        OPEN_KEY = "kredily_kai_open",
        HIST_MAX = 40;
    // KE-10618: a callback form the visitor has not submitted yet (its intro
    // text), so a reload/navigation restores it with the transcript instead of
    // silently dropping the conversion step.
    var LEAD_KEY = "kredily_kai_lead";
    var busy = false,
        open = false,
        leadFormShown = false;

    /* ---------------------------------------------------------------- styles */
    var css = [
        ".kai-trigger{position:fixed;bottom:24px;right:24px;z-index:99998;width:54px;height:54px;border-radius:50%;background:linear-gradient(135deg,#6E6BFF,#9A6BFF);color:#fff;border:none;cursor:pointer;box-shadow:0 10px 28px -6px rgba(110,107,255,.6);display:flex;align-items:center;justify-content:center;font-size:22px;transition:transform .2s,box-shadow .2s}",
        ".kai-trigger:hover{transform:translateY(-2px);box-shadow:0 14px 34px -6px rgba(110,107,255,.7)}",
        ".kai-panel{position:fixed;bottom:90px;right:24px;width:392px;max-width:calc(100vw - 32px);height:560px;max-height:calc(100vh - 120px);background:#fff;border:1px solid #e7e9f4;border-radius:20px;box-shadow:0 24px 64px rgba(23,26,60,.18);z-index:99999;display:flex;flex-direction:column;overflow:hidden;opacity:0;transform:translateY(16px) scale(.97);pointer-events:none;transition:transform .25s,opacity .2s;font-family:'Inter',-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif}",
        ".kai-panel.open{opacity:1;transform:none;pointer-events:all}",
        ".kai-head{padding:14px 16px;background:linear-gradient(135deg,#6E6BFF,#9A6BFF);color:#fff;display:flex;align-items:center;gap:10px;flex-shrink:0}",
        ".kai-head-dot{width:34px;height:34px;border-radius:10px;background:rgba(255,255,255,.18);display:flex;align-items:center;justify-content:center;font-size:16px}",
        ".kai-head-t{flex:1;min-width:0}.kai-head-t b{display:block;font-size:14px;font-weight:700}.kai-head-t span{font-size:11px;opacity:.85}",
        ".kai-close{width:28px;height:28px;border-radius:8px;background:rgba(255,255,255,.15);border:none;color:#fff;cursor:pointer;font-size:14px}",
        ".kai-log{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:10px;background:#f7f8fd}",
        ".kai-msg{max-width:88%;font-size:13px;line-height:1.5;border-radius:14px;padding:9px 13px;white-space:pre-wrap;word-wrap:break-word}",
        ".kai-msg.user{align-self:flex-end;background:linear-gradient(135deg,#6E6BFF,#9A6BFF);color:#fff;border-bottom-right-radius:5px}",
        ".kai-msg.bot{align-self:flex-start;background:#fff;border:1px solid #e7e9f4;color:#23263b;border-bottom-left-radius:5px}",
        ".kai-msg.bot b{font-weight:650}",
        // KE-10620: answer links; !important for the same host-theme reason as .kai-chip
        ".kai-msg a{color:inherit!important;text-decoration:underline!important;font-weight:inherit!important}.kai-msg.bot a{color:#4a4dcf!important}",
        ".kai-typing{align-self:flex-start;padding:10px 14px;background:#fff;border:1px solid #e7e9f4;border-radius:12px;display:flex;gap:4px}",
        ".kai-typing i{width:6px;height:6px;border-radius:50%;background:#8a8fb8;animation:kaib 1.1s infinite}",
        ".kai-typing i:nth-child(2){animation-delay:.18s}.kai-typing i:nth-child(3){animation-delay:.36s}",
        "@keyframes kaib{0%,60%,100%{opacity:.3;transform:translateY(0)}30%{opacity:1;transform:translateY(-3px)}}",
        ".kai-chips{display:flex;flex-wrap:wrap;gap:6px;align-self:flex-start;max-width:92%}",
        // !important throughout: host-site themes style bare button/a aggressively
        // (solid gradients, white text) and would otherwise repaint the chips.
        ".kai-chip{padding:7px 12px!important;border-radius:12px!important;font-size:12.5px!important;font-weight:600!important;background:#fff!important;border:1px solid #c9cdf2!important;color:#4a4dcf!important;cursor:pointer;text-decoration:none!important;display:inline-block!important;font-family:inherit!important;line-height:1.4!important;min-height:0!important;box-shadow:none!important;text-transform:none!important;letter-spacing:normal!important}",
        ".kai-chip:hover{background:#f0f1ff!important;border-color:#6E6BFF!important;color:#6E6BFF!important}",
        ".kai-form{align-self:stretch;background:#fff;border:1px solid #e7e9f4;border-radius:12px;padding:12px;display:flex;flex-direction:column;gap:8px}",
        ".kai-form b{font-size:12px;color:#23263b}",
        ".kai-form input{border:1px solid #dcdff0!important;border-radius:8px!important;padding:8px 10px!important;font-size:12px!important;color:#23263b!important;background:#fff!important;font-family:inherit!important;outline:none!important;box-shadow:none!important;min-height:0!important;height:auto!important;line-height:1.5!important;margin:0!important;appearance:none;-webkit-appearance:none}",
        ".kai-form input:focus{border-color:#6E6BFF!important;outline:none!important;box-shadow:none!important}",
        ".kai-form button{border:none;border-radius:8px;padding:9px;background:linear-gradient(135deg,#6E6BFF,#9A6BFF);color:#fff;font-size:12px;font-weight:700;cursor:pointer}",
        ".kai-form .kai-err{color:#d33;font-size:11px;display:none}",
        ".kai-foot{padding:11px 13px;border-top:1px solid #eceef8;background:#fff;flex-shrink:0}",
        ".kai-count{display:none;margin-top:5px;font-size:11px;color:#8a8fb8}.kai-count.full{color:#c0392b}",
        ".kai-inrow{display:flex;gap:8px;align-items:flex-end}",
        ".kai-inrow input{flex:1!important;border:1px solid #dcdff0!important;border-radius:12px!important;padding:9px 12px!important;font-size:13px!important;color:#23263b!important;background:#fff!important;font-family:inherit!important;outline:none!important;box-shadow:none!important;min-height:0!important;height:auto!important;line-height:1.5!important;margin:0!important;appearance:none;-webkit-appearance:none}",
        ".kai-inrow input:focus{border-color:#6E6BFF!important;outline:none!important;box-shadow:none!important}",
        ".kai-send{flex:none;width:38px;height:38px;border:none;border-radius:11px;background:linear-gradient(135deg,#6E6BFF,#9A6BFF);color:#fff;cursor:pointer;display:flex;align-items:center;justify-content:center}",
        ".kai-send:disabled{opacity:.5;cursor:default}",
        ".kai-human{margin-top:7px!important;background:none!important;border:none!important;font-size:11px!important;font-weight:400!important;color:#8a8fb8!important;cursor:pointer;text-decoration:underline!important;padding:0!important;appearance:none;-webkit-appearance:none;font-family:inherit!important;box-shadow:none!important;display:inline-block!important;width:auto!important;min-height:0!important;line-height:1.4!important;text-transform:none!important;letter-spacing:normal!important}",
        "@media (max-width:480px){.kai-panel{right:8px;bottom:80px}}"
    ].join("\n");
    var style = document.createElement("style");
    style.textContent = css;
    document.head.appendChild(style);

    /* ------------------------------------------------------------------- dom */
    function el(tag, cls, html) {
        var e = document.createElement(tag);
        if (cls) e.className = cls;
        if (html !== undefined) e.innerHTML = html;
        return e;
    }

    function esc(s) {
        return String(s).replace(/[&<>"']/g, function(c) {
            return {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            }[c];
        });
    }
    // minimal markdown: **bold**, plus links (KE-10620) — Kai does write
    // [text](https://…) and bare URLs, which showed as raw markup / dead text.
    // The RAW text is tokenised so every piece (prose, label, href) still goes
    // through esc(); only http(s) targets can match, so javascript:/data: stay
    // text. `*` is excluded from URLs so the bold pass never reaches an href.
    var LINK_RE = /\[([^\]\n]+)\]\((https?:\/\/[^\s()<>"'*]+)\)|https?:\/\/[^\s()<>"'*\[\]]+/g;

    function md(s) {
        s = String(s);
        var out = "",
            last = 0,
            m;
        LINK_RE.lastIndex = 0;
        while ((m = LINK_RE.exec(s))) {
            var url = m[2] || m[0],
                tail = "";
            if (!m[2]) { // bare URL: sentence punctuation is not part of it
                tail = (/[.,;:!?]+$/.exec(url) || [""])[0];
                url = url.slice(0, url.length - tail.length);
            }
            out += esc(s.slice(last, m.index)) +
                '<a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' +
                esc(m[2] ? m[1] : url) + "</a>" + esc(tail);
            last = m.index + m[0].length;
        }
        return (out + esc(s.slice(last))).replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>");
    }

    // Four-point star — the product's Kai copilot launcher icon, verbatim from
    // machax-ai-frontend CopilotLauncher.tsx (app.upgrade.kredily.com).
    function sparkles(size) {
        return '<svg xmlns="http://www.w3.org/2000/svg" width="' + size + '" height="' + size +
            '" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">' +
            '<path d="M10 2l1.8 5L17 8.8 11.8 11 10 16l-1.8-5L3 8.8 8.2 7z"/></svg>';
    }

    var trigger = el("button", "kai-trigger", sparkles(22));
    trigger.setAttribute("aria-label", "Chat with Kia");
    var panel = el("div", "kai-panel");
    var head = el("div", "kai-head");
    head.appendChild(el("div", "kai-head-dot", sparkles(18)));
    head.appendChild(el("div", "kai-head-t", "<b>Kia</b><span>Features, pricing &amp; getting started</span>"));
    var closeBtn = el("button", "kai-close", "&#10005;");
    head.appendChild(closeBtn);
    var log = el("div", "kai-log");
    var foot = el("div", "kai-foot");
    var inrow = el("div", "kai-inrow");
    var input = document.createElement("input");
    input.type = "text";
    input.placeholder = "Ask about features, pricing…";
    var MAX_LEN = 2000;
    input.maxLength = MAX_LEN;
    var sendBtn = el("button", "kai-send",
        '<svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3 10l14-6-6 14-2-6-6-2z"/></svg>');
    sendBtn.setAttribute("aria-label", "Send");
    inrow.appendChild(input);
    inrow.appendChild(sendBtn);
    var humanBtn = el("button", "kai-human", "Talk to a human");
    var count = el("div", "kai-count");
    foot.appendChild(inrow);
    foot.appendChild(count);
    foot.appendChild(humanBtn);
    panel.appendChild(head);
    panel.appendChild(log);
    panel.appendChild(foot);
    document.body.appendChild(trigger);
    document.body.appendChild(panel);

    /* ----------------------------------------------------------------- state */
    function token() {
        try {
            return localStorage.getItem(TOKEN_KEY) || "";
        } catch (e) {
            return "";
        }
    }
    // Dropping the token also drops the transcript: the server thread is gone,
    // so replaying its messages on the next page would be a lie.
    function setToken(t) {
        try {
            if (t) {
                localStorage.setItem(TOKEN_KEY, t);
            } else {
                localStorage.removeItem(TOKEN_KEY);
                localStorage.removeItem(HIST_KEY);
            }
        } catch (e) {}
    }

    function hist() {
        try {
            return JSON.parse(localStorage.getItem(HIST_KEY) || "[]");
        } catch (e) {
            return [];
        }
    }

    function pushHist(cls, text) {
        try {
            var h = hist();
            h.push({
                c: cls,
                t: text
            });
            localStorage.setItem(HIST_KEY, JSON.stringify(h.slice(-HIST_MAX)));
        } catch (e) {}
    }

    function setLeadPending(intro) {
        try {
            intro === null ? localStorage.removeItem(LEAD_KEY) : localStorage.setItem(LEAD_KEY, intro);
        } catch (e) {}
    }
    // KE-12334: the server already has contact details — drop an unsubmitted
    // callback form (on screen and the copy restored on the next page).
    function hideLeadForm() {
        var forms = log.querySelectorAll(".kai-form");
        for (var i = 0; i < forms.length; i++) forms[i].remove();
        leadFormShown = false;
        setLeadPending(null);
    }

    function setOpenFlag(v) {
        try {
            v ? localStorage.setItem(OPEN_KEY, "1") : localStorage.removeItem(OPEN_KEY);
        } catch (e) {}
    }

    function utm() {
        var out = {},
            q = (location.search || "").replace(/^\?/, "").split("&");
        for (var i = 0; i < q.length; i++) {
            var kv = q[i].split("=");
            if (/^utm_/.test(kv[0])) out[decodeURIComponent(kv[0])] = decodeURIComponent(kv[1] || "");
        }
        return out;
    }

    /* -------------------------------------------------------------- rendering */
    function scrollLog() {
        log.scrollTop = log.scrollHeight;
    }

    function addMsg(cls, text, restoring) {
        log.appendChild(el("div", "kai-msg " + cls, md(text)));
        scrollLog();
        if (!restoring) pushHist(cls, text);
    }

    function addTyping() {
        var t = el("div", "kai-typing", "<i></i><i></i><i></i>");
        log.appendChild(t);
        scrollLog();
        return t;
    }

    function addChips(chips) {
        if (!chips || !chips.length) return;
        var row = el("div", "kai-chips");
        chips.forEach(function(c) {
            if (!c) return;
            if (c.url) { // link chip (server CTA: demo/signup/pricing)
                var a = el("a", "kai-chip", esc(c.label || c.kind));
                a.href = c.url;
                a.target = "_blank";
                a.rel = "noopener";
                row.appendChild(a);
            } else if (c.q) { // question chip — sends the message
                var b = el("button", "kai-chip", esc(c.label || c.q));
                b.addEventListener("click", function() {
                    row.remove();
                    send(c.q);
                });
                row.appendChild(b);
            }
        });
        if (row.children.length) {
            log.appendChild(row);
            scrollLog();
        }
    }

    function showLeadForm(intro) {
        if (leadFormShown) return;
        leadFormShown = true;
        setLeadPending(intro || ""); // KE-10618
        var f = el("div", "kai-form");
        f.innerHTML =
            "<b>" + esc(intro || "Share your details and our team will reach out:") + "</b>" +
            '<input name="first_name" placeholder="Name *" maxlength="80">' +
            '<input name="email" type="email" placeholder="Work email *" maxlength="254">' +
            '<input name="phone" placeholder="Phone" maxlength="20">' +
            '<input name="company_name" placeholder="Company" maxlength="160">' +
            '<div class="kai-err"></div>' +
            "<button>Request a callback</button>";
        var err = f.querySelector(".kai-err");
        var btn = f.querySelector("button");
        var submit = function() {
            var get = function(n) {
                return (f.querySelector('[name="' + n + '"]').value || "").trim();
            };
            var payload = {
                conversation_token: token(),
                website: "",
                first_name: get("first_name"),
                email: get("email"),
                phone: get("phone"),
                company_name: get("company_name")
            };
            if (!payload.first_name || !payload.email) {
                btn.disabled = false; // a deferred submit may land here (codex r2)
                err.style.display = "block";
                err.textContent = "Name and email are required.";
                return;
            }
            // KE-9672: a visitor who has not chatted yet has no thread; the server
            // opens one for the lead and hands its token back — keep it so a later
            // message lands on the same thread. If a chat message is already opening
            // the thread, wait for its token instead of opening a second one.
            if (!payload.conversation_token && opening) {
                btn.disabled = true;
                opening.then(submit);
                return;
            }
            if (!payload.conversation_token) {
                payload.page_url = location.href;
                payload.tracking = utm();
            }
            btn.disabled = true;
            var req = post("/lead/", payload);
            if (!payload.conversation_token) opening = req;
            req.then(function(r) {
                if (opening === req) opening = null;
                btn.disabled = false;
                if (r && r.ok) {
                    if (r.conversation_token && !token()) setToken(r.conversation_token);
                    // KE-12334: an escalation may have dropped this form while the submit
                    // was in flight and shown a new one; only the current form owns the state.
                    if (f.isConnected) {
                        leadFormShown = false;
                        setLeadPending(null);
                    }
                    f.remove();
                    addMsg("bot", "Got it — our team will reach out shortly. Anything else I can help with?");
                } else {
                    err.style.display = "block";
                    err.textContent = (r && r.error) || "Could not save — please check the details.";
                }
            });
        };
        btn.addEventListener("click", submit);
        log.appendChild(f);
        scrollLog();
    }

    /* ------------------------------------------------------------------ http */
    function post(path, payload) {
        return fetch(BASE + path, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(payload)
        }).then(function(r) {
            if (r.status === 403) return r.json().then(function(j) {
                    j.__status = 403;
                    return j;
                })
                .catch(function() {
                    return {
                        __status: 403
                    };
                });
            return r.json().catch(function() {
                return {
                    error: "bad response"
                };
            });
        }).catch(function() {
            return {
                error: "network"
            };
        });
    }

    var firstTurn = true;
    // KE-9672 (codex): the FIRST token-less request — a chat message or a callback
    // form — opens the thread. A second token-less request racing it would open a
    // second thread and the token kept would be whichever answered last, splitting
    // the lead from the chat. `opening` is that first request; the other waits for
    // it, then re-reads the token and rides the same thread.
    var opening = null;

    function send(text, isRetry) {
        if (busy || !text) return;
        if (!token() && opening) {
            // Waiting IS busy (codex r2): the button is disabled and a second submit is
            // refused at the guard above, so no message is silently dropped.
            busy = true;
            sendBtn.disabled = true;
            opening.then(function() {
                busy = false;
                sendBtn.disabled = false;
                send(text, isRetry);
            });
            return;
        }
        busy = true;
        sendBtn.disabled = true;
        if (!isRetry) addMsg("user", text);
        var typing = addTyping();
        var payload = {
            message: text,
            conversation_token: token(),
            website: ""
        };
        if (firstTurn) {
            payload.page_url = location.href;
            payload.tracking = utm();
        }
        var req = post("/chat/", payload);
        if (!payload.conversation_token) opening = req;
        req.then(function(r) {
            if (opening === req) opening = null;
            typing.remove();
            busy = false;
            sendBtn.disabled = false;
            if (r && r.__status === 403 && !isRetry) {
                setToken(""); // forged/expired token — start a fresh thread once
                send(text, true);
                return;
            }
            if (r && r.error === "message_too_long") {
                addMsg("bot", "That message is longer than " + MAX_LEN + " characters. Please shorten it or split it into smaller messages.");
                return;
            }
            if (!r || r.error) {
                addMsg("bot", "Sorry, something went wrong — please try again in a moment.");
                return;
            }
            firstTurn = false;
            if (r.conversation_token) setToken(r.conversation_token);
            addMsg("bot", r.answer || "…");
            addChips(r.chips);
            if (r.needs_contact) showLeadForm("Leave your details so the team can reach you:");
            input.focus();
        });
    }

    function escalate() {
        if (!token()) {
            showLeadForm("Leave your details and a human will reach out:");
            return;
        }
        post("/escalate/", {
            conversation_token: token(),
            website: ""
        }).then(function(r) {
            if (r && r.ok && r.already_escalated) {
                addMsg("bot", "The team has already been notified.");
                if (r.needs_contact) showLeadForm("Leave your details so the team can reach you:");
                else hideLeadForm();
            } else if (r && r.ok) {
                addMsg("bot", "I've flagged this for the team.");
                if (r.needs_contact) showLeadForm("Leave your details so the team can reach you:");
                else {
                    hideLeadForm();
                    addMsg("bot", "They have your details and will reach out shortly.");
                }
            } else {
                showLeadForm("Leave your details and a human will reach out:");
            }
        });
    }

    /* ---------------------------------------------------------------- wiring */
    var GREET_CHIPS = [{
            q: "What does KredFlow cost?",
            label: "What does it cost?"
        },
        {
            q: "What can KredFlow do for my company?",
            label: "What can it do?"
        },
        {
            kind: "book_demo",
            label: "Book a free demo",
            url: (cfg.book_demo_url || "/book-a-demo/")
        }
    ];

    function greet() {
        if (log.children.length) return;
        addMsg("bot", "Hi! I'm Kia 👋 Ask me about KredFlow's features or pricing — or start free in minutes.");
        addChips(GREET_CHIPS);
    }
    trigger.addEventListener("click", function() {
        open = !open;
        panel.classList.toggle("open", open);
        setOpenFlag(open);
        if (open) {
            greet();
            input.focus();
        }
    });
    closeBtn.addEventListener("click", function() {
        open = false;
        panel.classList.remove("open");
        setOpenFlag(false);
    });
    // KE-10604: the box hard-stops at MAX_LEN, so a long paste was cut with no
    // sign. Show a live counter from 90% and a clear notice at the limit.
    function updateCount() {
        var n = input.value.length;
        if (n < MAX_LEN * 0.9) {
            count.style.display = "none";
            return;
        }
        count.style.display = "block";
        count.className = "kai-count" + (n >= MAX_LEN ? " full" : "");
        count.textContent = n >= MAX_LEN ?
            "Limit of " + MAX_LEN + " characters reached - anything longer was cut off. Please shorten or split your message." :
            n + " / " + MAX_LEN;
    }
    input.addEventListener("input", updateCount);
    sendBtn.addEventListener("click", function() {
        var t = input.value.trim();
        input.value = "";
        updateCount();
        send(t);
    });
    input.addEventListener("keydown", function(e) {
        // While a request is in flight the text stays in the box instead of being
        // cleared into a refused send() (codex r2 — the button is already disabled).
        if (e.key === "Enter") {
            if (busy) return;
            var t = input.value.trim();
            input.value = "";
            updateCount();
            send(t);
        }
    });
    humanBtn.addEventListener("click", escalate);

    /* ----------------------------------------------- cross-page continuity */
    // Replay the saved transcript so navigation never visually resets the
    // thread (the server side already survives via TOKEN_KEY), and re-open the
    // panel if the visitor left it open. Never focus the input here — stealing
    // focus/scroll on every page load would be hostile.
    (function() {
        var h = hist();
        for (var i = 0; i < h.length; i++) addMsg(h[i].c, h[i].t, true);
        if (h.length === 1) addChips(GREET_CHIPS); // just the greeting — re-offer starters
        // KE-10618: re-render a callback form left unsubmitted on the last page.
        var lead = null;
        try {
            lead = localStorage.getItem(LEAD_KEY);
        } catch (e) {}
        if (lead !== null) showLeadForm(lead);
        var wasOpen = false;
        try {
            wasOpen = localStorage.getItem(OPEN_KEY) === "1";
        } catch (e) {}
        if (wasOpen) {
            open = true;
            panel.classList.add("open");
            if (!h.length) greet();
        }
    })();
})();