import {
    i as e
} from "./chunk-aKtaBQYM.js";
import {
    t
} from "./jsx-runtime-BqYSgJeI.js";
import {
    t as n
} from "./react-dom-rMUovVdx.js";
var r = e(n(), 1),
    i = t();

function a({
    open: e,
    onClose: t,
    icon: n,
    title: a,
    sub: o,
    children: s,
    foot: c
}) {
    return e ? (0, r.createPortal)((0, i.jsx)(`div`, {
        id: `modal-overlay`,
        className: `open`,
        onClick: t,
        children: (0, i.jsx)(`div`, {
            className: `modal`,
            onClick: e => e.stopPropagation(),
            children: (0, i.jsxs)(`div`, {
                id: `modal-inner`,
                children: [(0, i.jsxs)(`div`, {
                    className: `ex2cl-head`,
                    children: [(0, i.jsx)(`div`, {
                        className: `ex2cl-head-ic`,
                        children: n
                    }), (0, i.jsxs)(`div`, {
                        className: `ex2cl-head-tx`,
                        children: [(0, i.jsx)(`div`, {
                            className: `ex2cl-head-t`,
                            children: a
                        }), o ? (0, i.jsx)(`div`, {
                            className: `ex2cl-head-s`,
                            children: o
                        }) : null]
                    }), (0, i.jsx)(`button`, {
                        type: `button`,
                        className: `ex2cl-x`,
                        onClick: t,
                        children: `✕`
                    })]
                }), s, c ? (0, i.jsx)(`div`, {
                    className: `ex2cl-foot`,
                    children: c
                }) : null]
            })
        })
    }), document.body) : null
}
export {
    a as t
};