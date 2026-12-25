var faqbotIsMobile = {
    Android: function() {
        return navigator.userAgent.match(/Android/i)
    },
    BlackBerry: function() {
        return navigator.userAgent.match(/BlackBerry/i)
    },
    iOS: function() {
        return navigator.userAgent.match(/iPhone|iPad|iPod/i)
    },
    Opera: function() {
        return navigator.userAgent.match(/Opera Mini/i)
    },
    Windows: function() {
        return navigator.userAgent.match(/IEMobile/i)
    },
    any: function() {
        return (faqbotIsMobile.Android() || faqbotIsMobile.BlackBerry() || faqbotIsMobile.iOS() || faqbotIsMobile.Opera() || faqbotIsMobile.Windows())
    }
};
var faqbotJsonCode = null;
var faqbotJsonUrlCode = null;
var faqbotJsonOnboardingUrlCode = null;
var faqbotStartTimeout = [];
var faqbotStartTimeoutPopup = [];
var faqbotStartTeaserTimeout = [];
var faqbotEventType = {
    FAQBOT_NORMALSTART: 1,
    FAQBOT_HOTSTART: 2,
    FAQBOT_TIMERINTENT: 3,
    FAQBOT_TIMERSTART: 4,
    FAQBOT_CALENDERSTART: 5,
    FAQBOT_ONBOARDING: 6,
    FAQBOT_CLOSE: 7,
    FAQBOT_STARTCHAT: 8,
    FAQBOT_EXITINTENT: 9,
    FAQBOT_QUESTION_CLICK: 10,
    FAQBOT_TAG_CLICK: 11
};
var getFaqprimeHotspotCode = "";
var getFaqprimeOnboardingCode = "";
var faqbotInitiateJsonUrlVariableTimer = !1;
var faqbotPopupState = !1;
var faqbotPopupTimer = null;
var faqbotPopupInternalTimer = [];
var faqbotCurrentProductTour = null;
var faqbotProductType = {
    FAQBOT_PRODUCT_HELPBOT: 1,
    FAQBOT_PRODUCT_HELPCENTER: 2,
    FAQBOT_PRODUCT_PRODUCTTOUR: 3,
    FAQBOT_PRODUCT_TRAINING: 4,
    FAQBOT_PRODUCT_HOTSPOT: 5,
    FAQBOT_PRODUCT_PRODUCTASSIST: 6,
    FAQBOT_PRODUCT_SOCIALSHARE: 7,
    FAQBOT_PRODUCT_POPUPMANAGER: 8,
    FAQBOT_PRODUCT_ANNOUNCEMENT: 9
};
var faqbotEvType = {
    FAQBOT_HELPBOT_START: 101,
    FAQBOT_HELPBOT_STOP: 102,
    FAQBOT_HELPBOT_QCLICK: 103,
    FAQBOT_HELPBOT_TAG_CLICK: 104,
    FAQBOT_HELPBOT_CAT_CLICK: 105,
    FAQBOT_HELPBOT_EXPAND: 106,
    FAQBOT_HELPBOT_COLLAPSE: 107,
    FAQBOT_HELPBOT_POPOUT: 108,
    FAQBOT_HELPBOT_BACK: 109,
    FAQBOT_HELPBOT_UPVOTE: 110,
    FAQBOT_HELPBOT_DOWNVOTE: 111,
    FAQBOT_HELPBOT_SEARCH: 112,
    FAQBOT_HELPBOT_SEARCH_COMPLETE: 113,
    FAQBOT_HELPBOT_CHAT_CLICK: 114,
    FAQBOT_HELPBOT_LINK1_CLICK: 115,
    FAQBOT_HELPBOT_LINK2_CLICK: 116,
    FAQBOT_PRODUCTTOUR_START: 301,
    FAQBOT_PRODUCTTOUR_STOP: 302,
    FAQBOT_PRODUCTTOUR_QCLICK: 303,
    FAQBOT_TRAINING_START: 401,
    FAQBOT_TRAINING_STOP: 402,
    FAQBOT_TRAINING_QCLICK: 403,
    FAQBOT_HOTSPOT_START: 501,
    FAQBOT_PRODUCTASSIST_START: 601,
    FAQBOT_PRODUCTASSIST_ICLICK: 602,
    FAQBOT_SOCIALSHARE_START: 701,
    FAQBOT_POPUPMANAGER_START: 801,
    FAQBOT_POPUPMANAGER_STOP: 802,
    FAQBOT_POPUPMANAGER_CLICK: 803,
    FAQBOT_ANNOUNCEMENT_START: 901,
    FAQBOT_ANNOUNCEMENT_STOP: 902,
    FAQBOT_ANNOUNCEMENT_TAG_CLICK: 903,
    FAQBOT_ANNOUNCEMENT_QCLICK: 904
};

function faqbotIncludeJS(b, c) {
    if (!document.getElementById(c)) {
        var a = document.createElement("script");
        a.src = b;
        a.type = "text/javascript";
        a.id = c;
        document.getElementsByTagName("head").item(0).appendChild(a)
    }
}

function faqbotIncludeCSS(a, c) {
    if (!document.getElementById(c)) {
        var b = document.createElement("link");
        b.rel = "stylesheet";
        b.type = "text/css";
        b.href = a;
        b.id = c;
        document.getElementsByTagName("head").item(0).appendChild(b)
    }
}

function faqBotGetJson(a) {
    if (typeof faqbotNoCache == "undefined") {
        if (faqbotGetCookie("faqprime_json_" + a) !== "faqprime") {
            var b = "https://json.faqprime.com?key=" + a;
            var c = new XMLHttpRequest();
            c.onreadystatechange = function() {
                if ((c.readyState === XMLHttpRequest.DONE) || (c.readyState === 4)) {
                    if (c.status === 200) {
                        faqbotJsonCode = JSON.parse(c.responseText);
                        faqbotSetCookie("faqprime_json_" + a, "faqprime", 3);
                        window.sessionStorage.setItem("faqprime_json_" + a, JSON.stringify(faqbotJsonCode));
                        return !0
                    } else {
                        return !1
                    }
                }
            };
            c.open("GET", b, !0);
            c.send()
        } else {
            setTimeout(function() {
                faqbotJsonCode = JSON.parse(window.sessionStorage.getItem("faqprime_json_" + a));
                if (!faqbotJsonCode) {
                    var d = "https://json.faqprime.com?key=" + a;
                    var e = new XMLHttpRequest();
                    e.onreadystatechange = function() {
                        if ((e.readyState === XMLHttpRequest.DONE) || (e.readyState === 4)) {
                            if (e.status === 200) {
                                faqbotJsonCode = JSON.parse(e.responseText);
                                faqbotSetCookie("faqprime_json_" + a, "faqprime", 3);
                                window.sessionStorage.setItem("faqprime_json_" + a, JSON.stringify(faqbotJsonCode));
                                return !0
                            } else {
                                return !1
                            }
                        }
                    };
                    e.open("GET", d, !0);
                    e.send()
                }
            }, 100);
            return !0
        }
    } else {
        var b = "https://json.faqprime.com?key=" + a;
        var c = new XMLHttpRequest();
        c.onreadystatechange = function() {
            if ((c.readyState === XMLHttpRequest.DONE) || (c.readyState === 4)) {
                if (c.status === 200) {
                    faqbotJsonCode = JSON.parse(c.responseText);
                    faqbotSetCookie("faqprime_json_" + a, "faqprime", 3);
                    window.sessionStorage.setItem("faqprime_json_" + a, JSON.stringify(faqbotJsonCode));
                    return !0
                } else {
                    return !1
                }
            }
        };
        c.open("GET", b, !0);
        c.send()
    }
}
if (typeof faqbotKey !== "undefined") {
    faqBotGetJson(faqbotKey)
} else {
    if (typeof faqbotCalendyCode == "undefined") {
        var faqbotCalendyCode = ""
    }
    if (typeof faqbotChatCode == "undefined") {
        var faqbotChatCode = "false"
    }
    if (typeof faqbotWhatsappChatCode == "undefined") {
        var faqbotWhatsappChatCode = "false"
    }
    if (typeof faqbotWhatsappNumber == "undefined") {
        var faqbotWhatsappNumber = ""
    }
    if (typeof faqbotContactusCode == "undefined") {
        var faqbotContactusCode = ""
    }
    if (typeof faqbotContactNumber == "undefined") {
        var faqbotContactNumber = ""
    }
    if (typeof faqbotStartTime == "undefined") {
        var faqbotStartTime = -1
    }
    if (typeof faqbotStartTeaserTime == "undefined") {
        var faqbotStartTeaserTime = -1
    }
    if (typeof faqbotStartTeaserText == "undefined") {
        var faqbotStartTeaserText = ""
    }
    if (typeof faqbotColorCode == "undefined") {
        var faqbotColorCode = "#444"
    }
    faqbotGetHtml("faq-bot-codestart-id", faqbotColorCode, faqbotCalendyCode, faqbotChatCode, faqbotWhatsappChatCode, faqbotGetWhatsappNumber(faqbotWhatsappNumber), faqbotContactNumber, faqbotContactusCode);
    if (faqbotStartTime >= 0) {
        var faqbotNewStartTime = faqbotStartTime * 1000;
        faqbotStartTimeout.push(setTimeout(function() {
            faqbotStartBot(faqbotSrcURL);
            faqbotInitiateEvent(faqbotEventType.FAQBOT_TIMERSTART);
            faqbotUpdateAnalytics(faqbotProductType.FAQBOT_PRODUCT_HELPBOT, faqbotEvType.FAQBOT_HELPBOT_START, "null", "")
        }, faqbotNewStartTime))
    }
    if (faqbotStartTeaserTime >= 0) {
        if (faqbotStartTeaserText.length > 0) {
            var faqbotNewStartTeaserTime = faqbotStartTeaserTime * 1000;
            faqbotStartTeaserTimeout.push(setTimeout(function() {
                faqbotAddTeaserCallout(faqbotStartTeaserText)
            }, faqbotNewStartTeaserTime))
        }
    }
    var x = document.getElementById("faq-bot-button");
    if (typeof(x) !== "undefined") {
        if (x !== null) {
            x.onclick = function() {
                faqbotStartBot(faqbotSrcURL);
                faqbotInitiateEvent(faqbotEventType.FAQBOT_NORMALSTART);
                faqbotUpdateAnalytics(faqbotProductType.FAQBOT_PRODUCT_HELPBOT, faqbotEvType.FAQBOT_HELPBOT_START, "null", "")
            }
        }
    }
    var y = document.getElementById("faq-bot-bottom-livechat-container");
    if (typeof(y) !== "undefined") {
        if (y !== null) {
            y.onclick = function() {
                if (faqbotChatCode == "true") {
                    faqbotChatExecution()
                }
                faqbotUpdateAnalytics(faqbotProductType.FAQBOT_PRODUCT_HELPBOT, faqbotEvType.FAQBOT_HELPBOT_CHAT_CLICK, "null", "");
                faqbotIdHide("faq-bot-container");
                faqbotUpdateAnalytics(faqbotProductType.FAQBOT_PRODUCT_HELPBOT, faqbotEvType.FAQBOT_HELPBOT_STOP, "null", "");
                document.getElementById("faq-bot-button").className = "faq-bot-button-right";
                faqbotIdShow("faq-bot-button");
                faqbotSetAttr("faq-bot-iframe", "src", "");
                faqbotSetAttr("faq-bot-iframe", "data-src", "")
            }
        }
    }
    faqbotTimerIntentUrlSegment();
    faqbotTimerIntentUrlMatch();
    faqbotInitiateExitIntent();
    faqbotDisableBotUrl();
    faqbotDisableBotUrlMatch()
}
if (typeof faqbotKey !== "undefined") {
    if (faqbotJsonCode === null) {
        window.faqbotInitiateVariableTimer = setInterval(faqbotInitiateVariable, 200)
    }
}

function faqbotInitiateVariable() {
    if (faqbotJsonCode !== null) {
        if (typeof faqbotSrcURL == "undefined") {
            window.faqbotSrcURL = faqbotJsonCode.variables.SrcURL
        }
        if (typeof faqbotHelpText == "undefined") {
            window.faqbotHelpText = faqbotJsonCode.variables.HelpText
        }
        if (typeof faqbotColorCode == "undefined") {
            window.faqbotColorCode = faqbotJsonCode.variables.ColorCode
        }
        if (typeof faqbotCalendyCode == "undefined") {
            window.faqbotCalendyCode = faqbotJsonCode.variables.CalendyCode
        }
        if (typeof faqbotCalendyImage == "undefined") {
            window.faqbotCalendyImage = faqbotJsonCode.variables.CalendyImage
        }
        if (typeof faqbotCalendyInside == "undefined") {
            window.faqbotCalendyInside = faqbotJsonCode.variables.CalendyInside
        }
        if (typeof faqbotContactusCode == "undefined") {
            window.faqbotContactusCode = faqbotJsonCode.variables.ContactusCode
        }
        if (typeof faqbotContactText == "undefined") {
            window.faqbotContactText = faqbotJsonCode.variables.ContactusText
        }
        if (typeof faqbotContactImage == "undefined") {
            window.faqbotContactImage = faqbotJsonCode.variables.ContactusImage
        }
        if (typeof faqbotContactInside == "undefined") {
            window.faqbotContactInside = faqbotJsonCode.variables.ContactusInside
        }
        if (typeof faqbotContactNumber == "undefined") {
            window.faqbotContactNumber = faqbotJsonCode.variables.ContactNumber
        }
        if (typeof faqbotTopText == "undefined") {
            window.faqbotTopText = faqbotJsonCode.variables.TopText
        }
        if (typeof faqbotCalendyText == "undefined") {
            window.faqbotCalendyText = faqbotJsonCode.variables.CalendyText
        }
        if (typeof faqbotStartTime == "undefined") {
            window.faqbotStartTime = faqbotJsonCode.variables.StartTime
        }
        if (typeof faqbotStartTeaserTime == "undefined") {
            if (typeof faqbotJsonCode.variables.StartTeaserTime == "undefined") {
                window.faqbotStartTeaserTime = -1
            } else {
                window.faqbotStartTeaserTime = faqbotJsonCode.variables.StartTeaserTime
            }
        }
        if (typeof faqbotStartTeaserText == "undefined") {
            if (typeof faqbotJsonCode.variables.StartTeaserText == "undefined") {
                window.faqbotStartTeaserText = ""
            } else {
                window.faqbotStartTeaserText = faqbotJsonCode.variables.StartTeaserText
            }
        }
        if (typeof faqbotChatText == "undefined") {
            window.faqbotChatText = faqbotJsonCode.variables.ChatText
        }
        if (typeof faqbotHelpText == "undefined") {
            window.faqbotHelpText = faqbotJsonCode.variables.HelpText
        }
        if (typeof faqbotChatCode == "undefined") {
            window.faqbotChatCode = faqbotJsonCode.variables.ChatCode
        }
        if (typeof faqbotWhatsappChatCode == "undefined") {
            window.faqbotWhatsappChatCode = faqbotJsonCode.variables.WhatsappChatCode
        }
        if (typeof faqbotWhatsappNumber == "undefined") {
            window.faqbotWhatsappNumber = faqbotJsonCode.variables.WhatsappNumber
        }
        if (typeof faqbotIP == "undefined") {
            window.faqbotIP = faqbotJsonCode.ip
        }
        if (typeof faqbotChatType == "undefined") {
            window.faqbotChatType = faqbotJsonCode.variables.ChatType
        }
        if (typeof faqbotIsRight == "undefined") {
            if (typeof faqbotJsonCode.variables.isLocation == "undefined") {
                window.faqbotIsRight = "bottomright"
            } else {
                window.faqbotIsRight = faqbotJsonCode.variables.isLocation
            }
        }
        if (typeof faqbotbottompos == "undefined") {
            if (typeof faqbotJsonCode.variables.bottompos == "undefined") {
                window.faqbotbottompos = "-12"
            } else {
                window.faqbotbottompos = faqbotJsonCode.variables.bottompos
            }
        }
        if (typeof faqbotJsonCode.variables.faqbotbrandingremoval == "undefined") {
            window.faqbotbrandingremoval = "unknown"
        } else {
            window.faqbotbrandingremoval = faqbotJsonCode.variables.faqbotbrandingremoval
        }
        if (typeof faqbotrightpos == "undefined") {
            if (typeof faqbotJsonCode.variables.rightpos == "undefined") {
                window.faqbotrightpos = "50"
            } else {
                window.faqbotrightpos = faqbotJsonCode.variables.rightpos
            }
        }
        if (typeof faqbotExitIntentStartTimer == "undefined") {
            if (typeof faqbotJsonCode.variables.exitIntentStartTimer == "undefined") {
                window.faqbotExitIntentStartTimer = 10
            } else {
                window.faqbotExitIntentStartTimer = faqbotJsonCode.variables.exitIntentStartTimer
            }
        }
        if (typeof faqbotIntentCookie == "undefined") {
            if (typeof faqbotJsonCode.variables.intentCookie == "undefined") {
                window.faqbotIntentCookie = 30
            } else {
                window.faqbotIntentCookie = faqbotJsonCode.variables.intentCookie
            }
        }
        if (typeof faqbotUrlTagMap == "undefined") {
            var d = 0;
            for (var b = 0; b < faqbotJsonCode.contexts.length; ++b) {
                if (faqbotJsonCode.contexts[b].nature == "contains") {
                    if (typeof faqbotUrlTagMap == "undefined") {
                        window.faqbotUrlTagMap = []
                    }
                    window.faqbotUrlTagMap[d] = faqbotJsonCode.contexts[b].url + ":" + faqbotJsonCode.contexts[b].tags;
                    d++
                }
            }
        }
        if (typeof faqbotUrlTagMapExactMatch == "undefined") {
            var d = 0;
            for (var b = 0; b < faqbotJsonCode.contexts.length; ++b) {
                if (faqbotJsonCode.contexts[b].nature == "matches") {
                    if (typeof faqbotUrlTagMapExactMatch == "undefined") {
                        window.faqbotUrlTagMapExactMatch = []
                    }
                    window.faqbotUrlTagMapExactMatch[d] = faqbotJsonCode.contexts[b].url + ":" + faqbotJsonCode.contexts[b].tags;
                    d++
                }
            }
        }
        if (typeof faqbotUrlTintentMap == "undefined") {
            var d = 0;
            for (var b = 0; b < faqbotJsonCode.tintents.length; ++b) {
                if (faqbotJsonCode.tintents[b].nature == "contains") {
                    if (typeof faqbotUrlTintentMap == "undefined") {
                        window.faqbotUrlTintentMap = []
                    }
                    if ((faqbotJsonCode.tintents[b].ttype === null) || (faqbotJsonCode.tintents[b].ttype === "W")) {
                        window.faqbotUrlTintentMap[d] = faqbotJsonCode.tintents[b].url + ":" + faqbotJsonCode.tintents[b].qid + ":" + faqbotJsonCode.tintents[b].time;
                        d++
                    }
                }
            }
        }
        if (typeof faqbotUrlTintentMapExactMatch == "undefined") {
            var d = 0;
            for (var b = 0; b < faqbotJsonCode.tintents.length; ++b) {
                if (faqbotJsonCode.tintents[b].nature == "matches") {
                    if (typeof faqbotUrlTintentMapExactMatch == "undefined") {
                        window.faqbotUrlTintentMapExactMatch = []
                    }
                    if ((faqbotJsonCode.tintents[b].ttype === null) || (faqbotJsonCode.tintents[b].ttype === "W")) {
                        window.faqbotUrlTintentMapExactMatch[d] = faqbotJsonCode.tintents[b].url + ":" + faqbotJsonCode.tintents[b].qid + ":" + faqbotJsonCode.tintents[b].time;
                        d++
                    }
                }
            }
        }
        if (typeof faqbotUrlTintentpopupMap == "undefined") {
            var d = 0;
            for (var b = 0; b < faqbotJsonCode.tintents.length; ++b) {
                if (faqbotJsonCode.tintents[b].nature == "contains") {
                    if (typeof faqbotUrlTintentpopupMap == "undefined") {
                        window.faqbotUrlTintentpopupMap = []
                    }
                    if (faqbotJsonCode.tintents[b].ttype === "P") {
                        window.faqbotUrlTintentpopupMap[d] = faqbotJsonCode.tintents[b].url + ":" + faqbotJsonCode.tintents[b].qid + ":" + faqbotJsonCode.tintents[b].time;
                        d++
                    }
                }
            }
        }
        if (typeof faqbotUrlTintentpopupMapExactMatch == "undefined") {
            var d = 0;
            for (var b = 0; b < faqbotJsonCode.tintents.length; ++b) {
                if (faqbotJsonCode.tintents[b].nature == "matches") {
                    if (typeof faqbotUrlTintentpopupMapExactMatch == "undefined") {
                        window.faqbotUrlTintentpopupMapExactMatch = []
                    }
                    if (faqbotJsonCode.tintents[b].ttype === "P") {
                        window.faqbotUrlTintentpopupMapExactMatch[d] = faqbotJsonCode.tintents[b].url + ":" + faqbotJsonCode.tintents[b].qid + ":" + faqbotJsonCode.tintents[b].time;
                        d++
                    }
                }
            }
        }
        if (typeof faqbotUrlMapPopupLibrary == "undefined") {
            var d = 0;
            for (var b = 0; b < faqbotJsonCode.poplibs.length; ++b) {
                if (faqbotJsonCode.poplibs[b].nature == "contains") {
                    if (typeof faqbotUrlMapPopupLibrary == "undefined") {
                        window.faqbotUrlMapPopupLibrary = []
                    }
                    window.faqbotUrlMapPopupLibrary[d] = faqbotJsonCode.poplibs[b].url + ":" + faqbotJsonCode.poplibs[b].tmpl;
                    d++
                }
            }
        }
        if (typeof faqbotUrlMapPopupLibraryExactMatch == "undefined") {
            var d = 0;
            for (var b = 0; b < faqbotJsonCode.poplibs.length; ++b) {
                if (faqbotJsonCode.poplibs[b].nature == "matches") {
                    if (typeof faqbotUrlMapPopupLibraryExactMatch == "undefined") {
                        window.faqbotUrlMapPopupLibraryExactMatch = []
                    }
                    window.faqbotUrlMapPopupLibraryExactMatch[d] = faqbotJsonCode.poplibs[b].url + ":" + faqbotJsonCode.poplibs[b].tmpl;
                    d++
                }
            }
        }
        if (typeof faqbotUrlEintentMap == "undefined") {
            var d = 0;
            if (typeof faqbotJsonCode.eintents !== "undefined") {
                for (var b = 0; b < faqbotJsonCode.eintents.length; ++b) {
                    if (faqbotJsonCode.eintents[b].nature == "contains") {
                        if (typeof faqbotUrlEintentMap == "undefined") {
                            window.faqbotUrlEintentMap = []
                        }
                        window.faqbotUrlEintentMap[d] = faqbotJsonCode.eintents[b].url + ":" + faqbotJsonCode.eintents[b].qid + ":" + faqbotJsonCode.eintents[b].dtype;
                        d++
                    }
                }
            }
        }
        if (typeof faqbotUrlEintentMapExactMatch == "undefined") {
            var d = 0;
            if (typeof faqbotJsonCode.eintents !== "undefined") {
                for (var b = 0; b < faqbotJsonCode.eintents.length; ++b) {
                    if (faqbotJsonCode.eintents[b].nature == "matches") {
                        if (typeof faqbotUrlEintentMapExactMatch == "undefined") {
                            window.faqbotUrlEintentMapExactMatch = []
                        }
                        window.faqbotUrlEintentMapExactMatch[d] = faqbotJsonCode.eintents[b].url + ":" + faqbotJsonCode.eintents[b].qid + ":" + faqbotJsonCode.eintents[b].dtype;
                        d++
                    }
                }
            }
        }
        if (typeof faqbotUrlHiddenMap == "undefined") {
            var d = 0;
            for (var b = 0; b < faqbotJsonCode.disables.length; ++b) {
                if (faqbotJsonCode.disables[b].nature == "contains") {
                    if (typeof faqbotUrlHiddenMap == "undefined") {
                        window.faqbotUrlHiddenMap = []
                    }
                    window.faqbotUrlHiddenMap[d] = faqbotJsonCode.disables[b].url;
                    d++
                }
            }
        }
        if (typeof faqbotUrlHiddenMapExactMatch == "undefined") {
            var d = 0;
            for (var b = 0; b < faqbotJsonCode.disables.length; ++b) {
                if (faqbotJsonCode.disables[b].nature == "matches") {
                    if (typeof faqbotUrlHiddenMapExactMatch == "undefined") {
                        window.faqbotUrlHiddenMapExactMatch = []
                    }
                    window.faqbotUrlHiddenMapExactMatch[d] = faqbotJsonCode.disables[b].url;
                    d++
                }
            }
        }
        if ((typeof faqbotJsonCode.variables.faqprimeEnabled == "undefined") || (faqbotJsonCode.variables.faqprimeEnabled == "yes")) {
            faqbotGetHtml("faq-bot-codestart-id", faqbotColorCode, faqbotCalendyCode, faqbotChatCode, faqbotWhatsappChatCode, faqbotGetWhatsappNumber(faqbotWhatsappNumber, faqbotIP), faqbotContactNumber, faqbotContactusCode);
            if (faqbotStartTime >= 0) {
                var c = faqbotStartTime * 1000;
                faqbotStartTimeout.push(setTimeout(function() {
                    faqbotStartBot(faqbotSrcURL);
                    faqbotInitiateEvent(faqbotEventType.FAQBOT_TIMERSTART);
                    faqbotUpdateAnalytics(faqbotProductType.FAQBOT_PRODUCT_HELPBOT, faqbotEvType.FAQBOT_HELPBOT_START, "null", "")
                }, c))
            }
            if (faqbotStartTeaserTime >= 0) {
                if (faqbotStartTeaserText.length > 0) {
                    var f = faqbotStartTeaserTime * 1000;
                    faqbotStartTeaserTimeout.push(setTimeout(function() {
                        faqbotAddTeaserCallout(faqbotStartTeaserText)
                    }, f))
                }
            }
            var a = document.getElementById("faq-bot-button");
            if (typeof(a) !== "undefined") {
                if (a !== null) {
                    a.onclick = function() {
                        faqbotStartBot(faqbotSrcURL);
                        faqbotInitiateEvent(faqbotEventType.FAQBOT_NORMALSTART);
                        faqbotUpdateAnalytics(faqbotProductType.FAQBOT_PRODUCT_HELPBOT, faqbotEvType.FAQBOT_HELPBOT_START, "null", "")
                    }
                }
            }
            var e = document.getElementById("faq-bot-bottom-livechat-container");
            if (typeof(e) !== "undefined") {
                if (e !== null) {
                    e.onclick = function() {
                        faqbotIdHide("faq-bot-container");
                        faqbotUpdateAnalytics(faqbotProductType.FAQBOT_PRODUCT_HELPBOT, faqbotEvType.FAQBOT_HELPBOT_STOP, "null", "");
                        document.getElementById("faq-bot-button").className = "faq-bot-button-right";
                        faqbotIdShow("faq-bot-button");
                        faqbotSetAttr("faq-bot-iframe", "src", "");
                        faqbotSetAttr("faq-bot-iframe", "data-src", "");
                        if (faqbotChatCode == "true") {
                            faqbotOpenChat();
                            faqbotIncStats("chatclick");
                            if (typeof faqbotChatExecution == "function") {
                                faqbotChatExecution()
                            }
                            faqbotUpdateAnalytics(faqbotProductType.FAQBOT_PRODUCT_HELPBOT, faqbotEvType.FAQBOT_HELPBOT_CHAT_CLICK, "null", "")
                        }
                    }
                }
            }
            clearInterval(window.faqbotInitiateVariableTimer);
            faqbotCloseChat();
            faqbotTimerIntentUrlSegment();
            faqbotTimerIntentUrlMatch();
            if ((window.location.href.indexOf("faqprimehotspotingmode") === -1) && (window.location.href.indexOf("faqprimeonboardingingmode") === -1)) {
                faqbotInitiateExitIntent();
                faqbotInitiateTimerIntentPopup();
                faqbotInitiatePopupLibrary()
            }
            faqbotDisableBotUrl();
            faqbotDisableBotUrlMatch();
            window.addEventListener("message", foqbotReceiveMessage, !1);
            if (window.location.href.indexOf("faqprimehotspotingmode") !== -1) {
                if (document.getElementById("faq-bot-container")) {
                    document.getElementById("faq-bot-codestart-id").style.display = "none"
                }
                faqbotStartHotspotingMode()
            }
            if (window.location.href.indexOf("faqprimeonboardingingmode") !== -1) {
                if (document.getElementById("faq-bot-container")) {
                    document.getElementById("faq-bot-codestart-id").style.display = "none"
                }
                faqbotStartOnboardingMode()
            }
            if (faqbotJsonCode.variables.HotspotEnabled == "true") {
                if (faqbotJsonUrlCode === null) {
                    if (window.location.href.indexOf("faqprimehotspotingmode") === -1) {
                        clearInterval(window.faqbotInitiateJsonUrlVariableTimer);
                        window.faqbotInitiateJsonUrlVariableTimer = !1;
                        if (window.faqbotInitiateJsonUrlVariableTimer === !1) {
                            window.faqbotInitiateJsonUrlVariableTimer = setInterval(faqbotInitiateJsonUrlVariable, 1000)
                        }
                    }
                }
            }
        }
        if (faqbotJsonCode.variables.sshareEnabled == "yes") {
            faqbotShareInitiate()
        }
        if (faqbotJsonCode.variables.abarEnabled == "yes") {
            faqbotAbarInitiate()
        }
        if (typeof faqbotJsonCode.variables.pinitlive !== "undefined") {
            if (faqbotJsonCode.variables.pinitlive == "yes") {
                faqbotPushPinIt()
            }
        }
    }
}

function faqbotAbarInitiate() {
    faqbotIncludeJS("https://myfaqprime.appspot.com/bot/bot-abar.js", "faqbot-abar-js-id");
    faqbotIncludeCSS("https://myfaqprime.appspot.com/bot/bot-abar.css", "faqbot-abar-css-id");
    if (document.getElementById("faqbot-abar-js-id") && document.getElementById("faqbot-abar-css-id")) {
        if (typeof faqbotAssistLoad == "function") {
            faqbotPushAssistBar(faqbotJsonCode, faqbotJsonCode.abar)
        } else {
            setTimeout(function() {
                faqbotAbarInitiate()
            }, 200)
        }
    } else {
        setTimeout(function() {
            faqbotAbarInitiate()
        }, 200)
    }
}

function faqbotShareInitiate() {
    faqbotIncludeJS("https://myfaqprime.appspot.com/bot/bot-social.js", "faqbot-social-js-id");
    faqbotIncludeCSS("https://myfaqprime.appspot.com/bot/bot-social.css", "faqbot-social-css-id");
    if (document.getElementById("faqbot-social-js-id") && document.getElementById("faqbot-social-css-id")) {
        if (typeof faqbotShareLoad == "function") {
            faqbotPushShareButtons(faqbotJsonCode, faqbotJsonCode.sshare)
        } else {
            setTimeout(function() {
                faqbotShareInitiate()
            }, 200)
        }
    } else {
        setTimeout(function() {
            faqbotShareInitiate()
        }, 200)
    }
}

function faqbotRemoveId(a) {
    if (document.getElementById(a)) {
        document.getElementById(a).remove()
    }
}

function faqbotRemoveIdChilds(b) {
    if (document.getElementById(b)) {
        var a = document.getElementById(b);
        while (a.firstChild) {
            a.firstChild.remove()
        }
    }
}

function faqbotPushPinIt() {
    var a = document.createElement("script");
    a.src = "//assets.pinterest.com/js/pinit.js";
    a.async = !0;
    a.defer = !0;
    a.setAttribute("data-pin-hover", "true");
    var b = document.getElementsByTagName("head");
    b[0].appendChild(a)
}

function faqbotIdHide(b) {
    if (b === "faq-bot-container") {
        var a = document.getElementById(b);
        if (typeof(a) !== "undefined") {
            if (a !== null) {
                a.style.display = "none";
                a.style.opacity = "0";
                a.style.visibility = "hidden";
                setTimeout(function() {
                    document.getElementById(b).style.display = "block"
                }, 500)
            }
        }
    } else {
        var a = document.getElementById(b);
        if (typeof(a) !== "undefined") {
            if (a !== null) {
                a.style.display = "none";
                a.style.opacity = "0";
                a.style.visibility = "hidden"
            }
        }
    }
}

function faqbotIdShow(b) {
    if (b === "faq-bot-container") {
        var a = document.getElementById(b);
        if (typeof(a) !== "undefined") {
            if (a !== null) {
                setTimeout(function() {
                    a.style.display = "block";
                    a.style.opacity = "1";
                    a.style.visibility = "visible"
                }, 400)
            }
        }
    } else {
        var a = document.getElementById(b);
        if (typeof(a) !== "undefined") {
            if (a !== null) {
                a.style.display = "block";
                a.style.opacity = "1";
                a.style.visibility = "visible"
            }
        }
    }
}

function faqbotSetAttr(d, b, c) {
    var a = document.getElementById(d);
    if (typeof(a) !== "undefined") {
        if (a !== null) {
            a.setAttribute(b, c)
        }
    }
}

function faqbotStartWhatsappFormChat(a) {
    if (a.length > 1) {
        stoken = faqbotJsonCode.variables.stoken;
        if (a.indexOf("?") !== -1) {
            newUrl = a + "/wachat&widget=iframe&stoken=" + stoken
        } else {
            newUrl = a + "/wachat?widget=iframe&stoken=" + stoken
        }
        newUrl = newUrl + "&srcurl=" + encodeURIComponent(faqbotGetCurrentUrl());
        faqbotIdShow("faq-bot-container");
        faqbotClearTimerIntent();
        faqbotClearTeaserTimer();
        faqbotRemoveTeaserCallout();
        faqbotIdHide("faq-bot-button");
        faqbotSetAttr("faq-bot-iframe", "src", newUrl);
        faqbotSetAttr("faq-bot-iframe", "data-src", newUrl);
        var b, c;
        if (typeof faqbotChatText == "undefined") {
            b = "Live Chat"
        } else {
            b = faqbotChatText
        }
        if (typeof faqbotTopText == "undefined") {
            c = "Help"
        } else {
            c = faqbotTopText
        }
        var d = document.getElementById("faq-bot-bottom-whatsapp-livechat-container");
        if (d) {
            d.getElementsByTagName("p")[0].innerHTML = c;
            d.getElementsByTagName("img")[0].src = "https://myfaqprime.appspot.com/bot/img/boticon-197x197.png";
            d.setAttribute("onclick", 'faqbotStartBot(faqbotSrcURL);faqbotUpdateAnalytics(faqbotProductType.FAQBOT_PRODUCT_HELPBOT, faqbotEvType.FAQBOT_HELPBOT_START, "null", "");');
            d.removeAttribute("href")
        }
        var d = document.getElementById("faq-bot-container");
        if (d) {
            d.getElementsByTagName("p")[0].innerHTML = b;
            if (faqbotIsMobile.any()) {
                d.getElementsByClassName("faq-bot-back-button")[0].removeAttribute("onclick")
            }
            d.getElementsByTagName("p")[0].removeAttribute("onclick")
        }
        faqbotInitiateEvent(faqbotEventType.FAQBOT_STARTCHAT)
    }
}

function faqbotStartBotContainer() {
    var a, b;
    if (typeof faqbotChatText == "undefined") {
        a = "Live Chat"
    } else {
        a = faqbotChatText
    }
    if (typeof faqbotTopText == "undefined") {
        b = "Help"
    } else {
        b = faqbotTopText
    }
    var c = document.getElementById("faq-bot-bottom-whatsapp-livechat-container");
    if (c) {
        c.getElementsByTagName("p")[0].innerHTML = a;
        c.getElementsByTagName("img")[0].src = "https://myfaqprime.appspot.com/bot/img/whatsappicon.png";
        if (typeof faqbotChatType !== "undefined") {
            if (faqbotChatType === "whatsappform") {
                c.setAttribute("onclick", 'faqbotStartWhatsappFormChat(faqbotSrcURL);return faqbotUpdateAnalytics(faqbotProductType.FAQBOT_PRODUCT_HELPBOT, faqbotEvType.FAQBOT_HELPBOT_CHAT_CLICK, "null", "");return faqbotIncStats("chatclick");')
            }
        }
    } else {
        c = document.getElementById("faq-bot-bottom-livechat-container");
        if (c) {
            c.getElementsByTagName("p")[0].innerHTML = a;
            c.getElementsByTagName("img")[0].src = "https://myfaqprime.appspot.com/bot/img/callicon.png"
        }
    }
    var c = document.getElementById("faq-bot-container");
    if (c) {
        c.getElementsByTagName("p")[0].innerHTML = b;
        if (faqbotIsMobile.any()) {
            c.getElementsByClassName("faq-bot-back-button")[0].setAttribute("onclick", "faqbotStartBot(faqbotSrcURL);")
        }
        c.getElementsByTagName("p")[0].setAttribute("onclick", "faqbotStartBot(faqbotSrcURL);")
    }
}

function faqbotStartBot(d) {
    if (d.length > 1) {
        faqbotIdShow("faq-bot-container");
        faqbotClearTimerIntent();
        faqbotClearTeaserTimer();
        faqbotRemoveTeaserCallout();
        faqbotIdHide("faq-bot-button");
        if ((typeof faqbotUrlTagMap !== "undefined") || (typeof faqbotUrlTagMapExactMatch !== "undefined")) {
            faqbotRemoveMetaTag("faqbot-dynamic-tags");
            if (typeof faqbotUrlTagMap !== "undefined") {
                for (var f = 0; f < faqbotUrlTagMap.length; f++) {
                    var e = faqbotUrlTagMap[f].split(":");
                    if (e.length == 3) {
                        faqbotUrlSegmentToMetaTag(e[0] + ":" + e[1], e[2])
                    } else {
                        faqbotUrlSegmentToMetaTag(e[0], e[1])
                    }
                }
            }
            if (typeof faqbotUrlTagMapExactMatch !== "undefined") {
                for (var f = 0; f < faqbotUrlTagMapExactMatch.length; f++) {
                    var e = faqbotUrlTagMapExactMatch[f].split(":");
                    if (e.length == 3) {
                        faqbotUrlToMetaTag(e[0] + ":" + e[1], e[2])
                    } else {
                        if (e.length == 2) {
                            faqbotUrlToMetaTag(e[0], e[1])
                        }
                    }
                }
            }
        }
        var a = faqbotGetMeta("faqbot-dynamic-tags");
        a = a + "," + faqbotGetMeta("faqbot-tags");
        var g;
        var c = a.split(",");
        for (var f = 0; f < c.length; f++) {
            c[f] = c[f].trim();
            c[f] = c[f].replace(/&/g, "%26");
            c[f] = c[f].replace(/ /g, "+")
        }
        a = c.join();
        if (a == "") {
            if (d.indexOf("?") !== -1) {
                g = d + "&sort=hot&widget=iframe"
            } else {
                g = d + "?sort=hot&widget=iframe"
            }
        } else {
            if (d.indexOf("?") !== -1) {
                g = d + "&sort=hot&tags=" + a + "&widget=iframe"
            } else {
                g = d + "?sort=hot&tags=" + a + "&widget=iframe"
            }
        }
        var b = faqbotGetSegments();
        if (b != "all") {
            g = g + "&segments=" + b
        }
        g = g + "&srcurl=" + encodeURIComponent(faqbotGetCurrentUrl());
        faqbotSetAttr("faq-bot-iframe", "src", g);
        faqbotSetAttr("faq-bot-iframe", "data-src", g)
    }
    faqbotStartBotContainer();
    faqbotCollapseBot()
}

function faqbotGetHtml(J, s, z, m, g, a, E, l) {
    var d = "";
    var H = "";
    var n = "";
    var G = "";
    var q = "";
    var h = "";
    var f = 84;
    var k = "80vh";
    var C = "";
    var c = 0;
    var e = "";
    var b = "";
    var K = "";
    var r = "";
    var p = "";
    var u = "";
    var B = "";
    var I = "";
    var w = "";
    var F = "-12px";
    var o = "50px";
    var j = "";
    var v = "";
    var t = "";
    if (typeof faqbotbrandingremoval == "undefined") {
        j = "<a href='https://www.faqprime.com/' class='faq-bot-bottom-banner-container' target='_blank' rel='dofollow'></a>"
    } else {
        if (faqbotbrandingremoval == "yes") {
            j = "";
            t = " + 20px"
        } else {
            if (faqbotbrandingremoval == "unknown") {
                j = "<a href='https://www.faqprime.com/' class='faq-bot-bottom-banner-container' target='_blank' rel='dofollow'></a>"
            } else {
                j = "<a href='https://www.faqprime.com/' target='_blank' rel='dofollow' style='display:block !important;border:0 !important;background:url(https://myfaqprime.appspot.com/bot/img/logo-poweredby-white.png) no-repeat !important;background-size:contain !important;width:92px !important;height:13px !important;margin:6px 0 !important;float:right !important;box-sizing:border-box !important;-webkit-box-sizing:border-box !important;-moz-box-sizing:border-box !important;'></a>";
                v = "height:80vh !important;bottom: 10px !important;"
            }
        }
    }
    if (typeof faqbotIsRight == "undefined") {
        w = ""
    } else {
        if (faqbotIsRight == "right") {
            w = " faq-bot-right"
        } else {
            if (typeof faqbotbottompos !== "undefined") {
                F = faqbotbottompos + "px"
            }
            if (typeof faqbotrightpos !== "undefined") {
                o = faqbotrightpos + "px"
            }
            var D = document.createElement("style");
            D.type = "text/css";
            D.innerHTML = ".faq-bot-button{bottom:" + F + ";right:" + o + ";}";
            document.getElementsByTagName("body")[0].appendChild(D)
        }
    }
    if (typeof faqbotHelpText == "undefined") {
        b = "Get Help"
    } else {
        b = faqbotHelpText
    }
    if (typeof faqbotTopText == "undefined") {
        K = "Help"
    } else {
        K = faqbotTopText
    }
    if (typeof faqbotCalendyText == "undefined") {
        r = "Book an Appointment"
    } else {
        r = faqbotCalendyText
    }
    if (typeof faqbotContactText == "undefined") {
        p = "Contact us"
    } else {
        p = faqbotContactText
    }
    if (typeof faqbotContactImage == "undefined") {
        u = "https://myfaqprime.appspot.com/bot/img/emailicon.png"
    } else {
        if (faqbotContactImage.includes("https")) {
            u = faqbotContactImage
        } else {
            u = "https://myfaqprime.appspot.com/bot/img/" + faqbotContactImage
        }
    }
    if (typeof faqbotCalendyImage == "undefined") {
        B = "https://myfaqprime.appspot.com/bot/img/calendericon.png"
    } else {
        if (faqbotCalendyImage.includes("https")) {
            B = faqbotCalendyImage
        } else {
            B = "https://myfaqprime.appspot.com/bot/img/" + faqbotCalendyImage
        }
    }
    if (typeof faqbotChatText == "undefined") {
        I = "Live Chat"
    } else {
        I = faqbotChatText
    }
    if (z.length > 2) {
        c++
    }
    if (l.length > 2) {
        c++
    }
    if (m == "true") {
        c++
    }
    if (c == 2) {
        e = " faq-bot-bottom-banner-half "
    }
    if (c == 3) {
        e = " faq-bot-bottom-banner-third "
    }
    if (z.length > 2) {
        if (typeof faqbotCalendyInside == "undefined") {
            d = "<span class='faq-bot-bottom-calendy-container " + e + "' id='faq-bot-bottom-calendy-container' onclick='faqbotStartBot(faqbotCalendyCode);return faqbotUpdateAnalytics(faqbotProductType.FAQBOT_PRODUCT_HELPBOT, faqbotEvType.FAQBOT_HELPBOT_LINK1_CLICK, \"null\", \"\");return faqbotIncStats(\"link1click\");'><img src='" + B + "'><p>" + r + "</p></span>";
            f = 84 + 42
        } else {
            if (faqbotCalendyInside == "true") {
                d = "<span class='faq-bot-bottom-calendy-container " + e + "' id='faq-bot-bottom-calendy-container' onclick='faqbotStartBot(faqbotCalendyCode);return faqbotUpdateAnalytics(faqbotProductType.FAQBOT_PRODUCT_HELPBOT, faqbotEvType.FAQBOT_HELPBOT_LINK1_CLICK, \"null\", \"\");return faqbotIncStats(\"link1click\");'><img src='" + B + "'><p>" + r + "</p></span>";
                f = 84 + 42
            } else {
                d = "<a class='faq-bot-bottom-calendy-container " + e + "' id='faq-bot-bottom-calendy-container' target='_blank' href='" + faqbotCalendyCode + '\' onclick=\'return faqbotUpdateAnalytics(faqbotProductType.FAQBOT_PRODUCT_HELPBOT, faqbotEvType.FAQBOT_HELPBOT_LINK1_CLICK, "null", "");return faqbotIncStats("link1click");\'><img src=\'' + B + "'><p>" + r + "</p></a>";
                f = 84 + 42
            }
        }
    }
    if (l.length > 2) {
        if (typeof faqbotContactInside == "undefined") {
            G = "<a class='faq-bot-bottom-contactus-container " + e + "' href='" + l + "' target='_blank' id='faq-bot-bottom-contactus-container' onclick='return faqbotUpdateAnalytics(faqbotProductType.FAQBOT_PRODUCT_HELPBOT, faqbotEvType.FAQBOT_HELPBOT_LINK2_CLICK, \"null\", \"\");return faqbotIncStats(\"link2click\");'><img src='" + u + "'><p>" + p + "</p></a>";
            f = 84 + 42
        } else {
            if (faqbotContactInside == "true") {
                G = "<span class='faq-bot-bottom-contactus-container " + e + "' onclick='faqbotStartBot(\"" + l + '");return faqbotUpdateAnalytics(faqbotProductType.FAQBOT_PRODUCT_HELPBOT, faqbotEvType.FAQBOT_HELPBOT_LINK2_CLICK, "null", "");return faqbotIncStats("link2click");\' id=\'faq-bot-bottom-contactus-container\'><img src=\'' + u + "'><p>" + p + "</p></span>";
                f = 84 + 42
            } else {
                G = "<a class='faq-bot-bottom-contactus-container " + e + "' href='" + l + "' target='_blank' id='faq-bot-bottom-contactus-container' onclick='return faqbotUpdateAnalytics(faqbotProductType.FAQBOT_PRODUCT_HELPBOT, faqbotEvType.FAQBOT_HELPBOT_LINK2_CLICK, \"null\", \"\");return faqbotIncStats(\"link2click\");'><img src='" + u + "'><p>" + p + "</p></a>";
                f = 84 + 42
            }
        }
    }
    if (E.length > 2) {
        if (faqbotIsMobile.any()) {
            n = "<a class='faq-bot-top-banner-phone' href='tel:" + E + "' target='_blank' onclick='return faqbotIncStats(\"callclick\");'></a>"
        }
    }
    if ((m == "true") && (g != "true")) {
        H = "<span class='faq-bot-bottom-livechat-container " + e + "' id='faq-bot-bottom-livechat-container'><img src='https://myfaqprime.appspot.com/bot/img/callicon.png'><p>" + I + "</p></span>";
        f = 84 + 42
    } else {
        if (g == "true") {
            if (typeof faqbotChatType !== "undefined") {
                if (faqbotChatType === "whatsappform") {
                    H = "<span class='faq-bot-bottom-whatsapp-livechat-container " + e + "' id='faq-bot-bottom-whatsapp-livechat-container' onclick='faqbotStartWhatsappFormChat(faqbotSrcURL);return faqbotUpdateAnalytics(faqbotProductType.FAQBOT_PRODUCT_HELPBOT, faqbotEvType.FAQBOT_HELPBOT_CHAT_CLICK, \"null\", \"\");return faqbotIncStats(\"chatclick\");'><img src='https://myfaqprime.appspot.com/bot/img/whatsappicon.png'><p>" + I + "</p></span>"
                } else {
                    if (faqbotIsMobile.any()) {
                        var A = "https://api.whatsapp.com/send?phone=" + a
                    } else {
                        var A = "https://web.whatsapp.com/send?phone=" + a
                    }
                    H = "<a class='faq-bot-bottom-whatsapp-livechat-container " + e + "' id='faq-bot-bottom-whatsapp-livechat-container' href='" + A + "' target='_blank' onclick='return faqbotUpdateAnalytics(faqbotProductType.FAQBOT_PRODUCT_HELPBOT, faqbotEvType.FAQBOT_HELPBOT_CHAT_CLICK, \"null\", \"\");return faqbotIncStats(\"chatclick\");'><img src='https://myfaqprime.appspot.com/bot/img/whatsappicon.png'><p>" + I + "</p></a>"
                }
            } else {
                if (faqbotIsMobile.any()) {
                    var A = "https://api.whatsapp.com/send?phone=" + a
                } else {
                    var A = "https://web.whatsapp.com/send?phone=" + a
                }
                H = "<a class='faq-bot-bottom-whatsapp-livechat-container " + e + "' id='faq-bot-bottom-whatsapp-livechat-container' href='" + A + "' target='_blank'><img src='https://myfaqprime.appspot.com/bot/img/whatsappicon.png'><p>" + I + "</p></a>"
            }
            f = 84 + 42
        }
    }
    q = H + d + G;
    k = "calc(80vh - " + f + "px" + t + ")";
    C = "style='height:" + k + ";max-height:" + k + ";'";
    if (faqbotIsMobile.any()) {
        h = "<div class='faq-bot-back-button' onclick='faqbotStartBot(faqbotSrcURL);'></div>"
    } else {
        h = ""
    }
    document.getElementById(J).innerHTML = "<div class='faq-bot-button " + w + "' id='faq-bot-button' style='background:" + s + ";'> <div class='faq-bot-button-icon'></div> <span class='faq-bot-button-text'>" + b + "</span> </div> <div class='faq-bot-container' id='faq-bot-container' style='background:" + s + ";" + v + "'> <div class='faq-bot-top-banner'>" + h + n + "<span class='faq-bot-top-banner-text'><p onclick='faqbotStartBot(faqbotSrcURL);'>" + K + "</p></span> <div class='faq-bot-top-banner-cross'></div> </div> <div style='overflow:hidden;-webkit-overflow-scrolling:touch;background-image:linear-gradient(to bottom, transparent , transparent 20%, #fff 20%, #fff 100%);background-image:-webkit-linear-gradient(top, transparent , transparent 20%, #fff 20%, #fff 100%);line-height:10px;min-height:" + k + ";'><iframe class='faq-bot-iframe' id='faq-bot-iframe' allow='camera; microphone; autoplay; encrypted-media; display-capture;' data-src='' frameborder='0' scrolling='yes' width='400' webkitallowfullscreen='' mozallowfullscreen='' allowfullscreen='' " + C + "src=''></iframe></div> <div class='faq-bot-bottom-banner' id='faq-bot-bottom-banner'> " + q + j + " </div> </div>";
    setTimeout(function() {
        var L = document.getElementsByClassName("faq-bot-top-banner-cross");
        for (i = 0; i < L.length; i++) {
            L[i].onclick = function() {
                faqbotCloseBot()
            }
        }
    }, 100)
}

function faqbotUpdateHashParameter(c, a) {
    if (c) {
        var b = new RegExp("([#])" + a);
        var d = "#";
        if (c.match(b)) {
            return c
        } else {
            return c + d + a
        }
    }
}

function faqbotCheckSRC(a) {
    var b = document.getElementById(a);
    if (b.getAttribute("src") == "") {
        return 0
    } else {
        return 1
    }
}

function faqbotIsIdHidden(a) {
    var b = document.getElementsByClassName(a).style.display;
    return (b === "none")
}

function faqbotCloseBot() {
    faqbotIdHide("faq-bot-container");
    faqbotUpdateAnalytics(faqbotProductType.FAQBOT_PRODUCT_HELPBOT, faqbotEvType.FAQBOT_HELPBOT_STOP, "null", "");
    faqbotIdShow("faq-bot-button");
    faqbotSetAttr("faq-bot-iframe", "src", "");
    faqbotSetAttr("faq-bot-iframe", "data-src", "");
    faqbotInitiateEvent(faqbotEventType.FAQBOT_CLOSE)
}

function faqbotHotStart(b) {
    var e;
    var a = window.event;
    var d = null;
    a.stopPropagation();
    a.preventDefault();
    if (b === parseInt(b, 10)) {
        d = b;
        e = faqbotSrcURL.replace(/\/+$/, "") + "/" + b
    } else {
        e = b
    }
    if (e.length >= 1) {
        var c;
        if (e.indexOf("?") !== -1) {
            c = e + "&sort=hot&widget=iframe&intent=hotstart"
        } else {
            c = e + "?sort=hot&widget=iframe&intent=hotstart"
        }
        faqbotIdShow("faq-bot-container");
        faqbotClearTimerIntent();
        faqbotClearTeaserTimer();
        faqbotRemoveTeaserCallout();
        faqbotIdHide("faq-bot-button");
        faqbotSetAttr("faq-bot-iframe", "src", c);
        faqbotSetAttr("faq-bot-iframe", "data-src", c);
        faqbotInitiateEvent(faqbotEventType.FAQBOT_HOTSTART);
        if (d) {
            faqbotUpdateAnalytics(faqbotProductType.FAQBOT_PRODUCT_HOTSPOT, faqbotEvType.FAQBOT_HOTSPOT_START, "qid", d)
        } else {
            faqbotUpdateAnalytics(faqbotProductType.FAQBOT_PRODUCT_HOTSPOT, faqbotEvType.FAQBOT_HOTSPOT_START, "null", "")
        }
        faqbotUpdateAnalytics(faqbotProductType.FAQBOT_PRODUCT_HELPBOT, faqbotEvType.FAQBOT_HELPBOT_START, "null", "")
    }
}

function faqbotOnboardingStart(a, d) {
    var c;
    if (a === parseInt(a, 10)) {
        c = faqbotSrcURL.replace(/\/+$/, "") + "/" + a
    } else {
        c = a
    }
    if (c.length >= 1) {
        var b;
        if (c.indexOf("?") !== -1) {
            b = c + "&sort=hot&widget=iframe&intent=onboarding"
        } else {
            b = c + "?sort=hot&widget=iframe&intent=onboarding"
        }
        faqbotSetAttr(d, "src", b);
        faqbotSetAttr(d, "data-src", b);
        faqbotInitiateEvent(faqbotEventType.FAQBOT_ONBOARDING)
    }
}

function faqbotTagStart(a, f) {
    f = typeof f === "undefined" ? false : f;
    a = a.trim();
    a = a.replace(/&/g, "%26");
    a = a.replace(/ /g, "+");
    if (a.length >= 1) {
        var b = "block";
        var d;
        if (document.getElementsByClassName("faq-bot-top-banner-cross").length > 0) {
            d = document.getElementsByClassName("faq-bot-top-banner-cross")[0].onclick
        }
        var c = faqbotSrcURL.replace(/\/+$/, "") + "/tag/" + a.replace("&", "%26");
        var e;
        if (f) {
            e = c + "?sort=views&widget=iframe&intent=hotstart"
        } else {
            e = c + "?widget=iframe&intent=hotstart"
        }
        if (document.getElementById("faq-bot-button")) {
            b = document.getElementById("faq-bot-button").style.display
        }
        faqbotIdShow("faq-bot-container");
        faqbotClearTimerIntent();
        faqbotClearTeaserTimer();
        faqbotRemoveTeaserCallout();
        faqbotIdHide("faq-bot-button");
        faqbotSetAttr("faq-bot-iframe", "src", e);
        faqbotSetAttr("faq-bot-iframe", "data-src", e);
        if (document.getElementsByClassName("faq-bot-top-banner-cross").length > 0) {
            document.getElementsByClassName("faq-bot-top-banner-cross")[0].onclick = function() {
                d();
                document.getElementById("faq-bot-button").style.display = b
            }
        }
        faqbotInitiateEvent(faqbotEventType.FAQBOT_HOTSTART);
        faqbotUpdateAnalytics(faqbotProductType.FAQBOT_PRODUCT_HELPBOT, faqbotEvType.FAQBOT_HELPBOT_START, "null", "")
    }
}

function faqbotInitiateEvent(a) {
    if (typeof faqbotEventNotification == "function") {
        faqbotEventNotification({
            event: a,
            url: faqbotGetCurrentUrl()
        })
    }
}

function faqbotInitiateInternalEvent(a, b) {
    if (typeof faqbotEventNotification == "function") {
        faqbotEventNotification({
            event: a,
            url: faqbotGetCurrentUrl(),
            data: b
        })
    }
}

function faqbotInitiateExitIntent() {
    var a;
    if (typeof faqbotExitIntentStartTimer == "undefined") {
        a = 10000
    } else {
        a = faqbotExitIntentStartTimer * 1000
    }
    setTimeout(faqbotExitIntentUrlSegmentAndMatch, a)
}

function faqbotExitIntentUrlSegmentAndMatch() {
    if (typeof faqbotUrlEintentMapExactMatch !== "undefined") {
        for (var d = 0; d < faqbotUrlEintentMapExactMatch.length; d++) {
            var c = faqbotUrlEintentMapExactMatch[d].split(":");
            var b;
            var f;
            var a;
            if (c.length == 4) {
                b = c[0] + ":" + c[1];
                f = c[2];
                a = c[3]
            } else {
                b = c[0];
                f = c[1];
                a = c[2]
            }
            if ((a === "null") || (a === "B") || ((a === "M") && faqbotIsMobile.any()) || ((a === "D") && !faqbotIsMobile.any())) {
                if (faqbotIsUrl(b)) {
                    faqbotExitIntent(f);
                    return
                }
            }
        }
    }
    if (typeof faqbotUrlEintentMap !== "undefined") {
        for (var d = 0; d < faqbotUrlEintentMap.length; d++) {
            var c = faqbotUrlEintentMap[d].split(":");
            var e;
            var f;
            var a;
            if (c.length == 4) {
                e = c[0] + ":" + c[1];
                f = c[2];
                a = c[3]
            } else {
                e = c[0];
                f = c[1];
                a = c[2]
            }
            if ((a === "null") || (a === "B") || ((a === "M") && faqbotIsMobile.any()) || ((a === "D") && !faqbotIsMobile.any())) {
                if (faqbotIsUrlSegment(e)) {
                    faqbotExitIntent(f);
                    return
                }
            }
        }
    }
}
var faqbot_exitintent_qid;

function faqbotExitIntent(a) {
    faqbot_exitintent_qid = a;
    if (faqbotIsMobile.any()) {
        document.addEventListener("visibilitychange", faqbotExitIntentMobileVisibilityListener);
        window.addEventListener("scroll", faqbotExitIntentMobileScrollListener)
    } else {
        window.addEventListener("mouseout", faqbotExitIntentDesktopListener)
    }
}

function faqbotExitIntentMobileVisibilityListener(a) {
    if (document.visibilityState == "hidden") {
        faqbotExitIntentPopup(faqbot_exitintent_qid)
    }
}
var faqbot_last_position = null,
    faqbot_new_position, faqbot_timer, faqbot_delta = 0,
    faqbot_delay = 50;

function faqbotExitIntentMobileScrollListener(b) {
    function a() {
        faqbot_last_position = null;
        faqbot_delta = 0
    }
    faqbot_new_position = window.scrollY;
    if (faqbot_last_position != null) {
        faqbot_delta = faqbot_new_position - faqbot_last_position;
        if (faqbot_delta < -100) {
            faqbotExitIntentPopup(faqbot_exitintent_qid)
        }
    }
    faqbot_last_position = faqbot_new_position;
    clearTimeout(faqbot_timer);
    faqbot_timer = setTimeout(a, faqbot_delay)
}

function faqbotExitIntentDesktopListener(b) {
    b = b ? b : window.event;
    if (b.target.tagName.toLowerCase() == "input") {
        return
    }
    var a = Math.max(document.documentElement.clientWidth, window.innerWidth || 0);
    if (b.clientX >= (a - 50)) {
        return
    }
    if (b.clientY >= 50) {
        return
    }
    faqbotExitIntentPopup(faqbot_exitintent_qid)
}

function faqbotExitIntentRemove() {
    if (faqbotIsMobile.any()) {
        document.removeEventListener("visibilitychange", faqbotExitIntentMobileVisibilityListener);
        window.removeEventListener("scroll", faqbotExitIntentMobileScrollListener)
    } else {
        window.removeEventListener("mouseout", faqbotExitIntentDesktopListener)
    }
}

function faqbotExitIntentPopup(c) {
    if (window.faqbotPopupState === !1) {
        var b;
        b = faqbotSrcURL.replace(/\/+$/, "") + "/" + c;
        var a;
        if (b.indexOf("?") !== -1) {
            a = b + "&sort=hot&widget=iframe&intent=eintent"
        } else {
            a = b + "?sort=hot&widget=iframe&intent=eintent"
        }
        if (b.length > 1) {
            if (faqbotGetCookie("faqprime_popup_" + c) !== "popup") {
                var d = document.createElement("div");
                d.className = "faqbot-eintent-container";
                d.id = "faqbot-eintent-container-0";
                d.setAttribute("style", "display:none;");
                d.innerHTML = '<div class="faqbot-eintent-cross" onclick="faqbotFinishExitIntent();"></div><div class="faqbot-eintent-iframe-container"><iframe class="faqbot-eintent-iframe" src="' + a + '" data-src="' + a + '" allow="camera; microphone; autoplay; encrypted-media; display-capture;" webkitallowfullscreen="" mozallowfullscreen="" allowfullscreen=""></iframe></div>';
                document.querySelector("body") && document.querySelector("body").appendChild(d);
                faqbotSetCookie("faqprime_popup_" + c, "popup", faqbotIntentCookie);
                window.faqbotPopupState = !0;
                setTimeout(function() {
                    faqbotAddOverlay();
                    document.getElementById("faqbot-overlay").onclick = function() {
                        faqbotFinishExitIntent()
                    };
                    document.getElementById("faqbot-eintent-container-0").style.display = "block"
                }, 1000)
            }
        }
    }
}

function faqbotFinishExitIntent() {
    faqbotRemoveOverlay();
    document.getElementById("faqbot-eintent-container-0").remove();
    window.faqbotPopupState = !1
}

function faqbotRemoveClass(a) {
    var c = document.getElementsByClassName(a);
    for (var b = 0; b < c.length; b++) {
        c[b].remove()
    }
}

function faqbotClearPopupLibrary() {
    faqbotRemoveOverlay();
    faqbotRemoveClass("faqbot-popuplib-container");
    if (window.faqbotPopupTimer) {
        clearTimeout(window.faqbotPopupTimer);
        window.faqbotPopupTimer = null
    }
    for (var a in window.faqbotPopupInternalTimer) {
        if (window.faqbotPopupInternalTimer[a]) {
            clearTimeout(window.faqbotPopupInternalTimer[a]);
            window.faqbotPopupInternalTimer[a] = null
        }
    }
}

function faqbotInitiatePopupLibrary() {
    faqbotClearPopupLibrary();
    faqbotPopupLibraryUrlSegmentAndMatch()
}

function faqbotPopupLibraryUrlSegmentAndMatch() {
    if (typeof faqbotUrlMapPopupLibraryExactMatch !== "undefined") {
        for (var d = 0; d < faqbotUrlMapPopupLibraryExactMatch.length; d++) {
            var c = faqbotUrlMapPopupLibraryExactMatch[d].split(":");
            var b;
            var a;
            if (c.length == 3) {
                b = c[0] + ":" + c[1];
                a = c[2]
            } else {
                b = c[0];
                a = c[1]
            }
            if (faqbotIsUrl(b)) {
                faqbotPopupLibraryStart(a)
            }
        }
    }
    if (typeof faqbotUrlMapPopupLibrary !== "undefined") {
        for (var d = 0; d < faqbotUrlMapPopupLibrary.length; d++) {
            var c = faqbotUrlMapPopupLibrary[d].split(":");
            var e;
            var a;
            if (c.length == 3) {
                e = c[0] + ":" + c[1];
                a = c[2]
            } else {
                e = c[0];
                a = c[1]
            }
            if (faqbotIsUrlSegment(e)) {
                faqbotPopupLibraryStart(a)
            }
        }
    }
}

function faqbotGetPopupTemplate(b) {
    if (b.error == !1) {
        for (var a = 0; a < b.count; a++) {
            faqbotPopupLibraryStartTmpl(JSON.parse(b.metadata[a].value1))
        }
    }
}

function faqbotPopupLibraryStart(a) {
    faqbotIncludeJS("https://myfaqprime.appspot.com/bot/bot-poplib.js", "faqbot-popuplib-js-id");
    faqbotIncludeCSS("https://myfaqprime.appspot.com/bot/bot-poplib.css", "faqbot-popuplib-css-id");
    if (document.getElementById("faqbot-popuplib-js-id") && document.getElementById("faqbot-popuplib-css-id")) {
        faqbotPopupTimer = setTimeout(function() {
            if (typeof faqbotPopupLibraryStartTmpl == "function") {
                var b = "https://json.faqprime.com/getmetadata?key=" + faqbotKey + "&title=popuplibtemplate&content=" + a;
                faqbotGetJsonResult(b, faqbotGetPopupTemplate);
                faqbotPopupTimer = null
            } else {
                faqbotPopupTimer = null;
                setTimeout(function() {
                    faqbotPopupLibraryStart(a)
                }, 200)
            }
        }, 500)
    } else {
        setTimeout(function() {
            faqbotPopupLibraryStart(a)
        }, 200)
    }
}

function faqbotInitiateTimerIntentPopup() {
    faqbotTimerIntentpopupUrlSegmentAndMatch()
}

function faqbotTimerIntentpopupUrlSegmentAndMatch() {
    if (typeof faqbotUrlTintentpopupMapExactMatch !== "undefined") {
        for (var c = 0; c < faqbotUrlTintentpopupMapExactMatch.length; c++) {
            var b = faqbotUrlTintentpopupMapExactMatch[c].split(":");
            var a;
            var f;
            var e;
            if (b.length == 4) {
                a = b[0] + ":" + b[1];
                f = b[2];
                e = b[3]
            } else {
                a = b[0];
                f = b[1];
                e = b[2]
            }
            if (faqbotIsUrl(a)) {
                faqbotTimerIntentPopupWithTTL(f, e);
                return
            }
        }
    }
    if (typeof faqbotUrlTintentpopupMap !== "undefined") {
        for (var c = 0; c < faqbotUrlTintentpopupMap.length; c++) {
            var b = faqbotUrlTintentpopupMap[c].split(":");
            var d;
            var f;
            var e;
            if (b.length == 4) {
                d = b[0] + ":" + b[1];
                f = b[2];
                e = b[3]
            } else {
                d = b[0];
                f = b[1];
                e = b[2]
            }
            if (faqbotIsUrlSegment(d)) {
                faqbotTimerIntentPopupWithTTL(f, e);
                return
            }
        }
    }
}

function faqbotTimerIntentPopupWithTTL(d, b) {
    var c = b.split("-");
    if (c.length == 2) {
        var e = c[0] * 1000;
        var a = c[1];
        faqbotStartTimeoutPopup.push(setTimeout(function() {
            faqbotTimerIntentPopupStartWithTTL(d, a)
        }, e))
    } else {
        var e = b * 1000;
        faqbotStartTimeoutPopup.push(setTimeout(function() {
            faqbotTimerIntentPopupStart(d)
        }, e))
    }
}

function faqbotTimerIntentPopupStartWithTTL(d, a) {
    if (window.faqbotPopupState === !1) {
        var c;
        c = faqbotSrcURL.replace(/\/+$/, "") + "/" + d;
        var b;
        if (c.indexOf("?") !== -1) {
            b = c + "&sort=hot&widget=iframe&intent=tintentpopup"
        } else {
            b = c + "?sort=hot&widget=iframe&intent=tintentpopup"
        }
        if (c.length > 1) {
            if (faqbotGetCookie("faqprime_popup_" + d) !== "popup") {
                faqbotAddOverlay();
                document.getElementById("faqbot-overlay").onclick = function() {
                    faqbotFinishTimerIntentPopup()
                };
                var e = document.createElement("div");
                e.className = "faqbot-tintent-container";
                e.id = "faqbot-tintent-container-0";
                e.innerHTML = '<div class="faqbot-tintent-cross" onclick="faqbotFinishTimerIntentPopup();"></div><div class="faqbot-tintent-iframe-container"><iframe class="faqbot-tintent-iframe" src="' + b + '" data-src="' + b + '" allow="camera; microphone; autoplay; encrypted-media; display-capture;" webkitallowfullscreen="" mozallowfullscreen="" allowfullscreen=""></iframe></div>';
                document.querySelector("body") && document.querySelector("body").appendChild(e);
                faqbotSetCookie("faqprime_popup_" + d, "popup", a);
                window.faqbotPopupState = !0
            }
        }
    }
}

function faqbotTimerIntentPopup(a, c) {
    var b = c * 1000;
    faqbotStartTimeoutPopup.push(setTimeout(function() {
        faqbotTimerIntentPopupStart(a)
    }, b))
}

function faqbotTimerIntentPopupStart(c) {
    if (window.faqbotPopupState === !1) {
        var b;
        b = faqbotSrcURL.replace(/\/+$/, "") + "/" + c;
        var a;
        if (b.indexOf("?") !== -1) {
            a = b + "&sort=hot&widget=iframe&intent=tintentpopup"
        } else {
            a = b + "?sort=hot&widget=iframe&intent=tintentpopup"
        }
        if (b.length > 1) {
            if (faqbotGetCookie("faqprime_popup_" + c) !== "popup") {
                faqbotAddOverlay();
                document.getElementById("faqbot-overlay").onclick = function() {
                    faqbotFinishTimerIntentPopup()
                };
                var d = document.createElement("div");
                d.className = "faqbot-tintent-container";
                d.id = "faqbot-tintent-container-0";
                d.innerHTML = '<div class="faqbot-tintent-cross" onclick="faqbotFinishTimerIntentPopup();"></div><div class="faqbot-tintent-iframe-container"><iframe class="faqbot-tintent-iframe" src="' + a + '" data-src="' + a + '" allow="camera; microphone; autoplay; encrypted-media; display-capture;" webkitallowfullscreen="" mozallowfullscreen="" allowfullscreen=""></iframe></div>';
                document.querySelector("body") && document.querySelector("body").appendChild(d);
                faqbotSetCookie("faqprime_popup_" + c, "popup", faqbotIntentCookie);
                window.faqbotPopupState = !0
            }
        }
    }
}

function faqbotFinishTimerIntentPopup() {
    faqbotRemoveOverlay();
    document.getElementById("faqbot-tintent-container-0").remove();
    window.faqbotPopupState = !1
}

function faqbotClearTimerIntentPopup() {
    while (faqbotStartTimeoutPopup.length > 0) {
        clearTimeout(faqbotStartTimeoutPopup.pop())
    }
}

function faqbotSetCookie(c, f, a) {
    var e = new Date();
    e.setTime(e.getTime() + (a * 60 * 1000));
    var b = "expires=" + e.toGMTString();
    document.cookie = c + "=" + f + ";" + b + ";path=/"
}

function faqbotGetCookie(d) {
    var b = d + "=";
    var f = decodeURIComponent(document.cookie);
    var a = f.split(";");
    for (var e = 0; e < a.length; e++) {
        var g = a[e];
        while (g.charAt(0) == " ") {
            g = g.substring(1)
        }
        if (g.indexOf(b) == 0) {
            return g.substring(b.length, g.length)
        }
    }
    return ""
}

function faqbotTimerIntentUrlSegment() {
    if (typeof faqbotUrlTintentMap !== "undefined") {
        for (var b = 0; b < faqbotUrlTintentMap.length; b++) {
            var a = faqbotUrlTintentMap[b].split(":");
            var c;
            var f;
            var d;
            if (a.length == 4) {
                c = a[0] + ":" + a[1];
                f = a[2];
                d = a[3]
            } else {
                c = a[0];
                f = a[1];
                d = a[2]
            }
            if (faqbotIsUrlSegment(c)) {
                var e = faqbotSrcURL.replace(/\/+$/, "") + "/" + f;
                faqbotTimerIntent(e, d)
            }
        }
    }
}

function faqbotTimerIntentUrlMatch() {
    if (typeof faqbotUrlTintentMapExactMatch !== "undefined") {
        for (var c = 0; c < faqbotUrlTintentMapExactMatch.length; c++) {
            var b = faqbotUrlTintentMapExactMatch[c].split(":");
            var a;
            var f;
            var d;
            if (b.length == 4) {
                a = b[0] + ":" + b[1];
                f = b[2];
                d = b[3]
            } else {
                a = b[0];
                f = b[1];
                d = b[2]
            }
            if (faqbotIsUrl(a)) {
                var e = faqbotSrcURL.replace(/\/+$/, "") + "/" + f;
                faqbotTimerIntent(e, d)
            }
        }
    }
}

function faqbotDisableBotUrl() {
    if (typeof faqbotUrlHiddenMap !== "undefined") {
        for (var b = 0; b < faqbotUrlHiddenMap.length; b++) {
            var a = faqbotUrlHiddenMap[b];
            if (faqbotIsUrlSegment(a)) {
                document.getElementById("faq-bot-button").style.display = "none";
                document.getElementById("faq-bot-container").style.display = "none"
            }
        }
    }
}

function faqbotDisableBotUrlMatch() {
    if (typeof faqbotUrlHiddenMapExactMatch !== "undefined") {
        for (var b = 0; b < faqbotUrlHiddenMapExactMatch.length; b++) {
            var a = faqbotUrlHiddenMapExactMatch[b];
            if (faqbotIsUrl(a)) {
                document.getElementById("faq-bot-button").style.display = "none";
                document.getElementById("faq-bot-container").style.display = "none"
            }
        }
    }
}

function faqbotTimerIntentStart(a) {
    var c;
    if (a === parseInt(a, 10)) {
        c = faqbotSrcURL.replace(/\/+$/, "") + "/" + a
    } else {
        c = a
    }
    if (c.length > 1) {
        if (faqbotGetSessionVariable("tintent", c.split("/")[3]) === !1) {
            var b = c + "?sort=hot&widget=iframe&intent=timerstart";
            faqbotIdShow("faq-bot-container");
            faqbotClearTimerIntent();
            faqbotClearTeaserTimer();
            faqbotRemoveTeaserCallout();
            faqbotIdHide("faq-bot-button");
            faqbotSetAttr("faq-bot-iframe", "src", b);
            faqbotSetAttr("faq-bot-iframe", "data-src", b);
            faqbotInitiateEvent(faqbotEventType.FAQBOT_TIMERINTENT);
            faqbotSetSessionVariable("tintent", c.split("/")[3])
        }
    }
}

function faqbotClearTimerIntent() {
    while (faqbotStartTimeout.length > 0) {
        clearTimeout(faqbotStartTimeout.pop())
    }
}

function faqbotClearTeaserTimer() {
    while (faqbotStartTeaserTimeout.length > 0) {
        clearTimeout(faqbotStartTeaserTimeout.pop())
    }
}

function faqbotGetMeta(c) {
    const d = document.getElementsByTagName("meta");
    for (var b = 0; b < d.length; b++) {
        var a = d[b].getAttribute("name");
        if (a != null) {
            if (a.toLowerCase() === c) {
                return d[b].getAttribute("content")
            }
        }
    }
    return ""
}

function faqbotIsUrlSegment(c) {
    var b = faqbotGetCurrentUrl();
    var a = b + "/";
    if (b.indexOf(c.toLowerCase()) !== -1) {
        return !0
    } else {
        if (a.indexOf(c.toLowerCase()) !== -1) {
            return !0
        } else {
            return !1
        }
    }
}

function faqbotIsUrl(a) {
    var b = faqbotGetCurrentUrl();
    if (b.toLowerCase() === a.replace(/\/+$/, "").toLowerCase()) {
        return !0
    } else {
        return !1
    }
}

function faqbotUrlSegmentToMetaTag(c, b) {
    var a = faqbotGetMeta("faqbot-dynamic-tags");
    if (faqbotIsUrlSegment(c)) {
        if (a == "") {
            faqbotAddMetaTag("faqbot-dynamic-tags", b)
        } else {
            faqbotUpdateMetaTag("faqbot-dynamic-tags", b)
        }
    }
}

function faqbotUrlToMetaTag(c, b) {
    var a = faqbotGetMeta("faqbot-dynamic-tags");
    if (faqbotIsUrl(c)) {
        if (a == "") {
            faqbotAddMetaTag("faqbot-dynamic-tags", b)
        } else {
            faqbotUpdateMetaTag("faqbot-dynamic-tags", b)
        }
    }
}

function faqbotRemoveMetaTag(d) {
    var c = document.getElementsByTagName("meta");
    for (var b = 0; b < c.length; b++) {
        var a = c[b].getAttribute("name");
        if (a != null) {
            if (a.toLowerCase() === d) {
                c[b].remove()
            }
        }
    }
}

function faqbotAddMetaTag(b, a) {
    var c = document.createElement("meta");
    c.setAttribute("name", b);
    c.setAttribute("content", a);
    document.getElementsByTagName("head")[0].appendChild(c)
}

function faqbotUpdateMetaTag(f, a) {
    var d;
    var e = document.getElementsByTagName("meta");
    for (var c = 0; c < e.length; c++) {
        var b = e[c].getAttribute("name");
        if (b != null) {
            if (b.toLowerCase() === f) {
                d = e[c].getAttribute("content") + "," + a;
                e[c].setAttribute("content", d)
            }
        }
    }
}

function faqbotSetSessionVariable(c, b) {
    var a = "faqprime_session_" + c + b;
    window.sessionStorage.setItem(a, !0)
}

function faqbotGetSessionVariable(d, c) {
    var b = "faqprime_session_" + d + c;
    var a = JSON.parse(window.sessionStorage.getItem(b));
    if (a) {
        return !0
    } else {
        return !1
    }
}

function faqbotTimerIntent(a, c) {
    var b = c * 1000;
    faqbotStartTimeout.push(setTimeout(function() {
        faqbotTimerIntentStart(a)
    }, b))
}

function faqbotScrollIntent(a, c) {
    var b = c * document.body.offsetHeight;
    window.onscroll = function(d) {
        if ((window.innerHeight + window.scrollY) >= b) {
            faqbotHotStart(a)
        }
    }
}

function faqbotDragElement(b, c) {
    var l = 0,
        k = 0,
        j = 0,
        h = 0;
    var e = document.getElementById(b);
    var g = null;
    if (c) {
        e.style.cursor = "move"
    }
    if (document.getElementById(e.id + "header")) {
        document.getElementById(e.id + "header").onmousedown = d
    } else {
        e.onmousedown = d
    }

    function d(m) {
        m = m || window.event;
        m.preventDefault();
        j = m.clientX;
        h = m.clientY;
        document.onmouseup = a;
        document.onmousemove = f
    }

    function f(m) {
        m = m || window.event;
        m.preventDefault();
        if (e.onclick) {
            if (!g) {
                g = e.onclick;
                e.onclick = null
            }
        }
        l = j - m.clientX;
        k = h - m.clientY;
        j = m.clientX;
        h = m.clientY;
        ttop = e.offsetTop - k;
        tleft = e.offsetLeft - l;
        if (ttop < 0) {
            ttop = 0
        }
        if (tleft < 0) {
            tleft = 0
        }
        if (ttop > (window.innerHeight - e.offsetHeight)) {
            ttop = window.innerHeight - e.offsetHeight
        }
        if (tleft > (window.innerWidth - e.offsetWidth)) {
            tleft = window.innerWidth - e.offsetWidth
        }
        e.style.setProperty("top", ttop + "px", "important");
        e.style.setProperty("left", tleft + "px", "important");
        e.style.setProperty("bottom", "auto", "important");
        e.style.setProperty("right", "auto", "important")
    }

    function a() {
        if (!e.onclick) {
            if (g) {
                setTimeout(function() {
                    e.onclick = g;
                    g = null
                }, 100)
            }
        }
        document.onmouseup = null;
        document.onmousemove = null
    }
}

function faqbotRGBToHex(a) {
    var b = Number(a).toString(16);
    if (b.length < 2) {
        b = "0" + b
    }
    return b
}

function faqbotFullColorHex(e, d, c) {
    var h = faqbotRGBToHex(e);
    var f = faqbotRGBToHex(d);
    var a = faqbotRGBToHex(c);
    return "#" + h + f + a
}

function faqbotHexToRgb(b) {
    if (b.length == 4) {
        return {
            r: parseInt(b[1] + b[1], 16),
            g: parseInt(b[2] + b[2], 16),
            b: parseInt(b[3] + b[3], 16)
        }
    } else {
        var a = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(b);
        return a ? {
            r: parseInt(a[1], 16),
            g: parseInt(a[2], 16),
            b: parseInt(a[3], 16)
        } : null
    }
}

function faqbotGetCurrentUrl() {
    var a = window.location.protocol + "//" + window.location.host + window.location.pathname.replace(/\/+$/, "");
    return a.toLowerCase()
}

function faqbotOpenChat() {
    var e = "";
    if (typeof faqbotIsRight == "undefined") {
        e = ""
    } else {
        if (faqbotIsRight == "right") {
            e = " faq-bot-right"
        }
    }
    if (faqbotChatType === "zendesk") {
        $zopim.livechat.window.show()
    } else {
        if (faqbotChatType === "crispchat") {
            var d = document.querySelectorAll(".faq-bot-button-right");
            var b;
            $crisp.push(["do", "chat:open"]);
            $crisp.push(["do", "chat:show"]);
            for (b = 0; b < d.length; b++) {
                d[b].style.zIndex = 99997
            }
        } else {
            if (faqbotChatType === "zoho") {
                $zoho.salesiq.floatwindow.visible("show")
            } else {
                if ((faqbotChatType === "tawktonew") || (faqbotChatType === "tawkto")) {
                    Tawk_API.showWidget();
                    Tawk_API.toggle();
                    var c = setInterval(f, 200);

                    function f() {
                        if (Tawk_API.isChatMinimized()) {
                            clearInterval(c);
                            Tawk_API.hideWidget();
                            document.getElementById("faq-bot-button").className = "faq-bot-button" + e
                        }
                    }
                } else {
                    if (faqbotChatType === "freshchat") {
                        if (document.getElementById("fc_frame")) {
                            document.getElementById("fc_frame").style.display = "block";
                            document.getElementById("fc_frame").setAttribute("style", "display:block !important")
                        }
                        window.fcWidget.open()
                    } else {
                        if (faqbotChatType === "kayako") {
                            kayako.show();
                            kayako.maximize()
                        } else {
                            if (faqbotChatType === "drift") {
                                drift.api.openChat()
                            } else {
                                if (faqbotChatType === "gist") {
                                    gist.chat("openNewConversation")
                                } else {
                                    if (faqbotChatType === "olark") {
                                        olark("api.box.show");
                                        olark("api.box.expand")
                                    } else {
                                        if (faqbotChatType === "livechat") {
                                            LC_API.open_chat_window()
                                        } else {
                                            if (faqbotChatType === "facebook") {
                                                if (typeof FB !== "undefined") {
                                                    if (typeof FB.CustomerChat !== "undefined") {
                                                        FB.CustomerChat.show(!0);
                                                        FB.CustomerChat.showDialog();
                                                        FB.Event.subscribe("customerchat.dialogHide", function() {
                                                            FB.CustomerChat.hide();
                                                            FB.CustomerChat.hideDialog();
                                                            document.getElementById("faq-bot-button").className = "faq-bot-button" + e
                                                        })
                                                    }
                                                }
                                            } else {
                                                if (faqbotChatType === "intercom") {
                                                    window.Intercom("show")
                                                } else {
                                                    if (faqbotChatType === "kapture") {
                                                        var a = new MouseEvent("click", {
                                                            view: window,
                                                            bubbles: !0,
                                                            cancelable: !1
                                                        });
                                                        if (document.getElementById("kaptureChatWrapper")) {
                                                            document.getElementById("kaptureChatWrapper").style.display = "block";
                                                            document.getElementById("kapchat-togglebtn").dispatchEvent(a)
                                                        }
                                                        if (document.getElementsByClassName("chatbox-btn close-chatbox-button").length > 0) {
                                                            document.getElementsByClassName("chatbox-btn close-chatbox-button")[0].onclick = function() {
                                                                document.getElementById("kaptureChatWrapper").style.display = "none"
                                                            }
                                                        }
                                                        if (document.getElementsByClassName("chatbox-btn toggle-chatbox-button").length > 0) {
                                                            document.getElementsByClassName("chatbox-btn toggle-chatbox-button")[0].onclick = function() {
                                                                document.getElementById("kaptureChatWrapper").style.display = "none"
                                                            }
                                                        }
                                                        faqbotKaptureChatExecution()
                                                    } else {
                                                        if (faqbotChatType === "chaport") {
                                                            window.chaport.open()
                                                        } else {
                                                            if (faqbotChatType === "fibotalk") {
                                                                fibo.open({
                                                                    name: "messenger",
                                                                    type: "open"
                                                                })
                                                            } else {
                                                                if (faqbotChatType === "purechat") {
                                                                    purechatApi.set("chatbox.visible", !0);
                                                                    purechatApi.set("chatbox.expanded", !0)
                                                                } else {
                                                                    if (faqbotChatType === "rocketchat") {
                                                                        RocketChat(function() {
                                                                            this.showWidget()
                                                                        });
                                                                        RocketChat(function() {
                                                                            this.maximizeWidget()
                                                                        })
                                                                    } else {
                                                                        if (faqbotChatType === "hubspot") {
                                                                            if (typeof window.HubSpotConversations !== "undefined") {
                                                                                if (document.getElementById("hubspot-messages-iframe-container")) {
                                                                                    document.getElementById("hubspot-messages-iframe-container").setAttribute("style", "display:initial !important");
                                                                                    window.HubSpotConversations.widget.close();
                                                                                    setTimeout(function() {
                                                                                        window.HubSpotConversations.on("widgetClosed", function() {
                                                                                            document.getElementById("hubspot-messages-iframe-container").setAttribute("style", "display:none !important");
                                                                                            document.getElementById("faq-bot-button").className = "faq-bot-button" + e
                                                                                        });
                                                                                        window.HubSpotConversations.widget.open()
                                                                                    }, 200)
                                                                                }
                                                                            }
                                                                        }
                                                                    }
                                                                }
                                                            }
                                                        }
                                                    }
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
    }
}

function faqbotKaptureChatExecution() {
    var f = setInterval(j, 1000);
    var e = "";
    if (typeof faqbotIsRight == "undefined") {
        e = ""
    } else {
        if (faqbotIsRight == "right") {
            e = " faq-bot-right"
        }
    }

    function j() {
        if (document.getElementsByClassName("chatbox-btn close-chatbox-button").length > 0) {
            document.getElementsByClassName("chatbox-btn close-chatbox-button")[0].onclick = function() {
                document.getElementById("kaptureChatWrapper").style.display = "none";
                document.getElementById("faq-bot-button").className = "faq-bot-button" + e
            };
            clearInterval(f)
        }
    }
    var a = setInterval(d, 1000);

    function d() {
        if (document.getElementsByClassName("chatbox-btn toggle-chatbox-button").length > 0) {
            document.getElementsByClassName("chatbox-btn toggle-chatbox-button")[0].onclick = function() {
                document.getElementById("kaptureChatWrapper").style.display = "none";
                document.getElementById("faq-bot-button").className = "faq-bot-button" + e
            };
            clearInterval(a)
        }
    }
    var g = setInterval(c, 1000);

    function c() {
        if (document.getElementsByClassName("button button-close-chat").length > 0) {
            document.getElementsByClassName("button button-close-chat")[0].onclick = function() {
                document.getElementById("kaptureChatWrapper").style.display = "none";
                document.getElementById("faq-bot-button").className = "faq-bot-button" + e
            };
            clearInterval(g)
        }
    }
    var h = document.querySelectorAll(".faq-bot-button-right");
    var b;
    for (b = 0; b < h.length; b++) {
        h[b].style.zIndex = 99997
    }
}

function faqbotCloseChat() {
    var c = setInterval(c, 200);
    var b = "";
    if (typeof faqbotIsRight == "undefined") {
        b = ""
    } else {
        if (faqbotIsRight == "right") {
            b = " faq-bot-right"
        }
    }

    function c() {
        if (faqbotChatType === "zendesk") {
            if (typeof $zopim !== "undefined") {
                $zopim.livechat.hideAll();
                $zopim.livechat.window.onHide(d);
                clearInterval(c)
            }
        } else {
            if (faqbotChatType === "crispchat") {
                if (typeof $crisp !== "undefined") {
                    $crisp.push(["do", "chat:hide"]);
                    $crisp.push(["on", "chat:closed", a]);
                    clearInterval(c)
                }
            } else {
                if (faqbotChatType === "zoho") {
                    if (typeof $zoho !== "undefined") {
                        $zoho.salesiq.floatbutton.visible("hide");
                        $zoho.salesiq.floatwindow.minimize(function() {
                            document.getElementById("faq-bot-button").className = "faq-bot-button" + b
                        });
                        clearInterval(c)
                    }
                } else {
                    if ((faqbotChatType === "tawktonew") || (faqbotChatType === "tawkto")) {
                        if (typeof Tawk_API !== "undefined") {
                            Tawk_API.hideWidget();
                            setTimeout(function() {
                                Tawk_API.hideWidget()
                            }, 300);
                            setTimeout(function() {
                                Tawk_API.hideWidget()
                            }, 600);
                            clearInterval(c)
                        }
                    } else {
                        if (faqbotChatType === "freshchat") {
                            if (typeof fcWidget !== "undefined") {
                                window.fcWidget.on("widget:loaded", function() {
                                    for (var h = 0; h <= 1000; h = h + 100) {
                                        setTimeout(function() {
                                            if (document.getElementById("fc_frame")) {
                                                document.getElementById("fc_frame").style.display = "none";
                                                document.getElementById("fc_frame").setAttribute("style", "display:none !important")
                                            }
                                        }, h)
                                    }
                                    fcWidget.hide()
                                });
                                var f = document.createElement("style");
                                f.type = "text/css";
                                f.innerHTML = "#fc_frame.hide, #fc_frame.fc-widget-normal.hide{display:none !important;}.freshdesk_messaging .d-hotline,freshchat-widget{display:none !important;}.fc-widget-normal{z-index:100 !important}.h-open-container{z-index:999999999 !important}";
                                document.getElementsByTagName("body")[0].appendChild(f);
                                for (var e = 0; e <= 2000; e = e + 100) {
                                    setTimeout(function() {
                                        if (document.getElementsByTagName("freshchat-widget").length > 0) {
                                            document.getElementsByTagName("freshchat-widget")[0].remove()
                                        }
                                        fcWidget.hide();
                                        if (document.getElementById("fc_frame")) {
                                            document.getElementById("fc_frame").style.display = "none";
                                            document.getElementById("fc_frame").setAttribute("style", "display:none !important")
                                        }
                                    }, e)
                                }
                                window.fcWidget.on("widget:closed", function() {
                                    if (document.getElementById("fc_frame")) {
                                        document.getElementById("fc_frame").style.display = "none";
                                        document.getElementById("fc_frame").setAttribute("style", "display:none !important")
                                    }
                                    fcWidget.hide();
                                    document.getElementById("faq-bot-button").className = "faq-bot-button" + b
                                });
                                clearInterval(c)
                            }
                        } else {
                            if (faqbotChatType === "kayako") {
                                if (typeof kayako !== "undefined") {
                                    kayako.hide();
                                    kayako.on("chat_window_minimized", function() {
                                        kayako.hide()
                                    });
                                    clearInterval(c)
                                }
                            } else {
                                if (faqbotChatType === "drift") {
                                    if (typeof drift !== "undefined") {
                                        drift.on("ready", function(h) {
                                            h.widget.hide();
                                            drift.on("sidebarClose", function(j) {
                                                if (j.data.widgetVisible) {
                                                    h.widget.hide()
                                                }
                                            })
                                        });
                                        clearInterval(c)
                                    }
                                } else {
                                    if (faqbotChatType === "gist") {
                                        if (typeof gist !== "undefined") {
                                            gist.chat("hide");
                                            for (var e = 200; e <= 4000; e = e + 100) {
                                                setTimeout(function() {
                                                    gist.chat("hide")
                                                }, e)
                                            }
                                            clearInterval(c)
                                        }
                                    } else {
                                        if (faqbotChatType === "olark") {
                                            if (typeof olark !== "undefined") {
                                                olark("api.box.hide");
                                                olark("api.box.onShrink", function(h) {
                                                    olark("api.box.hide")
                                                });
                                                clearInterval(c)
                                            }
                                        } else {
                                            if (faqbotChatType === "livechat") {
                                                if (typeof LC_API !== "undefined") {
                                                    for (var e = 250; e <= 3000; e = e + 250) {
                                                        setTimeout(function() {
                                                            LC_API.hide_chat_window()
                                                        }, e)
                                                    }
                                                    LC_API.hide_chat_window();
                                                    LC_API.on_chat_window_minimized = function() {
                                                        LC_API.hide_chat_window();
                                                        document.getElementById("faq-bot-button").className = "faq-bot-button" + b
                                                    };
                                                    clearInterval(c)
                                                }
                                            } else {
                                                if (faqbotChatType === "facebook") {
                                                    if (typeof FB !== "undefined") {
                                                        if (typeof FB.XFBML !== "undefined") {
                                                            clearInterval(c);
                                                            FB.XFBML.parse(null, function() {
                                                                setTimeout(g, 1000)
                                                            });

                                                            function g() {
                                                                if (typeof FB !== "undefined") {
                                                                    if (typeof FB.CustomerChat !== "undefined") {
                                                                        FB.CustomerChat.hide();
                                                                        setTimeout(function() {
                                                                            FB.CustomerChat.hideDialog()
                                                                        }, 500)
                                                                    }
                                                                }
                                                            }
                                                        }
                                                    }
                                                } else {
                                                    if (faqbotChatType === "intercom") {
                                                        if (typeof window.Intercom !== "undefined") {
                                                            window.Intercom("update", {
                                                                hide_default_launcher: !0
                                                            });
                                                            Intercom("onHide", function() {
                                                                window.Intercom("update", {
                                                                    hide_default_launcher: !0
                                                                });
                                                                document.getElementById("faq-bot-button").className = "faq-bot-button" + b
                                                            });
                                                            clearInterval(c)
                                                        }
                                                    } else {
                                                        if (faqbotChatType === "kapture") {
                                                            if (document.getElementById("kaptureChatWrapper")) {
                                                                document.getElementById("kaptureChatWrapper").style.display = "none";
                                                                clearInterval(c)
                                                            }
                                                        } else {
                                                            if (faqbotChatType === "chaport") {
                                                                if (typeof window.chaport !== "undefined") {
                                                                    window.chaport.hideLauncher();
                                                                    clearInterval(c)
                                                                }
                                                            } else {
                                                                if (faqbotChatType === "fibotalk") {
                                                                    if (document.getElementById("__ft__chatbtn__")) {
                                                                        document.getElementById("__ft__chatbtn__").style.display = "none";
                                                                        window.addEventListener("message", function(h) {
                                                                            if (h.data.event == "chatclose") {
                                                                                if (document.getElementById("__ft__chatbtn__")) {
                                                                                    document.getElementById("__ft__chatbtn__").style.display = "none"
                                                                                }
                                                                                document.getElementById("faq-bot-button").className = "faq-bot-button" + b
                                                                            }
                                                                        });
                                                                        clearInterval(c)
                                                                    }
                                                                } else {
                                                                    if (faqbotChatType === "hubspot") {
                                                                        if (typeof window.HubSpotConversations !== "undefined") {
                                                                            if (document.getElementById("hubspot-messages-iframe-container")) {
                                                                                document.getElementById("hubspot-messages-iframe-container").setAttribute("style", "display:none !important");
                                                                                clearInterval(c)
                                                                            }
                                                                        }
                                                                    } else {
                                                                        if (faqbotChatType === "purechat") {
                                                                            if (typeof purechatApi !== "undefined") {
                                                                                if ((typeof purechatApi.set !== "undefined") && (typeof purechatApi.on !== "undefined")) {
                                                                                    setTimeout(function() {
                                                                                        purechatApi.on("chatbox:collapse", function(h) {
                                                                                            purechatApi.set("chatbox.visible", !1);
                                                                                            document.getElementById("faq-bot-button").className = "faq-bot-button" + b
                                                                                        });
                                                                                        purechatApi.set("chatbox.visible", !1);
                                                                                        clearInterval(c)
                                                                                    }, 400)
                                                                                }
                                                                            }
                                                                        } else {
                                                                            if (faqbotChatType === "rocketchat") {
                                                                                if (typeof RocketChat !== "undefined") {
                                                                                    setTimeout(function() {
                                                                                        RocketChat(function() {
                                                                                            this.hideWidget()
                                                                                        })
                                                                                    }, 400);
                                                                                    RocketChat(function() {
                                                                                        this.onChatMinimized(function() {
                                                                                            if (document.getElementById("rocketchat-iframe")) {
                                                                                                document.getElementById("rocketchat-iframe").style.display = "none"
                                                                                            }
                                                                                        })
                                                                                    });
                                                                                    clearInterval(c)
                                                                                }
                                                                            } else {
                                                                                if ((faqbotChatType === "whatsapp") || (faqbotChatType === "whatsappform")) {
                                                                                    clearInterval(c)
                                                                                } else {
                                                                                    if (faqbotChatType === "false") {
                                                                                        clearInterval(c)
                                                                                    } else {
                                                                                        if (faqbotChatType === "other") {
                                                                                            clearInterval(c)
                                                                                        }
                                                                                    }
                                                                                }
                                                                            }
                                                                        }
                                                                    }
                                                                }
                                                            }
                                                        }
                                                    }
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
    }

    function d() {
        $zopim.livechat.hideAll();
        document.getElementById("faq-bot-button").className = "faq-bot-button" + b
    }

    function a() {
        $crisp.push(["do", "chat:hide"]);
        document.getElementById("faq-bot-button").className = "faq-bot-button" + b
    }
}
if ((typeof faqbotSPAEnabled == "undefined") || (faqbotSPAEnabled == "yes")) {
    var faqbotCurrentUrl = faqbotGetCurrentUrl();
    setInterval(function() {
        var a = faqbotGetCurrentUrl();
        if (faqbotCurrentUrl != a) {
            faqbotCurrentUrl = a;
            if (faqbotJsonCode !== null) {
                if ((typeof faqbotJsonCode.variables.faqprimeEnabled == "undefined") || (faqbotJsonCode.variables.faqprimeEnabled == "yes")) {
                    document.getElementById("faq-bot-container") && "visible" == document.getElementById("faq-bot-container").style.visibility && faqbotStartBot(faqbotSrcURL);
                    faqbotExitIntentRemove();
                    faqbotInitiateExitIntent();
                    faqbotClearTimerIntentPopup();
                    faqbotInitiateTimerIntentPopup();
                    faqbotInitiatePopupLibrary()
                }
            }
            if (faqbotJsonCode !== null) {
                if ((typeof faqbotJsonCode.variables.faqprimeEnabled == "undefined") || (faqbotJsonCode.variables.faqprimeEnabled == "yes")) {
                    if (faqbotJsonCode.variables.HotspotEnabled == "true") {
                        faqbotJsonUrlCode = null;
                        clearInterval(window.faqbotInitiateJsonUrlVariableTimer);
                        window.faqbotInitiateJsonUrlVariableTimer = !1;
                        if (window.faqbotInitiateJsonUrlVariableTimer === !1) {
                            window.faqbotInitiateJsonUrlVariableTimer = setInterval(faqbotInitiateJsonUrlVariable, 1000)
                        }
                    }
                }
                if (faqbotJsonCode.variables.abarEnabled == "yes") {
                    faqbotRemoveId("faqbot-abar-id");
                    faqbotAbarInitiate()
                }
            }
        }
    }, 2000)
}

function faqBotGetJsonUrl(b, a) {
    var c = "https://json.faqprime.com/geturlcode?key=" + b + "&url=" + a;
    var d = new XMLHttpRequest();
    d.onreadystatechange = function() {
        if ((d.readyState === XMLHttpRequest.DONE) || (d.readyState === 4)) {
            if (d.status === 200) {
                faqbotJsonUrlCode = JSON.parse(d.responseText);
                return !0
            } else {
                return !1
            }
        }
    };
    d.open("GET", c, !0);
    d.send()
}

function faqBotStartJsonHotspot(hotspotcode) {
    if (hotspotcode.length > 1) {
        eval(hotspotcode)
    }
}

function faqBotInsertHotspot(e, b, f, h) {
    var d = document.createElement("span");
    d.className = b;
    d.setAttribute("onclick", "faqbotHotStart(" + f + ")");
    d.setAttribute("style", "vertical-align:" + h + ";");
    if (document.querySelector(e)) {
        var g = document.querySelector(e);
        var a = !1;
        for (var c = 0; c < g.childNodes.length; c++) {
            if (g.childNodes[c].className == b) {
                a = !0;
                break
            }
        }
        if (!a) {
            document.querySelector(e).appendChild(d)
        }
    }
}

function faqbotInitiateJsonUrlVariable() {
    if (faqbotJsonUrlCode !== null) {
        clearInterval(window.faqbotInitiateJsonUrlVariableTimer);
        window.faqbotInitiateJsonUrlVariableTimer = !1;
        if (!faqbotJsonUrlCode.error) {
            faqBotStartJsonHotspot(faqbotJsonUrlCode.HotspotCode);
            setTimeout(function() {
                if (faqbotJsonUrlCode !== null) {
                    faqBotStartJsonHotspot(faqbotJsonUrlCode.HotspotCode)
                }
            }, 10000)
        }
    } else {
        faqBotGetJsonUrl(faqbotKey, faqbotGetCurrentUrl())
    }
}

function faqbotGetDomPath(a) {
    var d = [];
    while (a.parentNode) {
        if (a.id) {
            d.unshift("#" + a.id);
            break
        } else {
            if (a == a.ownerDocument.documentElement) {
                d.unshift(a.tagName)
            } else {
                for (var f = 1, b = a; b.previousElementSibling; b = b.previousElementSibling, f++) {}
                d.unshift(a.tagName + ":nth-child(" + f + ")")
            }
            a = a.parentNode
        }
    }
    return d.join(" > ")
}

function foqbotReceiveMessage(a) {
    if (a.data === "StartHotspot" || a.message === "StartHotspot") {
        faqbotIncludeJS("https://myfaqprime.appspot.com/bot/bot-hotspot.js", "faqbot-hotspot-js-id");
        faqbotIncludeCSS("https://myfaqprime.appspot.com/bot/bot-hotspot.css", "faqbot-hotspot-css-id");
        if (document.getElementById("faqbot-hotspot-js-id") && document.getElementById("faqbot-hotspot-js-id")) {
            if (typeof faqbotStartHotspotInjection == "function") {
                faqbotInsertHotspotingStartEnabler()
            } else {
                setTimeout(function() {
                    foqbotReceiveMessage(a)
                }, 200)
            }
        } else {
            setTimeout(function() {
                foqbotReceiveMessage(a)
            }, 200)
        }
    }
    if (a.data === "FinishHotspot" || a.message === "FinishHotspot") {
        a.source.postMessage("faqprime-" + window.getFaqprimeHotspotCode, "*")
    }
    if (a.data === "StartOnboarding" || a.message === "StartOnboarding") {
        faqbotIncludeJS("https://myfaqprime.appspot.com/bot/bot-onboarding.js", "faqbot-onboarding-js-id");
        faqbotIncludeCSS("https://myfaqprime.appspot.com/bot/bot-onboarding.css", "faqbot-onboarding-css-id");
        if (document.getElementById("faqbot-onboarding-js-id") && document.getElementById("faqbot-onboarding-css-id")) {
            if (typeof faqbotStartOnboardingInjection == "function") {
                faqbotStartOnboardingInjection()
            } else {
                setTimeout(function() {
                    foqbotReceiveMessage(a)
                }, 200)
            }
        } else {
            setTimeout(function() {
                foqbotReceiveMessage(a)
            }, 200)
        }
    }
    if (a.data === "FinishOnboarding" || a.message === "FinishOnboarding") {
        a.source.postMessage("faqprime-" + window.getFaqprimeOnboardingCode, "*")
    }
    if (a.data === "CheckOnboardingReady" || a.message === "CheckOnboardingReady") {
        a.source.postMessage("faqprime-OnboardingReady", "*")
    }
    if (a.data === "CheckHotspotReady" || a.message === "CheckHotspotReady") {
        a.source.postMessage("faqprime-HotspotReady", "*")
    }
    if ((typeof a.data) === "string") {
        if (a.data.includes("faqprime-internalevent-question-")) {
            faqbotInitiateInternalEvent(faqbotEventType.FAQBOT_QUESTION_CLICK, a.data.replace("faqprime-internalevent-question-", ""));
            faqbotUpdateAnalytics(faqbotProductType.FAQBOT_PRODUCT_HELPBOT, faqbotEvType.FAQBOT_HELPBOT_QCLICK, "qid", a.data.replace("faqprime-internalevent-question-", ""))
        }
        if (a.data.includes("faqprime-internalevent-notify-question-")) {
            faqbotUpdateAnalytics(faqbotProductType.FAQBOT_PRODUCT_ANNOUNCEMENT, faqbotEvType.FAQBOT_ANNOUNCEMENT_QCLICK, "qid", a.data.replace("faqprime-internalevent-notify-question-", ""))
        }
        if (a.data.includes("faqprime-internalevent-expand")) {
            faqbotExpandBot();
            faqbotUpdateAnalytics(faqbotProductType.FAQBOT_PRODUCT_HELPBOT, faqbotEvType.FAQBOT_HELPBOT_EXPAND, "null", "")
        }
        if (a.data.includes("faqprime-internalevent-collapse")) {
            faqbotCollapseBot()
        }
        if (a.data.includes("faqprime-internalevent-popout")) {
            faqbotUpdateAnalytics(faqbotProductType.FAQBOT_PRODUCT_HELPBOT, faqbotEvType.FAQBOT_HELPBOT_POPOUT, "null", "")
        }
        if (a.data.includes("faqprime-internalevent-upvote-")) {
            faqbotUpdateAnalytics(faqbotProductType.FAQBOT_PRODUCT_HELPBOT, faqbotEvType.FAQBOT_HELPBOT_UPVOTE, "qid", a.data.replace("faqprime-internalevent-upvote-", ""))
        }
        if (a.data.includes("faqprime-internalevent-downvote-")) {
            faqbotUpdateAnalytics(faqbotProductType.FAQBOT_PRODUCT_HELPBOT, faqbotEvType.FAQBOT_HELPBOT_DOWNVOTE, "qid", a.data.replace("faqprime-internalevent-downvote-", ""))
        }
        if (a.data.includes("faqprime-internalevent-back")) {
            faqbotUpdateAnalytics(faqbotProductType.FAQBOT_PRODUCT_HELPBOT, faqbotEvType.FAQBOT_HELPBOT_BACK, "null", "")
        }
        if (a.data.includes("faqprime-internalevent-search-")) {
            faqbotUpdateAnalytics(faqbotProductType.FAQBOT_PRODUCT_HELPBOT, faqbotEvType.FAQBOT_HELPBOT_SEARCH, "search_text", a.data.replace("faqprime-internalevent-search-", ""))
        }
        if (a.data.includes("faqprime-internalevent-complete-search-")) {
            faqbotUpdateAnalytics(faqbotProductType.FAQBOT_PRODUCT_HELPBOT, faqbotEvType.FAQBOT_HELPBOT_SEARCH_COMPLETE, "search_text", a.data.replace("faqprime-internalevent-complete-search-", ""))
        }
        if (a.data.includes("faqprime-internalevent-start-chat")) {
            faqbotStartChat()
        }
    }
}

function faqbotElementInViewport(b) {
    var a = b.getBoundingClientRect();
    if (a.top >= 0 && a.bottom <= window.innerHeight) {
        return !0
    } else {
        return !1
    }
}

function faqbotIsFixedPosition(a) {
    while (a && a.nodeName.toLowerCase() !== "body") {
        if (window.getComputedStyle(a).getPropertyValue("position").toLowerCase() === "fixed") {
            return !0
        }
        a = a.parentNode
    }
    return !1
}

function faqbotStartHotspotingMode() {
    faqbotIncludeJS("https://myfaqprime.appspot.com/bot/bot-hotspot.js", "faqbot-hotspot-js-id");
    faqbotIncludeCSS("https://myfaqprime.appspot.com/bot/bot-hotspot.css", "faqbot-hotspot-css-id");
    if (document.getElementById("faqbot-hotspot-js-id") && document.getElementById("faqbot-hotspot-js-id")) {
        if (typeof faqbotStartHotspotInjection == "function") {
            faqbotInsertHotspotingStartEnabler()
        } else {
            setTimeout(function() {
                faqbotStartHotspotingMode()
            }, 200)
        }
    } else {
        setTimeout(function() {
            faqbotStartHotspotingMode()
        }, 200)
    }
}

function faqbotStartOnboardingMode() {
    faqbotIncludeJS("https://myfaqprime.appspot.com/bot/bot-onboarding.js", "faqbot-onboarding-js-id");
    faqbotIncludeCSS("https://myfaqprime.appspot.com/bot/bot-onboarding.css", "faqbot-onboarding-css-id");
    if (document.getElementById("faqbot-onboarding-js-id") && document.getElementById("faqbot-onboarding-css-id")) {
        if (typeof faqbotStartOnboardingInjection == "function") {
            faqbotInsertOnboardingStartEnabler()
        } else {
            setTimeout(function() {
                faqbotStartOnboardingMode()
            }, 200)
        }
    } else {
        setTimeout(function() {
            faqbotStartOnboardingMode()
        }, 200)
    }
}

function faqbotStartOnboarding(a) {
    faqbotIncludeJS("https://myfaqprime.appspot.com/bot/bot-onboarding.js", "faqbot-onboarding-js-id");
    faqbotIncludeCSS("https://myfaqprime.appspot.com/bot/bot-onboarding.css", "faqbot-onboarding-css-id");
    if (document.getElementById("faqbot-onboarding-js-id") && document.getElementById("faqbot-onboarding-css-id")) {
        if (typeof faqbotOnboardingLoaded == "function") {
            a = typeof a === "undefined" ? 1 : a;
            if (window.faqbotInitiateJsonOnboardingUrlVariableTimer !== "undefined") {
                clearInterval(window.faqbotInitiateJsonOnboardingUrlVariableTimer)
            }
            if (faqbotJsonOnboardingUrlCode !== null) {
                faqbotJsonOnboardingUrlCode = null
            }
            window.faqbotInitiateJsonOnboardingUrlVariableTimer = setInterval(faqbotInitiateJsonOnboardingUrlVariable, 200, a)
        } else {
            setTimeout(function() {
                faqbotStartOnboarding(a)
            }, 200)
        }
    } else {
        setTimeout(function() {
            faqbotStartOnboarding(a)
        }, 200)
    }
}

function faqbotAddOverlay() {
    if (!document.getElementById("faqbot-overlay")) {
        var a = document.getElementsByTagName("body");
        var b = document.createElement("div");
        b.id = "faqbot-overlay";
        b.className = "faqbot-overlay";
        b.style = "position:fixed;top:0;left:0;height:200%;width:100%;background-color:#000;opacity:.35;z-index:999;";
        a[0].appendChild(b)
    }
}

function faqbotRemoveOverlay() {
    if (document.getElementById("faqbot-overlay")) {
        document.getElementById("faqbot-overlay").remove()
    }
    return !0
}

function faqbotIp2Int(a) {
    return a.split(".").reduce(function(c, b) {
        return (c << 8) + parseInt(b, 10)
    }, 0) >>> 0
}

function faqbotGetRandom(b, a) {
    return Math.floor(Math.random() * (a - b + 1)) + b
}

function faqbotGetWhatsappNumber(b, d) {
    var c = b.split(",");
    var a;
    d = typeof d === "undefined" ? null : d;
    if (c.length > 1) {
        if (d === null) {
            a = faqbotGetRandom(0, (c.length - 1))
        } else {
            a = faqbotIp2Int(d) % c.length
        }
        return c[a].trim()
    } else {
        return b.trim()
    }
}
var faqbotJsonTrainingCode = null;

function faqbotStartTraining(a) {
    faqbotIncludeJS("https://myfaqprime.appspot.com/bot/bot-training.js", "faqbot-training-js-id");
    faqbotIncludeCSS("https://myfaqprime.appspot.com/bot/bot-training.css", "faqbot-training-css-id");
    if (document.getElementById("faqbot-training-js-id") && document.getElementById("faqbot-training-css-id")) {
        if (typeof faqbotTrainingLoaded == "function") {
            a = typeof a === "undefined" ? 1 : a;
            if (window.faqbotInitiateJsonTrainingVariableTimer !== "undefined") {
                clearInterval(window.faqbotInitiateJsonTrainingVariableTimer)
            }
            if (faqbotJsonTrainingCode !== null) {
                faqbotJsonTrainingCode = null
            }
            window.faqbotInitiateJsonTrainingVariableTimer = setInterval(faqbotInitiateJsonTrainingVariable, 200, a)
        } else {
            setTimeout(function() {
                faqbotStartTraining(a)
            }, 200)
        }
    } else {
        setTimeout(function() {
            faqbotStartTraining(a)
        }, 200)
    }
}

function faqbotRemoveTeaserCallout() {
    if (document.getElementById("faqbot-teaser-callout-container")) {
        document.getElementById("faqbot-teaser-callout-container").remove()
    }
}

function faqbotAddTeaserCallout(b) {
    var c = document.createElement("div");
    var a = "";
    c.className = "faqbot-teaser-callout-container";
    c.id = "faqbot-teaser-callout-container";
    a += '<div class="faqbot-teaser-callout-cross-container"><div class="faqbot-teaser-callout-cross" onclick=\'faqbotRemoveTeaserCallout();\'>x</div></div>';
    a += "<div class=\"faqbot-teaser-callout-text\" onclick='faqbotStartBot(faqbotSrcURL);faqbotRemoveTeaserCallout();'>" + b + "</div>";
    a += "<j></j>";
    c.innerHTML = a;
    document.getElementById("faq-bot-codestart-id").appendChild(c);
    document.getElementById("faqbot-teaser-callout-container").style.bottom = (window.innerHeight - document.getElementById("faq-bot-button").getBoundingClientRect().top - (document.getElementById("faq-bot-button").getBoundingClientRect().height / 2) - 20) + "px";
    document.getElementById("faqbot-teaser-callout-container").style.right = (window.outerWidth - document.getElementById("faq-bot-button").getBoundingClientRect().right + document.getElementById("faq-bot-button").getBoundingClientRect().width + 10) + "px"
}

function faqbotNullFunc(a) {
    return !0
}

function faqbotIncStats(c) {
    if (typeof faqbotKey !== "undefined") {
        var b;
        var a;
        stoken = faqbotJsonCode.variables.stoken;
        a = "https://json.faqprime.com/incstats?";
        a += "key=" + faqbotKey + "&";
        a += "stoken=" + stoken + "&";
        a += "stype=" + c;
        faqbotGetJsonResult(a, faqbotNullFunc);
        return !0
    }
}

function faqbotGetJsonResult(a, c) {
    var b = new XMLHttpRequest();
    b.onreadystatechange = function() {
        if ((b.readyState === XMLHttpRequest.DONE) || (b.readyState === 4)) {
            if (b.status === 200) {
                var d = JSON.parse(b.responseText);
                c(d);
                return !0
            } else {
                return !1
            }
        }
    };
    b.open("GET", a, !0);
    b.send()
}

function faqbotGetLanguage() {
    return "EN"
}

function faqbotLangConvert(d) {
    var c = faqbotGetLanguage();
    var b = [];
    if (c == "EN") {
        return d
    } else {
        for (var a = 0; a < b.length; a++) {
            if (b[a][0] == d) {
                switch (c) {
                    default: return d;
                    break
                }
            }
        }
    }
    return d
}
var faqbotExpandState = {
    estate: !1,
    iframeheight: "",
    iframemaxheight: "",
    pminhight: ""
};

function faqbotExpandBot() {
    var d = document.getElementById("faq-bot-container");
    var c = document.getElementById("faq-bot-iframe");
    if (d) {
        d.style.maxWidth = "644px"
    }
    if (c) {
        faqbotExpandState.iframeheight = c.style.height;
        faqbotExpandState.iframemaxheight = c.style.maxHeight;
        faqbotExpandState.pminhight = c.parentElement.style.minHeight;
        c.style.maxWidth = "644px";
        c.style.height = "calc(80vh - 60px)";
        c.style.maxHeight = "calc(80vh - 60px)";
        c.parentElement.style.minHeight = "calc(80vh - 60px)"
    }
    var f = document.getElementsByClassName("faq-bot-bottom-banner");
    for (var e = 0; e < f.length; e++) {
        f[e].style.maxWidth = "644px";
        f[e].style.display = "none"
    }
    faqbotAddClassToId("faq-bot-container", "faq-bot-expand");
    faqbotAddClassToId("faq-bot-iframe", "faq-bot-expand");
    faqbotAddClassToId("faq-bot-bottom-banner", "faq-bot-expand");
    faqbotExpandState.estate = !0
}

function faqbotCollapseBot() {
    if (faqbotExpandState.estate) {
        var d = document.getElementById("faq-bot-container");
        var c = document.getElementById("faq-bot-iframe");
        if (d) {
            d.style.removeProperty("max-width")
        }
        if (c) {
            c.style.removeProperty("max-width");
            if (faqbotExpandState.iframeheight.length > 0) {
                c.style.height = faqbotExpandState.iframeheight;
                faqbotExpandState.iframeheight = ""
            } else {
                c.style.removeProperty("height")
            }
            if (faqbotExpandState.iframemaxheight.length > 0) {
                c.style.maxHeight = faqbotExpandState.iframemaxheight;
                faqbotExpandState.iframemaxheight = ""
            } else {
                c.style.removeProperty("max-height")
            }
            if (faqbotExpandState.pminhight.length > 0) {
                c.parentElement.style.minHeight = faqbotExpandState.pminhight;
                faqbotExpandState.pminhight = ""
            } else {
                c.parentElement.style.removeProperty("min-height")
            }
        }
        var f = document.getElementsByClassName("faq-bot-bottom-banner");
        for (var e = 0; e < f.length; e++) {
            f[e].style.removeProperty("max-width");
            f[e].style.removeProperty("display")
        }
        faqbotRemoveClassToId("faq-bot-container", "faq-bot-expand");
        faqbotRemoveClassToId("faq-bot-iframe", "faq-bot-expand");
        faqbotRemoveClassToId("faq-bot-bottom-banner", "faq-bot-expand");
        faqbotExpandState.estate = !1;
        faqbotUpdateAnalytics(faqbotProductType.FAQBOT_PRODUCT_HELPBOT, faqbotEvType.FAQBOT_HELPBOT_COLLAPSE, "null", "")
    }
}

function faqbotEncodeHtml(b) {
    var a = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    };
    return b.replace(/[&<>"']/g, function(c) {
        return a[c]
    })
}

function faqbotDecodeHtml(b) {
    var a = {
        "&amp;": "&",
        "&lt;": "<",
        "&gt;": ">",
        "&quot;": '"',
        "&#039;": "'"
    };
    return b.replace(/&amp;|&lt;|&gt;|&quot;|&#039;/g, function(c) {
        return a[c]
    })
}

function faqbotAnnouncementStart(a) {
    faqbotIncludeJS("https://myfaqprime.appspot.com/bot/bot-announcement.js", "faqbot-announcement-js-id");
    faqbotIncludeCSS("https://myfaqprime.appspot.com/bot/bot-announcement.css", "faqbot-announcement-css-id");
    if (document.getElementById("faqbot-announcement-js-id") && document.getElementById("faqbot-announcement-css-id")) {
        if (typeof faqbotAnnouncementLoad == "function") {
            var b = "https://json.faqprime.com/getmetadata?key=" + faqbotKey + "&title=announcementtemplate&content=" + a;
            faqbotGetJsonResult(b, faqbotGetAnnouncementTemplate)
        } else {
            setTimeout(function() {
                faqbotAnnouncementStart(a)
            }, 200)
        }
    } else {
        setTimeout(function() {
            faqbotAnnouncementStart(a)
        }, 200)
    }
}
var faqbotUserContext = null;

function faqbotSetUserContext(a) {
    if (typeof faqbotKey !== "undefined") {
        window.sessionStorage.setItem("faqprime_uc_" + faqbotKey, JSON.stringify(a));
        faqbotUserContext = a
    }
}

function faqbotGetUserContext() {
    if (faqbotUserContext) {
        return faqbotUserContext
    } else {
        if (typeof faqbotKey !== "undefined") {
            var a = JSON.parse(window.sessionStorage.getItem("faqprime_uc_" + faqbotKey));
            if (a) {
                faqbotUserContext = a;
                return a
            }
        }
        return null
    }
}

function faqbotDelUserContext() {
    faqbotUserContext = null;
    if (typeof faqbotKey !== "undefined") {
        window.sessionStorage.removeItem("faqprime_uc_" + faqbotKey)
    }
}

function faqbotGetCurrentTime() {
    var a = new Date();
    return a.toUTCString()
}

function faqbotUpdateAnalytics(a, b, d, c) {
    if (typeof faqbotEventAnalyticsUpdate == "function") {
        faqbotEventAnalyticsUpdate({
            uc: faqbotGetUserContext(),
            datetime: faqbotGetCurrentTime(),
            url: faqbotGetCurrentUrl(),
            product: a,
            event: b,
            payloadtype: d,
            payload: c
        })
    }
    return !0
}

function faqbotStart() {
    if (typeof faqbotSrcURL !== "undefined") {
        faqbotStartBot(faqbotSrcURL);
        faqbotUpdateAnalytics(faqbotProductType.FAQBOT_PRODUCT_HELPBOT, faqbotEvType.FAQBOT_HELPBOT_START, "null", "")
    }
}

function faqbotStartChat() {
    document.getElementById("faq-bot-bottom-livechat-container") && document.getElementById("faq-bot-bottom-livechat-container").click()
}

function faqbotGetSegments() {
    var a, c = "all",
        d = [];
    if (typeof faqbotGetUserSegment == "function") {
        c = faqbotGetUserSegment()
    }
    switch (typeof c) {
        case "string":
            a = c.trim().toLowerCase();
            break;
        case "object":
            for (var b = 0; b < c.length; b++) {
                d[b] = c[b].trim().toLowerCase()
            }
            a = Object.values(d).join(",");
            break
    }
    return a
}

function faqbotCheckUserSegment(d) {
    var b = d.split(",");
    var e = "all";
    if (typeof faqbotGetUserSegment == "function") {
        e = faqbotGetUserSegment()
    }
    for (var c = 0; c < b.length; c++) {
        if (b[c].trim().length > 0) {
            if (b[c].trim().toLowerCase() == "all") {
                return !0
            }
            switch (typeof e) {
                case "string":
                    if (e.trim().toLowerCase() == b[c].trim().toLowerCase()) {
                        return !0
                    }
                    break;
                case "object":
                    for (var a = 0; a < e.length; a++) {
                        if (e[a].trim().toLowerCase() == b[c].trim().toLowerCase()) {
                            return !0
                        }
                    }
                    break
            }
        }
    }
    return !1
}

function faqbotAppendElToId(b, a) {
    if (document.getElementById(b)) {
        document.getElementById(b).appendChild(a)
    }
}

function faqbotAppendElToSel(b, a) {
    if (document.querySelector(b)) {
        document.querySelector(b).appendChild(a)
    }
}

function faqbotAddClassToId(c, a) {
    var b = document.getElementById(c);
    if (b) {
        b.classList.add(a)
    }
}

function faqbotRemoveClassToId(c, a) {
    var b = document.getElementById(c);
    if (b) {
        b.classList.remove(a)
    }
}

function faqbotGetUrlVars() {
    var b = {};
    var a = window.location.href.replace(/[?&]+([^=&]+)=([^&]*)/gi, function(c, d, e) {
        b[d] = e
    });
    return b
}

function faqbotGetUrlParam(c, b) {
    var a = b;
    if (window.location.href.indexOf(c) > -1) {
        a = faqbotGetUrlVars()[c]
    }
    return a
}