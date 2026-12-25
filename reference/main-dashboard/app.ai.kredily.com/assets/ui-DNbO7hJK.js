import {
    i as e
} from "./chunk-aKtaBQYM.js";
import {
    t
} from "./react-DxZHKUKd.js";
import {
    t as n
} from "./jsx-runtime-BqYSgJeI.js";
import {
    t as r
} from "./react-dom-rMUovVdx.js";
import {
    _ as i,
    c as a,
    h as o,
    i as s,
    l as c,
    n as l,
    o as u,
    p as d,
    r as f,
    t as p,
    u as m,
    v as h
} from "./dist-DjueOovs.js";
import {
    i as g,
    r as _
} from "./Toast-3fL0CG5X.js";
import {
    t as v
} from "./createLucideIcon-BEDrRoWd.js";
import {
    t as y
} from "./check-C-6R51ME.js";
import {
    t as b
} from "./chevron-right-DIza4mfl.js";
import {
    t as x
} from "./cn-BtRqtsxU.js";
import "./ConfirmDialog-DgihC2Up.js";
import {
    c as S,
    d as C,
    f as w,
    l as T,
    u as E
} from "./dist-CyobRlBJ2.js";
import {
    n as D
} from "./Modal-C3p2NS52.js";
var O = v(`chevron-down`, [
        [`path`, {
            d: `m6 9 6 6 6-6`,
            key: `qrunsl`
        }]
    ]),
    k = v(`chevron-left`, [
        [`path`, {
            d: `m15 18-6-6 6-6`,
            key: `1wnfg3`
        }]
    ]),
    A = e(t(), 1),
    j = !1;

function M() {
    let [e, t] = A.useState(j);
    return A.useEffect(() => {
        j || (j = !0, t(!0))
    }, []), e
}
var N = A.useSyncExternalStore;

function P() {
    return () => {}
}

function ee() {
    return N(P, () => !0, () => !1)
}
var F = typeof N == `function` ? ee : M,
    I = n(),
    L = `Avatar`,
    [R, z] = o(L),
    [B, V] = R(L),
    H = A.forwardRef((e, t) => {
        let {
            __scopeAvatar: n,
            ...r
        } = e, [i, a] = A.useState(`idle`);
        return (0, I.jsx)(B, {
            scope: n,
            imageLoadingStatus: i,
            onImageLoadingStatusChange: a,
            children: (0, I.jsx)(m.span, { ...r,
                ref: t
            })
        })
    });
H.displayName = L;
var U = `AvatarImage`,
    W = A.forwardRef((e, t) => {
        let {
            __scopeAvatar: n,
            src: r,
            onLoadingStatusChange: i = () => {},
            ...a
        } = e, o = V(U, n), l = ne(r, a), u = c(e => {
            i(e), o.onImageLoadingStatusChange(e)
        });
        return s(() => {
            l !== `idle` && u(l)
        }, [l, u]), l === `loaded` ? (0, I.jsx)(m.img, { ...a,
            ref: t,
            src: r
        }) : null
    });
W.displayName = U;
var te = `AvatarFallback`,
    G = A.forwardRef((e, t) => {
        let {
            __scopeAvatar: n,
            delayMs: r,
            ...i
        } = e, a = V(te, n), [o, s] = A.useState(r === void 0);
        return A.useEffect(() => {
            if (r !== void 0) {
                let e = window.setTimeout(() => s(!0), r);
                return () => window.clearTimeout(e)
            }
        }, [r]), o && a.imageLoadingStatus !== `loaded` ? (0, I.jsx)(m.span, { ...i,
            ref: t
        }) : null
    });
G.displayName = te;

function K(e, t) {
    return e ? t ? (e.src !== t && (e.src = t), e.complete && e.naturalWidth > 0 ? `loaded` : `loading`) : `error` : `idle`
}

function ne(e, {
    referrerPolicy: t,
    crossOrigin: n
}) {
    let r = F(),
        i = A.useRef(null),
        a = r ? (i.current || = new window.Image, i.current) : null,
        [o, c] = A.useState(() => K(a, e));
    return s(() => {
        c(K(a, e))
    }, [a, e]), s(() => {
        let e = e => () => {
            c(e)
        };
        if (!a) return;
        let r = e(`loaded`),
            i = e(`error`);
        return a.addEventListener(`load`, r), a.addEventListener(`error`, i), t && (a.referrerPolicy = t), typeof n == `string` && (a.crossOrigin = n), () => {
            a.removeEventListener(`load`, r), a.removeEventListener(`error`, i)
        }
    }, [a, n, t]), o
}
var re = H,
    ie = W,
    ae = G,
    oe = {
        sm: `w-6  h-6  text-[10px]`,
        md: `w-8  h-8  text-xs`,
        lg: `w-10 h-10 text-sm`,
        xl: `w-14 h-14 text-base`
    },
    se = [`from-[#5b5bff] to-[#8a4dff]`, `from-[#0ea5e9] to-[#2563eb]`, `from-[#16a34a] to-[#059669]`, `from-[#f59e0b] to-[#d97706]`, `from-[#ec4899] to-[#db2777]`, `from-[#8b5cf6] to-[#7c3aed]`, `from-[#14b8a6] to-[#0d9488]`];

function ce(e) {
    let t = e.trim().split(/\s+/);
    return t.length === 1 ? t[0].slice(0, 2).toUpperCase() : (t[0][0] + t[t.length - 1][0]).toUpperCase()
}

function le({
    src: e,
    name: t,
    colorIndex: n = 0,
    size: r = `md`,
    className: i
}) {
    let a = se[Math.abs(n) % 7];
    return (0, I.jsxs)(re, {
        className: x(`relative flex shrink-0 overflow-hidden rounded-full font-bold text-white select-none`, oe[r], i),
        children: [(0, I.jsx)(ie, {
            src: e,
            alt: t,
            className: `w-full h-full object-cover`
        }), (0, I.jsx)(ae, {
            className: x(`flex items-center justify-center w-full h-full bg-gradient-to-br`, a),
            delayMs: 0,
            children: ce(t)
        })]
    })
}
var ue = e(r(), 1);

function de(e, t, n) {
    let r = Array(e);
    return new Proxy(r, {
        get(r, i, a) {
            if (typeof i == `string`) {
                let a = i.charCodeAt(0);
                if (a >= 48 && a <= 57) {
                    let a = +i;
                    if (Number.isInteger(a) && a >= 0 && a < e) {
                        let e = r[a];
                        if (!e) {
                            let i = t[a * 2];
                            e = r[a] = {
                                index: a,
                                key: n(a),
                                start: i,
                                size: t[a * 2 + 1],
                                end: i + t[a * 2 + 1],
                                lane: 0
                            }
                        }
                        return e
                    }
                }
                if (i === `length`) return e
            }
            return Reflect.get(r, i, a)
        }
    })
}

function fe(e, t, n) {
    let r = n.initialDeps ? ? [],
        i, a = !0;

    function o() {
        let o = e();
        return o.length !== r.length || o.some((e, t) => r[t] !== e) ? (r = o, i = t(...o), n ? .onChange && !(a && n.skipInitialOnChange) && n.onChange(i), a = !1, i) : i
    }
    return o.updateDeps = e => {
        r = e
    }, o
}

function pe(e, t) {
    if (e === void 0) throw Error(`Unexpected undefined${t?`: ${t}`:``}`);
    return e
}
var me = (e, t) => Math.abs(e - t) < 1.01,
    he = (e, t, n) => {
        let r;
        return function(...i) {
            e.clearTimeout(r), r = e.setTimeout(() => t.apply(this, i), n)
        }
    },
    ge, _e = () => {
        if (ge !== void 0) return ge;
        if (typeof navigator > `u`) return ge = !1;
        if (/iP(hone|od|ad)/.test(navigator.userAgent)) return ge = !0;
        let e = navigator.maxTouchPoints;
        return ge = navigator.platform === `MacIntel` && e !== void 0 && e > 0
    },
    ve = e => {
        let {
            offsetWidth: t,
            offsetHeight: n
        } = e;
        return {
            width: t,
            height: n
        }
    },
    ye = e => e,
    be = e => {
        let t = Math.max(e.startIndex - e.overscan, 0),
            n = Math.min(e.endIndex + e.overscan, e.count - 1) - t + 1,
            r = Array(n);
        for (let e = 0; e < n; e++) r[e] = t + e;
        return r
    },
    xe = (e, t) => {
        let n = e.scrollElement;
        if (!n) return;
        let r = e.targetWindow;
        if (!r) return;
        let i = e => {
            let {
                width: n,
                height: r
            } = e;
            t({
                width: Math.round(n),
                height: Math.round(r)
            })
        };
        if (i(ve(n)), !r.ResizeObserver) return () => {};
        let a = new r.ResizeObserver(t => {
            let r = () => {
                let e = t[0];
                if (e ? .borderBoxSize) {
                    let t = e.borderBoxSize[0];
                    if (t) {
                        i({
                            width: t.inlineSize,
                            height: t.blockSize
                        });
                        return
                    }
                }
                i(ve(n))
            };
            e.options.useAnimationFrameWithResizeObserver ? requestAnimationFrame(r) : r()
        });
        return a.observe(n, {
            box: `border-box`
        }), () => {
            a.unobserve(n)
        }
    },
    Se = {
        passive: !0
    },
    Ce = typeof window > `u` ? !0 : `onscrollend` in window,
    we = (e, t, n) => {
        let r = e.scrollElement;
        if (!r) return;
        let i = e.targetWindow;
        if (!i) return;
        let a = e.options.useScrollendEvent && Ce,
            o = 0,
            s = a ? null : he(i, () => t(o, !1), e.options.isScrollingResetDelay),
            c = e => () => {
                o = n(r), s ? .(), t(o, e)
            },
            l = c(!0),
            u = c(!1);
        return r.addEventListener(`scroll`, l, Se), a && r.addEventListener(`scrollend`, u, Se), () => {
            r.removeEventListener(`scroll`, l), a && r.removeEventListener(`scrollend`, u)
        }
    },
    Te = (e, t) => we(e, t, t => {
        let {
            horizontal: n,
            isRtl: r
        } = e.options;
        return n ? t.scrollLeft * (r && -1 || 1) : t.scrollTop
    }),
    Ee = (e, t, n) => {
        if (n.options.useCachedMeasurements) {
            let t = n.indexFromElement(e),
                r = n.options.getItemKey(t);
            return n.itemSizeCache.get(r) ? ? n.options.estimateSize(t)
        }
        if (t ? .borderBoxSize) {
            let e = t.borderBoxSize[0];
            if (e) return Math.round(e[n.options.horizontal ? `inlineSize` : `blockSize`])
        }
        if (!t) {
            let t = n.indexFromElement(e),
                r = n.options.getItemKey(t),
                i = n.itemSizeCache.get(r);
            if (i !== void 0) return i
        }
        return e[n.options.horizontal ? `offsetWidth` : `offsetHeight`]
    },
    De = (e, {
        adjustments: t = 0,
        behavior: n
    }, r) => {
        var i, a;
        (a = (i = r.scrollElement) ? .scrollTo) == null || a.call(i, {
            [r.options.horizontal ? `left` : `top`]: e + t,
            behavior: n
        })
    },
    Oe = class {
        constructor(e) {
            this.unsubs = [], this.scrollElement = null, this.targetWindow = null, this.isScrolling = !1, this.scrollState = null, this.measurementsCache = [], this._flatMeasurements = null, this.itemSizeCache = new Map, this.itemSizeCacheVersion = 0, this.laneAssignments = new Map, this.pendingMin = null, this.prevLanes = void 0, this.lanesChangedFlag = !1, this.lanesSettling = !1, this.pendingScrollAnchor = null, this.scrollRect = null, this.scrollOffset = null, this.scrollDirection = null, this.scrollAdjustments = 0, this._iosDeferredAdjustment = 0, this._iosTouching = !1, this._iosJustTouchEnded = !1, this._iosTouchEndTimerId = null, this._intendedScrollOffset = null, this.elementsCache = new Map, this.now = () => {
                var e;
                return ((e = this.targetWindow ? .performance) ? .now) ? .call(e) ? ? Date.now()
            }, this.observer = (() => {
                let e = null,
                    t = () => e || (!this.targetWindow || !this.targetWindow.ResizeObserver ? null : e = new this.targetWindow.ResizeObserver(e => {
                        e.forEach(e => {
                            let t = () => {
                                let t = e.target,
                                    n = this.indexFromElement(t);
                                if (!t.isConnected) {
                                    this.observer.unobserve(t);
                                    for (let [e, n] of this.elementsCache)
                                        if (n === t) {
                                            this.elementsCache.delete(e);
                                            break
                                        }
                                    return
                                }
                                this.shouldMeasureDuringScroll(n) && this.resizeItem(n, this.options.measureElement(t, e, this))
                            };
                            this.options.useAnimationFrameWithResizeObserver ? requestAnimationFrame(t) : t()
                        })
                    }));
                return {
                    disconnect: () => {
                        var n;
                        (n = t()) == null || n.disconnect(), e = null
                    },
                    observe: e => t() ? .observe(e, {
                        box: `border-box`
                    }),
                    unobserve: e => t() ? .unobserve(e)
                }
            })(), this.range = null, this.setOptions = e => {
                let t = {
                    debug: !1,
                    initialOffset: 0,
                    overscan: 1,
                    paddingStart: 0,
                    paddingEnd: 0,
                    scrollPaddingStart: 0,
                    scrollPaddingEnd: 0,
                    horizontal: !1,
                    getItemKey: ye,
                    rangeExtractor: be,
                    onChange: () => {},
                    measureElement: Ee,
                    initialRect: {
                        width: 0,
                        height: 0
                    },
                    scrollMargin: 0,
                    gap: 0,
                    indexAttribute: `data-index`,
                    initialMeasurementsCache: [],
                    lanes: 1,
                    anchorTo: `start`,
                    followOnAppend: !1,
                    scrollEndThreshold: 1,
                    isScrollingResetDelay: 150,
                    enabled: !0,
                    isRtl: !1,
                    useScrollendEvent: !1,
                    useAnimationFrameWithResizeObserver: !1,
                    laneAssignmentMode: `estimate`,
                    useCachedMeasurements: !1
                };
                for (let n in e) {
                    let r = e[n];
                    r !== void 0 && (t[n] = r)
                }
                let n = this.options,
                    r = null,
                    i = null,
                    a = !1;
                if (n !== void 0 && n.enabled && t.enabled && t.anchorTo === `end` && this.scrollElement !== null) {
                    let e = n.count,
                        o = t.count,
                        s = this.getMeasurements(),
                        c = e > 0 ? s[0] ? .key ? ? n.getItemKey(0) : null,
                        l = e > 0 ? s[e - 1] ? .key ? ? n.getItemKey(e - 1) : null;
                    if (o !== e || e > 0 && o > 0 && (t.getItemKey(0) !== c || t.getItemKey(o - 1) !== l)) {
                        a = !0;
                        let c = e > 0 ? this.getVirtualItemForOffset(this.getScrollOffset()) ? ? s[0] : null;
                        c && (r = [c.key, this.getScrollOffset() - c.start]);
                        let u = t.followOnAppend === !0 ? `auto` : t.followOnAppend || null;
                        u && o > e && this.isAtEnd(n.scrollEndThreshold) && (e === 0 || t.getItemKey(o - 1) !== l) && (i = u)
                    }
                }
                this.options = t, a && (this.pendingMin = 0, this.itemSizeCacheVersion++);
                let o = !1,
                    s = 0;
                if (r && this.scrollOffset !== null) {
                    let [e, t] = r, n = this.getMeasurements(), {
                        count: i,
                        getItemKey: a
                    } = this.options, c = 0;
                    for (; c < i && a(c) !== e;) c++;
                    if (c < i) {
                        let e = n[c];
                        if (e) {
                            let n = e.start + t;
                            n !== this.scrollOffset && (s = n - this.scrollOffset, this.scrollOffset = n, o = !0)
                        }
                    }
                }(o || i) && (this.pendingScrollAnchor = [o ? r[0] : null, o ? r[1] : 0, i, s])
            }, this.notify = e => {
                var t, n;
                (n = (t = this.options).onChange) == null || n.call(t, this, e)
            }, this.maybeNotify = fe(() => (this.calculateRange(), [this.isScrolling, this.range ? this.range.startIndex : null, this.range ? this.range.endIndex : null]), e => {
                this.notify(e)
            }, {
                key: !1,
                debug: () => this.options.debug,
                initialDeps: [this.isScrolling, this.range ? this.range.startIndex : null, this.range ? this.range.endIndex : null]
            }), this.cleanup = () => {
                this.unsubs.filter(Boolean).forEach(e => e()), this.unsubs = [], this.observer.disconnect(), this.rafId != null && this.targetWindow && (this.targetWindow.cancelAnimationFrame(this.rafId), this.rafId = null), this.scrollState = null, this.scrollElement = null, this.targetWindow = null
            }, this._didMount = () => () => {
                this.cleanup()
            }, this._willUpdate = () => {
                let e = this.options.enabled ? this.options.getScrollElement() : null;
                if (this.scrollElement !== e) {
                    if (this.cleanup(), !e) {
                        this.maybeNotify();
                        return
                    }
                    if (this.scrollElement = e, this.scrollElement && `ownerDocument` in this.scrollElement ? this.targetWindow = this.scrollElement.ownerDocument.defaultView : this.targetWindow = this.scrollElement ? .window ? ? null, this.elementsCache.forEach(e => {
                            this.observer.observe(e)
                        }), this.unsubs.push(this.options.observeElementRect(this, e => {
                            this.scrollRect = e, this.maybeNotify()
                        })), this.unsubs.push(this.options.observeElementOffset(this, (e, t) => {
                            this._intendedScrollOffset !== null && Math.abs(e - this._intendedScrollOffset) < 1.5 && (e = this._intendedScrollOffset), this._intendedScrollOffset = null, this.scrollAdjustments = 0, this.scrollDirection = t ? this.getScrollOffset() < e ? `forward` : `backward` : null, this.scrollOffset = e, this.isScrolling = t, this._flushIosDeferredIfReady(), this.scrollState && this.scheduleScrollReconcile(), this.maybeNotify()
                        })), `addEventListener` in this.scrollElement) {
                        let e = this.scrollElement,
                            t = () => {
                                this._iosTouching = !0, this._iosJustTouchEnded = !1, this._iosTouchEndTimerId !== null && this.targetWindow != null && (this.targetWindow.clearTimeout(this._iosTouchEndTimerId), this._iosTouchEndTimerId = null)
                            },
                            n = () => {
                                this._iosTouching = !1, !(!_e() || this.targetWindow == null) && (this._iosJustTouchEnded = !0, this._iosTouchEndTimerId = this.targetWindow.setTimeout(() => {
                                    this._iosJustTouchEnded = !1, this._iosTouchEndTimerId = null, this._flushIosDeferredIfReady()
                                }, 150))
                            };
                        e.addEventListener(`touchstart`, t, Se), e.addEventListener(`touchend`, n, Se), this.unsubs.push(() => {
                            e.removeEventListener(`touchstart`, t), e.removeEventListener(`touchend`, n), this._iosTouchEndTimerId !== null && this.targetWindow != null && (this.targetWindow.clearTimeout(this._iosTouchEndTimerId), this._iosTouchEndTimerId = null)
                        })
                    }
                    this._scrollToOffset(this.getScrollOffset(), {
                        adjustments: void 0,
                        behavior: void 0
                    })
                }
                let t = this.pendingScrollAnchor;
                if (this.pendingScrollAnchor = null, t && this.scrollElement && this.options.enabled) {
                    let [e, n, r, i] = t;
                    e !== null && !r && (_e() && (this.isScrolling || this._iosTouching || this._iosJustTouchEnded) ? i !== 0 && (this._iosDeferredAdjustment += i) : this._scrollToOffset(this.getScrollOffset(), {
                        adjustments: void 0,
                        behavior: void 0
                    })), r && this.scrollToEnd({
                        behavior: r
                    })
                }
            }, this._flushIosDeferredIfReady = () => {
                if (this._iosDeferredAdjustment === 0 || this.isScrolling || this._iosTouching || this._iosJustTouchEnded) return;
                let e = this.getScrollOffset(),
                    t = this.getMaxScrollOffset();
                if (e < 0 || e > t) return;
                let n = this._iosDeferredAdjustment;
                this._iosDeferredAdjustment = 0, this._scrollToOffset(e, {
                    adjustments: this.scrollAdjustments += n,
                    behavior: void 0
                })
            }, this.rafId = null, this.getSize = () => this.options.enabled ? (this.scrollRect = this.scrollRect ? ? this.options.initialRect, this.scrollRect[this.options.horizontal ? `width` : `height`]) : (this.scrollRect = null, 0), this.getScrollOffset = () => this.options.enabled ? (this.scrollOffset = this.scrollOffset ? ? (typeof this.options.initialOffset == `function` ? this.options.initialOffset() : this.options.initialOffset), this.scrollOffset) : (this.scrollOffset = null, 0), this.getFurthestMeasurement = (e, t) => {
                let n = new Map,
                    r = new Map;
                for (let i = t - 1; i >= 0; i--) {
                    let t = e[i];
                    if (n.has(t.lane)) continue;
                    let a = r.get(t.lane);
                    if (a == null || t.end > a.end ? r.set(t.lane, t) : t.end < a.end && n.set(t.lane, !0), n.size === this.options.lanes) break
                }
                return r.size === this.options.lanes ? Array.from(r.values()).sort((e, t) => e.end === t.end ? e.index - t.index : e.end - t.end)[0] : void 0
            }, this.getMeasurementOptions = fe(() => [this.options.count, this.options.paddingStart, this.options.scrollMargin, this.options.getItemKey, this.options.enabled, this.options.lanes, this.options.laneAssignmentMode], (e, t, n, r, i, a, o) => (this.prevLanes !== void 0 && this.prevLanes !== a && (this.lanesChangedFlag = !0), this.prevLanes = a, this.pendingMin = null, {
                count: e,
                paddingStart: t,
                scrollMargin: n,
                getItemKey: r,
                enabled: i,
                lanes: a,
                laneAssignmentMode: o
            }), {
                key: !1
            }), this.getMeasurements = fe(() => [this.getMeasurementOptions(), this.itemSizeCacheVersion], ({
                count: e,
                paddingStart: t,
                scrollMargin: n,
                getItemKey: r,
                enabled: i,
                lanes: a,
                laneAssignmentMode: o
            }, s) => {
                let c = this.itemSizeCache;
                if (!i) return this.measurementsCache = [], this.itemSizeCache.clear(), this.laneAssignments.clear(), [];
                if (this.laneAssignments.size > e)
                    for (let t of this.laneAssignments.keys()) t >= e && this.laneAssignments.delete(t);
                this.lanesChangedFlag && (this.lanesChangedFlag = !1, this.lanesSettling = !0, this.measurementsCache = [], this.itemSizeCache.clear(), this.laneAssignments.clear(), this.pendingMin = null), this.measurementsCache.length === 0 && !this.lanesSettling && (this.measurementsCache = this.options.initialMeasurementsCache, this.measurementsCache.forEach(e => {
                    this.itemSizeCache.set(e.key, e.size)
                }));
                let l = this.lanesSettling ? 0 : this.pendingMin ? ? 0;
                if (this.pendingMin = null, this.lanesSettling && this.measurementsCache.length === e && (this.lanesSettling = !1), a === 1) {
                    let i = this.options.gap,
                        a = e * 2,
                        o = this._flatMeasurements;
                    if (!o || o.length < a) {
                        let e = new Float64Array(a);
                        o && l > 0 && e.set(o.subarray(0, l * 2)), o = e, this._flatMeasurements = o
                    }
                    let s;
                    if (l === 0) s = t + n;
                    else {
                        let e = l - 1;
                        s = o[e * 2] + o[e * 2 + 1] + i
                    }
                    for (let t = l; t < e; t++) {
                        let e = r(t),
                            n = c.get(e),
                            a = typeof n == `number` ? n : this.options.estimateSize(t);
                        o[t * 2] = s, o[t * 2 + 1] = a, s += a + i
                    }
                    let u = de(e, o, r);
                    return this.measurementsCache = u, u
                }
                let u = this.measurementsCache.slice(0, l),
                    d = Array(a).fill(void 0);
                for (let e = 0; e < l; e++) {
                    let t = u[e];
                    t && (d[t.lane] = e)
                }
                for (let i = l; i < e; i++) {
                    let e = r(i),
                        a = this.laneAssignments.get(i),
                        s, l, f = o === `estimate` || c.has(e);
                    if (a !== void 0 && this.options.lanes > 1) {
                        s = a;
                        let e = d[s],
                            r = e === void 0 ? void 0 : u[e];
                        l = r ? r.end + this.options.gap : t + n
                    } else {
                        let e = this.options.lanes === 1 ? u[i - 1] : this.getFurthestMeasurement(u, i);
                        l = e ? e.end + this.options.gap : t + n, s = e ? e.lane : i % this.options.lanes, this.options.lanes > 1 && f && this.laneAssignments.set(i, s)
                    }
                    let p = c.get(e),
                        m = typeof p == `number` ? p : this.options.estimateSize(i),
                        h = l + m;
                    u[i] = {
                        index: i,
                        start: l,
                        size: m,
                        end: h,
                        key: e,
                        lane: s
                    }, d[s] = i
                }
                return this.measurementsCache = u, u
            }, {
                key: !1,
                debug: () => this.options.debug
            }), this.calculateRange = fe(() => [this.getMeasurements(), this.getSize(), this.getScrollOffset(), this.options.lanes], (e, t, n, r) => this.range = e.length > 0 && t > 0 ? Ae({
                measurements: e,
                outerSize: t,
                scrollOffset: n,
                lanes: r,
                flat: r === 1 && this._flatMeasurements != null ? this._flatMeasurements : null
            }) : null, {
                key: !1,
                debug: () => this.options.debug
            }), this.getVirtualIndexes = fe(() => {
                let e = null,
                    t = null,
                    n = this.calculateRange();
                return n && (e = n.startIndex, t = n.endIndex), this.maybeNotify.updateDeps([this.isScrolling, e, t]), [this.options.rangeExtractor, this.options.overscan, this.options.count, e, t]
            }, (e, t, n, r, i) => r === null || i === null ? [] : e({
                startIndex: r,
                endIndex: i,
                overscan: t,
                count: n
            }), {
                key: !1,
                debug: () => this.options.debug
            }), this.indexFromElement = e => {
                let t = this.options.indexAttribute,
                    n = e.getAttribute(t);
                return n ? parseInt(n, 10) : (console.warn(`Missing attribute name '${t}={index}' on measured element.`), -1)
            }, this.shouldMeasureDuringScroll = e => {
                if (!this.scrollState || this.scrollState.behavior !== `smooth`) return !0;
                let t = this.scrollState.index ? ? this.getVirtualItemForOffset(this.scrollState.lastTargetOffset) ? .index;
                if (t !== void 0 && this.range) {
                    let n = Math.max(this.options.overscan, Math.ceil((this.range.endIndex - this.range.startIndex) / 2)),
                        r = Math.max(0, t - n),
                        i = Math.min(this.options.count - 1, t + n);
                    return e >= r && e <= i
                }
                return !0
            }, this.measureElement = e => {
                if (!e) {
                    this.elementsCache.forEach((e, t) => {
                        e.isConnected || (this.observer.unobserve(e), this.elementsCache.delete(t))
                    });
                    return
                }
                let t = this.indexFromElement(e),
                    n = this.options.getItemKey(t),
                    r = this.elementsCache.get(n);
                r !== e && (r && this.observer.unobserve(r), this.observer.observe(e), this.elementsCache.set(n, e)), (!this.isScrolling || this.scrollState) && this.shouldMeasureDuringScroll(t) && this.resizeItem(t, this.options.measureElement(e, void 0, this))
            }, this.resizeItem = (e, t) => {
                if (e < 0 || e >= this.options.count) return;
                let n, r, i, a = this._flatMeasurements;
                if (this.options.lanes === 1 && a !== null) i = this.options.getItemKey(e), r = a[e * 2], n = a[e * 2 + 1];
                else {
                    let t = this.measurementsCache[e];
                    if (!t) return;
                    i = t.key, r = t.start, n = t.size
                }
                let o = t - (this.itemSizeCache.get(i) ? ? n);
                if (o !== 0) {
                    let a = this.options.anchorTo === `end` && this.scrollState ? .behavior !== `smooth` && this.getVirtualDistanceFromEnd() <= this.options.scrollEndThreshold,
                        s = a ? this.getTotalSize() : 0,
                        c = this.scrollState ? .behavior !== `smooth` && (this.shouldAdjustScrollPositionOnItemSizeChange === void 0 ? r < this.getScrollOffset() + this.scrollAdjustments && (!this.itemSizeCache.has(i) || this.scrollDirection !== `backward`) : this.shouldAdjustScrollPositionOnItemSizeChange(this.measurementsCache[e] ? ? {
                            index: e,
                            key: i,
                            start: r,
                            size: n,
                            end: r + n,
                            lane: 0
                        }, o, this));
                    (this.pendingMin === null || e < this.pendingMin) && (this.pendingMin = e), this.itemSizeCache.set(i, t), this.itemSizeCacheVersion++, a ? this.applyScrollAdjustment(this.getTotalSize() - s) : c && this.applyScrollAdjustment(o), this.notify(!1)
                }
            }, this.getVirtualItems = fe(() => [this.getVirtualIndexes(), this.getMeasurements()], (e, t) => {
                let n = [];
                for (let r = 0, i = e.length; r < i; r++) {
                    let i = t[e[r]];
                    n.push(i)
                }
                return n
            }, {
                key: !1,
                debug: () => this.options.debug
            }), this.getVirtualItemForOffset = e => {
                let t = this.getMeasurements();
                if (t.length === 0) return;
                let n = this._flatMeasurements,
                    r = this.options.lanes === 1 && n != null;
                return pe(t[ke(0, t.length - 1, r ? e => n[e * 2] : e => pe(t[e]).start, e)])
            }, this.getMaxScrollOffset = () => {
                if (!this.scrollElement) return 0;
                if (`scrollHeight` in this.scrollElement) return this.options.horizontal ? this.scrollElement.scrollWidth - this.scrollElement.clientWidth : this.scrollElement.scrollHeight - this.scrollElement.clientHeight; {
                    let e = this.scrollElement.document.documentElement;
                    return this.options.horizontal ? e.scrollWidth - this.scrollElement.innerWidth : e.scrollHeight - this.scrollElement.innerHeight
                }
            }, this.getVirtualDistanceFromEnd = () => Math.max(this.getTotalSize() - this.getSize() - this.getScrollOffset(), 0), this.getDistanceFromEnd = () => Math.max(this.getMaxScrollOffset() - this.getScrollOffset(), 0), this.isAtEnd = (e = this.options.scrollEndThreshold) => this.getDistanceFromEnd() <= e, this.getOffsetForAlignment = (e, t, n = 0) => {
                if (!this.scrollElement) return 0;
                let r = this.getSize(),
                    i = this.getScrollOffset();
                t === `auto` && (t = e >= i + r ? `end` : `start`), t === `center` ? e += (n - r) / 2 : t === `end` && (e -= r);
                let a = this.getMaxScrollOffset();
                return Math.max(Math.min(a, e), 0)
            }, this.getOffsetForIndex = (e, t = `auto`) => {
                e = Math.max(0, Math.min(e, this.options.count - 1));
                let n = this.getSize(),
                    r = this.getScrollOffset(),
                    i = this.measurementsCache[e];
                if (!i) return;
                if (t === `auto`)
                    if (i.end >= r + n - this.options.scrollPaddingEnd) t = `end`;
                    else if (i.start <= r + this.options.scrollPaddingStart) t = `start`;
                else return [r, t];
                if (t === `end` && e === this.options.count - 1) return [this.getMaxScrollOffset(), t];
                let a = t === `end` ? i.end + this.options.scrollPaddingEnd : i.start - this.options.scrollPaddingStart;
                return [this.getOffsetForAlignment(a, t, i.size), t]
            }, this.scrollToOffset = (e, {
                align: t = `start`,
                behavior: n = `auto`
            } = {}) => {
                let r = this.getOffsetForAlignment(e, t),
                    i = this.now();
                this.scrollState = {
                    index: null,
                    align: t,
                    behavior: n,
                    startedAt: i,
                    lastTargetOffset: r,
                    stableFrames: 0
                }, this._scrollToOffset(r, {
                    adjustments: void 0,
                    behavior: n
                }), this.scheduleScrollReconcile()
            }, this.scrollToIndex = (e, {
                align: t = `auto`,
                behavior: n = `auto`
            } = {}) => {
                e = Math.max(0, Math.min(e, this.options.count - 1));
                let r = this.getOffsetForIndex(e, t);
                if (!r) return;
                let [i, a] = r, o = this.now();
                this.scrollState = {
                    index: e,
                    align: a,
                    behavior: n,
                    startedAt: o,
                    lastTargetOffset: i,
                    stableFrames: 0
                }, this._scrollToOffset(i, {
                    adjustments: void 0,
                    behavior: n
                }), this.scheduleScrollReconcile()
            }, this.scrollBy = (e, {
                behavior: t = `auto`
            } = {}) => {
                let n = this.getScrollOffset() + e,
                    r = this.now();
                this.scrollState = {
                    index: null,
                    align: `start`,
                    behavior: t,
                    startedAt: r,
                    lastTargetOffset: n,
                    stableFrames: 0
                }, this._scrollToOffset(n, {
                    adjustments: void 0,
                    behavior: t
                }), this.scheduleScrollReconcile()
            }, this.scrollToEnd = ({
                behavior: e = `auto`
            } = {}) => {
                if (this.options.count > 0) {
                    this.scrollToIndex(this.options.count - 1, {
                        align: `end`,
                        behavior: e
                    });
                    return
                }
                this.scrollToOffset(Math.max(this.getTotalSize() - this.getSize(), 0), {
                    behavior: e
                })
            }, this.getTotalSize = () => {
                let e = this.getMeasurements(),
                    t;
                if (e.length === 0) t = this.options.paddingStart;
                else if (this.options.lanes === 1) {
                    let n = e.length - 1,
                        r = this._flatMeasurements;
                    t = r == null ? e[n] ? .end ? ? 0 : r[n * 2] + r[n * 2 + 1]
                } else {
                    let n = Array(this.options.lanes).fill(null),
                        r = e.length - 1;
                    for (; r >= 0 && n.some(e => e === null);) {
                        let t = e[r];
                        n[t.lane] === null && (n[t.lane] = t.end), r--
                    }
                    t = Math.max(...n.filter(e => e !== null))
                }
                return Math.max(t - this.options.scrollMargin + this.options.paddingEnd, 0)
            }, this.takeSnapshot = () => {
                let e = [];
                if (this.itemSizeCache.size === 0) return e;
                let t = this.getMeasurements();
                for (let n of t) n && this.itemSizeCache.has(n.key) && e.push({
                    index: n.index,
                    key: n.key,
                    start: n.start,
                    size: n.size,
                    end: n.end,
                    lane: n.lane
                });
                return e
            }, this._scrollToOffset = (e, {
                adjustments: t,
                behavior: n
            }) => {
                this._intendedScrollOffset = e + (t ? ? 0), this.options.scrollToFn(e, {
                    behavior: n,
                    adjustments: t
                }, this)
            }, this.measure = () => {
                this.pendingMin = null, this.itemSizeCache.clear(), this.laneAssignments.clear(), this.itemSizeCacheVersion++, this.notify(!1)
            }, this.setOptions(e)
        }
        applyScrollAdjustment(e, t) {
            e !== 0 && (_e() && (this.isScrolling || this._iosTouching || this._iosJustTouchEnded) ? this._iosDeferredAdjustment += e : this._scrollToOffset(this.getScrollOffset(), {
                adjustments: this.scrollAdjustments += e,
                behavior: t
            }))
        }
        scheduleScrollReconcile() {
            if (!this.targetWindow) {
                this.scrollState = null;
                return
            }
            this.rafId ? ? = this.targetWindow.requestAnimationFrame(() => {
                this.rafId = null, this.reconcileScroll()
            })
        }
        reconcileScroll() {
            if (!this.scrollState || !this.scrollElement) return;
            if (this.now() - this.scrollState.startedAt > 5e3) {
                this.scrollState = null;
                return
            }
            let e = this.scrollState.index == null ? void 0 : this.getOffsetForIndex(this.scrollState.index, this.scrollState.align),
                t = e ? e[0] : this.scrollState.lastTargetOffset,
                n = t !== this.scrollState.lastTargetOffset;
            if (!n && me(t, this.getScrollOffset())) {
                if (this.scrollState.stableFrames++, this.scrollState.stableFrames >= 1) {
                    this.getScrollOffset() !== t && this._scrollToOffset(t, {
                        adjustments: void 0,
                        behavior: `auto`
                    }), this.scrollState = null;
                    return
                }
            } else if (this.scrollState.stableFrames = 0, n) {
                let e = this.getSize() || 600,
                    n = Math.abs(t - this.getScrollOffset()),
                    r = this.scrollState.behavior === `smooth` && n > e;
                this.scrollState.lastTargetOffset = t, r || (this.scrollState.behavior = `auto`), this._scrollToOffset(t, {
                    adjustments: void 0,
                    behavior: r ? `smooth` : `auto`
                })
            }
            this.scheduleScrollReconcile()
        }
    },
    ke = (e, t, n, r) => {
        for (; e <= t;) {
            let i = (e + t) / 2 | 0,
                a = n(i);
            if (a < r) e = i + 1;
            else if (a > r) t = i - 1;
            else return i
        }
        return e > 0 ? e - 1 : 0
    };

function Ae({
    measurements: e,
    outerSize: t,
    scrollOffset: n,
    lanes: r,
    flat: i
}) {
    let a = e.length - 1,
        o = i ? e => i[e * 2] : t => e[t].start,
        s = i ? e => i[e * 2] + i[e * 2 + 1] : t => e[t].end;
    if (e.length <= r) return {
        startIndex: 0,
        endIndex: a
    };
    let c = ke(0, a, o, n),
        l = c;
    if (r === 1)
        for (; l < a && s(l) < n + t;) l++;
    else if (r > 1) {
        let i = Array(r).fill(0);
        for (; l < a && i.some(e => e < n + t);) {
            let t = e[l];
            i[t.lane] = t.end, l++
        }
        let o = Array(r).fill(n + t);
        for (; c >= 0 && o.some(e => e >= n);) {
            let t = e[c];
            o[t.lane] = t.start, c--
        }
        c = Math.max(0, c - c % r), l = Math.min(a, l + (r - 1 - l % r))
    }
    return {
        startIndex: c,
        endIndex: l
    }
}
var je = typeof document < `u` ? A.useLayoutEffect : A.useEffect;

function Me({
    useFlushSync: e = !0,
    directDomUpdates: t = !1,
    directDomUpdatesMode: n = `transform`,
    ...r
}) {
    let i = A.useReducer(e => e + 1, 0)[1],
        a = A.useRef({
            enabled: t,
            mode: n,
            container: null,
            lastSize: null,
            lastPositions: new WeakMap,
            prevRange: null
        });
    a.current.enabled = t, a.current.mode = n;
    let o = e => {
            let t = a.current;
            if (!t.enabled || !t.container) return;
            let n = e.getTotalSize();
            if (n !== t.lastSize) {
                t.lastSize = n;
                let r = e.options.horizontal ? `width` : `height`;
                t.container.style[r] = `${n}px`
            }
            let r = !!e.options.horizontal,
                i = t.mode === `transform`,
                o = r ? `left` : `top`,
                s = e.options.scrollMargin,
                c = e.getVirtualItems();
            for (let n of c) {
                let a = n.start - s,
                    c = e.elementsCache.get(n.key);
                c && t.lastPositions.get(c) !== a && (t.lastPositions.set(c, a), i ? c.style.transform = r ? `translate3d(${a}px, 0, 0)` : `translate3d(0, ${a}px, 0)` : c.style[o] = `${a}px`)
            }
        },
        s = { ...r,
            onChange: (t, n) => {
                var s;
                let c = a.current,
                    l = !0;
                if (c.enabled) {
                    o(t);
                    let e = t.range,
                        n = c.prevRange;
                    l = !n || n.isScrolling !== t.isScrolling || n.startIndex !== e ? .startIndex || n.endIndex !== e ? .endIndex, l && (c.prevRange = e ? {
                        startIndex: e.startIndex,
                        endIndex: e.endIndex,
                        isScrolling: t.isScrolling
                    } : null)
                }
                l && (e && n ? (0, ue.flushSync)(i) : i()), (s = r.onChange) == null || s.call(r, t, n)
            }
        },
        [c] = A.useState(() => {
            let e = new Oe(s);
            return Object.assign(e, {
                containerRef: t => {
                    let n = a.current;
                    if (n.container = t, n.lastSize = null, t && n.enabled) {
                        let r = e.getTotalSize();
                        n.lastSize = r;
                        let i = e.options.horizontal ? `width` : `height`;
                        t.style[i] = `${r}px`
                    }
                }
            })
        });
    return c.setOptions(s), je(() => c._didMount(), []), je(() => c._willUpdate()), je(() => {
        o(c)
    }), c
}

function Ne(e) {
    return Me({
        observeElementRect: xe,
        observeElementOffset: Te,
        scrollToFn: De,
        ...e
    })
}

function Pe(e = 25) {
    return {
        page: 0,
        pageSize: e,
        sort: null,
        filters: {},
        search: ``
    }
}
var Fe = [10, 25, 50, 100],
    Ie = 480,
    Le = 46,
    Re = 48,
    ze = 96;

function Be(e) {
    return e === !0 || e === `left`
}

function Ve(e) {
    return e === `right`
}

function He(e) {
    let t = t => e.sortValue ? e.sortValue(t) : t[e.key];
    return (e, n) => {
        let r = t(e),
            i = t(n);
        return typeof r == `number` && typeof i == `number` ? r - i : String(r).localeCompare(String(i), void 0, {
            numeric: !0,
            sensitivity: `base`
        })
    }
}

function Ue(e, t) {
    let n = e.sortValue ? e.sortValue(t) : t[e.key];
    return n == null || n === ``
}

function We(e, t) {
    return e.filterValue ? e.filterValue(t) : t[e.key]
}

function Ge(e, t) {
    if (t == null) return !1;
    if (e === `text`) return typeof t == `string` && t.trim() !== ``;
    if (e === `select`) return Array.isArray(t) && t.length > 0;
    if (e === `number`) {
        let e = t;
        return e.min != null || e.max != null
    }
    if (e === `date`) {
        let e = t;
        return !!e.from || !!e.to
    }
    return !1
}

function Ke(e, t, n) {
    let r = e.filter.type;
    if (!Ge(r, t)) return !0;
    let i = We(e, n);
    if (r === `text`) {
        let e = t.trim().toLowerCase();
        return String(i ? ? ``).toLowerCase().includes(e)
    }
    if (r === `select`) return t.includes(String(i ? ? ``));
    if (r === `number`) {
        let {
            min: e,
            max: n
        } = t;
        if (i == null || i === ``) return !1;
        let r = Number(i);
        return !(Number.isNaN(r) || e != null && r < e || n != null && r > n)
    }
    if (r === `date`) {
        let {
            from: e,
            to: n
        } = t, r = String(i ? ? ``);
        return !(!r || e && r < e || n && r > n)
    }
    return !0
}

function qe({
    columns: e,
    data: t,
    rowKey: n,
    filterFn: r,
    isFiltering: i = !1,
    height: a = Ie,
    stickyHeader: o = !1,
    stickyTop: s = 0,
    searchable: c = !1,
    searchPlaceholder: l = `Search…`,
    toolbarActions: u,
    toolbarLeading: d,
    toolbarTrailing: f,
    densityToggle: p = !1,
    density: m,
    defaultDensity: h = `md`,
    onDensityChange: g,
    densityStorageKey: _,
    defaultPageSize: v = 25,
    emptyState: y,
    filteredEmptyState: b,
    onRowClick: x,
    onSelectionChange: S,
    onProcessedKeysChange: C,
    selectedKeys: w,
    selectionBar: T = !1,
    selectionActions: E,
    onSelectionModelChange: D,
    onVisibleRowsChange: O,
    dataMode: k = `client`,
    rowCount: j,
    state: M,
    onStateChange: N,
    defaultState: P,
    columnGroups: ee,
    editMode: F,
    onRowSave: L,
    loadingRowKeys: R,
    rowAccent: z,
    hidePagination: B = !1
}) {
    let V = M != null,
        [H, U] = (0, A.useState)(() => ({ ...Pe(v),
            ...P
        })),
        W = V ? M : H,
        {
            page: te,
            pageSize: G
        } = W;

    function K(e) {
        V || U(e), N ? .(e)
    }

    function ne(e) {
        let t = typeof e == `function` ? e(W.page) : e;
        K({ ...W,
            page: t
        })
    }

    function re(e) {
        K({ ...W,
            pageSize: e,
            page: 0
        })
    }

    function ie(e) {
        let t = W.sort,
            n;
        n = !t || t.key !== e ? {
            key: e,
            dir: `asc`
        } : t.dir === `asc` ? {
            key: e,
            dir: `desc`
        } : null, K({ ...W,
            sort: n,
            page: 0
        })
    }

    function ae(e, t) {
        let n = { ...W.filters
        };
        t === void 0 ? delete n[e] : n[e] = t, K({ ...W,
            filters: n,
            page: 0
        })
    }

    function oe() {
        K({ ...W,
            filters: {},
            page: 0
        })
    }
    let [se, ce] = (0, A.useState)(() => {
        if (_) {
            let e = typeof localStorage < `u` ? localStorage.getItem(_) : null;
            if (e === `sm` || e === `md` || e === `lg`) return e
        }
        return h
    }), le = m ? ? se;

    function de(e) {
        m === void 0 && ce(e), _ && typeof localStorage < `u` && localStorage.setItem(_, e), g ? .(e)
    }
    let fe = W.search ? ? ``,
        [pe, me] = (0, A.useState)(fe),
        he = (0, A.useRef)(W);
    he.current = W, (0, A.useEffect)(() => {
        me(fe)
    }, [fe]), (0, A.useEffect)(() => {
        if (pe === (he.current.search ? ? ``)) return;
        let e = setTimeout(() => K({ ...he.current,
            search: pe,
            page: 0
        }), 300);
        return () => clearTimeout(e)
    }, [pe]);
    let [ge, _e] = (0, A.useState)(null), ve = (0, A.useRef)(null);

    function ye(e, t) {
        if (e.stopPropagation(), ge === t) {
            _e(null);
            return
        }
        ve.current = e.currentTarget, _e(t)
    }
    let [be, xe] = (0, A.useState)(null), [Se, Ce] = (0, A.useState)({}), [we, Te] = (0, A.useState)({}), [Ee, De] = (0, A.useState)(!1);

    function Oe(e, t) {
        return !F || !e.editable ? !1 : typeof e.editable == `function` ? e.editable(t) : e.editable
    }

    function ke(t, n) {
        let r = {};
        for (let t of e) {
            if (!Oe(t, n)) continue;
            let e = t.editValue ? t.editValue(n) : n[t.key];
            r[t.key] = e == null ? `` : String(e)
        }
        Ce(r), Te({}), xe(t), requestAnimationFrame(() => {
            qe.current ? .scrollTo({
                left: 0,
                behavior: `smooth`
            })
        })
    }

    function Ae() {
        xe(null), Ce({}), Te({})
    }

    function je(e, t) {
        Ce(n => ({ ...n,
            [e]: t
        }))
    }
    async function Me(t) {
        if (be == null) return;
        let n = {};
        for (let r of e) {
            if (!Oe(r, t) || !r.validate) continue;
            let e = r.validate(Se[r.key] ? ? ``, t);
            e && (n[r.key] = e)
        }
        if (Object.keys(n).length > 0) {
            Te(n);
            return
        }
        De(!0);
        try {
            await L ? .(be, Se, t), Ae()
        } catch {} finally {
            De(!1)
        }
    }
    let qe = (0, A.useRef)(null),
        Ze = (0, A.useRef)(null),
        Qe = (0, A.useRef)(null),
        [$e, et] = (0, A.useState)(!1),
        [tt, nt] = (0, A.useState)({
            left: 0,
            width: 0
        }),
        [rt, it] = (0, A.useState)({}),
        [at, ot] = (0, A.useState)({}),
        [st, ct] = (0, A.useState)(() => new Set(w ? ? [])),
        lt = (0, A.useRef)(S);
    lt.current = S;

    function ut(e) {
        ct(e), lt.current ? .(e)
    }

    function dt(e) {
        return rt[e.key] ? ? e.width ? ? 120
    }

    function ft(e, t, n) {
        e.preventDefault();
        let r = e.clientX;

        function i(e) {
            let i = e.clientX - r;
            it(e => ({ ...e,
                [t]: Math.max(40, n + i)
            }))
        }

        function a() {
            document.removeEventListener(`mousemove`, i), document.removeEventListener(`mouseup`, a)
        }
        document.addEventListener(`mousemove`, i), document.addEventListener(`mouseup`, a)
    }
    let q = k === `server`,
        pt = (0, A.useMemo)(() => e.filter(e => e.filter && Ge(e.filter.type, W.filters[e.key])), [e, W.filters]),
        mt = (0, A.useMemo)(() => {
            let n = {};
            for (let r of e)
                if (r.filter ? .type === `select` && r.filter.options === `auto`) {
                    let e = new Set;
                    for (let n of t) {
                        let t = We(r, n);
                        t == null || t === `` || e.add(String(t))
                    }
                    n[r.key] = [...e].sort((e, t) => e.localeCompare(t, void 0, {
                        numeric: !0
                    })).map(e => ({
                        label: e,
                        value: e
                    }))
                }
            return n
        }, [e, t]),
        ht = (0, A.useMemo)(() => {
            if (q) return t;
            let e = r ? t.filter(r) : t;
            for (let t of pt) {
                let n = W.filters[t.key];
                e = e.filter(e => Ke(t, n, e))
            }
            return e
        }, [q, t, r, pt, W.filters]),
        J = (0, A.useMemo)(() => {
            let t = W.sort;
            if (q || !t) return ht;
            let n = e.find(e => e.key === t.key);
            if (!n || !n.sortable) return ht;
            let r = t.dir === `asc` ? 1 : -1;
            if (typeof n.sortable == `function`) {
                let e = n.sortable;
                return [...ht].sort((t, n) => e(t, n) * r)
            }
            let i = He(n);
            return [...ht].sort((e, t) => {
                let a = Ue(n, e),
                    o = Ue(n, t);
                return a && o ? 0 : a ? 1 : o ? -1 : i(e, t) * r
            })
        }, [q, ht, e, W.sort]),
        Y = (0, A.useRef)(C);
    Y.current = C;
    let gt = (0, A.useRef)(null);
    (0, A.useEffect)(() => {
        if (q || !Y.current) return;
        let e = J.map((e, t) => n(e, t)),
            t = e.join(``);
        t !== gt.current && (gt.current = t, Y.current(e))
    }, [q, J, n]);
    let _t = (0, A.useRef)(null);
    (0, A.useEffect)(() => {
        if (!O) return;
        let e = _t.current;
        e && e.cb === O && Xe(e.rows, J) || (_t.current = {
            cb: O,
            rows: J
        }, O(J))
    }, [J, O]);
    let X = q ? j ? ? t.length : J.length,
        vt = Math.max(1, Math.ceil(X / G)),
        Z = Math.min(te, vt - 1),
        yt = (0, A.useMemo)(() => q ? t : B ? J : J.slice(Z * G, Z * G + G), [q, t, J, Z, G, B]),
        [bt, xt] = (0, A.useState)(!1),
        [St, Ct] = (0, A.useState)(new Set);
    (0, A.useEffect)(() => {
        w && ct(e => !bt && e.size === w.size && [...w].every(t => e.has(t)) ? e : (xt(!1), Ct(new Set), new Set(w)))
    }, [w]);
    let wt = (0, A.useMemo)(() => yt.map((e, t) => n(e, t)), [yt, n]),
        Tt = (0, A.useMemo)(() => J.map((e, t) => n(e, t)), [J, n]),
        Et = q ? wt : Tt;

    function Dt(e) {
        return bt ? !St.has(e) : st.has(e)
    }
    let Ot = bt ? Math.max(0, X - St.size) : st.size,
        kt = {
            mode: bt ? `all` : `page`,
            selected: [...st],
            excluded: [...St],
            count: Ot,
            total: X
        };

    function At(e) {
        D ? .(e)
    }

    function jt(e) {
        if (bt) {
            let t = new Set(St);
            t.has(e) ? t.delete(e) : t.add(e), Ct(t), At({
                mode: `all`,
                selected: [],
                excluded: [...t],
                count: Math.max(0, X - t.size),
                total: X
            })
        } else {
            let t = new Set(st);
            t.has(e) ? t.delete(e) : t.add(e), ut(t), At({
                mode: `page`,
                selected: [...t],
                excluded: [],
                count: t.size,
                total: X
            })
        }
    }

    function Mt(e) {
        xt(!1), Ct(new Set);
        let t = new Set(st);
        e ? Et.forEach(e => t.add(e)) : Et.forEach(e => t.delete(e)), ut(t), At({
            mode: `page`,
            selected: [...t],
            excluded: [],
            count: t.size,
            total: X
        })
    }

    function Nt() {
        xt(!0), Ct(new Set), At({
            mode: `all`,
            selected: [],
            excluded: [],
            count: X,
            total: X
        })
    }

    function Pt() {
        xt(!1), Ct(new Set), ut(new Set), At({
            mode: `page`,
            selected: [],
            excluded: [],
            count: 0,
            total: X
        })
    }
    let Ft = Ne({
            count: yt.length,
            getScrollElement: () => qe.current,
            estimateSize: () => Le,
            overscan: 8
        }),
        It = Ft.getVirtualItems(),
        Lt = Ft.getTotalSize(),
        Rt = e => at[e.key] ? ? rt[e.key] ? ? e.width ? ? 120,
        [zt, Bt] = (0, A.useState)(0);
    (0, A.useLayoutEffect)(() => {
        let e = qe.current;
        if (!e || typeof ResizeObserver > `u`) return;
        Bt(e.clientWidth);
        let t = new ResizeObserver(() => Bt(e.clientWidth));
        return t.observe(e), () => t.disconnect()
    }, []);
    let Vt = (0, A.useMemo)(() => {
            if (!zt) return !1;
            let t = 0;
            for (let n of e) Be(n.sticky) && (t += Rt(n));
            return t > zt - ze
        }, [e, rt, at, zt]),
        Ht = e => !Vt && Be(e),
        Ut = (0, A.useMemo)(() => {
            if (!zt) return !1;
            if (Vt) return !0;
            let t = 0;
            for (let n of e)(Ht(n.sticky) || Ve(n.sticky)) && (t += Rt(n));
            return t > zt - Re
        }, [e, rt, at, zt, Vt]),
        Wt = e => !Ut && Ve(e),
        Gt = (0, A.useMemo)(() => {
            let t = [],
                n = 0;
            for (let r of e) t.push(n), Ht(r.sticky) && (n += Rt(r));
            return t
        }, [e, rt, at, Vt]),
        Kt = (0, A.useMemo)(() => {
            let t = Array(e.length).fill(0),
                n = 0;
            for (let r = e.length - 1; r >= 0; r--) t[r] = n, Wt(e[r].sticky) && (n += Rt(e[r]));
            return t
        }, [e, rt, at, Ut]);
    (0, A.useLayoutEffect)(() => {
        let t = qe.current ? .querySelector(`tbody tr`),
            n = t ? t.querySelectorAll(`:scope > td`) : null;
        if (!n || n.length !== e.length) return;
        let r = {};
        e.forEach((e, t) => {
            r[e.key] = n[t].getBoundingClientRect().width
        }), ot(t => e.every(e => Math.abs((t[e.key] ? ? -1) - r[e.key]) < .5) ? t : r)
    }, [e, yt, rt, tt]);

    function qt(e, t) {
        if (Ht(e.sticky)) return {
            left: Gt[t]
        };
        if (Wt(e.sticky)) return {
            right: Kt[t]
        }
    }
    let Jt = (0, A.useMemo)(() => {
            let t;
            for (let n of e) Ht(n.sticky) && (t = n.key);
            return t
        }, [e, Vt]),
        Yt = (0, A.useMemo)(() => e.find(e => Wt(e.sticky)) ? .key, [e, Ut]);

    function Xt(e) {
        if (Ht(e.sticky)) return `ktbl-pin ktbl-pin-l${e.key===Jt?` ktbl-pin-l-edge`:``}`;
        if (Wt(e.sticky)) return `ktbl-pin ktbl-pin-r${e.key===Yt?` ktbl-pin-r-edge`:``}`
    }
    let Zt = (0, A.useMemo)(() => {
            if (!ee || ee.length === 0) return null;
            let t = new Map;
            for (let e of ee)
                for (let n of e.colKeys) t.set(n, e);
            let n = [];
            return e.forEach((e, r) => {
                let i = t.get(e.key) ? ? null,
                    a = n[n.length - 1];
                a && i !== null && a.group === i ? a.colSpan += 1 : n.push({
                    group: i,
                    colSpan: 1,
                    firstIdx: r
                })
            }), n
        }, [ee, e]),
        Qt = (0, A.useMemo)(() => {
            let e = Math.min(Math.max(Z - 1, 0), Math.max(vt - 3, 0)),
                t = Math.min(e + 3, vt);
            return Array.from({
                length: t - e
            }, (t, n) => e + n)
        }, [vt, Z]),
        $t = X === 0 ? 0 : Z * G + 1,
        en = Math.min(Z * G + G, X),
        tn = o ? {
            overflow: `auto`,
            position: `relative`
        } : {
            height: a,
            overflow: `auto`,
            position: `relative`
        };
    (0, A.useEffect)(() => {
        if (!o) return;
        let e = qe.current,
            t = Ze.current;
        if (!e || !t) return;
        let n = 0;

        function r() {
            n = 0;
            let r = e.getBoundingClientRect(),
                i = t.getBoundingClientRect(),
                a = i.height;
            et(i.top < s && r.bottom > s + a), nt(t => {
                let n = r.left,
                    i = e.clientWidth;
                return t.left === n && t.width === i ? t : {
                    left: n,
                    width: i
                }
            }), Qe.current && (Qe.current.scrollLeft = e.scrollLeft)
        }

        function i() {
            n || = requestAnimationFrame(r)
        }
        return r(), window.addEventListener(`scroll`, i, !0), window.addEventListener(`resize`, i), () => {
            n && cancelAnimationFrame(n), window.removeEventListener(`scroll`, i, !0), window.removeEventListener(`resize`, i)
        }
    }, [o, s, e, rt, yt.length]);

    function nn(t, r, i) {
        let a = n(t, r),
            o = Dt(a),
            s = () => jt(a),
            c = be === a,
            l = Ee && c || !!R ? .has(a),
            u = {
                editing: c,
                anyEditing: be != null,
                saving: Ee && c,
                start: () => ke(a, t),
                save: () => {
                    Me(t)
                },
                cancel: Ae
            },
            d = z ? z(t) : c ? `var(--accent)` : void 0;
        return (0, I.jsx)(`tr`, {
            "data-index": r,
            ref: i ? Ft.measureElement : void 0,
            className: [c ? `ktbl-row-editing` : ``, l ? `ktbl-row-loading` : ``].filter(Boolean).join(` `) || void 0,
            style: x && !c ? {
                cursor: `pointer`
            } : void 0,
            onClick: x && !c ? (e => {
                e.target.closest(`button, input, select, a, label, [data-row-click-ignore]`) || x(t, r)
            }) : void 0,
            onKeyDown: c && !l ? (e => {
                e.key === `Escape` ? (e.preventDefault(), Ae()) : e.key === `Enter` && e.target.tagName !== `TEXTAREA` && (e.preventDefault(), Me(t))
            }) : void 0,
            children: e.map((e, n) => {
                let i = c && Oe(e, t),
                    a = n === 0 && d ? { ...qt(e, n),
                        boxShadow: `inset 3px 0 0 ${d}`
                    } : qt(e, n);
                return (0, I.jsx)(`td`, {
                    className: [Xt(e), e.truncate ? `ktbl-truncate` : ``, e.resizable ? `ktbl-resizable` : ``, i ? `ktbl-cell-editing` : ``].filter(Boolean).join(` `),
                    style: a,
                    children: l ? e.headerCheckbox ? (0, I.jsx)(`input`, {
                        type: `checkbox`,
                        checked: o,
                        disabled: !0,
                        readOnly: !0
                    }) : (0, I.jsx)(`span`, {
                        className: `ktbl-cell-shimmer`,
                        "aria-hidden": `true`
                    }) : i ? (0, I.jsx)(Ye, {
                        editor: e.editor ? ? {
                            type: `text`
                        },
                        value: Se[e.key] ? ? ``,
                        error: we[e.key],
                        onChange: t => je(e.key, t)
                    }) : e.headerCheckbox ? (0, I.jsx)(`input`, {
                        type: `checkbox`,
                        checked: o,
                        onChange: s,
                        disabled: be != null
                    }) : e.render ? e.render(t, r, u) : String(t[e.key] ? ? e.fallback ? ? ``)
                }, e.key)
            })
        }, a)
    }

    function rn() {
        return (0, I.jsxs)(I.Fragment, {
            children: [Zt && (0, I.jsx)(`tr`, {
                className: `ktbl-band-row`,
                children: Zt.map((t, n) => {
                    let r = e[t.firstIdx],
                        i = t.firstIdx + t.colSpan - 1,
                        a = e[i],
                        o = t.group,
                        s, c;
                    return Ht(r.sticky) ? (s = qt(r, t.firstIdx), c = Xt(r)) : Wt(a.sticky) && (s = qt(a, i), c = Xt(a)), (0, I.jsx)(`th`, {
                        colSpan: t.colSpan,
                        className: [c, `ktbl-band-cell`].filter(Boolean).join(` `),
                        style: { ...s,
                            background: o ? .bg,
                            borderLeft: o ? .edge ? `2px solid ${o.edge}` : void 0
                        },
                        children: o ? .label ? ? ``
                    }, n)
                })
            }), (0, I.jsx)(`tr`, {
                children: e.map((e, t) => {
                    let n = e.label;
                    if (e.headerCheckbox) {
                        let e = Et.length > 0 && Et.every(Dt),
                            t = Et.some(Dt);
                        n = (0, I.jsx)(`input`, {
                            type: `checkbox`,
                            checked: e,
                            ref: n => {
                                n && (n.indeterminate = t && !e)
                            },
                            onChange: () => Mt(!e)
                        })
                    }
                    let r = !!e.sortable && !e.headerCheckbox,
                        i = W.sort ? .key === e.key ? W.sort.dir : null,
                        a = !!e.filter && !e.headerCheckbox,
                        o = a && Ge(e.filter.type, W.filters[e.key]);
                    return (0, I.jsxs)(`th`, {
                        className: [Xt(e), e.resizable ? `ktbl-resizable` : ``, r ? `ktbl-sortable` : ``, i ? `ktbl-sorted` : ``].filter(Boolean).join(` `),
                        style: qt(e, t),
                        "aria-sort": i ? i === `asc` ? `ascending` : `descending` : void 0,
                        children: [(0, I.jsxs)(`span`, {
                            className: `ktbl-th-inner`,
                            children: [(0, I.jsx)(`span`, {
                                className: `ktbl-th-label${r?` ktbl-th-sort`:``}`,
                                onClick: r ? () => ie(e.key) : void 0,
                                children: n
                            }), r && (0, I.jsx)(`button`, {
                                type: `button`,
                                className: `ktbl-sort-ind${i?` on`:``}`,
                                title: `Sort ${typeof e.label==`string`?e.label:e.key}`,
                                "aria-label": `Sort ${typeof e.label==`string`?e.label:e.key}`,
                                onClick: () => ie(e.key),
                                children: (0, I.jsx)(`svg`, {
                                    viewBox: `0 0 16 16`,
                                    width: `11`,
                                    height: `11`,
                                    fill: `none`,
                                    stroke: `currentColor`,
                                    strokeWidth: `2`,
                                    strokeLinecap: `round`,
                                    strokeLinejoin: `round`,
                                    "aria-hidden": `true`,
                                    children: i === `asc` ? (0, I.jsx)(`path`, {
                                        d: `M8 12V4M5 7l3-3 3 3`
                                    }) : i === `desc` ? (0, I.jsx)(`path`, {
                                        d: `M8 4v8M5 9l3 3 3-3`
                                    }) : (0, I.jsxs)(I.Fragment, {
                                        children: [(0, I.jsx)(`path`, {
                                            d: `M5 6l3-3 3 3`
                                        }), (0, I.jsx)(`path`, {
                                            d: `M5 10l3 3 3-3`
                                        })]
                                    })
                                })
                            }), a && (0, I.jsx)(`button`, {
                                type: `button`,
                                className: `ktbl-funnel${o?` on`:``}`,
                                title: `Filter ${typeof e.label==`string`?e.label:e.key}`,
                                "aria-label": `Filter ${e.key}`,
                                onClick: t => ye(t, e.key),
                                children: (0, I.jsx)(`svg`, {
                                    viewBox: `0 0 16 16`,
                                    width: `12`,
                                    height: `12`,
                                    fill: `none`,
                                    stroke: `currentColor`,
                                    strokeWidth: `2`,
                                    strokeLinejoin: `round`,
                                    strokeLinecap: `round`,
                                    "aria-hidden": `true`,
                                    children: (0, I.jsx)(`path`, {
                                        d: `M4 6l4 4 4-4`
                                    })
                                })
                            })]
                        }), e.resizable && (0, I.jsx)(`span`, {
                            className: `ktbl-resize-handle`,
                            onMouseDown: t => {
                                t.stopPropagation(), ft(t, e.key, dt(e))
                            },
                            onClick: e => e.stopPropagation()
                        })]
                    }, e.key)
                })
            })]
        })
    }
    let an = e.reduce((e, t) => e + dt(t), 0),
        on = c || p || u != null || d != null || f != null;

    function sn() {
        return (0, I.jsxs)(`span`, {
            className: `ktbl-tb-sel`,
            children: [(0, I.jsxs)(`span`, {
                className: `ktbl-selbar-count`,
                children: [(0, I.jsx)(`b`, {
                    children: Ot
                }), ` selected`]
            }), !bt && wt.length > 0 && wt.every(Dt) && X > st.size && (0, I.jsxs)(`button`, {
                type: `button`,
                className: `ktbl-selbar-link`,
                onClick: Nt,
                children: [`Select all `, X]
            }), bt && (0, I.jsxs)(`span`, {
                className: `ktbl-selbar-all`,
                children: [`All `, X, St.size > 0 ? ` (−${St.size})` : ``]
            }), E ? .(kt), (0, I.jsx)(`button`, {
                type: `button`,
                className: `ktbl-selbar-clear`,
                onClick: Pt,
                children: `Clear`
            })]
        })
    }

    function cn() {
        return (0, I.jsxs)(`div`, {
            className: `ktbl-toolbar`,
            children: [T && Ot > 0 && sn(), (0, I.jsx)(`span`, {
                className: `ktbl-toolbar-icon`,
                "aria-hidden": `true`,
                children: `✦`
            }), d, c && (0, I.jsx)(`input`, {
                type: `text`,
                className: `ktbl-search`,
                placeholder: l,
                value: pe,
                onChange: e => me(e.target.value)
            }), c && (0, I.jsx)(`span`, {
                className: `ktbl-kbd-hint`,
                "aria-hidden": `true`,
                children: `⌘K`
            }), (0, I.jsx)(`span`, {
                className: `ktbl-toolbar-gap`
            }), u, f, p && (0, I.jsx)(`div`, {
                className: `ktbl-density`,
                role: `group`,
                "aria-label": `Row density`,
                children: [`sm`, `md`, `lg`].map(e => (0, I.jsx)(`button`, {
                    type: `button`,
                    className: `ktbl-density-btn${le===e?` active`:``}`,
                    title: e === `sm` ? `Small` : e === `md` ? `Medium` : `Big`,
                    "aria-label": `${e===`sm`?`Small`:e===`md`?`Medium`:`Big`} rows`,
                    "aria-pressed": le === e,
                    onClick: () => de(e),
                    children: (0, I.jsx)(`span`, {
                        className: `ktbl-density-ico ktbl-density-ico-${e}`,
                        "aria-hidden": `true`
                    })
                }, e))
            })]
        })
    }
    return (0, I.jsxs)(`div`, {
        className: `ktbl-wrap ktbl-d-${le}`,
        children: [on && cn(), !on && T && Ot > 0 && (0, I.jsx)(`div`, {
            className: `ktbl-selbar`,
            children: sn()
        }), (0, I.jsx)(`div`, {
            className: `ktbl-scroll`,
            ref: qe,
            style: tn,
            children: (0, I.jsxs)(`table`, {
                className: `ktbl`,
                style: {
                    minWidth: an
                },
                children: [(0, I.jsx)(`colgroup`, {
                    children: e.map(e => (0, I.jsx)(`col`, {
                        style: {
                            width: dt(e)
                        }
                    }, e.key))
                }), (0, I.jsx)(`thead`, {
                    ref: Ze,
                    children: rn()
                }), (0, I.jsx)(`tbody`, {
                    children: yt.length === 0 ? (0, I.jsx)(`tr`, {
                        children: (0, I.jsx)(`td`, {
                            colSpan: e.length,
                            style: {
                                padding: 0,
                                border: `none`
                            },
                            children: (0, I.jsx)(`div`, {
                                className: `ktbl-empty`,
                                children: i || pt.length > 0 ? b ? ? (0, I.jsxs)(I.Fragment, {
                                    children: [(0, I.jsx)(`span`, {
                                        className: `ktbl-empty-icon`,
                                        children: `🔍`
                                    }), (0, I.jsx)(`span`, {
                                        children: `No results match your search`
                                    })]
                                }) : y ? ? (0, I.jsxs)(I.Fragment, {
                                    children: [(0, I.jsx)(`span`, {
                                        className: `ktbl-empty-icon`,
                                        children: `📭`
                                    }), (0, I.jsx)(`span`, {
                                        children: `No rows to display`
                                    })]
                                })
                            })
                        })
                    }) : o ? yt.map((e, t) => nn(e, t, !1)) : (0, I.jsxs)(I.Fragment, {
                        children: [It[0] ? .start > 0 && (0, I.jsx)(`tr`, {
                            className: `ktbl-spacer`,
                            children: (0, I.jsx)(`td`, {
                                colSpan: e.length,
                                style: {
                                    height: It[0].start
                                }
                            })
                        }), It.map(e => nn(yt[e.index], e.index, !0)), Lt - (It[It.length - 1] ? .end ? ? 0) > 0 && (0, I.jsx)(`tr`, {
                            className: `ktbl-spacer`,
                            children: (0, I.jsx)(`td`, {
                                colSpan: e.length,
                                style: {
                                    height: Lt - (It[It.length - 1] ? .end ? ? 0)
                                }
                            })
                        })]
                    })
                })]
            })
        }), o && $e && (0, ue.createPortal)((0, I.jsx)(`div`, {
            ref: Qe,
            className: `ktbl-sticky-clone`,
            "aria-hidden": `true`,
            style: {
                position: `fixed`,
                top: s,
                left: tt.left,
                width: tt.width,
                overflow: `hidden`,
                zIndex: 9
            },
            children: (0, I.jsxs)(`table`, {
                className: `ktbl`,
                style: {
                    minWidth: an
                },
                children: [(0, I.jsx)(`colgroup`, {
                    children: e.map(e => (0, I.jsx)(`col`, {
                        style: {
                            width: dt(e)
                        }
                    }, e.key))
                }), (0, I.jsx)(`thead`, {
                    children: rn()
                })]
            })
        }), document.body), !B && (0, I.jsxs)(`div`, {
            className: `ktbl-pgbar`,
            children: [(0, I.jsxs)(`span`, {
                className: `ktbl-pgbar-info`,
                children: [X === 0 ? `No results` : `Showing ${$t}–${en} of ${X}`, pt.length > 0 && (0, I.jsxs)(`button`, {
                    type: `button`,
                    className: `ktbl-clear-filters`,
                    onClick: oe,
                    children: [`✕ Clear filters (`, pt.length, `)`]
                })]
            }), (0, I.jsxs)(`div`, {
                className: `ktbl-pgbar-center`,
                children: [(0, I.jsx)(`button`, {
                    className: `ktbl-pgnav`,
                    type: `button`,
                    disabled: Z === 0,
                    onClick: () => ne(e => e - 1),
                    children: `‹ Previous`
                }), (0, I.jsxs)(`div`, {
                    style: {
                        display: `flex`,
                        alignItems: `center`,
                        gap: 2,
                        margin: `0 4px`
                    },
                    children: [Qt.map(e => (0, I.jsx)(`button`, {
                        type: `button`,
                        className: `ktbl-pgbtn${e===Z?` active`:``}`,
                        onClick: () => ne(e),
                        children: e + 1
                    }, e)), Qt[Qt.length - 1] < vt - 1 && (0, I.jsx)(`button`, {
                        type: `button`,
                        className: `ktbl-pgbtn`,
                        style: {
                            color: `var(--ink-muted)`
                        },
                        onClick: () => ne(vt - 1),
                        title: `Go to last page`,
                        children: `…`
                    })]
                }), (0, I.jsx)(`button`, {
                    className: `ktbl-pgnav`,
                    type: `button`,
                    disabled: Z === vt - 1,
                    onClick: () => ne(e => e + 1),
                    children: `Next ›`
                })]
            }), (0, I.jsxs)(`div`, {
                className: `ktbl-pgbar-right`,
                children: [`Rows`, (0, I.jsx)(`select`, {
                    value: G,
                    onChange: e => re(Number(e.target.value)),
                    children: Fe.map(e => (0, I.jsx)(`option`, {
                        value: e,
                        children: e
                    }, e))
                })]
            })]
        }), ge && (() => {
            let t = e.find(e => e.key === ge);
            return t ? .filter ? (0, I.jsx)(Je, {
                anchorRef: ve,
                label: typeof t.label == `string` ? t.label : t.key,
                filter: t.filter,
                value: W.filters[t.key],
                options: t.filter.type === `select` && t.filter.options === `auto` ? mt[t.key] ? ? [] : void 0,
                onApply: e => {
                    ae(t.key, e), _e(null)
                },
                onClear: () => {
                    ae(t.key, void 0), _e(null)
                },
                onClose: () => _e(null)
            }) : null
        })()]
    })
}

function Je({
    anchorRef: e,
    label: t,
    filter: n,
    value: r,
    options: i,
    onApply: a,
    onClear: o,
    onClose: s
}) {
    let c = (0, A.useRef)(null),
        [l, u] = (0, A.useState)(r),
        [d, f] = (0, A.useState)(``),
        [p, m] = (0, A.useState)(null);
    (0, A.useEffect)(() => {
        let t = 0;

        function n() {
            t || = requestAnimationFrame(() => {
                t = 0;
                let n = e.current;
                if (!n) return;
                let r = n.getBoundingClientRect(),
                    i = r.bottom + 6,
                    a = Math.max(12, Math.min(r.left, window.innerWidth - 260 - 12));
                m(e => e && e.top === i && e.left === a ? e : {
                    top: i,
                    left: a
                })
            })
        }
        n();

        function r(t) {
            c.current && !c.current.contains(t.target) && !e.current ? .contains(t.target) && s()
        }

        function i(e) {
            e.key === `Escape` && s()
        }
        let a = setTimeout(() => document.addEventListener(`mousedown`, r), 0);
        return document.addEventListener(`keydown`, i), window.addEventListener(`scroll`, n, !0), window.addEventListener(`resize`, n), () => {
            clearTimeout(a), t && cancelAnimationFrame(t), document.removeEventListener(`mousedown`, r), document.removeEventListener(`keydown`, i), window.removeEventListener(`scroll`, n, !0), window.removeEventListener(`resize`, n)
        }
    }, [s, e]);

    function h() {
        a(Ge(n.type, l) ? l : void 0)
    }
    let g;
    if (n.type === `text`) g = (0, I.jsx)(`input`, {
        type: `text`,
        className: `ktbl-flt-input`,
        autoFocus: !0,
        placeholder: n.placeholder ? ? `contains…`,
        value: l ? ? ``,
        onChange: e => u(e.target.value),
        onKeyDown: e => {
            e.key === `Enter` && h()
        }
    });
    else if (n.type === `select`) {
        let e = n.options === `auto` ? i ? ? [] : n.options,
            t = l ? ? [],
            r = d ? e.filter(e => e.label.toLowerCase().includes(d.toLowerCase())) : e;
        g = n.multi ? (0, I.jsxs)(I.Fragment, {
            children: [e.length > 8 && (0, I.jsx)(`input`, {
                type: `text`,
                className: `ktbl-flt-search`,
                placeholder: `Search…`,
                value: d,
                onChange: e => f(e.target.value)
            }), (0, I.jsx)(`div`, {
                className: `ktbl-flt-list`,
                children: r.length === 0 ? (0, I.jsx)(`div`, {
                    className: `ktbl-flt-empty`,
                    children: `No values`
                }) : r.map(e => {
                    let n = t.includes(e.value);
                    return (0, I.jsxs)(`label`, {
                        className: `ktbl-flt-opt`,
                        children: [(0, I.jsx)(`input`, {
                            type: `checkbox`,
                            checked: n,
                            onChange: () => u(n ? t.filter(t => t !== e.value) : [...t, e.value])
                        }), (0, I.jsx)(`span`, {
                            children: e.label
                        })]
                    }, e.value)
                })
            })]
        }) : (0, I.jsxs)(`select`, {
            className: `ktbl-flt-input`,
            autoFocus: !0,
            value: t[0] ? ? ``,
            onChange: e => u(e.target.value === `` ? [] : [e.target.value]),
            children: [(0, I.jsx)(`option`, {
                value: ``,
                children: n.placeholder ? ? `All`
            }), e.map(e => (0, I.jsx)(`option`, {
                value: e.value,
                children: e.label
            }, e.value))]
        })
    } else if (n.type === `number`) {
        let e = l ? ? {};
        g = (0, I.jsxs)(`div`, {
            className: `ktbl-flt-range`,
            children: [(0, I.jsx)(`input`, {
                type: `number`,
                className: `ktbl-flt-input`,
                placeholder: `min`,
                value: e.min ? ? ``,
                onChange: t => u({ ...e,
                    min: t.target.value === `` ? null : Number(t.target.value)
                })
            }), (0, I.jsx)(`span`, {
                className: `ktbl-flt-dash`,
                children: `–`
            }), (0, I.jsx)(`input`, {
                type: `number`,
                className: `ktbl-flt-input`,
                placeholder: `max`,
                value: e.max ? ? ``,
                onChange: t => u({ ...e,
                    max: t.target.value === `` ? null : Number(t.target.value)
                })
            })]
        })
    } else {
        let e = l ? ? {};
        g = (0, I.jsxs)(I.Fragment, {
            children: [(0, I.jsxs)(`div`, {
                className: `ktbl-flt-row`,
                children: [(0, I.jsx)(`span`, {
                    className: `ktbl-flt-lbl`,
                    children: `From`
                }), (0, I.jsx)(`input`, {
                    type: `date`,
                    className: `ktbl-flt-input`,
                    value: e.from ? ? ``,
                    onChange: t => u({ ...e,
                        from: t.target.value || null
                    })
                })]
            }), (0, I.jsxs)(`div`, {
                className: `ktbl-flt-row`,
                children: [(0, I.jsx)(`span`, {
                    className: `ktbl-flt-lbl`,
                    children: `To`
                }), (0, I.jsx)(`input`, {
                    type: `date`,
                    className: `ktbl-flt-input`,
                    value: e.to ? ? ``,
                    onChange: t => u({ ...e,
                        to: t.target.value || null
                    })
                })]
            })]
        })
    }
    return (0, ue.createPortal)((0, I.jsxs)(`div`, {
        ref: c,
        className: `ktbl-flt-pop`,
        style: {
            top: p ? .top ? ? -9999,
            left: p ? .left ? ? -9999,
            visibility: p ? `visible` : `hidden`
        },
        children: [(0, I.jsx)(`div`, {
            className: `ktbl-flt-hd`,
            children: t
        }), g, (0, I.jsxs)(`div`, {
            className: `ktbl-flt-foot`,
            children: [(0, I.jsx)(`button`, {
                type: `button`,
                className: `ktbl-flt-btn`,
                onClick: o,
                children: `Clear`
            }), (0, I.jsx)(`button`, {
                type: `button`,
                className: `ktbl-flt-btn`,
                onClick: s,
                children: `Cancel`
            }), (0, I.jsx)(`button`, {
                type: `button`,
                className: `ktbl-flt-btn ktbl-flt-btn-primary`,
                onClick: h,
                children: `Apply`
            })]
        })]
    }), document.body)
}

function Ye({
    editor: e,
    value: t,
    error: n,
    onChange: r
}) {
    let i = `ktbl-editor-input${n?` ktbl-editor-error`:``}`,
        a;
    return a = e.type === `select` ? (0, I.jsx)(`select`, {
        className: i,
        value: t,
        onChange: e => r(e.target.value),
        children: e.options.map(e => (0, I.jsx)(`option`, {
            value: e.value,
            children: e.label
        }, e.value))
    }) : e.type === `number` ? (0, I.jsx)(`input`, {
        className: i,
        type: `number`,
        min: e.min,
        max: e.max,
        step: e.step,
        value: t,
        onChange: e => r(e.target.value)
    }) : e.type === `date` ? (0, I.jsx)(`input`, {
        className: i,
        type: `date`,
        value: t,
        onChange: e => r(e.target.value)
    }) : (0, I.jsx)(`input`, {
        className: i,
        type: `text`,
        value: t,
        onChange: e => r(e.target.value)
    }), (0, I.jsxs)(`span`, {
        className: `ktbl-editor-wrap`,
        children: [a, n && (0, I.jsx)(`span`, {
            className: `ktbl-editor-msg`,
            title: n,
            children: n
        })]
    })
}

function Xe(e, t) {
    if (e === t) return !0;
    if (e.length !== t.length) return !1;
    for (let n = 0; n < e.length; n++)
        if (e[n] !== t[n]) return !1;
    return !0
}
var Ze = {
        glass: `glass-card`,
        opaque: `opaque-card`,
        strong: `glass-card-strong`
    },
    Qe = {
        none: ``,
        sm: `p-3`,
        md: `p-[18px_20px]`,
        lg: `p-6`
    },
    $e = (0, A.forwardRef)(({
        variant: e = `opaque`,
        padding: t = `md`,
        className: n,
        children: r,
        ...i
    }, a) => (0, I.jsx)(`div`, {
        ref: a,
        className: x(`transition-all duration-200`, Ze[e], Qe[t], n),
        ...i,
        children: r
    }));
$e.displayName = `Card`;
var et = (0, A.forwardRef)(({
    className: e,
    ...t
}, n) => (0, I.jsx)(`div`, {
    ref: n,
    className: x(`flex items-center justify-between mb-4`, e),
    ...t
}));
et.displayName = `CardHeader`;
var tt = (0, A.forwardRef)(({
    className: e,
    ...t
}, n) => (0, I.jsx)(`h3`, {
    ref: n,
    className: x(`text-[13px] font-semibold text-ink`, e),
    ...t
}));
tt.displayName = `CardTitle`;

function nt(e) {
    let t = A.useRef({
        value: e,
        previous: e
    });
    return A.useMemo(() => (t.current.value !== e && (t.current.previous = t.current.value, t.current.value = e), t.current.previous), [e])
}

function rt(e) {
    let [t, n] = A.useState(void 0);
    return s(() => {
        if (e) {
            n({
                width: e.offsetWidth,
                height: e.offsetHeight
            });
            let t = new ResizeObserver(t => {
                if (!Array.isArray(t) || !t.length) return;
                let r = t[0],
                    i, a;
                if (`borderBoxSize` in r) {
                    let e = r.borderBoxSize,
                        t = Array.isArray(e) ? e[0] : e;
                    i = t.inlineSize, a = t.blockSize
                } else i = e.offsetWidth, a = e.offsetHeight;
                n({
                    width: i,
                    height: a
                })
            });
            return t.observe(e, {
                box: `border-box`
            }), () => t.unobserve(e)
        } else n(void 0)
    }, [e]), t
}
var it = `Checkbox`,
    [at, ot] = o(it),
    [st, ct] = at(it);

function lt(e) {
    let {
        __scopeCheckbox: t,
        checked: n,
        children: r,
        defaultChecked: i,
        disabled: a,
        form: o,
        name: s,
        onCheckedChange: c,
        required: l,
        value: u = `on`,
        internal_do_not_use_render: d
    } = e, [f, m] = p({
        prop: n,
        defaultProp: i ? ? !1,
        onChange: c,
        caller: it
    }), [h, g] = A.useState(null), [_, v] = A.useState(null), y = A.useRef(!1), b = h ? !!o || !!h.closest(`form`) : !0, x = {
        checked: f,
        disabled: a,
        setChecked: m,
        control: h,
        setControl: g,
        name: s,
        form: o,
        value: u,
        hasConsumerStoppedPropagationRef: y,
        required: l,
        defaultChecked: Y(i) ? !1 : i,
        isFormControl: b,
        bubbleInput: _,
        setBubbleInput: v
    };
    return (0, I.jsx)(st, {
        scope: t,
        ...x,
        children: J(d) ? d(x) : r
    })
}
var ut = `CheckboxTrigger`,
    dt = A.forwardRef(({
        __scopeCheckbox: e,
        onKeyDown: t,
        onClick: n,
        ...r
    }, a) => {
        let {
            control: o,
            value: s,
            disabled: c,
            checked: l,
            required: u,
            setControl: d,
            setChecked: f,
            hasConsumerStoppedPropagationRef: p,
            isFormControl: g,
            bubbleInput: _
        } = ct(ut, e), v = i(a, d), y = A.useRef(l);
        return A.useEffect(() => {
            let e = o ? .form;
            if (e) {
                let t = () => f(y.current);
                return e.addEventListener(`reset`, t), () => e.removeEventListener(`reset`, t)
            }
        }, [o, f]), (0, I.jsx)(m.button, {
            type: `button`,
            role: `checkbox`,
            "aria-checked": Y(l) ? `mixed` : l,
            "aria-required": u,
            "data-state": gt(l),
            "data-disabled": c ? `` : void 0,
            disabled: c,
            value: s,
            ...r,
            ref: v,
            onKeyDown: h(t, e => {
                e.key === `Enter` && e.preventDefault()
            }),
            onClick: h(n, e => {
                f(e => Y(e) ? !0 : !e), _ && g && (p.current = e.isPropagationStopped(), p.current || e.stopPropagation())
            })
        })
    });
dt.displayName = ut;
var ft = A.forwardRef((e, t) => {
    let {
        __scopeCheckbox: n,
        name: r,
        checked: i,
        defaultChecked: a,
        required: o,
        disabled: s,
        value: c,
        onCheckedChange: l,
        form: u,
        ...d
    } = e;
    return (0, I.jsx)(lt, {
        __scopeCheckbox: n,
        checked: i,
        defaultChecked: a,
        disabled: s,
        required: o,
        onCheckedChange: l,
        name: r,
        form: u,
        value: c,
        internal_do_not_use_render: ({
            isFormControl: e
        }) => (0, I.jsxs)(I.Fragment, {
            children: [(0, I.jsx)(dt, { ...d,
                ref: t,
                __scopeCheckbox: n
            }), e && (0, I.jsx)(ht, {
                __scopeCheckbox: n
            })]
        })
    })
});
ft.displayName = it;
var q = `CheckboxIndicator`,
    pt = A.forwardRef((e, t) => {
        let {
            __scopeCheckbox: n,
            forceMount: r,
            ...i
        } = e, a = ct(q, n);
        return (0, I.jsx)(l, {
            present: r || Y(a.checked) || a.checked === !0,
            children: (0, I.jsx)(m.span, {
                "data-state": gt(a.checked),
                "data-disabled": a.disabled ? `` : void 0,
                ...i,
                ref: t,
                style: {
                    pointerEvents: `none`,
                    ...e.style
                }
            })
        })
    });
pt.displayName = q;
var mt = `CheckboxBubbleInput`,
    ht = A.forwardRef(({
        __scopeCheckbox: e,
        ...t
    }, n) => {
        let {
            control: r,
            hasConsumerStoppedPropagationRef: a,
            checked: o,
            defaultChecked: s,
            required: c,
            disabled: l,
            name: u,
            value: d,
            form: f,
            bubbleInput: p,
            setBubbleInput: h
        } = ct(mt, e), g = i(n, h), _ = nt(o), v = rt(r);
        A.useEffect(() => {
            let e = p;
            if (!e) return;
            let t = window.HTMLInputElement.prototype,
                n = Object.getOwnPropertyDescriptor(t, `checked`).set,
                r = !a.current;
            if (_ !== o && n) {
                let t = new Event(`click`, {
                    bubbles: r
                });
                e.indeterminate = Y(o), n.call(e, Y(o) ? !1 : o), e.dispatchEvent(t)
            }
        }, [p, _, o, a]);
        let y = A.useRef(Y(o) ? !1 : o);
        return (0, I.jsx)(m.input, {
            type: `checkbox`,
            "aria-hidden": !0,
            defaultChecked: s ? ? y.current,
            required: c,
            disabled: l,
            name: u,
            value: d,
            form: f,
            ...t,
            tabIndex: -1,
            ref: g,
            style: { ...t.style,
                ...v,
                position: `absolute`,
                pointerEvents: `none`,
                opacity: 0,
                margin: 0,
                transform: `translateX(-100%)`
            }
        })
    });
ht.displayName = mt;

function J(e) {
    return typeof e == `function`
}

function Y(e) {
    return e === `indeterminate`
}

function gt(e) {
    return Y(e) ? `indeterminate` : e ? `checked` : `unchecked`
}
var _t = (0, A.forwardRef)(({
    checked: e,
    onCheckedChange: t,
    disabled: n,
    label: r,
    id: i,
    className: a
}, o) => (0, I.jsxs)(`div`, {
    className: `flex items-center gap-2`,
    children: [(0, I.jsx)(ft, {
        ref: o,
        id: i,
        checked: e,
        onCheckedChange: t,
        disabled: n,
        className: x(`w-4 h-4 rounded border border-[var(--edge-soft)] bg-[var(--glass)]`, `data-[state=checked]:bg-[var(--accent)] data-[state=checked]:border-[var(--accent)]`, `transition-colors duration-150 outline-none`, `focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2`, `disabled:opacity-50 disabled:cursor-not-allowed`, a),
        children: (0, I.jsx)(pt, {
            className: `flex items-center justify-center text-white`,
            children: (0, I.jsx)(y, {
                className: `w-3 h-3`,
                strokeWidth: 3
            })
        })
    }), r ? (0, I.jsx)(`label`, {
        htmlFor: i,
        className: `text-sm text-[var(--ink)] cursor-pointer select-none`,
        children: r
    }) : null]
}));
_t.displayName = `Checkbox`;
var X = {
    present: `bg-[rgba(22,163,74,0.12)]  text-[var(--success)]  border-[rgba(22,163,74,0.20)]`,
    absent: `bg-[rgba(224,53,59,0.12)]  text-[var(--danger)]   border-[rgba(224,53,59,0.20)]`,
    leave: `bg-[rgba(46,99,255,0.12)]  text-[var(--info)]     border-[rgba(46,99,255,0.20)]`,
    wfh: `bg-[rgba(138,77,255,0.12)] text-[var(--accent-2)] border-[rgba(138,77,255,0.20)]`,
    new: `bg-[rgba(91,91,255,0.12)]  text-[var(--accent)]   border-[rgba(91,91,255,0.20)]`,
    inactive: `bg-[var(--ink-faint)]      text-[var(--ink-subtle)] border-[var(--edge-soft)]`,
    violet: `bg-[rgba(138,77,255,0.12)] text-[var(--accent-2)] border-[rgba(138,77,255,0.20)]`,
    teal: `bg-[rgba(20,184,166,0.12)] text-[#0d9488]         border-[rgba(20,184,166,0.20)]`,
    late: `bg-[rgba(224,138,0,0.12)]  text-[var(--warning)]  border-[rgba(224,138,0,0.20)]`,
    neutral: `bg-[var(--ink-faint)]      text-[var(--ink-muted)] border-[var(--edge-soft)]`,
    success: `bg-[rgba(22,163,74,0.12)]  text-[var(--success)]  border-[rgba(22,163,74,0.20)]`,
    warning: `bg-[rgba(224,138,0,0.12)]  text-[var(--warning)]  border-[rgba(224,138,0,0.20)]`,
    danger: `bg-[rgba(224,53,59,0.12)]  text-[var(--danger)]   border-[rgba(224,53,59,0.20)]`,
    info: `bg-[rgba(46,99,255,0.12)]  text-[var(--info)]     border-[rgba(46,99,255,0.20)]`
};

function vt({
    variant: e = `neutral`,
    label: t,
    dot: n = !0,
    className: r
}) {
    return (0, I.jsxs)(`span`, {
        className: x(`inline-flex items-center gap-1 px-2 py-0.5 text-xs font-medium rounded-full border`, X[e], r),
        children: [n && (0, I.jsx)(`span`, {
            className: `w-1.5 h-1.5 rounded-full bg-current opacity-80 flex-shrink-0`
        }), t]
    })
}
var Z = (0, A.forwardRef)(({
    label: e,
    error: t,
    hint: n,
    leadingIcon: r,
    trailingIcon: i,
    className: a,
    id: o,
    ...s
}, c) => {
    let l = o ? ? e ? .toLowerCase().replace(/\s+/g, `-`);
    return (0, I.jsxs)(`div`, {
        className: `flex flex-col gap-1`,
        children: [e ? (0, I.jsx)(`label`, {
            htmlFor: l,
            className: `text-sm font-medium text-[var(--ink)] leading-none`,
            children: e
        }) : null, (0, I.jsxs)(`div`, {
            className: `relative`,
            children: [r ? (0, I.jsx)(`span`, {
                className: `absolute left-3 top-1/2 -translate-y-1/2 text-[var(--ink-subtle)] flex items-center`,
                children: r
            }) : null, (0, I.jsx)(`input`, {
                ref: c,
                id: l,
                className: x(`w-full h-9 px-3 text-sm bg-[var(--glass)] backdrop-blur-sm`, `border border-[var(--edge-soft)] rounded-[var(--r-sm)]`, `text-[var(--ink)] placeholder:text-[var(--ink-subtle)]`, `transition-all duration-150`, `focus:outline-none focus:border-[var(--accent)] focus:bg-[var(--glass-strong)] focus:ring-2 focus:ring-[var(--accent-50)]`, `disabled:opacity-50 disabled:cursor-not-allowed`, t && `border-[var(--danger)] focus:border-[var(--danger)] focus:ring-[var(--danger)]/20`, r && `pl-9`, i && `pr-9`, a),
                ...s
            }), i ? (0, I.jsx)(`span`, {
                className: `absolute right-3 top-1/2 -translate-y-1/2 text-[var(--ink-subtle)] flex items-center`,
                children: i
            }) : null]
        }), t ? (0, I.jsx)(`p`, {
            className: `text-xs text-[var(--danger)]`,
            children: t
        }) : n ? (0, I.jsx)(`p`, {
            className: `text-xs text-[var(--ink-subtle)]`,
            children: n
        }) : null]
    })
});
Z.displayName = `Input`;

function yt(e) {
    let t = A.forwardRef((t, n) => {
        let {
            children: r,
            ...a
        } = t, o = null, s = !1, c = [];
        Et(r) && typeof At == `function` && (r = At(r._payload)), A.Children.forEach(r, e => {
            if (wt(e)) {
                s = !0;
                let t = e,
                    n = `child` in t.props ? t.props.child : t.props.children;
                Et(n) && typeof At == `function` && (n = At(n._payload)), o = xt(t, n), c.push(o ? .props ? .children)
            } else c.push(e)
        }), o ? o = A.cloneElement(o, void 0, c) : !s && A.Children.count(r) === 1 && A.isValidElement(r) && (o = r);
        let l = o ? Ct(o) : void 0,
            u = i(n, l);
        if (!o) {
            if (r || r === 0) throw Error(s ? kt(e) : Ot(e));
            return r
        }
        let d = St(a, o.props ? ? {});
        return o.type !== A.Fragment && (d.ref = n ? u : l), A.cloneElement(o, d)
    });
    return t.displayName = `${e}.Slot`, t
}
var bt = Symbol.for(`radix.slottable`),
    xt = (e, t) => {
        if (`child` in e.props) {
            let t = e.props.child;
            return A.isValidElement(t) ? A.cloneElement(t, void 0, e.props.children(t.props.children)) : null
        }
        return A.isValidElement(t) ? t : null
    };

function St(e, t) {
    let n = { ...t
    };
    for (let r in t) {
        let i = e[r],
            a = t[r];
        /^on[A-Z]/.test(r) ? i && a ? n[r] = (...e) => {
            let t = a(...e);
            return i(...e), t
        } : i && (n[r] = i) : r === `style` ? n[r] = { ...i,
            ...a
        } : r === `className` && (n[r] = [i, a].filter(Boolean).join(` `))
    }
    return { ...e,
        ...n
    }
}

function Ct(e) {
    let t = Object.getOwnPropertyDescriptor(e.props, `ref`) ? .get,
        n = t && `isReactWarning` in t && t.isReactWarning;
    return n ? e.ref : (t = Object.getOwnPropertyDescriptor(e, `ref`) ? .get, n = t && `isReactWarning` in t && t.isReactWarning, n ? e.props.ref : e.props.ref || e.ref)
}

function wt(e) {
    return A.isValidElement(e) && typeof e.type == `function` && `__radixId` in e.type && e.type.__radixId === bt
}
var Tt = Symbol.for(`react.lazy`);

function Et(e) {
    return typeof e == `object` && !!e && `$$typeof` in e && e.$$typeof === Tt && `_payload` in e && Dt(e._payload)
}

function Dt(e) {
    return typeof e == `object` && !!e && `then` in e
}
var Ot = e => `${e} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`,
    kt = e => `${e} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`,
    At = A.use,
    jt = [`a`, `button`, `div`, `form`, `h2`, `h3`, `img`, `input`, `label`, `li`, `nav`, `ol`, `p`, `select`, `span`, `svg`, `ul`].reduce((e, t) => {
        let n = yt(`Primitive.${t}`),
            r = A.forwardRef((e, r) => {
                let {
                    asChild: i,
                    ...a
                } = e, o = i ? n : t;
                return typeof window < `u` && (window[Symbol.for(`radix-ui`)] = !0), (0, I.jsx)(o, { ...a,
                    ref: r
                })
            });
        return r.displayName = `Primitive.${t}`, { ...e,
            [t]: r
        }
    }, {});

function Mt(e, t) {
    e && ue.flushSync(() => e.dispatchEvent(t))
}
var Nt = `DismissableLayer`,
    Pt = `dismissableLayer.update`,
    Ft = `dismissableLayer.pointerDownOutside`,
    It = `dismissableLayer.focusOutside`,
    Lt, Rt = A.createContext({
        layers: new Set,
        layersWithOutsidePointerEventsDisabled: new Set,
        branches: new Set,
        dismissableSurfaces: new Set
    }),
    zt = A.forwardRef((e, t) => {
        let {
            disableOutsidePointerEvents: n = !1,
            deferPointerDownOutside: r = !1,
            onEscapeKeyDown: o,
            onPointerDownOutside: s,
            onFocusOutside: c,
            onInteractOutside: l,
            onDismiss: u,
            ...d
        } = e, f = A.useContext(Rt), [p, m] = A.useState(null), g = p ? .ownerDocument ? ? globalThis ? .document, [, _] = A.useState({}), v = i(t, e => m(e)), y = Array.from(f.layers), [b] = [...f.layersWithOutsidePointerEventsDisabled].slice(-1), x = y.indexOf(b), S = p ? y.indexOf(p) : -1, C = f.layersWithOutsidePointerEventsDisabled.size > 0, w = S >= x, T = A.useRef(!1), E = Ht(e => {
            let t = e.target;
            if (!(t instanceof Node)) return;
            let n = [...f.branches].some(e => e.contains(t));
            !w || n || (s ? .(e), l ? .(e), e.defaultPrevented || u ? .())
        }, {
            ownerDocument: g,
            deferPointerDownOutside: r,
            isDeferredPointerDownOutsideRef: T,
            dismissableSurfaces: f.dismissableSurfaces
        }), D = Ut(e => {
            if (r && T.current) return;
            let t = e.target;
            [...f.branches].some(e => e.contains(t)) || (c ? .(e), l ? .(e), e.defaultPrevented || u ? .())
        }, g);
        return a(e => {
            S === f.layers.size - 1 && (o ? .(e), !e.defaultPrevented && u && (e.preventDefault(), u()))
        }, g), A.useEffect(() => {
            if (p) return n && (f.layersWithOutsidePointerEventsDisabled.size === 0 && (Lt = g.body.style.pointerEvents, g.body.style.pointerEvents = `none`), f.layersWithOutsidePointerEventsDisabled.add(p)), f.layers.add(p), Wt(), () => {
                n && (f.layersWithOutsidePointerEventsDisabled.delete(p), f.layersWithOutsidePointerEventsDisabled.size === 0 && (g.body.style.pointerEvents = Lt))
            }
        }, [p, g, n, f]), A.useEffect(() => () => {
            p && (f.layers.delete(p), f.layersWithOutsidePointerEventsDisabled.delete(p), Wt())
        }, [p, f]), A.useEffect(() => {
            let e = () => _({});
            return document.addEventListener(Pt, e), () => document.removeEventListener(Pt, e)
        }, []), (0, I.jsx)(jt.div, { ...d,
            ref: v,
            style: {
                pointerEvents: C ? w ? `auto` : `none` : void 0,
                ...e.style
            },
            onFocusCapture: h(e.onFocusCapture, D.onFocusCapture),
            onBlurCapture: h(e.onBlurCapture, D.onBlurCapture),
            onPointerDownCapture: h(e.onPointerDownCapture, E.onPointerDownCapture)
        })
    });
zt.displayName = Nt;
var Bt = `DismissableLayerBranch`,
    Vt = A.forwardRef((e, t) => {
        let n = A.useContext(Rt),
            r = A.useRef(null),
            a = i(t, r);
        return A.useEffect(() => {
            let e = r.current;
            if (e) return n.branches.add(e), () => {
                n.branches.delete(e)
            }
        }, [n.branches]), (0, I.jsx)(jt.div, { ...e,
            ref: a
        })
    });
Vt.displayName = Bt;

function Ht(e, t) {
    let {
        ownerDocument: n = globalThis ? .document,
        deferPointerDownOutside: r = !1,
        isDeferredPointerDownOutsideRef: i,
        dismissableSurfaces: a
    } = t, o = c(e), s = A.useRef(!1), l = A.useRef(!1), u = A.useRef(new Map), d = A.useRef(() => {});
    return A.useEffect(() => {
        function e() {
            l.current = !1, i.current = !1, u.current.clear()
        }

        function t() {
            return Array.from(u.current.values()).some(Boolean)
        }

        function c(e) {
            if (!l.current) return;
            let t = e.target;
            t instanceof Node && [...a].some(e => e.contains(t)) || u.current.set(e.type, !0), e.type === `click` && window.setTimeout(() => {
                l.current && d.current()
            }, 0)
        }

        function f(e) {
            l.current && u.current.set(e.type, !1)
        }
        let p = a => {
                if (a.target && !s.current) {
                    let s = function() {
                            n.removeEventListener(`click`, d.current);
                            let r = t();
                            e(), r || Gt(Ft, o, c, {
                                discrete: !0
                            })
                        },
                        c = {
                            originalEvent: a
                        };
                    l.current = !0, i.current = r && a.button === 0, u.current.clear(), !r || a.button !== 0 ? s() : (n.removeEventListener(`click`, d.current), d.current = s, n.addEventListener(`click`, d.current, {
                        once: !0
                    }))
                } else n.removeEventListener(`click`, d.current), e();
                s.current = !1
            },
            m = [`pointerup`, `mousedown`, `mouseup`, `touchstart`, `touchend`, `click`];
        for (let e of m) n.addEventListener(e, c, !0), n.addEventListener(e, f);
        let h = window.setTimeout(() => {
            n.addEventListener(`pointerdown`, p)
        }, 0);
        return () => {
            window.clearTimeout(h), n.removeEventListener(`pointerdown`, p), n.removeEventListener(`click`, d.current);
            for (let e of m) n.removeEventListener(e, c, !0), n.removeEventListener(e, f)
        }
    }, [n, o, r, i, a]), {
        onPointerDownCapture: () => s.current = !0
    }
}

function Ut(e, t = globalThis ? .document) {
    let n = c(e),
        r = A.useRef(!1);
    return A.useEffect(() => {
        let e = e => {
            e.target && !r.current && Gt(It, n, {
                originalEvent: e
            }, {
                discrete: !1
            })
        };
        return t.addEventListener(`focusin`, e), () => t.removeEventListener(`focusin`, e)
    }, [t, n]), {
        onFocusCapture: () => r.current = !0,
        onBlurCapture: () => r.current = !1
    }
}

function Wt() {
    let e = new CustomEvent(Pt);
    document.dispatchEvent(e)
}

function Gt(e, t, n, {
    discrete: r
}) {
    let i = n.originalEvent.target,
        a = new CustomEvent(e, {
            bubbles: !1,
            cancelable: !0,
            detail: n
        });
    t && i.addEventListener(e, t, {
        once: !0
    }), r ? Mt(i, a) : i.dispatchEvent(a)
}
var Kt = `focusScope.autoFocusOnMount`,
    qt = `focusScope.autoFocusOnUnmount`,
    Jt = {
        bubbles: !1,
        cancelable: !0
    },
    Yt = `FocusScope`,
    Xt = A.forwardRef((e, t) => {
        let {
            loop: n = !1,
            trapped: r = !1,
            onMountAutoFocus: a,
            onUnmountAutoFocus: o,
            ...s
        } = e, [l, u] = A.useState(null), d = c(a), f = c(o), p = A.useRef(null), m = i(t, e => u(e)), h = A.useRef({
            paused: !1,
            pause() {
                this.paused = !0
            },
            resume() {
                this.paused = !1
            }
        }).current;
        A.useEffect(() => {
            if (r) {
                let e = function(e) {
                        if (h.paused || !l) return;
                        let t = e.target;
                        l.contains(t) ? p.current = t : rn(p.current, {
                            select: !0
                        })
                    },
                    t = function(e) {
                        if (h.paused || !l) return;
                        let t = e.relatedTarget;
                        t !== null && (l.contains(t) || rn(p.current, {
                            select: !0
                        }))
                    },
                    n = function(e) {
                        if (document.activeElement === document.body)
                            for (let t of e) t.removedNodes.length > 0 && rn(l)
                    };
                document.addEventListener(`focusin`, e), document.addEventListener(`focusout`, t);
                let r = new MutationObserver(n);
                return l && r.observe(l, {
                    childList: !0,
                    subtree: !0
                }), () => {
                    document.removeEventListener(`focusin`, e), document.removeEventListener(`focusout`, t), r.disconnect()
                }
            }
        }, [r, l, h.paused]), A.useEffect(() => {
            if (l) {
                an.add(h);
                let e = document.activeElement;
                if (!l.contains(e)) {
                    let t = new CustomEvent(Kt, Jt);
                    l.addEventListener(Kt, d), l.dispatchEvent(t), t.defaultPrevented || (Zt(cn($t(l)), {
                        select: !0
                    }), document.activeElement === e && rn(l))
                }
                return () => {
                    l.removeEventListener(Kt, d), setTimeout(() => {
                        let t = new CustomEvent(qt, Jt);
                        l.addEventListener(qt, f), l.dispatchEvent(t), t.defaultPrevented || rn(e ? ? document.body, {
                            select: !0
                        }), l.removeEventListener(qt, f), an.remove(h)
                    }, 0)
                }
            }
        }, [l, d, f, h]);
        let g = A.useCallback(e => {
            if (!n && !r || h.paused) return;
            let t = e.key === `Tab` && !e.altKey && !e.ctrlKey && !e.metaKey,
                i = document.activeElement;
            if (t && i) {
                let t = e.currentTarget,
                    [r, a] = Qt(t);
                r && a ? !e.shiftKey && i === a ? (e.preventDefault(), n && rn(r, {
                    select: !0
                })) : e.shiftKey && i === r && (e.preventDefault(), n && rn(a, {
                    select: !0
                })) : i === t && e.preventDefault()
            }
        }, [n, r, h.paused]);
        return (0, I.jsx)(jt.div, {
            tabIndex: -1,
            ...s,
            ref: m,
            onKeyDown: g
        })
    });
Xt.displayName = Yt;

function Zt(e, {
    select: t = !1
} = {}) {
    let n = document.activeElement;
    for (let r of e)
        if (rn(r, {
                select: t
            }), document.activeElement !== n) return
}

function Qt(e) {
    let t = $t(e);
    return [en(t, e), en(t.reverse(), e)]
}

function $t(e) {
    let t = [],
        n = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, {
            acceptNode: e => {
                let t = e.tagName === `INPUT` && e.type === `hidden`;
                return e.disabled || e.hidden || t ? NodeFilter.FILTER_SKIP : e.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP
            }
        });
    for (; n.nextNode();) t.push(n.currentNode);
    return t
}

function en(e, t) {
    for (let n of e)
        if (!tn(n, {
                upTo: t
            })) return n
}

function tn(e, {
    upTo: t
}) {
    if (getComputedStyle(e).visibility === `hidden`) return !0;
    for (; e;) {
        if (t !== void 0 && e === t) return !1;
        if (getComputedStyle(e).display === `none`) return !0;
        e = e.parentElement
    }
    return !1
}

function nn(e) {
    return e instanceof HTMLInputElement && `select` in e
}

function rn(e, {
    select: t = !1
} = {}) {
    if (e && e.focus) {
        let n = document.activeElement;
        e.focus({
            preventScroll: !0
        }), e !== n && nn(e) && t && e.select()
    }
}
var an = on();

function on() {
    let e = [];
    return {
        add(t) {
            let n = e[0];
            t !== n && n ? .pause(), e = sn(e, t), e.unshift(t)
        },
        remove(t) {
            e = sn(e, t), e[0] ? .resume()
        }
    }
}

function sn(e, t) {
    let n = [...e],
        r = n.indexOf(t);
    return r !== -1 && n.splice(r, 1), n
}

function cn(e) {
    return e.filter(e => e.tagName !== `A`)
}
var ln = [`top`, `right`, `bottom`, `left`],
    un = Math.min,
    Q = Math.max,
    dn = Math.round,
    fn = Math.floor,
    pn = e => ({
        x: e,
        y: e
    }),
    mn = {
        left: `right`,
        right: `left`,
        bottom: `top`,
        top: `bottom`
    };

function hn(e, t, n) {
    return Q(e, un(t, n))
}

function gn(e, t) {
    return typeof e == `function` ? e(t) : e
}

function _n(e) {
    return e.split(`-`)[0]
}

function vn(e) {
    return e.split(`-`)[1]
}

function yn(e) {
    return e === `x` ? `y` : `x`
}

function bn(e) {
    return e === `y` ? `height` : `width`
}

function xn(e) {
    let t = e[0];
    return t === `t` || t === `b` ? `y` : `x`
}

function Sn(e) {
    return yn(xn(e))
}

function Cn(e, t, n) {
    n === void 0 && (n = !1);
    let r = vn(e),
        i = Sn(e),
        a = bn(i),
        o = i === `x` ? r === (n ? `end` : `start`) ? `right` : `left` : r === `start` ? `bottom` : `top`;
    return t.reference[a] > t.floating[a] && (o = Mn(o)), [o, Mn(o)]
}

function wn(e) {
    let t = Mn(e);
    return [Tn(e), t, Tn(t)]
}

function Tn(e) {
    return e.includes(`start`) ? e.replace(`start`, `end`) : e.replace(`end`, `start`)
}
var En = [`left`, `right`],
    Dn = [`right`, `left`],
    On = [`top`, `bottom`],
    kn = [`bottom`, `top`];

function An(e, t, n) {
    switch (e) {
        case `top`:
        case `bottom`:
            return n ? t ? Dn : En : t ? En : Dn;
        case `left`:
        case `right`:
            return t ? On : kn;
        default:
            return []
    }
}

function jn(e, t, n, r) {
    let i = vn(e),
        a = An(_n(e), n === `start`, r);
    return i && (a = a.map(e => e + `-` + i), t && (a = a.concat(a.map(Tn)))), a
}

function Mn(e) {
    let t = _n(e);
    return mn[t] + e.slice(t.length)
}

function Nn(e) {
    return {
        top: 0,
        right: 0,
        bottom: 0,
        left: 0,
        ...e
    }
}

function Pn(e) {
    return typeof e == `number` ? {
        top: e,
        right: e,
        bottom: e,
        left: e
    } : Nn(e)
}

function Fn(e) {
    let {
        x: t,
        y: n,
        width: r,
        height: i
    } = e;
    return {
        width: r,
        height: i,
        top: n,
        left: t,
        right: t + r,
        bottom: n + i,
        x: t,
        y: n
    }
}

function In(e, t, n) {
    let {
        reference: r,
        floating: i
    } = e, a = xn(t), o = Sn(t), s = bn(o), c = _n(t), l = a === `y`, u = r.x + r.width / 2 - i.width / 2, d = r.y + r.height / 2 - i.height / 2, f = r[s] / 2 - i[s] / 2, p;
    switch (c) {
        case `top`:
            p = {
                x: u,
                y: r.y - i.height
            };
            break;
        case `bottom`:
            p = {
                x: u,
                y: r.y + r.height
            };
            break;
        case `right`:
            p = {
                x: r.x + r.width,
                y: d
            };
            break;
        case `left`:
            p = {
                x: r.x - i.width,
                y: d
            };
            break;
        default:
            p = {
                x: r.x,
                y: r.y
            }
    }
    switch (vn(t)) {
        case `start`:
            p[o] -= f * (n && l ? -1 : 1);
            break;
        case `end`:
            p[o] += f * (n && l ? -1 : 1);
            break
    }
    return p
}
async function Ln(e, t) {
    t === void 0 && (t = {});
    let {
        x: n,
        y: r,
        platform: i,
        rects: a,
        elements: o,
        strategy: s
    } = e, {
        boundary: c = `clippingAncestors`,
        rootBoundary: l = `viewport`,
        elementContext: u = `floating`,
        altBoundary: d = !1,
        padding: f = 0
    } = gn(t, e), p = Pn(f), m = o[d ? u === `floating` ? `reference` : `floating` : u], h = Fn(await i.getClippingRect({
        element: await (i.isElement == null ? void 0 : i.isElement(m)) ? ? !0 ? m : m.contextElement || await (i.getDocumentElement == null ? void 0 : i.getDocumentElement(o.floating)),
        boundary: c,
        rootBoundary: l,
        strategy: s
    })), g = u === `floating` ? {
        x: n,
        y: r,
        width: a.floating.width,
        height: a.floating.height
    } : a.reference, _ = await (i.getOffsetParent == null ? void 0 : i.getOffsetParent(o.floating)), v = await (i.isElement == null ? void 0 : i.isElement(_)) && await (i.getScale == null ? void 0 : i.getScale(_)) || {
        x: 1,
        y: 1
    }, y = Fn(i.convertOffsetParentRelativeRectToViewportRelativeRect ? await i.convertOffsetParentRelativeRectToViewportRelativeRect({
        elements: o,
        rect: g,
        offsetParent: _,
        strategy: s
    }) : g);
    return {
        top: (h.top - y.top + p.top) / v.y,
        bottom: (y.bottom - h.bottom + p.bottom) / v.y,
        left: (h.left - y.left + p.left) / v.x,
        right: (y.right - h.right + p.right) / v.x
    }
}
var Rn = 50,
    zn = async (e, t, n) => {
        let {
            placement: r = `bottom`,
            strategy: i = `absolute`,
            middleware: a = [],
            platform: o
        } = n, s = o.detectOverflow ? o : { ...o,
            detectOverflow: Ln
        }, c = await (o.isRTL == null ? void 0 : o.isRTL(t)), l = await o.getElementRects({
            reference: e,
            floating: t,
            strategy: i
        }), {
            x: u,
            y: d
        } = In(l, r, c), f = r, p = 0, m = {};
        for (let n = 0; n < a.length; n++) {
            let h = a[n];
            if (!h) continue;
            let {
                name: g,
                fn: _
            } = h, {
                x: v,
                y,
                data: b,
                reset: x
            } = await _({
                x: u,
                y: d,
                initialPlacement: r,
                placement: f,
                strategy: i,
                middlewareData: m,
                rects: l,
                platform: s,
                elements: {
                    reference: e,
                    floating: t
                }
            });
            u = v ? ? u, d = y ? ? d, m[g] = { ...m[g],
                ...b
            }, x && p < Rn && (p++, typeof x == `object` && (x.placement && (f = x.placement), x.rects && (l = x.rects === !0 ? await o.getElementRects({
                reference: e,
                floating: t,
                strategy: i
            }) : x.rects), {
                x: u,
                y: d
            } = In(l, f, c)), n = -1)
        }
        return {
            x: u,
            y: d,
            placement: f,
            strategy: i,
            middlewareData: m
        }
    },
    Bn = e => ({
        name: `arrow`,
        options: e,
        async fn(t) {
            let {
                x: n,
                y: r,
                placement: i,
                rects: a,
                platform: o,
                elements: s,
                middlewareData: c
            } = t, {
                element: l,
                padding: u = 0
            } = gn(e, t) || {};
            if (l == null) return {};
            let d = Pn(u),
                f = {
                    x: n,
                    y: r
                },
                p = Sn(i),
                m = bn(p),
                h = await o.getDimensions(l),
                g = p === `y`,
                _ = g ? `top` : `left`,
                v = g ? `bottom` : `right`,
                y = g ? `clientHeight` : `clientWidth`,
                b = a.reference[m] + a.reference[p] - f[p] - a.floating[m],
                x = f[p] - a.reference[p],
                S = await (o.getOffsetParent == null ? void 0 : o.getOffsetParent(l)),
                C = S ? S[y] : 0;
            (!C || !await (o.isElement == null ? void 0 : o.isElement(S))) && (C = s.floating[y] || a.floating[m]);
            let w = b / 2 - x / 2,
                T = C / 2 - h[m] / 2 - 1,
                E = un(d[_], T),
                D = un(d[v], T),
                O = E,
                k = C - h[m] - D,
                A = C / 2 - h[m] / 2 + w,
                j = hn(O, A, k),
                M = !c.arrow && vn(i) != null && A !== j && a.reference[m] / 2 - (A < O ? E : D) - h[m] / 2 < 0,
                N = M ? A < O ? A - O : A - k : 0;
            return {
                [p]: f[p] + N,
                data: {
                    [p]: j,
                    centerOffset: A - j - N,
                    ...M && {
                        alignmentOffset: N
                    }
                },
                reset: M
            }
        }
    }),
    Vn = function(e) {
        return e === void 0 && (e = {}), {
            name: `flip`,
            options: e,
            async fn(t) {
                var n;
                let {
                    placement: r,
                    middlewareData: i,
                    rects: a,
                    initialPlacement: o,
                    platform: s,
                    elements: c
                } = t, {
                    mainAxis: l = !0,
                    crossAxis: u = !0,
                    fallbackPlacements: d,
                    fallbackStrategy: f = `bestFit`,
                    fallbackAxisSideDirection: p = `none`,
                    flipAlignment: m = !0,
                    ...h
                } = gn(e, t);
                if ((n = i.arrow) != null && n.alignmentOffset) return {};
                let g = _n(r),
                    _ = xn(o),
                    v = _n(o) === o,
                    y = await (s.isRTL == null ? void 0 : s.isRTL(c.floating)),
                    b = d || (v || !m ? [Mn(o)] : wn(o)),
                    x = p !== `none`;
                !d && x && b.push(...jn(o, m, p, y));
                let S = [o, ...b],
                    C = await s.detectOverflow(t, h),
                    w = [],
                    T = i.flip ? .overflows || [];
                if (l && w.push(C[g]), u) {
                    let e = Cn(r, a, y);
                    w.push(C[e[0]], C[e[1]])
                }
                if (T = [...T, {
                        placement: r,
                        overflows: w
                    }], !w.every(e => e <= 0)) {
                    let e = (i.flip ? .index || 0) + 1,
                        t = S[e];
                    if (t && (!(u === `alignment` && _ !== xn(t)) || T.every(e => xn(e.placement) === _ ? e.overflows[0] > 0 : !0))) return {
                        data: {
                            index: e,
                            overflows: T
                        },
                        reset: {
                            placement: t
                        }
                    };
                    let n = T.filter(e => e.overflows[0] <= 0).sort((e, t) => e.overflows[1] - t.overflows[1])[0] ? .placement;
                    if (!n) switch (f) {
                        case `bestFit`:
                            {
                                let e = T.filter(e => {
                                    if (x) {
                                        let t = xn(e.placement);
                                        return t === _ || t === `y`
                                    }
                                    return !0
                                }).map(e => [e.placement, e.overflows.filter(e => e > 0).reduce((e, t) => e + t, 0)]).sort((e, t) => e[1] - t[1])[0] ? .[0];e && (n = e);
                                break
                            }
                        case `initialPlacement`:
                            n = o;
                            break
                    }
                    if (r !== n) return {
                        reset: {
                            placement: n
                        }
                    }
                }
                return {}
            }
        }
    };

function Hn(e, t) {
    return {
        top: e.top - t.height,
        right: e.right - t.width,
        bottom: e.bottom - t.height,
        left: e.left - t.width
    }
}

function Un(e) {
    return ln.some(t => e[t] >= 0)
}
var Wn = function(e) {
        return e === void 0 && (e = {}), {
            name: `hide`,
            options: e,
            async fn(t) {
                let {
                    rects: n,
                    platform: r
                } = t, {
                    strategy: i = `referenceHidden`,
                    ...a
                } = gn(e, t);
                switch (i) {
                    case `referenceHidden`:
                        {
                            let e = Hn(await r.detectOverflow(t, { ...a,
                                elementContext: `reference`
                            }), n.reference);
                            return {
                                data: {
                                    referenceHiddenOffsets: e,
                                    referenceHidden: Un(e)
                                }
                            }
                        }
                    case `escaped`:
                        {
                            let e = Hn(await r.detectOverflow(t, { ...a,
                                altBoundary: !0
                            }), n.floating);
                            return {
                                data: {
                                    escapedOffsets: e,
                                    escaped: Un(e)
                                }
                            }
                        }
                    default:
                        return {}
                }
            }
        }
    },
    Gn = new Set([`left`, `top`]);
async function Kn(e, t) {
    let {
        placement: n,
        platform: r,
        elements: i
    } = e, a = await (r.isRTL == null ? void 0 : r.isRTL(i.floating)), o = _n(n), s = vn(n), c = xn(n) === `y`, l = Gn.has(o) ? -1 : 1, u = a && c ? -1 : 1, d = gn(t, e), {
        mainAxis: f,
        crossAxis: p,
        alignmentAxis: m
    } = typeof d == `number` ? {
        mainAxis: d,
        crossAxis: 0,
        alignmentAxis: null
    } : {
        mainAxis: d.mainAxis || 0,
        crossAxis: d.crossAxis || 0,
        alignmentAxis: d.alignmentAxis
    };
    return s && typeof m == `number` && (p = s === `end` ? m * -1 : m), c ? {
        x: p * u,
        y: f * l
    } : {
        x: f * l,
        y: p * u
    }
}
var qn = function(e) {
        return e === void 0 && (e = 0), {
            name: `offset`,
            options: e,
            async fn(t) {
                var n;
                let {
                    x: r,
                    y: i,
                    placement: a,
                    middlewareData: o
                } = t, s = await Kn(t, e);
                return a === o.offset ? .placement && (n = o.arrow) != null && n.alignmentOffset ? {} : {
                    x: r + s.x,
                    y: i + s.y,
                    data: { ...s,
                        placement: a
                    }
                }
            }
        }
    },
    Jn = function(e) {
        return e === void 0 && (e = {}), {
            name: `shift`,
            options: e,
            async fn(t) {
                let {
                    x: n,
                    y: r,
                    placement: i,
                    platform: a
                } = t, {
                    mainAxis: o = !0,
                    crossAxis: s = !1,
                    limiter: c = {
                        fn: e => {
                            let {
                                x: t,
                                y: n
                            } = e;
                            return {
                                x: t,
                                y: n
                            }
                        }
                    },
                    ...l
                } = gn(e, t), u = {
                    x: n,
                    y: r
                }, d = await a.detectOverflow(t, l), f = xn(_n(i)), p = yn(f), m = u[p], h = u[f];
                if (o) {
                    let e = p === `y` ? `top` : `left`,
                        t = p === `y` ? `bottom` : `right`,
                        n = m + d[e],
                        r = m - d[t];
                    m = hn(n, m, r)
                }
                if (s) {
                    let e = f === `y` ? `top` : `left`,
                        t = f === `y` ? `bottom` : `right`,
                        n = h + d[e],
                        r = h - d[t];
                    h = hn(n, h, r)
                }
                let g = c.fn({ ...t,
                    [p]: m,
                    [f]: h
                });
                return { ...g,
                    data: {
                        x: g.x - n,
                        y: g.y - r,
                        enabled: {
                            [p]: o,
                            [f]: s
                        }
                    }
                }
            }
        }
    },
    Yn = function(e) {
        return e === void 0 && (e = {}), {
            options: e,
            fn(t) {
                let {
                    x: n,
                    y: r,
                    placement: i,
                    rects: a,
                    middlewareData: o
                } = t, {
                    offset: s = 0,
                    mainAxis: c = !0,
                    crossAxis: l = !0
                } = gn(e, t), u = {
                    x: n,
                    y: r
                }, d = xn(i), f = yn(d), p = u[f], m = u[d], h = gn(s, t), g = typeof h == `number` ? {
                    mainAxis: h,
                    crossAxis: 0
                } : {
                    mainAxis: 0,
                    crossAxis: 0,
                    ...h
                };
                if (c) {
                    let e = f === `y` ? `height` : `width`,
                        t = a.reference[f] - a.floating[e] + g.mainAxis,
                        n = a.reference[f] + a.reference[e] - g.mainAxis;
                    p < t ? p = t : p > n && (p = n)
                }
                if (l) {
                    let e = f === `y` ? `width` : `height`,
                        t = Gn.has(_n(i)),
                        n = a.reference[d] - a.floating[e] + (t && o.offset ? .[d] || 0) + (t ? 0 : g.crossAxis),
                        r = a.reference[d] + a.reference[e] + (t ? 0 : o.offset ? .[d] || 0) - (t ? g.crossAxis : 0);
                    m < n ? m = n : m > r && (m = r)
                }
                return {
                    [f]: p,
                    [d]: m
                }
            }
        }
    },
    Xn = function(e) {
        return e === void 0 && (e = {}), {
            name: `size`,
            options: e,
            async fn(t) {
                var n, r;
                let {
                    placement: i,
                    rects: a,
                    platform: o,
                    elements: s
                } = t, {
                    apply: c = () => {},
                    ...l
                } = gn(e, t), u = await o.detectOverflow(t, l), d = _n(i), f = vn(i), p = xn(i) === `y`, {
                    width: m,
                    height: h
                } = a.floating, g, _;
                d === `top` || d === `bottom` ? (g = d, _ = f === (await (o.isRTL == null ? void 0 : o.isRTL(s.floating)) ? `start` : `end`) ? `left` : `right`) : (_ = d, g = f === `end` ? `top` : `bottom`);
                let v = h - u.top - u.bottom,
                    y = m - u.left - u.right,
                    b = un(h - u[g], v),
                    x = un(m - u[_], y),
                    S = !t.middlewareData.shift,
                    C = b,
                    w = x;
                if ((n = t.middlewareData.shift) != null && n.enabled.x && (w = y), (r = t.middlewareData.shift) != null && r.enabled.y && (C = v), S && !f) {
                    let e = Q(u.left, 0),
                        t = Q(u.right, 0),
                        n = Q(u.top, 0),
                        r = Q(u.bottom, 0);
                    p ? w = m - 2 * (e !== 0 || t !== 0 ? e + t : Q(u.left, u.right)) : C = h - 2 * (n !== 0 || r !== 0 ? n + r : Q(u.top, u.bottom))
                }
                await c({ ...t,
                    availableWidth: w,
                    availableHeight: C
                });
                let T = await o.getDimensions(s.floating);
                return m !== T.width || h !== T.height ? {
                    reset: {
                        rects: !0
                    }
                } : {}
            }
        }
    };

function Zn() {
    return typeof window < `u`
}

function Qn(e) {
    return er(e) ? (e.nodeName || ``).toLowerCase() : `#document`
}

function $(e) {
    var t;
    return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window
}

function $n(e) {
    return ((er(e) ? e.ownerDocument : e.document) || window.document) ? .documentElement
}

function er(e) {
    return Zn() ? e instanceof Node || e instanceof $(e).Node : !1
}

function tr(e) {
    return Zn() ? e instanceof Element || e instanceof $(e).Element : !1
}

function nr(e) {
    return Zn() ? e instanceof HTMLElement || e instanceof $(e).HTMLElement : !1
}

function rr(e) {
    return !Zn() || typeof ShadowRoot > `u` ? !1 : e instanceof ShadowRoot || e instanceof $(e).ShadowRoot
}

function ir(e) {
    let {
        overflow: t,
        overflowX: n,
        overflowY: r,
        display: i
    } = hr(e);
    return /auto|scroll|overlay|hidden|clip/.test(t + r + n) && i !== `inline` && i !== `contents`
}

function ar(e) {
    return /^(table|td|th)$/.test(Qn(e))
}

function or(e) {
    try {
        if (e.matches(`:popover-open`)) return !0
    } catch {}
    try {
        return e.matches(`:modal`)
    } catch {
        return !1
    }
}
var sr = /transform|translate|scale|rotate|perspective|filter/,
    cr = /paint|layout|strict|content/,
    lr = e => !!e && e !== `none`,
    ur;

function dr(e) {
    let t = tr(e) ? hr(e) : e;
    return lr(t.transform) || lr(t.translate) || lr(t.scale) || lr(t.rotate) || lr(t.perspective) || !pr() && (lr(t.backdropFilter) || lr(t.filter)) || sr.test(t.willChange || ``) || cr.test(t.contain || ``)
}

function fr(e) {
    let t = _r(e);
    for (; nr(t) && !mr(t);) {
        if (dr(t)) return t;
        if (or(t)) return null;
        t = _r(t)
    }
    return null
}

function pr() {
    return ur ? ? = typeof CSS < `u` && CSS.supports && CSS.supports(`-webkit-backdrop-filter`, `none`), ur
}

function mr(e) {
    return /^(html|body|#document)$/.test(Qn(e))
}

function hr(e) {
    return $(e).getComputedStyle(e)
}

function gr(e) {
    return tr(e) ? {
        scrollLeft: e.scrollLeft,
        scrollTop: e.scrollTop
    } : {
        scrollLeft: e.scrollX,
        scrollTop: e.scrollY
    }
}

function _r(e) {
    if (Qn(e) === `html`) return e;
    let t = e.assignedSlot || e.parentNode || rr(e) && e.host || $n(e);
    return rr(t) ? t.host : t
}

function vr(e) {
    let t = _r(e);
    return mr(t) ? e.ownerDocument ? e.ownerDocument.body : e.body : nr(t) && ir(t) ? t : vr(t)
}

function yr(e, t, n) {
    t === void 0 && (t = []), n === void 0 && (n = !0);
    let r = vr(e),
        i = r === e.ownerDocument ? .body,
        a = $(r);
    if (i) {
        let e = br(a);
        return t.concat(a, a.visualViewport || [], ir(r) ? r : [], e && n ? yr(e) : [])
    } else return t.concat(r, yr(r, [], n))
}

function br(e) {
    return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null
}

function xr(e) {
    let t = hr(e),
        n = parseFloat(t.width) || 0,
        r = parseFloat(t.height) || 0,
        i = nr(e),
        a = i ? e.offsetWidth : n,
        o = i ? e.offsetHeight : r,
        s = dn(n) !== a || dn(r) !== o;
    return s && (n = a, r = o), {
        width: n,
        height: r,
        $: s
    }
}

function Sr(e) {
    return tr(e) ? e : e.contextElement
}

function Cr(e) {
    let t = Sr(e);
    if (!nr(t)) return pn(1);
    let n = t.getBoundingClientRect(),
        {
            width: r,
            height: i,
            $: a
        } = xr(t),
        o = (a ? dn(n.width) : n.width) / r,
        s = (a ? dn(n.height) : n.height) / i;
    return (!o || !Number.isFinite(o)) && (o = 1), (!s || !Number.isFinite(s)) && (s = 1), {
        x: o,
        y: s
    }
}
var wr = pn(0);

function Tr(e) {
    let t = $(e);
    return !pr() || !t.visualViewport ? wr : {
        x: t.visualViewport.offsetLeft,
        y: t.visualViewport.offsetTop
    }
}

function Er(e, t, n) {
    return t === void 0 && (t = !1), !n || t && n !== $(e) ? !1 : t
}

function Dr(e, t, n, r) {
    t === void 0 && (t = !1), n === void 0 && (n = !1);
    let i = e.getBoundingClientRect(),
        a = Sr(e),
        o = pn(1);
    t && (r ? tr(r) && (o = Cr(r)) : o = Cr(e));
    let s = Er(a, n, r) ? Tr(a) : pn(0),
        c = (i.left + s.x) / o.x,
        l = (i.top + s.y) / o.y,
        u = i.width / o.x,
        d = i.height / o.y;
    if (a) {
        let e = $(a),
            t = r && tr(r) ? $(r) : r,
            n = e,
            i = br(n);
        for (; i && r && t !== n;) {
            let e = Cr(i),
                t = i.getBoundingClientRect(),
                r = hr(i),
                a = t.left + (i.clientLeft + parseFloat(r.paddingLeft)) * e.x,
                o = t.top + (i.clientTop + parseFloat(r.paddingTop)) * e.y;
            c *= e.x, l *= e.y, u *= e.x, d *= e.y, c += a, l += o, n = $(i), i = br(n)
        }
    }
    return Fn({
        width: u,
        height: d,
        x: c,
        y: l
    })
}

function Or(e, t) {
    let n = gr(e).scrollLeft;
    return t ? t.left + n : Dr($n(e)).left + n
}

function kr(e, t) {
    let n = e.getBoundingClientRect();
    return {
        x: n.left + t.scrollLeft - Or(e, n),
        y: n.top + t.scrollTop
    }
}

function Ar(e) {
    let {
        elements: t,
        rect: n,
        offsetParent: r,
        strategy: i
    } = e, a = i === `fixed`, o = $n(r), s = t ? or(t.floating) : !1;
    if (r === o || s && a) return n;
    let c = {
            scrollLeft: 0,
            scrollTop: 0
        },
        l = pn(1),
        u = pn(0),
        d = nr(r);
    if ((d || !d && !a) && ((Qn(r) !== `body` || ir(o)) && (c = gr(r)), d)) {
        let e = Dr(r);
        l = Cr(r), u.x = e.x + r.clientLeft, u.y = e.y + r.clientTop
    }
    let f = o && !d && !a ? kr(o, c) : pn(0);
    return {
        width: n.width * l.x,
        height: n.height * l.y,
        x: n.x * l.x - c.scrollLeft * l.x + u.x + f.x,
        y: n.y * l.y - c.scrollTop * l.y + u.y + f.y
    }
}

function jr(e) {
    return Array.from(e.getClientRects())
}

function Mr(e) {
    let t = $n(e),
        n = gr(e),
        r = e.ownerDocument.body,
        i = Q(t.scrollWidth, t.clientWidth, r.scrollWidth, r.clientWidth),
        a = Q(t.scrollHeight, t.clientHeight, r.scrollHeight, r.clientHeight),
        o = -n.scrollLeft + Or(e),
        s = -n.scrollTop;
    return hr(r).direction === `rtl` && (o += Q(t.clientWidth, r.clientWidth) - i), {
        width: i,
        height: a,
        x: o,
        y: s
    }
}
var Nr = 25;

function Pr(e, t) {
    let n = $(e),
        r = $n(e),
        i = n.visualViewport,
        a = r.clientWidth,
        o = r.clientHeight,
        s = 0,
        c = 0;
    if (i) {
        a = i.width, o = i.height;
        let e = pr();
        (!e || e && t === `fixed`) && (s = i.offsetLeft, c = i.offsetTop)
    }
    let l = Or(r);
    if (l <= 0) {
        let e = r.ownerDocument,
            t = e.body,
            n = getComputedStyle(t),
            i = e.compatMode === `CSS1Compat` && parseFloat(n.marginLeft) + parseFloat(n.marginRight) || 0,
            o = Math.abs(r.clientWidth - t.clientWidth - i);
        o <= Nr && (a -= o)
    } else l <= Nr && (a += l);
    return {
        width: a,
        height: o,
        x: s,
        y: c
    }
}

function Fr(e, t) {
    let n = Dr(e, !0, t === `fixed`),
        r = n.top + e.clientTop,
        i = n.left + e.clientLeft,
        a = nr(e) ? Cr(e) : pn(1);
    return {
        width: e.clientWidth * a.x,
        height: e.clientHeight * a.y,
        x: i * a.x,
        y: r * a.y
    }
}

function Ir(e, t, n) {
    let r;
    if (t === `viewport`) r = Pr(e, n);
    else if (t === `document`) r = Mr($n(e));
    else if (tr(t)) r = Fr(t, n);
    else {
        let n = Tr(e);
        r = {
            x: t.x - n.x,
            y: t.y - n.y,
            width: t.width,
            height: t.height
        }
    }
    return Fn(r)
}

function Lr(e, t) {
    let n = _r(e);
    return n === t || !tr(n) || mr(n) ? !1 : hr(n).position === `fixed` || Lr(n, t)
}

function Rr(e, t) {
    let n = t.get(e);
    if (n) return n;
    let r = yr(e, [], !1).filter(e => tr(e) && Qn(e) !== `body`),
        i = null,
        a = hr(e).position === `fixed`,
        o = a ? _r(e) : e;
    for (; tr(o) && !mr(o);) {
        let t = hr(o),
            n = dr(o);
        !n && t.position === `fixed` && (i = null), (a ? !n && !i : !n && t.position === `static` && i && (i.position === `absolute` || i.position === `fixed`) || ir(o) && !n && Lr(e, o)) ? r = r.filter(e => e !== o) : i = t, o = _r(o)
    }
    return t.set(e, r), r
}

function zr(e) {
    let {
        element: t,
        boundary: n,
        rootBoundary: r,
        strategy: i
    } = e, a = [...n === `clippingAncestors` ? or(t) ? [] : Rr(t, this._c) : [].concat(n), r], o = Ir(t, a[0], i), s = o.top, c = o.right, l = o.bottom, u = o.left;
    for (let e = 1; e < a.length; e++) {
        let n = Ir(t, a[e], i);
        s = Q(n.top, s), c = un(n.right, c), l = un(n.bottom, l), u = Q(n.left, u)
    }
    return {
        width: c - u,
        height: l - s,
        x: u,
        y: s
    }
}

function Br(e) {
    let {
        width: t,
        height: n
    } = xr(e);
    return {
        width: t,
        height: n
    }
}

function Vr(e, t, n) {
    let r = nr(t),
        i = $n(t),
        a = n === `fixed`,
        o = Dr(e, !0, a, t),
        s = {
            scrollLeft: 0,
            scrollTop: 0
        },
        c = pn(0);

    function l() {
        c.x = Or(i)
    }
    if (r || !r && !a)
        if ((Qn(t) !== `body` || ir(i)) && (s = gr(t)), r) {
            let e = Dr(t, !0, a, t);
            c.x = e.x + t.clientLeft, c.y = e.y + t.clientTop
        } else i && l();
    a && !r && i && l();
    let u = i && !r && !a ? kr(i, s) : pn(0);
    return {
        x: o.left + s.scrollLeft - c.x - u.x,
        y: o.top + s.scrollTop - c.y - u.y,
        width: o.width,
        height: o.height
    }
}

function Hr(e) {
    return hr(e).position === `static`
}

function Ur(e, t) {
    if (!nr(e) || hr(e).position === `fixed`) return null;
    if (t) return t(e);
    let n = e.offsetParent;
    return $n(e) === n && (n = n.ownerDocument.body), n
}

function Wr(e, t) {
    let n = $(e);
    if (or(e)) return n;
    if (!nr(e)) {
        let t = _r(e);
        for (; t && !mr(t);) {
            if (tr(t) && !Hr(t)) return t;
            t = _r(t)
        }
        return n
    }
    let r = Ur(e, t);
    for (; r && ar(r) && Hr(r);) r = Ur(r, t);
    return r && mr(r) && Hr(r) && !dr(r) ? n : r || fr(e) || n
}
var Gr = async function(e) {
    let t = this.getOffsetParent || Wr,
        n = this.getDimensions,
        r = await n(e.floating);
    return {
        reference: Vr(e.reference, await t(e.floating), e.strategy),
        floating: {
            x: 0,
            y: 0,
            width: r.width,
            height: r.height
        }
    }
};

function Kr(e) {
    return hr(e).direction === `rtl`
}
var qr = {
    convertOffsetParentRelativeRectToViewportRelativeRect: Ar,
    getDocumentElement: $n,
    getClippingRect: zr,
    getOffsetParent: Wr,
    getElementRects: Gr,
    getClientRects: jr,
    getDimensions: Br,
    getScale: Cr,
    isElement: tr,
    isRTL: Kr
};

function Jr(e, t) {
    return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height
}

function Yr(e, t) {
    let n = null,
        r, i = $n(e);

    function a() {
        var e;
        clearTimeout(r), (e = n) == null || e.disconnect(), n = null
    }

    function o(s, c) {
        s === void 0 && (s = !1), c === void 0 && (c = 1), a();
        let l = e.getBoundingClientRect(),
            {
                left: u,
                top: d,
                width: f,
                height: p
            } = l;
        if (s || t(), !f || !p) return;
        let m = fn(d),
            h = fn(i.clientWidth - (u + f)),
            g = fn(i.clientHeight - (d + p)),
            _ = fn(u),
            v = {
                rootMargin: -m + `px ` + -h + `px ` + -g + `px ` + -_ + `px`,
                threshold: Q(0, un(1, c)) || 1
            },
            y = !0;

        function b(t) {
            let n = t[0].intersectionRatio;
            if (n !== c) {
                if (!y) return o();
                n ? o(!1, n) : r = setTimeout(() => {
                    o(!1, 1e-7)
                }, 1e3)
            }
            n === 1 && !Jr(l, e.getBoundingClientRect()) && o(), y = !1
        }
        try {
            n = new IntersectionObserver(b, { ...v,
                root: i.ownerDocument
            })
        } catch {
            n = new IntersectionObserver(b, v)
        }
        n.observe(e)
    }
    return o(!0), a
}

function Xr(e, t, n, r) {
    r === void 0 && (r = {});
    let {
        ancestorScroll: i = !0,
        ancestorResize: a = !0,
        elementResize: o = typeof ResizeObserver == `function`,
        layoutShift: s = typeof IntersectionObserver == `function`,
        animationFrame: c = !1
    } = r, l = Sr(e), u = i || a ? [...l ? yr(l) : [], ...t ? yr(t) : []] : [];
    u.forEach(e => {
        i && e.addEventListener(`scroll`, n, {
            passive: !0
        }), a && e.addEventListener(`resize`, n)
    });
    let d = l && s ? Yr(l, n) : null,
        f = -1,
        p = null;
    o && (p = new ResizeObserver(e => {
        let [r] = e;
        r && r.target === l && p && t && (p.unobserve(t), cancelAnimationFrame(f), f = requestAnimationFrame(() => {
            var e;
            (e = p) == null || e.observe(t)
        })), n()
    }), l && !c && p.observe(l), t && p.observe(t));
    let m, h = c ? Dr(e) : null;
    c && g();

    function g() {
        let t = Dr(e);
        h && !Jr(h, t) && n(), h = t, m = requestAnimationFrame(g)
    }
    return n(), () => {
        var e;
        u.forEach(e => {
            i && e.removeEventListener(`scroll`, n), a && e.removeEventListener(`resize`, n)
        }), d ? .(), (e = p) == null || e.disconnect(), p = null, c && cancelAnimationFrame(m)
    }
}
var Zr = qn,
    Qr = Jn,
    $r = Vn,
    ei = Xn,
    ti = Wn,
    ni = Bn,
    ri = Yn,
    ii = (e, t, n) => {
        let r = new Map,
            i = {
                platform: qr,
                ...n
            },
            a = { ...i.platform,
                _c: r
            };
        return zn(e, t, { ...i,
            platform: a
        })
    },
    ai = typeof document < `u` ? A.useLayoutEffect : function() {};

function oi(e, t) {
    if (e === t) return !0;
    if (typeof e != typeof t) return !1;
    if (typeof e == `function` && e.toString() === t.toString()) return !0;
    let n, r, i;
    if (e && t && typeof e == `object`) {
        if (Array.isArray(e)) {
            if (n = e.length, n !== t.length) return !1;
            for (r = n; r-- !== 0;)
                if (!oi(e[r], t[r])) return !1;
            return !0
        }
        if (i = Object.keys(e), n = i.length, n !== Object.keys(t).length) return !1;
        for (r = n; r-- !== 0;)
            if (!{}.hasOwnProperty.call(t, i[r])) return !1;
        for (r = n; r-- !== 0;) {
            let n = i[r];
            if (!(n === `_owner` && e.$$typeof) && !oi(e[n], t[n])) return !1
        }
        return !0
    }
    return e !== e && t !== t
}

function si(e) {
    return typeof window > `u` ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1
}

function ci(e, t) {
    let n = si(e);
    return Math.round(t * n) / n
}

function li(e) {
    let t = A.useRef(e);
    return ai(() => {
        t.current = e
    }), t
}

function ui(e) {
    e === void 0 && (e = {});
    let {
        placement: t = `bottom`,
        strategy: n = `absolute`,
        middleware: r = [],
        platform: i,
        elements: {
            reference: a,
            floating: o
        } = {},
        transform: s = !0,
        whileElementsMounted: c,
        open: l
    } = e, [u, d] = A.useState({
        x: 0,
        y: 0,
        strategy: n,
        placement: t,
        middlewareData: {},
        isPositioned: !1
    }), [f, p] = A.useState(r);
    oi(f, r) || p(r);
    let [m, h] = A.useState(null), [g, _] = A.useState(null), v = A.useCallback(e => {
        e !== S.current && (S.current = e, h(e))
    }, []), y = A.useCallback(e => {
        e !== C.current && (C.current = e, _(e))
    }, []), b = a || m, x = o || g, S = A.useRef(null), C = A.useRef(null), w = A.useRef(u), T = c != null, E = li(c), D = li(i), O = li(l), k = A.useCallback(() => {
        if (!S.current || !C.current) return;
        let e = {
            placement: t,
            strategy: n,
            middleware: f
        };
        D.current && (e.platform = D.current), ii(S.current, C.current, e).then(e => {
            let t = { ...e,
                isPositioned: O.current !== !1
            };
            j.current && !oi(w.current, t) && (w.current = t, ue.flushSync(() => {
                d(t)
            }))
        })
    }, [f, t, n, D, O]);
    ai(() => {
        l === !1 && w.current.isPositioned && (w.current.isPositioned = !1, d(e => ({ ...e,
            isPositioned: !1
        })))
    }, [l]);
    let j = A.useRef(!1);
    ai(() => (j.current = !0, () => {
        j.current = !1
    }), []), ai(() => {
        if (b && (S.current = b), x && (C.current = x), b && x) {
            if (E.current) return E.current(b, x, k);
            k()
        }
    }, [b, x, k, E, T]);
    let M = A.useMemo(() => ({
            reference: S,
            floating: C,
            setReference: v,
            setFloating: y
        }), [v, y]),
        N = A.useMemo(() => ({
            reference: b,
            floating: x
        }), [b, x]),
        P = A.useMemo(() => {
            let e = {
                position: n,
                left: 0,
                top: 0
            };
            if (!N.floating) return e;
            let t = ci(N.floating, u.x),
                r = ci(N.floating, u.y);
            return s ? { ...e,
                transform: `translate(` + t + `px, ` + r + `px)`,
                ...si(N.floating) >= 1.5 && {
                    willChange: `transform`
                }
            } : {
                position: n,
                left: t,
                top: r
            }
        }, [n, s, N.floating, u.x, u.y]);
    return A.useMemo(() => ({ ...u,
        update: k,
        refs: M,
        elements: N,
        floatingStyles: P
    }), [u, k, M, N, P])
}
var di = e => {
        function t(e) {
            return {}.hasOwnProperty.call(e, `current`)
        }
        return {
            name: `arrow`,
            options: e,
            fn(n) {
                let {
                    element: r,
                    padding: i
                } = typeof e == `function` ? e(n) : e;
                return r && t(r) ? r.current == null ? {} : ni({
                    element: r.current,
                    padding: i
                }).fn(n) : r ? ni({
                    element: r,
                    padding: i
                }).fn(n) : {}
            }
        }
    },
    fi = (e, t) => {
        let n = Zr(e);
        return {
            name: n.name,
            fn: n.fn,
            options: [e, t]
        }
    },
    pi = (e, t) => {
        let n = Qr(e);
        return {
            name: n.name,
            fn: n.fn,
            options: [e, t]
        }
    },
    mi = (e, t) => ({
        fn: ri(e).fn,
        options: [e, t]
    }),
    hi = (e, t) => {
        let n = $r(e);
        return {
            name: n.name,
            fn: n.fn,
            options: [e, t]
        }
    },
    gi = (e, t) => {
        let n = ei(e);
        return {
            name: n.name,
            fn: n.fn,
            options: [e, t]
        }
    },
    _i = (e, t) => {
        let n = ti(e);
        return {
            name: n.name,
            fn: n.fn,
            options: [e, t]
        }
    },
    vi = (e, t) => {
        let n = di(e);
        return {
            name: n.name,
            fn: n.fn,
            options: [e, t]
        }
    },
    yi = `Arrow`,
    bi = A.forwardRef((e, t) => {
        let {
            children: n,
            width: r = 10,
            height: i = 5,
            ...a
        } = e;
        return (0, I.jsx)(jt.svg, { ...a,
            ref: t,
            width: r,
            height: i,
            viewBox: `0 0 30 10`,
            preserveAspectRatio: `none`,
            children: e.asChild ? n : (0, I.jsx)(`polygon`, {
                points: `0,0 30,0 15,10`
            })
        })
    });
bi.displayName = yi;
var xi = bi,
    Si = `Popper`,
    [Ci, wi] = o(Si),
    [Ti, Ei] = Ci(Si),
    Di = e => {
        let {
            __scopePopper: t,
            children: n
        } = e, [r, i] = A.useState(null), [a, o] = A.useState(void 0);
        return (0, I.jsx)(Ti, {
            scope: t,
            anchor: r,
            onAnchorChange: i,
            placementState: a,
            setPlacementState: o,
            children: n
        })
    };
Di.displayName = Si;
var Oi = `PopperAnchor`,
    ki = A.forwardRef((e, t) => {
        let {
            __scopePopper: n,
            virtualRef: r,
            ...a
        } = e, o = Ei(Oi, n), s = A.useRef(null), c = o.onAnchorChange, l = i(t, A.useCallback(e => {
            s.current = e, e && c(e)
        }, [c])), u = A.useRef(null);
        A.useEffect(() => {
            if (!r) return;
            let e = u.current;
            u.current = r.current, e !== u.current && c(u.current)
        });
        let d = o.placementState && zi(o.placementState),
            f = d ? .[0],
            p = d ? .[1];
        return r ? null : (0, I.jsx)(jt.div, {
            "data-radix-popper-side": f,
            "data-radix-popper-align": p,
            ...a,
            ref: l
        })
    });
ki.displayName = Oi;
var Ai = `PopperContent`,
    [ji, Mi] = Ci(Ai),
    Ni = A.forwardRef((e, t) => {
        let {
            __scopePopper: n,
            side: r = `bottom`,
            sideOffset: a = 0,
            align: o = `center`,
            alignOffset: l = 0,
            arrowPadding: u = 0,
            avoidCollisions: d = !0,
            collisionBoundary: f = [],
            collisionPadding: p = 0,
            sticky: m = `partial`,
            hideWhenDetached: h = !1,
            updatePositionStrategy: g = `optimized`,
            onPlaced: _,
            ...v
        } = e, y = Ei(Ai, n), [b, x] = A.useState(null), S = i(t, e => x(e)), [C, w] = A.useState(null), T = rt(C), E = T ? .width ? ? 0, D = T ? .height ? ? 0, O = r + (o === `center` ? `` : `-` + o), k = typeof p == `number` ? p : {
            top: 0,
            right: 0,
            bottom: 0,
            left: 0,
            ...p
        }, j = Array.isArray(f) ? f : [f], M = j.length > 0, N = {
            padding: k,
            boundary: j.filter(Li),
            altBoundary: M
        }, {
            refs: P,
            floatingStyles: ee,
            placement: F,
            isPositioned: L,
            middlewareData: R
        } = ui({
            strategy: `fixed`,
            placement: O,
            whileElementsMounted: (...e) => Xr(...e, {
                animationFrame: g === `always`
            }),
            elements: {
                reference: y.anchor
            },
            middleware: [fi({
                mainAxis: a + D,
                alignmentAxis: l
            }), d && pi({
                mainAxis: !0,
                crossAxis: !1,
                limiter: m === `partial` ? mi() : void 0,
                ...N
            }), d && hi({ ...N
            }), gi({ ...N,
                apply: ({
                    elements: e,
                    rects: t,
                    availableWidth: n,
                    availableHeight: r
                }) => {
                    let {
                        width: i,
                        height: a
                    } = t.reference, o = e.floating.style;
                    o.setProperty(`--radix-popper-available-width`, `${n}px`), o.setProperty(`--radix-popper-available-height`, `${r}px`), o.setProperty(`--radix-popper-anchor-width`, `${i}px`), o.setProperty(`--radix-popper-anchor-height`, `${a}px`)
                }
            }), C && vi({
                element: C,
                padding: u
            }), Ri({
                arrowWidth: E,
                arrowHeight: D
            }), h && _i({
                strategy: `referenceHidden`,
                ...N,
                boundary: M ? N.boundary : void 0
            })]
        }), z = y.setPlacementState;
        s(() => (z(F), () => {
            z(void 0)
        }), [F, z]);
        let [B, V] = zi(F), H = c(_);
        s(() => {
            L && H ? .()
        }, [L, H]);
        let U = R.arrow ? .x,
            W = R.arrow ? .y,
            te = R.arrow ? .centerOffset !== 0,
            [G, K] = A.useState();
        return s(() => {
            b && K(window.getComputedStyle(b).zIndex)
        }, [b]), (0, I.jsx)(`div`, {
            ref: P.setFloating,
            "data-radix-popper-content-wrapper": ``,
            style: { ...ee,
                transform: L ? ee.transform : `translate(0, -200%)`,
                minWidth: `max-content`,
                zIndex: G,
                "--radix-popper-transform-origin": [R.transformOrigin ? .x, R.transformOrigin ? .y].join(` `),
                ...R.hide ? .referenceHidden && {
                    visibility: `hidden`,
                    pointerEvents: `none`
                }
            },
            dir: e.dir,
            children: (0, I.jsx)(ji, {
                scope: n,
                placedSide: B,
                placedAlign: V,
                onArrowChange: w,
                arrowX: U,
                arrowY: W,
                shouldHideArrow: te,
                children: (0, I.jsx)(jt.div, {
                    "data-side": B,
                    "data-align": V,
                    ...v,
                    ref: S,
                    style: { ...v.style,
                        animation: L ? void 0 : `none`
                    }
                })
            })
        })
    });
Ni.displayName = Ai;
var Pi = `PopperArrow`,
    Fi = {
        top: `bottom`,
        right: `left`,
        bottom: `top`,
        left: `right`
    },
    Ii = A.forwardRef(function(e, t) {
        let {
            __scopePopper: n,
            ...r
        } = e, i = Mi(Pi, n), a = Fi[i.placedSide];
        return (0, I.jsx)(`span`, {
            ref: i.onArrowChange,
            style: {
                position: `absolute`,
                left: i.arrowX,
                top: i.arrowY,
                [a]: 0,
                transformOrigin: {
                    top: ``,
                    right: `0 0`,
                    bottom: `center 0`,
                    left: `100% 0`
                }[i.placedSide],
                transform: {
                    top: `translateY(100%)`,
                    right: `translateY(50%) rotate(90deg) translateX(-50%)`,
                    bottom: `rotate(180deg)`,
                    left: `translateY(50%) rotate(-90deg) translateX(50%)`
                }[i.placedSide],
                visibility: i.shouldHideArrow ? `hidden` : void 0
            },
            children: (0, I.jsx)(xi, { ...r,
                ref: t,
                style: { ...r.style,
                    display: `block`
                }
            })
        })
    });
Ii.displayName = Pi;

function Li(e) {
    return e !== null
}
var Ri = e => ({
    name: `transformOrigin`,
    options: e,
    fn(t) {
        let {
            placement: n,
            rects: r,
            middlewareData: i
        } = t, a = i.arrow ? .centerOffset !== 0, o = a ? 0 : e.arrowWidth, s = a ? 0 : e.arrowHeight, [c, l] = zi(n), u = {
            start: `0%`,
            center: `50%`,
            end: `100%`
        }[l], d = (i.arrow ? .x ? ? 0) + o / 2, f = (i.arrow ? .y ? ? 0) + s / 2, p = ``, m = ``;
        return c === `bottom` ? (p = a ? u : `${d}px`, m = `${-s}px`) : c === `top` ? (p = a ? u : `${d}px`, m = `${r.floating.height+s}px`) : c === `right` ? (p = `${-s}px`, m = a ? u : `${f}px`) : c === `left` && (p = `${r.floating.width+s}px`, m = a ? u : `${f}px`), {
            data: {
                x: p,
                y: m
            }
        }
    }
});

function zi(e) {
    let [t, n = `center`] = e.split(`-`);
    return [t, n]
}
var Bi = Di,
    Vi = ki,
    Hi = Ni,
    Ui = Ii,
    Wi = `Portal`,
    Gi = A.forwardRef((e, t) => {
        let {
            container: n,
            ...r
        } = e, [i, a] = A.useState(!1);
        s(() => a(!0), []);
        let o = n || i && globalThis ? .document ? .body;
        return o ? ue.createPortal((0, I.jsx)(jt.div, { ...r,
            ref: t
        }), o) : null
    });
Gi.displayName = Wi;
var Ki = `Popover`,
    [qi, Ji] = o(Ki, [wi]),
    Yi = wi(),
    [Xi, Zi] = qi(Ki),
    Qi = e => {
        let {
            __scopePopover: t,
            children: n,
            open: r,
            defaultOpen: i,
            onOpenChange: a,
            modal: o = !1
        } = e, s = Yi(t), c = A.useRef(null), [l, u] = A.useState(!1), [d, f] = p({
            prop: r,
            defaultProp: i ? ? !1,
            onChange: a,
            caller: Ki
        });
        return (0, I.jsx)(Bi, { ...s,
            children: (0, I.jsx)(Xi, {
                scope: t,
                contentId: C(),
                triggerRef: c,
                open: d,
                onOpenChange: f,
                onOpenToggle: A.useCallback(() => f(e => !e), [f]),
                hasCustomAnchor: l,
                onCustomAnchorAdd: A.useCallback(() => u(!0), []),
                onCustomAnchorRemove: A.useCallback(() => u(!1), []),
                modal: o,
                children: n
            })
        })
    };
Qi.displayName = Ki;
var $i = `PopoverAnchor`,
    ea = A.forwardRef((e, t) => {
        let {
            __scopePopover: n,
            ...r
        } = e, i = Zi($i, n), a = Yi(n), {
            onCustomAnchorAdd: o,
            onCustomAnchorRemove: s
        } = i;
        return A.useEffect(() => (o(), () => s()), [o, s]), (0, I.jsx)(Vi, { ...a,
            ...r,
            ref: t
        })
    });
ea.displayName = $i;
var ta = `PopoverTrigger`,
    na = A.forwardRef((e, t) => {
        let {
            __scopePopover: n,
            ...r
        } = e, a = Zi(ta, n), o = Yi(n), s = i(t, a.triggerRef), c = (0, I.jsx)(jt.button, {
            type: `button`,
            "aria-haspopup": `dialog`,
            "aria-expanded": a.open,
            "aria-controls": a.open ? a.contentId : void 0,
            "data-state": _a(a.open),
            ...r,
            ref: s,
            onClick: h(e.onClick, a.onOpenToggle)
        });
        return a.hasCustomAnchor ? c : (0, I.jsx)(Vi, {
            asChild: !0,
            ...o,
            children: c
        })
    });
na.displayName = ta;
var ra = `PopoverPortal`,
    [ia, aa] = qi(ra, {
        forceMount: void 0
    }),
    oa = e => {
        let {
            __scopePopover: t,
            forceMount: n,
            children: r,
            container: i
        } = e, a = Zi(ra, t);
        return (0, I.jsx)(ia, {
            scope: t,
            forceMount: n,
            children: (0, I.jsx)(l, {
                present: n || a.open,
                children: (0, I.jsx)(Gi, {
                    asChild: !0,
                    container: i,
                    children: r
                })
            })
        })
    };
oa.displayName = ra;
var sa = `PopoverContent`,
    ca = A.forwardRef((e, t) => {
        let n = aa(sa, e.__scopePopover),
            {
                forceMount: r = n.forceMount,
                ...i
            } = e,
            a = Zi(sa, e.__scopePopover);
        return (0, I.jsx)(l, {
            present: r || a.open,
            children: a.modal ? (0, I.jsx)(ua, { ...i,
                ref: t
            }) : (0, I.jsx)(da, { ...i,
                ref: t
            })
        })
    });
ca.displayName = sa;
var la = yt(`PopoverContent.RemoveScroll`),
    ua = A.forwardRef((e, t) => {
        let n = Zi(sa, e.__scopePopover),
            r = A.useRef(null),
            a = i(t, r),
            o = A.useRef(!1);
        return A.useEffect(() => {
            let e = r.current;
            if (e) return E(e)
        }, []), (0, I.jsx)(T, {
            as: la,
            allowPinchZoom: !0,
            children: (0, I.jsx)(fa, { ...e,
                ref: a,
                trapFocus: n.open,
                disableOutsidePointerEvents: !0,
                onCloseAutoFocus: h(e.onCloseAutoFocus, e => {
                    e.preventDefault(), o.current || n.triggerRef.current ? .focus()
                }),
                onPointerDownOutside: h(e.onPointerDownOutside, e => {
                    let t = e.detail.originalEvent,
                        n = t.button === 0 && t.ctrlKey === !0;
                    o.current = t.button === 2 || n
                }, {
                    checkForDefaultPrevented: !1
                }),
                onFocusOutside: h(e.onFocusOutside, e => e.preventDefault(), {
                    checkForDefaultPrevented: !1
                })
            })
        })
    }),
    da = A.forwardRef((e, t) => {
        let n = Zi(sa, e.__scopePopover),
            r = A.useRef(!1),
            i = A.useRef(!1);
        return (0, I.jsx)(fa, { ...e,
            ref: t,
            trapFocus: !1,
            disableOutsidePointerEvents: !1,
            onCloseAutoFocus: t => {
                e.onCloseAutoFocus ? .(t), t.defaultPrevented || (r.current || n.triggerRef.current ? .focus(), t.preventDefault()), r.current = !1, i.current = !1
            },
            onInteractOutside: t => {
                e.onInteractOutside ? .(t), t.defaultPrevented || (r.current = !0, t.detail.originalEvent.type === `pointerdown` && (i.current = !0));
                let a = t.target;
                n.triggerRef.current ? .contains(a) && t.preventDefault(), t.detail.originalEvent.type === `focusin` && i.current && t.preventDefault()
            }
        })
    }),
    fa = A.forwardRef((e, t) => {
        let {
            __scopePopover: n,
            trapFocus: r,
            onOpenAutoFocus: i,
            onCloseAutoFocus: a,
            disableOutsidePointerEvents: o,
            onEscapeKeyDown: s,
            onPointerDownOutside: c,
            onFocusOutside: l,
            onInteractOutside: u,
            ...d
        } = e, f = Zi(sa, n), p = Yi(n);
        return w(), (0, I.jsx)(Xt, {
            asChild: !0,
            loop: !0,
            trapped: r,
            onMountAutoFocus: i,
            onUnmountAutoFocus: a,
            children: (0, I.jsx)(zt, {
                asChild: !0,
                disableOutsidePointerEvents: o,
                onInteractOutside: u,
                onEscapeKeyDown: s,
                onPointerDownOutside: c,
                onFocusOutside: l,
                onDismiss: () => f.onOpenChange(!1),
                deferPointerDownOutside: !0,
                children: (0, I.jsx)(Hi, {
                    "data-state": _a(f.open),
                    role: `dialog`,
                    id: f.contentId,
                    ...p,
                    ...d,
                    ref: t,
                    style: { ...d.style,
                        "--radix-popover-content-transform-origin": `var(--radix-popper-transform-origin)`,
                        "--radix-popover-content-available-width": `var(--radix-popper-available-width)`,
                        "--radix-popover-content-available-height": `var(--radix-popper-available-height)`,
                        "--radix-popover-trigger-width": `var(--radix-popper-anchor-width)`,
                        "--radix-popover-trigger-height": `var(--radix-popper-anchor-height)`
                    }
                })
            })
        })
    }),
    pa = `PopoverClose`,
    ma = A.forwardRef((e, t) => {
        let {
            __scopePopover: n,
            ...r
        } = e, i = Zi(pa, n);
        return (0, I.jsx)(jt.button, {
            type: `button`,
            ...r,
            ref: t,
            onClick: h(e.onClick, () => i.onOpenChange(!1))
        })
    });
ma.displayName = pa;
var ha = `PopoverArrow`,
    ga = A.forwardRef((e, t) => {
        let {
            __scopePopover: n,
            ...r
        } = e, i = Yi(n);
        return (0, I.jsx)(Ui, { ...i,
            ...r,
            ref: t
        })
    });
ga.displayName = ha;

function _a(e) {
    return e ? `open` : `closed`
}
var va = Qi,
    ya = ea,
    ba = na,
    xa = oa,
    Sa = ca,
    Ca = ga;

function wa({
    trigger: e,
    onSelectFile: t,
    onDownloadTemplate: n,
    accept: r = `.xlsx`,
    helperText: i = `If you don't have the format`,
    downloadLabel: a = `Download Here`,
    selectLabel: o = `Select File`,
    disabled: s
}) {
    let [c, l] = (0, A.useState)(!1), [u, d] = (0, A.useState)(!1), f = (0, A.useRef)(null);
    async function p(e) {
        let n = e.target.files ? .[0];
        if (e.target.value = ``, n) {
            d(!0);
            try {
                await t(n), l(!1)
            } catch {} finally {
                d(!1)
            }
        }
    }
    return (0, I.jsxs)(va, {
        open: c,
        onOpenChange: e => {
            u || l(e)
        },
        children: [(0, I.jsx)(ba, {
            asChild: !0,
            disabled: s,
            children: e
        }), (0, I.jsx)(xa, {
            children: (0, I.jsxs)(Sa, {
                className: `imp-menu`,
                sideOffset: 8,
                align: `end`,
                children: [(0, I.jsx)(`input`, {
                    ref: f,
                    type: `file`,
                    accept: r,
                    hidden: !0,
                    onChange: p
                }), (0, I.jsxs)(`button`, {
                    type: `button`,
                    className: `imp-menu-select`,
                    disabled: u,
                    onClick: () => f.current ? .click(),
                    children: [u ? (0, I.jsx)(`span`, {
                        className: `imp-menu-spinner`,
                        "aria-hidden": `true`
                    }) : null, u ? `Uploading…` : o]
                }), n && (0, I.jsxs)(`div`, {
                    className: `imp-menu-foot`,
                    children: [(0, I.jsx)(`p`, {
                        className: `imp-menu-help`,
                        children: i
                    }), (0, I.jsx)(`button`, {
                        type: `button`,
                        className: `imp-menu-dl`,
                        disabled: u,
                        onClick: () => {
                            n()
                        },
                        children: a
                    })]
                }), (0, I.jsx)(Ca, {
                    className: `imp-menu-arrow`
                })]
            })
        })]
    })
}

function Ta(e, [t, n]) {
    return Math.min(n, Math.max(t, e))
}
var Ea = A.createContext(void 0);

function Da(e) {
    let t = A.useContext(Ea);
    return e || t || `ltr`
}
var Oa = `Arrow`,
    ka = A.forwardRef((e, t) => {
        let {
            children: n,
            width: r = 10,
            height: i = 5,
            ...a
        } = e;
        return (0, I.jsx)(m.svg, { ...a,
            ref: t,
            width: r,
            height: i,
            viewBox: `0 0 30 10`,
            preserveAspectRatio: `none`,
            children: e.asChild ? n : (0, I.jsx)(`polygon`, {
                points: `0,0 30,0 15,10`
            })
        })
    });
ka.displayName = Oa;
var Aa = ka,
    ja = `Popper`,
    [Ma, Na] = o(ja),
    [Pa, Fa] = Ma(ja),
    Ia = e => {
        let {
            __scopePopper: t,
            children: n
        } = e, [r, i] = A.useState(null), [a, o] = A.useState(void 0);
        return (0, I.jsx)(Pa, {
            scope: t,
            anchor: r,
            onAnchorChange: i,
            placementState: a,
            setPlacementState: o,
            children: n
        })
    };
Ia.displayName = ja;
var La = `PopperAnchor`,
    Ra = A.forwardRef((e, t) => {
        let {
            __scopePopper: n,
            virtualRef: r,
            ...a
        } = e, o = Fa(La, n), s = A.useRef(null), c = o.onAnchorChange, l = i(t, A.useCallback(e => {
            s.current = e, e && c(e)
        }, [c])), u = A.useRef(null);
        A.useEffect(() => {
            if (!r) return;
            let e = u.current;
            u.current = r.current, e !== u.current && c(u.current)
        });
        let d = o.placementState && Ja(o.placementState),
            f = d ? .[0],
            p = d ? .[1];
        return r ? null : (0, I.jsx)(m.div, {
            "data-radix-popper-side": f,
            "data-radix-popper-align": p,
            ...a,
            ref: l
        })
    });
Ra.displayName = La;
var za = `PopperContent`,
    [Ba, Va] = Ma(za),
    Ha = A.forwardRef((e, t) => {
        let {
            __scopePopper: n,
            side: r = `bottom`,
            sideOffset: a = 0,
            align: o = `center`,
            alignOffset: l = 0,
            arrowPadding: u = 0,
            avoidCollisions: d = !0,
            collisionBoundary: f,
            collisionPadding: p = 0,
            sticky: h = `partial`,
            hideWhenDetached: g = !1,
            updatePositionStrategy: _ = `optimized`,
            onPlaced: v,
            ...y
        } = e, b = Fa(za, n), [x, S] = A.useState(null), C = i(t, e => S(e)), [w, T] = A.useState(null), E = rt(w), D = E ? .width ? ? 0, O = E ? .height ? ? 0, k = r + (o === `center` ? `` : `-` + o), j = typeof p == `number` ? p : {
            top: 0,
            right: 0,
            bottom: 0,
            left: 0,
            ...p
        }, M = f ? Array.isArray(f) ? f : [f] : void 0, N = M !== void 0 && M.length > 0, P = {
            padding: j,
            boundary: M ? .filter(Ka),
            altBoundary: N
        }, {
            refs: ee,
            floatingStyles: F,
            placement: L,
            isPositioned: R,
            middlewareData: z
        } = ui({
            strategy: `fixed`,
            placement: k,
            whileElementsMounted: (...e) => Xr(...e, {
                animationFrame: _ === `always`
            }),
            elements: {
                reference: b.anchor
            },
            middleware: [fi({
                mainAxis: a + O,
                alignmentAxis: l
            }), d && pi({
                mainAxis: !0,
                crossAxis: !1,
                limiter: h === `partial` ? mi() : void 0,
                ...P
            }), d && hi({ ...P
            }), gi({ ...P,
                apply: ({
                    elements: e,
                    rects: t,
                    availableWidth: n,
                    availableHeight: r
                }) => {
                    let {
                        width: i,
                        height: a
                    } = t.reference, o = e.floating.style;
                    o.setProperty(`--radix-popper-available-width`, `${n}px`), o.setProperty(`--radix-popper-available-height`, `${r}px`), o.setProperty(`--radix-popper-anchor-width`, `${i}px`), o.setProperty(`--radix-popper-anchor-height`, `${a}px`)
                }
            }), w && vi({
                element: w,
                padding: u
            }), qa({
                arrowWidth: D,
                arrowHeight: O
            }), g && _i({
                strategy: `referenceHidden`,
                ...P
            })]
        }), B = b.setPlacementState;
        s(() => (B(L), () => {
            B(void 0)
        }), [L, B]);
        let [V, H] = Ja(L), U = c(v);
        s(() => {
            R && U ? .()
        }, [R, U]);
        let W = z.arrow ? .x,
            te = z.arrow ? .y,
            G = z.arrow ? .centerOffset !== 0,
            [K, ne] = A.useState();
        return s(() => {
            x && ne(window.getComputedStyle(x).zIndex)
        }, [x]), (0, I.jsx)(`div`, {
            ref: ee.setFloating,
            "data-radix-popper-content-wrapper": ``,
            style: { ...F,
                transform: R ? F.transform : `translate(0, -200%)`,
                minWidth: `max-content`,
                zIndex: K,
                "--radix-popper-transform-origin": [z.transformOrigin ? .x, z.transformOrigin ? .y].join(` `),
                ...z.hide ? .referenceHidden && {
                    visibility: `hidden`,
                    pointerEvents: `none`
                }
            },
            dir: e.dir,
            children: (0, I.jsx)(Ba, {
                scope: n,
                placedSide: V,
                placedAlign: H,
                onArrowChange: T,
                arrowX: W,
                arrowY: te,
                shouldHideArrow: G,
                children: (0, I.jsx)(m.div, {
                    "data-side": V,
                    "data-align": H,
                    ...y,
                    ref: C,
                    style: { ...y.style,
                        animation: R ? void 0 : `none`
                    }
                })
            })
        })
    });
Ha.displayName = za;
var Ua = `PopperArrow`,
    Wa = {
        top: `bottom`,
        right: `left`,
        bottom: `top`,
        left: `right`
    },
    Ga = A.forwardRef(function(e, t) {
        let {
            __scopePopper: n,
            ...r
        } = e, i = Va(Ua, n), a = Wa[i.placedSide];
        return (0, I.jsx)(`span`, {
            ref: i.onArrowChange,
            style: {
                position: `absolute`,
                left: i.arrowX,
                top: i.arrowY,
                [a]: 0,
                transformOrigin: {
                    top: ``,
                    right: `0 0`,
                    bottom: `center 0`,
                    left: `100% 0`
                }[i.placedSide],
                transform: {
                    top: `translateY(100%)`,
                    right: `translateY(50%) rotate(90deg) translateX(-50%)`,
                    bottom: `rotate(180deg)`,
                    left: `translateY(50%) rotate(-90deg) translateX(50%)`
                }[i.placedSide],
                visibility: i.shouldHideArrow ? `hidden` : void 0
            },
            children: (0, I.jsx)(Aa, { ...r,
                ref: t,
                style: { ...r.style,
                    display: `block`
                }
            })
        })
    });
Ga.displayName = Ua;

function Ka(e) {
    return e !== null
}
var qa = e => ({
    name: `transformOrigin`,
    options: e,
    fn(t) {
        let {
            placement: n,
            rects: r,
            middlewareData: i
        } = t, a = i.arrow ? .centerOffset !== 0, o = a ? 0 : e.arrowWidth, s = a ? 0 : e.arrowHeight, [c, l] = Ja(n), u = {
            start: `0%`,
            center: `50%`,
            end: `100%`
        }[l], d = (i.arrow ? .x ? ? 0) + o / 2, f = (i.arrow ? .y ? ? 0) + s / 2, p = ``, m = ``;
        return c === `bottom` ? (p = a ? u : `${d}px`, m = `${-s}px`) : c === `top` ? (p = a ? u : `${d}px`, m = `${r.floating.height+s}px`) : c === `right` ? (p = `${-s}px`, m = a ? u : `${f}px`) : c === `left` && (p = `${r.floating.width+s}px`, m = a ? u : `${f}px`), {
            data: {
                x: p,
                y: m
            }
        }
    }
});

function Ja(e) {
    let [t, n = `center`] = e.split(`-`);
    return [t, n]
}
var Ya = Ia,
    Xa = Ra,
    Za = Ha,
    Qa = Ga,
    $a = [` `, `Enter`, `ArrowUp`, `ArrowDown`],
    eo = [` `, `Enter`],
    to = `Select`,
    [no, ro, io] = g(to),
    [ao, oo] = o(to, [io, Na]),
    so = Na(),
    [co, lo] = ao(to),
    [uo, fo] = ao(to),
    po = `SelectProvider`;

function mo(e) {
    let {
        __scopeSelect: t,
        children: n,
        open: r,
        defaultOpen: i,
        onOpenChange: a,
        value: o,
        defaultValue: s,
        onValueChange: c,
        dir: l,
        name: u,
        autoComplete: d,
        disabled: f,
        required: m,
        form: h,
        internal_do_not_use_render: g
    } = e, _ = so(t), [v, y] = A.useState(null), [b, x] = A.useState(null), [S, w] = A.useState(!1), T = Da(l), [E, D] = p({
        prop: r,
        defaultProp: i ? ? !1,
        onChange: a,
        caller: to
    }), [O, k] = p({
        prop: o,
        defaultProp: s,
        onChange: c,
        caller: to
    }), j = A.useRef(null), M = v ? !!h || !!v.closest(`form`) : !0, [N, P] = A.useState(new Set), ee = C(), F = Array.from(N).map(e => e.props.value).join(`;`), L = A.useCallback(e => {
        P(t => new Set(t).add(e))
    }, []), R = A.useCallback(e => {
        P(t => {
            let n = new Set(t);
            return n.delete(e), n
        })
    }, []), z = {
        required: m,
        trigger: v,
        onTriggerChange: y,
        valueNode: b,
        onValueNodeChange: x,
        valueNodeHasChildren: S,
        onValueNodeHasChildrenChange: w,
        contentId: ee,
        value: O,
        onValueChange: k,
        open: E,
        onOpenChange: D,
        dir: T,
        triggerPointerDownPosRef: j,
        disabled: f,
        name: u,
        autoComplete: d,
        form: h,
        nativeOptions: N,
        nativeSelectKey: F,
        isFormControl: M
    };
    return (0, I.jsx)(Ya, { ..._,
        children: (0, I.jsx)(co, {
            scope: t,
            ...z,
            children: (0, I.jsx)(no.Provider, {
                scope: t,
                children: (0, I.jsx)(uo, {
                    scope: t,
                    onNativeOptionAdd: L,
                    onNativeOptionRemove: R,
                    children: ms(g) ? g(z) : n
                })
            })
        })
    })
}
mo.displayName = po;
var ho = e => {
    let {
        __scopeSelect: t,
        children: n,
        ...r
    } = e;
    return (0, I.jsx)(mo, {
        __scopeSelect: t,
        ...r,
        internal_do_not_use_render: ({
            isFormControl: e
        }) => (0, I.jsxs)(I.Fragment, {
            children: [n, e ? (0, I.jsx)(ps, {
                __scopeSelect: t
            }) : null]
        })
    })
};
ho.displayName = to;
var go = `SelectTrigger`,
    _o = A.forwardRef((e, t) => {
        let {
            __scopeSelect: n,
            disabled: r = !1,
            ...a
        } = e, o = so(n), s = lo(go, n), c = s.disabled || r, l = i(t, s.onTriggerChange), u = ro(n), d = A.useRef(`touch`), [f, p, g] = gs(e => {
            let t = u().filter(e => !e.disabled),
                n = _s(t, e, t.find(e => e.value === s.value));
            n !== void 0 && s.onValueChange(n.value)
        }), _ = e => {
            c || (s.onOpenChange(!0), g()), e && (s.triggerPointerDownPosRef.current = {
                x: Math.round(e.pageX),
                y: Math.round(e.pageY)
            })
        };
        return (0, I.jsx)(Xa, {
            asChild: !0,
            ...o,
            children: (0, I.jsx)(m.button, {
                type: `button`,
                role: `combobox`,
                "aria-controls": s.open ? s.contentId : void 0,
                "aria-expanded": s.open,
                "aria-required": s.required,
                "aria-autocomplete": `none`,
                dir: s.dir,
                "data-state": s.open ? `open` : `closed`,
                disabled: c,
                "data-disabled": c ? `` : void 0,
                "data-placeholder": hs(s.value) ? `` : void 0,
                ...a,
                ref: l,
                onClick: h(a.onClick, e => {
                    e.currentTarget.focus(), d.current !== `mouse` && _(e)
                }),
                onPointerDown: h(a.onPointerDown, e => {
                    d.current = e.pointerType;
                    let t = e.target;
                    t.hasPointerCapture(e.pointerId) && t.releasePointerCapture(e.pointerId), e.button === 0 && e.ctrlKey === !1 && e.pointerType === `mouse` && (_(e), e.preventDefault())
                }),
                onKeyDown: h(a.onKeyDown, e => {
                    let t = f.current !== ``;
                    !(e.ctrlKey || e.altKey || e.metaKey) && e.key.length === 1 && p(e.key), !(t && e.key === ` `) && $a.includes(e.key) && (_(), e.preventDefault())
                })
            })
        })
    });
_o.displayName = go;
var vo = `SelectValue`,
    yo = A.forwardRef((e, t) => {
        let {
            __scopeSelect: n,
            className: r,
            style: a,
            children: o,
            placeholder: c = ``,
            ...l
        } = e, u = lo(vo, n), {
            onValueNodeHasChildrenChange: d
        } = u, f = o !== void 0, p = i(t, u.onValueNodeChange);
        s(() => {
            d(f)
        }, [d, f]);
        let h = hs(u.value);
        return (0, I.jsx)(m.span, { ...l,
            asChild: h ? !1 : l.asChild,
            ref: p,
            style: {
                pointerEvents: `none`
            },
            children: (0, I.jsx)(A.Fragment, {
                children: h ? c : o
            }, h ? `placeholder` : `value`)
        })
    });
yo.displayName = vo;
var bo = `SelectIcon`,
    xo = A.forwardRef((e, t) => {
        let {
            __scopeSelect: n,
            children: r,
            ...i
        } = e;
        return (0, I.jsx)(m.span, {
            "aria-hidden": !0,
            ...i,
            ref: t,
            children: r || `▼`
        })
    });
xo.displayName = bo;
var So = `SelectPortal`,
    [Co, wo] = ao(So, {
        forceMount: void 0
    }),
    To = e => {
        let {
            __scopeSelect: t,
            forceMount: n,
            ...r
        } = e;
        return (0, I.jsx)(Co, {
            scope: e.__scopeSelect,
            forceMount: n,
            children: (0, I.jsx)(f, {
                asChild: !0,
                ...r
            })
        })
    };
To.displayName = So;
var Eo = `SelectContent`,
    Do = A.forwardRef((e, t) => {
        let n = wo(Eo, e.__scopeSelect),
            {
                forceMount: r = n.forceMount,
                ...i
            } = e,
            a = lo(Eo, e.__scopeSelect),
            [o, c] = A.useState();
        return s(() => {
            c(new DocumentFragment)
        }, []), (0, I.jsx)(l, {
            present: r || a.open,
            children: ({
                present: e
            }) => e ? (0, I.jsx)(Po, { ...i,
                ref: t
            }) : (0, I.jsx)(Oo, { ...i,
                fragment: o
            })
        })
    });
Do.displayName = Eo;
var Oo = A.forwardRef((e, t) => {
    let {
        __scopeSelect: n,
        children: r,
        fragment: i
    } = e;
    return i ? ue.createPortal((0, I.jsx)(Ao, {
        scope: n,
        children: (0, I.jsx)(no.Slot, {
            scope: n,
            children: (0, I.jsx)(`div`, {
                ref: t,
                children: r
            })
        })
    }), i) : null
});
Oo.displayName = `SelectContentFragment`;
var ko = 10,
    [Ao, jo] = ao(Eo),
    Mo = `SelectContentImpl`,
    No = d(`SelectContent.RemoveScroll`),
    Po = A.forwardRef((e, t) => {
        let {
            __scopeSelect: n
        } = e, {
            position: r = `item-aligned`,
            onCloseAutoFocus: a,
            onEscapeKeyDown: o,
            onPointerDownOutside: s,
            side: c,
            sideOffset: l,
            align: d,
            alignOffset: f,
            arrowPadding: p,
            collisionBoundary: m,
            collisionPadding: g,
            sticky: _,
            hideWhenDetached: v,
            avoidCollisions: y,
            ...b
        } = e, x = lo(Eo, n), [C, D] = A.useState(null), [O, k] = A.useState(null), j = i(t, e => D(e)), [M, N] = A.useState(null), [P, ee] = A.useState(null), F = ro(n), [L, R] = A.useState(!1), z = A.useRef(!1);
        A.useEffect(() => {
            if (C) return E(C)
        }, [C]), w();
        let B = A.useCallback(e => {
                let [t, ...n] = F().map(e => e.ref.current), [r] = n.slice(-1), i = document.activeElement;
                for (let n of e)
                    if (n === i || (n ? .scrollIntoView({
                            block: `nearest`
                        }), n === t && O && (O.scrollTop = 0), n === r && O && (O.scrollTop = O.scrollHeight), n ? .focus(), document.activeElement !== i)) return
            }, [F, O]),
            V = A.useCallback(() => B([M, C]), [B, M, C]);
        A.useEffect(() => {
            L && V()
        }, [L, V]);
        let {
            onOpenChange: H,
            triggerPointerDownPosRef: U
        } = x;
        A.useEffect(() => {
            if (C) {
                let e = {
                        x: 0,
                        y: 0
                    },
                    t = t => {
                        e = {
                            x: Math.abs(Math.round(t.pageX) - (U.current ? .x ? ? 0)),
                            y: Math.abs(Math.round(t.pageY) - (U.current ? .y ? ? 0))
                        }
                    },
                    n = n => {
                        e.x <= 10 && e.y <= 10 ? n.preventDefault() : n.composedPath().includes(C) || H(!1), document.removeEventListener(`pointermove`, t), U.current = null
                    };
                return U.current !== null && (document.addEventListener(`pointermove`, t), document.addEventListener(`pointerup`, n, {
                    capture: !0,
                    once: !0
                })), () => {
                    document.removeEventListener(`pointermove`, t), document.removeEventListener(`pointerup`, n, {
                        capture: !0
                    })
                }
            }
        }, [C, H, U]), A.useEffect(() => {
            let e = () => H(!1);
            return window.addEventListener(`blur`, e), window.addEventListener(`resize`, e), () => {
                window.removeEventListener(`blur`, e), window.removeEventListener(`resize`, e)
            }
        }, [H]);
        let [W, te] = gs(e => {
            let t = F().filter(e => !e.disabled),
                n = _s(t, e, t.find(e => e.ref.current === document.activeElement));
            n && setTimeout(() => n.ref.current.focus())
        }), G = A.useCallback((e, t, n) => {
            let r = !z.current && !n;
            (x.value !== void 0 && x.value === t || r) && (N(e), r && (z.current = !0))
        }, [x.value]), K = A.useCallback(() => C ? .focus(), [C]), ne = A.useCallback((e, t, n) => {
            let r = !z.current && !n;
            (x.value !== void 0 && x.value === t || r) && ee(e)
        }, [x.value]), re = r === `popper` ? Ro : Io, ie = re === Ro ? {
            side: c,
            sideOffset: l,
            align: d,
            alignOffset: f,
            arrowPadding: p,
            collisionBoundary: m,
            collisionPadding: g,
            sticky: _,
            hideWhenDetached: v,
            avoidCollisions: y
        } : {};
        return (0, I.jsx)(Ao, {
            scope: n,
            content: C,
            viewport: O,
            onViewportChange: k,
            itemRefCallback: G,
            selectedItem: M,
            onItemLeave: K,
            itemTextRefCallback: ne,
            focusSelectedItem: V,
            selectedItemText: P,
            position: r,
            isPositioned: L,
            searchRef: W,
            children: (0, I.jsx)(T, {
                as: No,
                allowPinchZoom: !0,
                children: (0, I.jsx)(S, {
                    asChild: !0,
                    trapped: x.open,
                    onMountAutoFocus: e => {
                        e.preventDefault()
                    },
                    onUnmountAutoFocus: h(a, e => {
                        x.trigger ? .focus({
                            preventScroll: !0
                        }), e.preventDefault()
                    }),
                    children: (0, I.jsx)(u, {
                        asChild: !0,
                        disableOutsidePointerEvents: !0,
                        onEscapeKeyDown: o,
                        onPointerDownOutside: s,
                        onFocusOutside: e => e.preventDefault(),
                        onDismiss: () => x.onOpenChange(!1),
                        children: (0, I.jsx)(re, {
                            role: `listbox`,
                            id: x.contentId,
                            "data-state": x.open ? `open` : `closed`,
                            dir: x.dir,
                            onContextMenu: e => e.preventDefault(),
                            ...b,
                            ...ie,
                            onPlaced: () => R(!0),
                            ref: j,
                            style: {
                                display: `flex`,
                                flexDirection: `column`,
                                outline: `none`,
                                ...b.style
                            },
                            onKeyDown: h(b.onKeyDown, e => {
                                let t = e.ctrlKey || e.altKey || e.metaKey;
                                if (e.key === `Tab` && e.preventDefault(), !t && e.key.length === 1 && te(e.key), [`ArrowUp`, `ArrowDown`, `Home`, `End`].includes(e.key)) {
                                    let t = F().filter(e => !e.disabled).map(e => e.ref.current);
                                    if ([`ArrowUp`, `End`].includes(e.key) && (t = t.slice().reverse()), [`ArrowUp`, `ArrowDown`].includes(e.key)) {
                                        let n = e.target,
                                            r = t.indexOf(n);
                                        t = t.slice(r + 1)
                                    }
                                    setTimeout(() => B(t)), e.preventDefault()
                                }
                            })
                        })
                    })
                })
            })
        })
    });
Po.displayName = Mo;
var Fo = `SelectItemAlignedPosition`,
    Io = A.forwardRef((e, t) => {
        let {
            __scopeSelect: n,
            onPlaced: r,
            ...a
        } = e, o = lo(Eo, n), c = jo(Eo, n), [l, u] = A.useState(null), [d, f] = A.useState(null), p = i(t, e => f(e)), h = ro(n), g = A.useRef(!1), _ = A.useRef(!0), {
            viewport: v,
            selectedItem: y,
            selectedItemText: b,
            focusSelectedItem: x
        } = c, S = A.useCallback(() => {
            if (o.trigger && o.valueNode && l && d && v && y && b) {
                let e = o.trigger.getBoundingClientRect(),
                    t = d.getBoundingClientRect(),
                    n = o.valueNode.getBoundingClientRect(),
                    i = b.getBoundingClientRect();
                if (o.dir !== `rtl`) {
                    let r = i.left - t.left,
                        a = n.left - r,
                        o = e.left - a,
                        s = e.width + o,
                        c = Math.max(s, t.width),
                        u = window.innerWidth - ko,
                        d = Ta(a, [ko, Math.max(ko, u - c)]);
                    l.style.minWidth = s + `px`, l.style.left = d + `px`
                } else {
                    let r = t.right - i.right,
                        a = window.innerWidth - n.right - r,
                        o = window.innerWidth - e.right - a,
                        s = e.width + o,
                        c = Math.max(s, t.width),
                        u = window.innerWidth - ko,
                        d = Ta(a, [ko, Math.max(ko, u - c)]);
                    l.style.minWidth = s + `px`, l.style.right = d + `px`
                }
                let a = h(),
                    s = window.innerHeight - ko * 2,
                    c = v.scrollHeight,
                    u = window.getComputedStyle(d),
                    f = parseInt(u.borderTopWidth, 10),
                    p = parseInt(u.paddingTop, 10),
                    m = parseInt(u.borderBottomWidth, 10),
                    _ = parseInt(u.paddingBottom, 10),
                    x = f + p + c + _ + m,
                    S = Math.min(y.offsetHeight * 5, x),
                    C = window.getComputedStyle(v),
                    w = parseInt(C.paddingTop, 10),
                    T = parseInt(C.paddingBottom, 10),
                    E = e.top + e.height / 2 - ko,
                    D = s - E,
                    O = y.offsetHeight / 2,
                    k = y.offsetTop + O,
                    A = f + p + k,
                    j = x - A;
                if (A <= E) {
                    let e = a.length > 0 && y === a[a.length - 1].ref.current;
                    l.style.bottom = `0px`;
                    let t = d.clientHeight - v.offsetTop - v.offsetHeight,
                        n = A + Math.max(D, O + (e ? T : 0) + t + m);
                    l.style.height = n + `px`
                } else {
                    let e = a.length > 0 && y === a[0].ref.current;
                    l.style.top = `0px`;
                    let t = Math.max(E, f + v.offsetTop + (e ? w : 0) + O) + j;
                    l.style.height = t + `px`, v.scrollTop = A - E + v.offsetTop
                }
                l.style.margin = `${ko}px 0`, l.style.minHeight = S + `px`, l.style.maxHeight = s + `px`, r ? .(), requestAnimationFrame(() => g.current = !0)
            }
        }, [h, o.trigger, o.valueNode, l, d, v, y, b, o.dir, r]);
        s(() => S(), [S]);
        let [C, w] = A.useState();
        return s(() => {
            d && w(window.getComputedStyle(d).zIndex)
        }, [d]), (0, I.jsx)(zo, {
            scope: n,
            contentWrapper: l,
            shouldExpandOnScrollRef: g,
            onScrollButtonChange: A.useCallback(e => {
                e && _.current === !0 && (S(), x ? .(), _.current = !1)
            }, [S, x]),
            children: (0, I.jsx)(`div`, {
                ref: u,
                style: {
                    display: `flex`,
                    flexDirection: `column`,
                    position: `fixed`,
                    zIndex: C
                },
                children: (0, I.jsx)(m.div, { ...a,
                    ref: p,
                    style: {
                        boxSizing: `border-box`,
                        maxHeight: `100%`,
                        ...a.style
                    }
                })
            })
        })
    });
Io.displayName = Fo;
var Lo = `SelectPopperPosition`,
    Ro = A.forwardRef((e, t) => {
        let {
            __scopeSelect: n,
            align: r = `start`,
            collisionPadding: i = ko,
            ...a
        } = e, o = so(n);
        return (0, I.jsx)(Za, { ...o,
            ...a,
            ref: t,
            align: r,
            collisionPadding: i,
            style: {
                boxSizing: `border-box`,
                ...a.style,
                "--radix-select-content-transform-origin": `var(--radix-popper-transform-origin)`,
                "--radix-select-content-available-width": `var(--radix-popper-available-width)`,
                "--radix-select-content-available-height": `var(--radix-popper-available-height)`,
                "--radix-select-trigger-width": `var(--radix-popper-anchor-width)`,
                "--radix-select-trigger-height": `var(--radix-popper-anchor-height)`
            }
        })
    });
Ro.displayName = Lo;
var [zo, Bo] = ao(Eo, {}), Vo = `SelectViewport`, Ho = A.forwardRef((e, t) => {
    let {
        __scopeSelect: n,
        nonce: r,
        ...a
    } = e, o = jo(Vo, n), s = Bo(Vo, n), c = i(t, o.onViewportChange), l = A.useRef(0);
    return (0, I.jsxs)(I.Fragment, {
        children: [(0, I.jsx)(`style`, {
            dangerouslySetInnerHTML: {
                __html: `[data-radix-select-viewport]{scrollbar-width:none;-ms-overflow-style:none;-webkit-overflow-scrolling:touch;}[data-radix-select-viewport]::-webkit-scrollbar{display:none}`
            },
            nonce: r
        }), (0, I.jsx)(no.Slot, {
            scope: n,
            children: (0, I.jsx)(m.div, {
                "data-radix-select-viewport": ``,
                role: `presentation`,
                ...a,
                ref: c,
                style: {
                    position: `relative`,
                    flex: 1,
                    overflow: `hidden auto`,
                    ...a.style
                },
                onScroll: h(a.onScroll, e => {
                    let t = e.currentTarget,
                        {
                            contentWrapper: n,
                            shouldExpandOnScrollRef: r
                        } = s;
                    if (r ? .current && n) {
                        let e = Math.abs(l.current - t.scrollTop);
                        if (e > 0) {
                            let r = window.innerHeight - ko * 2,
                                i = parseFloat(n.style.minHeight),
                                a = parseFloat(n.style.height),
                                o = Math.max(i, a);
                            if (o < r) {
                                let i = o + e,
                                    a = Math.min(r, i),
                                    s = i - a;
                                n.style.height = a + `px`, n.style.bottom === `0px` && (t.scrollTop = s > 0 ? s : 0, n.style.justifyContent = `flex-end`)
                            }
                        }
                    }
                    l.current = t.scrollTop
                })
            })
        })]
    })
});
Ho.displayName = Vo;
var Uo = `SelectGroup`,
    [Wo, Go] = ao(Uo),
    Ko = A.forwardRef((e, t) => {
        let {
            __scopeSelect: n,
            ...r
        } = e, i = C();
        return (0, I.jsx)(Wo, {
            scope: n,
            id: i,
            children: (0, I.jsx)(m.div, {
                role: `group`,
                "aria-labelledby": i,
                ...r,
                ref: t
            })
        })
    });
Ko.displayName = Uo;
var qo = `SelectLabel`,
    Jo = A.forwardRef((e, t) => {
        let {
            __scopeSelect: n,
            ...r
        } = e, i = Go(qo, n);
        return (0, I.jsx)(m.div, {
            id: i.id,
            ...r,
            ref: t
        })
    });
Jo.displayName = qo;
var Yo = `SelectItem`,
    [Xo, Zo] = ao(Yo),
    Qo = A.forwardRef((e, t) => {
        let {
            __scopeSelect: n,
            value: r,
            disabled: a = !1,
            textValue: o,
            ...s
        } = e, c = lo(Yo, n), l = jo(Yo, n), u = c.value === r, [d, f] = A.useState(o ? ? ``), [p, g] = A.useState(!1), _ = i(t, e => l.itemRefCallback ? .(e, r, a)), v = C(), y = A.useRef(`touch`), b = () => {
            a || (c.onValueChange(r), c.onOpenChange(!1))
        };
        if (r === ``) throw Error(`A <Select.Item /> must have a value prop that is not an empty string. This is because the Select value can be set to an empty string to clear the selection and show the placeholder.`);
        return (0, I.jsx)(Xo, {
            scope: n,
            value: r,
            disabled: a,
            textId: v,
            isSelected: u,
            onItemTextChange: A.useCallback(e => {
                f(t => t || (e ? .textContent ? ? ``).trim())
            }, []),
            children: (0, I.jsx)(no.ItemSlot, {
                scope: n,
                value: r,
                disabled: a,
                textValue: d,
                children: (0, I.jsx)(m.div, {
                    role: `option`,
                    "aria-labelledby": v,
                    "data-highlighted": p ? `` : void 0,
                    "aria-selected": u && p,
                    "data-state": u ? `checked` : `unchecked`,
                    "aria-disabled": a || void 0,
                    "data-disabled": a ? `` : void 0,
                    tabIndex: a ? void 0 : -1,
                    ...s,
                    ref: _,
                    onFocus: h(s.onFocus, () => g(!0)),
                    onBlur: h(s.onBlur, () => g(!1)),
                    onClick: h(s.onClick, () => {
                        y.current !== `mouse` && b()
                    }),
                    onPointerUp: h(s.onPointerUp, () => {
                        y.current === `mouse` && b()
                    }),
                    onPointerDown: h(s.onPointerDown, e => {
                        y.current = e.pointerType
                    }),
                    onPointerMove: h(s.onPointerMove, e => {
                        y.current = e.pointerType, a ? l.onItemLeave ? .() : y.current === `mouse` && e.currentTarget.focus({
                            preventScroll: !0
                        })
                    }),
                    onPointerLeave: h(s.onPointerLeave, e => {
                        e.currentTarget === document.activeElement && l.onItemLeave ? .()
                    }),
                    onKeyDown: h(s.onKeyDown, e => {
                        l.searchRef ? .current !== `` && e.key === ` ` || (eo.includes(e.key) && b(), e.key === ` ` && e.preventDefault())
                    })
                })
            })
        })
    });
Qo.displayName = Yo;
var $o = `SelectItemText`,
    es = A.forwardRef((e, t) => {
        let {
            __scopeSelect: n,
            className: r,
            style: a,
            ...o
        } = e, c = lo($o, n), l = jo($o, n), u = Zo($o, n), d = fo($o, n), [f, p] = A.useState(null), h = i(t, e => p(e), u.onItemTextChange, e => l.itemTextRefCallback ? .(e, u.value, u.disabled)), g = f ? .textContent, _ = A.useMemo(() => (0, I.jsx)(`option`, {
            value: u.value,
            disabled: u.disabled,
            children: g
        }, u.value), [u.disabled, u.value, g]), {
            onNativeOptionAdd: v,
            onNativeOptionRemove: y
        } = d;
        return s(() => (v(_), () => y(_)), [v, y, _]), (0, I.jsxs)(I.Fragment, {
            children: [(0, I.jsx)(m.span, {
                id: u.textId,
                ...o,
                ref: h
            }), u.isSelected && c.valueNode && !c.valueNodeHasChildren ? ue.createPortal(o.children, c.valueNode) : null]
        })
    });
es.displayName = $o;
var ts = `SelectItemIndicator`,
    ns = A.forwardRef((e, t) => {
        let {
            __scopeSelect: n,
            ...r
        } = e;
        return Zo(ts, n).isSelected ? (0, I.jsx)(m.span, {
            "aria-hidden": !0,
            ...r,
            ref: t
        }) : null
    });
ns.displayName = ts;
var rs = `SelectScrollUpButton`,
    is = A.forwardRef((e, t) => {
        let n = jo(rs, e.__scopeSelect),
            r = Bo(rs, e.__scopeSelect),
            [a, o] = A.useState(!1),
            c = i(t, r.onScrollButtonChange);
        return s(() => {
            if (n.viewport && n.isPositioned) {
                let e = function() {
                        o(t.scrollTop > 0)
                    },
                    t = n.viewport;
                return e(), t.addEventListener(`scroll`, e), () => t.removeEventListener(`scroll`, e)
            }
        }, [n.viewport, n.isPositioned]), a ? (0, I.jsx)(ss, { ...e,
            ref: c,
            onAutoScroll: () => {
                let {
                    viewport: e,
                    selectedItem: t
                } = n;
                e && t && (e.scrollTop -= t.offsetHeight)
            }
        }) : null
    });
is.displayName = rs;
var as = `SelectScrollDownButton`,
    os = A.forwardRef((e, t) => {
        let n = jo(as, e.__scopeSelect),
            r = Bo(as, e.__scopeSelect),
            [a, o] = A.useState(!1),
            c = i(t, r.onScrollButtonChange);
        return s(() => {
            if (n.viewport && n.isPositioned) {
                let e = function() {
                        let e = t.scrollHeight - t.clientHeight;
                        o(Math.ceil(t.scrollTop) < e)
                    },
                    t = n.viewport;
                return e(), t.addEventListener(`scroll`, e), () => t.removeEventListener(`scroll`, e)
            }
        }, [n.viewport, n.isPositioned]), a ? (0, I.jsx)(ss, { ...e,
            ref: c,
            onAutoScroll: () => {
                let {
                    viewport: e,
                    selectedItem: t
                } = n;
                e && t && (e.scrollTop += t.offsetHeight)
            }
        }) : null
    });
os.displayName = as;
var ss = A.forwardRef((e, t) => {
        let {
            __scopeSelect: n,
            onAutoScroll: r,
            ...i
        } = e, a = jo(`SelectScrollButton`, n), o = A.useRef(null), c = ro(n), l = A.useCallback(() => {
            o.current !== null && (window.clearInterval(o.current), o.current = null)
        }, []);
        return A.useEffect(() => () => l(), [l]), s(() => {
            c().find(e => e.ref.current === document.activeElement) ? .ref.current ? .scrollIntoView({
                block: `nearest`
            })
        }, [c]), (0, I.jsx)(m.div, {
            "aria-hidden": !0,
            ...i,
            ref: t,
            style: {
                flexShrink: 0,
                ...i.style
            },
            onPointerDown: h(i.onPointerDown, () => {
                o.current === null && (o.current = window.setInterval(r, 50))
            }),
            onPointerMove: h(i.onPointerMove, () => {
                a.onItemLeave ? .(), o.current === null && (o.current = window.setInterval(r, 50))
            }),
            onPointerLeave: h(i.onPointerLeave, () => {
                l()
            })
        })
    }),
    cs = `SelectSeparator`,
    ls = A.forwardRef((e, t) => {
        let {
            __scopeSelect: n,
            ...r
        } = e;
        return (0, I.jsx)(m.div, {
            "aria-hidden": !0,
            ...r,
            ref: t
        })
    });
ls.displayName = cs;
var us = `SelectArrow`,
    ds = A.forwardRef((e, t) => {
        let {
            __scopeSelect: n,
            ...r
        } = e, i = so(n);
        return jo(us, n).position === `popper` ? (0, I.jsx)(Qa, { ...i,
            ...r,
            ref: t
        }) : null
    });
ds.displayName = us;
var fs = `SelectBubbleInput`,
    ps = A.forwardRef(({
        __scopeSelect: e,
        ...t
    }, n) => {
        let r = lo(fs, e),
            {
                value: a,
                onValueChange: o,
                required: s,
                disabled: c,
                name: l,
                autoComplete: u,
                form: d
            } = r,
            {
                nativeOptions: f,
                nativeSelectKey: p
            } = r,
            h = A.useRef(null),
            g = i(n, h),
            v = a ? ? ``,
            y = nt(v);
        return A.useEffect(() => {
            let e = h.current;
            if (!e) return;
            let t = window.HTMLSelectElement.prototype,
                n = Object.getOwnPropertyDescriptor(t, `value`).set;
            if (y !== v && n) {
                let t = new Event(`change`, {
                    bubbles: !0
                });
                n.call(e, v), e.dispatchEvent(t)
            }
        }, [y, v]), (0, I.jsxs)(m.select, {
            "aria-hidden": !0,
            required: s,
            tabIndex: -1,
            name: l,
            autoComplete: u,
            disabled: c,
            form: d,
            onChange: e => o(e.target.value),
            ...t,
            style: { ..._,
                ...t.style
            },
            ref: g,
            defaultValue: v,
            children: [hs(a) ? (0, I.jsx)(`option`, {
                value: ``
            }) : null, Array.from(f)]
        }, p)
    });
ps.displayName = fs;

function ms(e) {
    return typeof e == `function`
}

function hs(e) {
    return e === `` || e === void 0
}

function gs(e) {
    let t = c(e),
        n = A.useRef(``),
        r = A.useRef(0),
        i = A.useCallback(e => {
            let i = n.current + e;
            t(i), (function e(t) {
                n.current = t, window.clearTimeout(r.current), t !== `` && (r.current = window.setTimeout(() => e(``), 1e3))
            })(i)
        }, [t]),
        a = A.useCallback(() => {
            n.current = ``, window.clearTimeout(r.current)
        }, []);
    return A.useEffect(() => () => window.clearTimeout(r.current), []), [n, i, a]
}

function _s(e, t, n) {
    let r = t.length > 1 && Array.from(t).every(e => e === t[0]) ? t[0] : t,
        i = n ? e.indexOf(n) : -1,
        a = vs(e, Math.max(i, 0));
    r.length === 1 && (a = a.filter(e => e !== n));
    let o = a.find(e => e.textValue.toLowerCase().startsWith(r.toLowerCase()));
    return o === n ? void 0 : o
}

function vs(e, t) {
    return e.map((n, r) => e[(t + r) % e.length])
}
var ys = `__select_empty__`;

function bs({
    value: e,
    onValueChange: t,
    options: n,
    placeholder: r = `Select…`,
    disabled: i,
    label: a,
    error: o,
    className: s,
    emptyMessage: c,
    hint: l,
    ariaLabel: u,
    variant: d = `default`
}) {
    let f = n.some(e => e.value === ``),
        p = e === `` ? f ? ys : void 0 : e,
        m = !!c && !n.some(e => e.value !== ``),
        h = A.useId();
    return (0, I.jsxs)(`div`, {
        className: `flex flex-col gap-1`,
        children: [a ? (0, I.jsx)(`span`, {
            id: h,
            className: `text-sm font-medium text-[var(--ink)] leading-none`,
            children: a
        }) : null, (0, I.jsxs)(ho, {
            value: p,
            onValueChange: e => t ? .(e === ys ? `` : e),
            disabled: i || m,
            children: [(0, I.jsxs)(_o, {
                "aria-labelledby": a ? h : void 0,
                "aria-label": a ? void 0 : u,
                className: d === `field` ? x(`f-input f-select inline-flex items-center justify-between text-left`, `disabled:opacity-50 disabled:cursor-not-allowed`, o && `border-[var(--danger)]`, s) : x(`inline-flex items-center justify-between h-9 px-3 text-sm`, `bg-[var(--glass)] backdrop-blur-sm border border-[var(--edge-soft)] rounded-[var(--r-sm)]`, `text-[var(--ink)] transition-all duration-150`, `hover:bg-[var(--glass-strong)] focus:outline-none focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent-50)]`, `disabled:opacity-50 disabled:cursor-not-allowed`, o && `border-[var(--danger)]`, s),
                children: [m ? (0, I.jsx)(`span`, {
                    className: `text-[var(--ink-subtle)]`,
                    children: c
                }) : (0, I.jsx)(yo, {
                    placeholder: (0, I.jsx)(`span`, {
                        className: `text-[var(--ink-subtle)]`,
                        children: r
                    })
                }), (0, I.jsx)(xo, {
                    children: (0, I.jsx)(O, {
                        className: `w-4 h-4 text-[var(--ink-subtle)]`
                    })
                })]
            }), (0, I.jsx)(To, {
                children: (0, I.jsx)(Do, {
                    position: `popper`,
                    sideOffset: 4,
                    style: {
                        zIndex: D
                    },
                    className: x(`min-w-[var(--radix-select-trigger-width)] max-h-60 overflow-auto`, `bg-[var(--glass-strong)] backdrop-blur-[28px] border border-[var(--edge-soft)]`, `rounded-[var(--r-md)] shadow-[var(--drop-lg)]`, `data-[state=open]:animate-in data-[state=closed]:animate-out`, `data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0`, `data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95`),
                    children: (0, I.jsx)(Ho, {
                        className: `p-1`,
                        children: n.map(e => (0, I.jsxs)(Qo, {
                            value: e.value === `` ? ys : e.value,
                            disabled: e.disabled,
                            className: x(`relative flex items-center px-3 py-2 text-sm rounded-[var(--r-xs)]`, `text-[var(--ink)] cursor-pointer select-none outline-none`, `hover:bg-[var(--accent-50)] hover:text-[var(--accent)]`, `focus:bg-[var(--accent-50)] focus:text-[var(--accent)]`, `data-[disabled]:opacity-50 data-[disabled]:cursor-not-allowed`, `data-[state=checked]:text-[var(--accent)] data-[state=checked]:font-medium`, e.description && `pr-8`),
                            children: [(0, I.jsxs)(es, {
                                children: [e.label, e.description ? (0, I.jsxs)(`span`, {
                                    className: `ml-2 text-xs font-normal text-[var(--ink-subtle)]`,
                                    children: [` `, e.description]
                                }) : null]
                            }), (0, I.jsx)(ns, {
                                className: `absolute right-2`,
                                children: (0, I.jsx)(y, {
                                    className: `w-3.5 h-3.5`
                                })
                            })]
                        }, e.value || ys))
                    })
                })
            })]
        }), o ? (0, I.jsx)(`p`, {
            className: `text-xs text-[var(--danger)]`,
            children: o
        }) : null, !o && l ? (0, I.jsx)(`p`, {
            className: `text-xs text-[var(--ink-subtle)]`,
            children: l
        }) : null]
    })
}
var xs = [10, 25, 50, 100];

function Ss({
    count: e,
    page: t,
    pageSize: n,
    onPageChange: r,
    onPageSizeChange: i,
    pageSizeOptions: a = xs,
    className: o
}) {
    let s = Math.max(1, Math.ceil(e / n)),
        c = Math.min((t - 1) * n + 1, e),
        l = Math.min(t * n, e),
        u = a.map(e => ({
            value: String(e),
            label: `${e} / page`
        }));
    return (0, I.jsxs)(`div`, {
        className: x(`flex items-center justify-between gap-3 text-sm`, o),
        children: [(0, I.jsx)(`span`, {
            className: `text-[var(--ink-muted)] tabular-nums`,
            children: e === 0 ? `No results` : `${c}–${l} of ${e}`
        }), (0, I.jsxs)(`div`, {
            className: `flex items-center gap-2`,
            children: [i ? (0, I.jsx)(bs, {
                value: String(n),
                onValueChange: e => i(Number(e)),
                options: u,
                className: `h-7 text-xs`
            }) : null, (0, I.jsxs)(`div`, {
                className: `flex items-center gap-1`,
                children: [(0, I.jsx)(`button`, {
                    type: `button`,
                    onClick: () => r(t - 1),
                    disabled: t <= 1,
                    className: x(`flex items-center justify-center w-7 h-7 rounded-[var(--r-xs)]`, `bg-[var(--glass)] border border-[var(--edge-soft)] text-[var(--ink-muted)]`, `hover:bg-[var(--glass-strong)] hover:text-[var(--ink)] transition-colors`, `disabled:opacity-40 disabled:cursor-not-allowed`),
                    children: (0, I.jsx)(k, {
                        className: `w-4 h-4`
                    })
                }), (0, I.jsxs)(`span`, {
                    className: `px-2 tabular-nums text-[var(--ink-muted)]`,
                    children: [t, ` / `, s]
                }), (0, I.jsx)(`button`, {
                    type: `button`,
                    onClick: () => r(t + 1),
                    disabled: t >= s,
                    className: x(`flex items-center justify-center w-7 h-7 rounded-[var(--r-xs)]`, `bg-[var(--glass)] border border-[var(--edge-soft)] text-[var(--ink-muted)]`, `hover:bg-[var(--glass-strong)] hover:text-[var(--ink)] transition-colors`, `disabled:opacity-40 disabled:cursor-not-allowed`),
                    children: (0, I.jsx)(b, {
                        className: `w-4 h-4`
                    })
                })]
            })]
        })]
    })
}
var Cs = `var(--shim-base, rgba(91,91,255,.07))`,
    ws = {
        position: `absolute`,
        inset: 0,
        background: `linear-gradient(90deg, transparent 0%, var(--shim-hi, rgba(255,255,255,.55)) 50%, transparent 100%)`,
        animation: `p2shimmer 1.4s ease-in-out infinite`
    };

function Ts({
    h: e = 16,
    w: t = `100%`,
    r: n = 6,
    style: r
}) {
    return (0, I.jsx)(`div`, {
        style: {
            height: e,
            width: t,
            borderRadius: n,
            background: Cs,
            overflow: `hidden`,
            position: `relative`,
            flexShrink: 0,
            ...r
        },
        children: (0, I.jsx)(`div`, {
            className: `shim-hi`,
            style: ws
        })
    })
}
var Es = `Toggle`,
    Ds = A.forwardRef((e, t) => {
        let {
            pressed: n,
            defaultPressed: r,
            onPressedChange: i,
            ...a
        } = e, [o, s] = p({
            prop: n,
            onChange: i,
            defaultProp: r ? ? !1,
            caller: Es
        });
        return (0, I.jsx)(m.button, {
            type: `button`,
            "aria-pressed": o,
            "data-state": o ? `on` : `off`,
            "data-disabled": e.disabled ? `` : void 0,
            ...a,
            ref: t,
            onClick: h(e.onClick, () => {
                e.disabled || s(!o)
            })
        })
    });
Ds.displayName = Es;
var Os = Ds;

function ks({
    checked: e,
    onCheckedChange: t,
    disabled: n,
    label: r,
    className: i,
    tone: a = `accent`
}) {
    let o = a === `success` ? `#16a34a` : `var(--accent)`;
    return (0, I.jsxs)(`label`, {
        className: x(`inline-flex items-center gap-2 cursor-pointer`, n && `opacity-50 cursor-not-allowed`, i),
        children: [(0, I.jsx)(Os, {
            pressed: e,
            onPressedChange: t,
            disabled: n,
            style: {
                position: `relative`,
                width: 38,
                height: 22,
                borderRadius: 999,
                border: `none`,
                padding: 0,
                flexShrink: 0,
                cursor: n ? `not-allowed` : `pointer`,
                backgroundColor: e ? o : `#c4c8d4`,
                transition: `background-color .2s`
            },
            "aria-label": r,
            children: (0, I.jsx)(`span`, {
                style: {
                    position: `absolute`,
                    top: 3,
                    left: e ? 19 : 3,
                    width: 16,
                    height: 16,
                    background: `#fff`,
                    borderRadius: `50%`,
                    boxShadow: `0 1px 3px rgba(0,0,0,.25)`,
                    transition: `left .2s`
                }
            })
        }), r ? (0, I.jsx)(`span`, {
            className: `text-sm text-[var(--ink-muted)]`,
            children: r
        }) : null]
    })
}

function As({
    checked: e,
    onChange: t,
    label: n,
    labelledBy: r,
    className: i = `p2-sw`,
    disabled: a = !1,
    style: o,
    children: s
}) {
    return (0, I.jsx)(`button`, {
        type: `button`,
        role: `switch`,
        "aria-checked": e,
        "aria-label": r ? void 0 : n,
        "aria-labelledby": r,
        disabled: a,
        className: `${i}${e?` on`:``}`,
        style: o,
        onClick: () => {
            a || t(!e)
        },
        children: s
    })
}
export {
    O as S, qe as _, bs as a, le as b, Ca as c, va as d, ba as f, $e as g, _t as h, Ss as i, Sa as l, vt as m, ks as n, wa as o, Z as p, Ts as r, ya as s, As as t, xa as u, Pe as v, k as x, Ke as y
};