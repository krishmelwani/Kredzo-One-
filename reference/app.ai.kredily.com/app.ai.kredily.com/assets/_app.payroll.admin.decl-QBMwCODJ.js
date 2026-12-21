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
    p as r,
    t as i
} from "./useQuery-DNYBQ5CA.js";
import {
    t as a
} from "./useMutation-BkznPyBG.js";
import {
    n as o
} from "./Toast-3fL0CG5X.js";
import {
    _ as s,
    b as c,
    r as l
} from "./ui-DNbO7hJK.js";
import {
    t as u
} from "./Modal-C3p2NS52.js";
import {
    _ as d,
    d as f,
    f as p,
    g as m,
    h,
    o as g
} from "./schemas-0EXweDvc.js";
import {
    ci as _,
    si as v,
    vi as y
} from "./index-BxvwRR6o.js";
var b = e(t(), 1);

function x() {
    let e = document.cookie.match(/csrftoken=([^;]+)/);
    return e ? e[1] : ``
}
async function S(e) {
    let t = await fetch(e, {
            credentials: `include`
        }),
        n = await t.json();
    if (!t.ok || n.status === `error`) throw Error(n ? .error ? .message || `Request failed`);
    return n.data ? .data ? ? n.data ? ? []
}
async function C(e, t) {
    let n = await fetch(e, {
            method: `POST`,
            credentials: `include`,
            headers: {
                "Content-Type": `application/json`,
                "X-CSRFToken": x()
            },
            body: JSON.stringify(t)
        }),
        r = await n.json();
    if (!n.ok || r.status === `error`) throw Error(r ? .error ? .message || `Request failed`);
    return r.data
}

function w(e) {
    return p({
        DT_RowId: h(),
        ...e
    })
}

function T(e, t, n) {
    let i = r();
    return a({
        mutationFn: e => C(`/kapi/v1/payroll/core/declaration/action/`, e),
        onSuccess: () => {
            n && i.invalidateQueries({
                queryKey: [`payroll`, `admin`, `declaration`, n, e, t]
            })
        }
    })
}
var E = w({
    0: h(),
    2: h(),
    3: h(),
    4: h(),
    5: h(),
    6: h()
});

function D(e, t) {
    return i({
        queryKey: [`payroll`, `admin`, `declaration`, `taxScheme`, e, t],
        queryFn: async () => g(E).parse(await S(`/kapi/v1/payroll/core/declaration/bulk/?type=taxScheme&from_year=${e}&to_year=${t}`)).map(e => ({
            dt_row_id: e.DT_RowId,
            employee_uu: e[0],
            employee_number: e[2],
            name: e[3],
            location: e[4],
            tax_slab_type: e[5],
            status: e[6]
        })),
        staleTime: 3e4
    })
}
var O = h().optional(),
    k = w({
        0: h(),
        2: h(),
        3: h(),
        4: h(),
        5: d(),
        6: h(),
        7: h().nullable(),
        10: h(),
        8: d().optional(),
        obj_uu: O
    });

function A(e, t) {
    return i({
        queryKey: [`payroll`, `admin`, `declaration`, `hra`, e, t],
        queryFn: async () => g(k).parse(await S(`/kapi/v1/payroll/core/declaration/bulk/?type=hra&from_year=${e}&to_year=${t}`)).map(e => {
            let t = ``;
            try {
                let n = e[5];
                t = n.start_date && n.end_date ? `${n.start_date} – ${n.end_date}` : JSON.stringify(e[5])
            } catch {
                t = String(e[5])
            }
            return {
                dt_row_id: e.DT_RowId,
                documents: _(e[8]),
                employee_uu: e[0],
                obj_uu: e.obj_uu ? ? e[0],
                employee_number: e[2],
                name: e[3],
                location: e[4],
                date_range: t,
                annual_rent: e[6],
                landlord_pan: e[7] ? ? `—`,
                status: e[10]
            }
        }),
        staleTime: 3e4
    })
}
var j = w({
    0: h(),
    2: h(),
    3: h(),
    4: h(),
    5: h(),
    8: h(),
    6: d().optional(),
    obj_uu: O
});

function M(e, t) {
    return i({
        queryKey: [`payroll`, `admin`, `declaration`, `deduction_80c`, e, t],
        queryFn: async () => g(j).parse(await S(`/kapi/v1/payroll/core/declaration/bulk/?type=deduction_80c&from_year=${e}&to_year=${t}`)).map(e => ({
            dt_row_id: e.DT_RowId,
            documents: _(e[6]),
            employee_uu: e[0],
            obj_uu: e.obj_uu ? ? e[0],
            employee_number: e[2],
            name: e[3],
            location: e[4],
            declared_amount: e[5],
            status: e[8]
        })),
        staleTime: 3e4
    })
}
var N = w({
    0: h(),
    2: h(),
    3: h(),
    4: h(),
    5: h(),
    8: h(),
    6: d().optional(),
    obj_uu: O
});

function P(e, t) {
    return i({
        queryKey: [`payroll`, `admin`, `declaration`, `deduction_others`, e, t],
        queryFn: async () => g(N).parse(await S(`/kapi/v1/payroll/core/declaration/bulk/?type=deduction_others&from_year=${e}&to_year=${t}`)).map(e => ({
            dt_row_id: e.DT_RowId,
            documents: _(e[6]),
            employee_uu: e[0],
            obj_uu: e.obj_uu ? ? e[0],
            employee_number: e[2],
            name: e[3],
            location: e[4],
            declared_amount: e[5],
            status: e[8]
        })),
        staleTime: 3e4
    })
}
var F = w({
    0: h(),
    2: h(),
    3: h(),
    4: h(),
    5: h(),
    6: h(),
    9: h(),
    7: d().optional(),
    obj_uu: O
});

function ee(e, t) {
    return i({
        queryKey: [`payroll`, `admin`, `declaration`, `houseProperty`, e, t],
        queryFn: async () => g(F).parse(await S(`/kapi/v1/payroll/core/declaration/bulk/?type=houseProperty&from_year=${e}&to_year=${t}`)).map(e => ({
            dt_row_id: e.DT_RowId,
            documents: _(e[7]),
            employee_uu: e[0],
            obj_uu: e.obj_uu ? ? e[0],
            employee_number: e[2],
            name: e[3],
            location: e[4],
            property_type: e[5],
            income_loss: e[6],
            status: e[9]
        })),
        staleTime: 3e4
    })
}
var I = w({
    0: h(),
    2: h(),
    3: h(),
    4: h(),
    5: h(),
    6: h(),
    9: h(),
    7: d().optional(),
    obj_uu: O
});

function L(e, t) {
    return i({
        queryKey: [`payroll`, `admin`, `declaration`, `recurringDocumentSubmission`, e, t],
        queryFn: async () => g(I).parse(await S(`/kapi/v1/payroll/core/declaration/bulk/?type=recurringDocumentSubmission&from_year=${e}&to_year=${t}`)).map(e => ({
            dt_row_id: e.DT_RowId,
            documents: _(e[7]),
            employee_uu: e[0],
            obj_uu: e.obj_uu ? ? e[0],
            employee_number: e[2],
            name: e[3],
            location: e[4],
            lta_name: e[5],
            declared_amount: e[6],
            status: e[9]
        })),
        staleTime: 3e4
    })
}
var R = w({
    0: h(),
    2: h(),
    3: h(),
    4: h(),
    5: h(),
    6: h(),
    7: h(),
    8: h(),
    11: h(),
    9: d().optional(),
    obj_uu: O
});

function te(e, t) {
    return i({
        queryKey: [`payroll`, `admin`, `declaration`, `prevIncome`, e, t],
        queryFn: async () => g(R).parse(await S(`/kapi/v1/payroll/core/declaration/bulk/?type=prevIncome&from_year=${e}&to_year=${t}`)).map(e => ({
            dt_row_id: e.DT_RowId,
            documents: _(e[9]),
            employee_uu: e[0],
            obj_uu: e.obj_uu ? ? e[0],
            employee_number: e[2],
            name: e[3],
            location: e[4],
            income: e[5],
            income_tax: e[6],
            pf: e[7],
            pt: e[8],
            status: e[11]
        })),
        staleTime: 3e4
    })
}
var ne = w({
    0: h(),
    2: m([h(), f()]),
    3: h(),
    4: h(),
    5: h(),
    6: m([h(), f()]),
    9: h(),
    7: d().optional(),
    obj_uu: O
});

function re(e, t) {
    return i({
        queryKey: [`payroll`, `admin`, `declaration`, `reimbursementDocumentSubmission`, e, t],
        queryFn: async () => g(ne).parse(await S(`/kapi/v1/payroll/core/declaration/bulk/?type=reimbursementDocumentSubmission&from_year=${e}&to_year=${t}`)).map(e => ({
            dt_row_id: e.DT_RowId,
            documents: _(e[7]),
            employee_uu: e[0],
            obj_uu: e.obj_uu ? ? e[0],
            employee_number: String(e[2]),
            name: e[3],
            location: e[4],
            reimbursement_name: e[5],
            declared_amount: String(e[6]),
            status: e[9]
        })),
        staleTime: 3e4
    })
}

function ie() {
    let e = document.cookie.match(/(?:^|;\s*)csrftoken=([^;]*)/);
    return e ? decodeURIComponent(e[1]) : ``
}
async function z(e, t) {
    let n = await fetch(e, {
            method: `POST`,
            credentials: `include`,
            headers: {
                "Content-Type": `application/json`,
                "X-CSRFToken": ie()
            },
            body: JSON.stringify(t)
        }),
        r = await n.json().catch(() => ({}));
    if (!n.ok) throw Error(r ? .error ? .message || r ? .message || `Export failed`);
    return r ? .data ? .message ? ? `Export started. You can access the file from the File Manager once ready.`
}

function ae(e, t, n) {
    return z(`/kapi/v1/payroll/core/declaration/export/`, {
        filter: e,
        from_year: t,
        to_year: n
    })
}

function oe(e, t) {
    return z(`/kapi/v1/payroll/core/declaration/proofs-export/`, {
        from_year: String(e),
        to_year: String(t)
    })
}

function B() {
    let e = document.cookie.match(/csrftoken=([^;]+)/);
    return e ? e[1] : ``
}
async function V(e) {
    let t = await fetch(e, {
            credentials: `include`
        }),
        n = await t.json();
    if (!t.ok || n.status === `error`) throw Error(n ? .error ? .message || `Request failed`);
    return n.data
}
async function H(e, t) {
    let n = await fetch(e, {
            method: `POST`,
            credentials: `include`,
            headers: {
                "Content-Type": `application/json`,
                "X-CSRFToken": B()
            },
            body: JSON.stringify(t)
        }),
        r = await n.json();
    if (!n.ok || r.status === `error`) throw Error(r ? .error ? .message || `Request failed`);
    return r.data
}
async function se(e, t) {
    let n = await fetch(e, {
            method: `POST`,
            credentials: `include`,
            headers: {
                "X-CSRFToken": B()
            },
            body: t
        }),
        r = await n.json();
    if (!n.ok || r.status === `error`) throw Error(r ? .error ? .message || `Upload failed`);
    return r.data
}
var U = `/kapi/v1/payroll/core/statutory/form-16`;

function ce() {
    return i({
        queryKey: [`payroll`, `admin`, `form16`, `fy`],
        queryFn: async () => (await V(`${U}/`)).financial_years ? ? []
    })
}

function le(e) {
    return i({
        queryKey: [`payroll`, `admin`, `form16`, `grid`, e],
        enabled: e != null,
        queryFn: async () => (await V(`${U}/grid/?year=${e}`)).rows ? ? []
    })
}

function ue(e) {
    let t = r();
    return a({
        mutationFn: t => {
            let n = new FormData;
            return n.append(`file`, t.file), n.append(`type`, t.type), n.append(`year`, String(e)), se(`${U}/upload/`, n)
        },
        onSuccess: () => t.invalidateQueries({
            queryKey: [`payroll`, `admin`, `form16`, `grid`, e]
        })
    })
}

function de(e) {
    let t = r();
    return a({
        mutationFn: t => H(`${U}/generate/`, {
            year: e,
            uuid: t
        }),
        onSuccess: () => t.invalidateQueries({
            queryKey: [`payroll`, `admin`, `form16`, `grid`, e]
        })
    })
}

function fe(e) {
    let t = r();
    return a({
        mutationFn: t => H(`${U}/release/`, {
            year: e,
            uuid: t
        }),
        onSuccess: () => t.invalidateQueries({
            queryKey: [`payroll`, `admin`, `form16`, `grid`, e]
        })
    })
}

function pe(e) {
    return a({
        mutationFn: t => H(`${U}/bulk-download/`, {
            year: e,
            uuid: t
        })
    })
}

function me() {
    return i({
        queryKey: [`payroll`, `admin`, `form16`, `admin-detail`],
        queryFn: () => V(`${U}/admin-detail/`)
    })
}

function he() {
    let e = r();
    return a({
        mutationFn: e => H(`${U}/admin-detail/`, e),
        onSuccess: () => e.invalidateQueries({
            queryKey: [`payroll`, `admin`, `form16`, `admin-detail`]
        })
    })
}
var W = n();

function G() {
    return (0, W.jsx)(`span`, {
        style: {
            display: `inline-block`,
            width: 13,
            height: 13,
            border: `2px solid currentColor`,
            borderTopColor: `transparent`,
            borderRadius: `50%`,
            animation: `spin 0.6s linear infinite`
        }
    })
}

function K({
    cols: e = 7,
    rows: t = 6
}) {
    return (0, W.jsxs)(`table`, {
        style: {
            width: `100%`,
            borderCollapse: `collapse`
        },
        children: [(0, W.jsx)(`thead`, {
            children: (0, W.jsx)(`tr`, {
                children: Array.from({
                    length: e
                }).map((e, t) => (0, W.jsx)(`th`, {
                    style: {
                        padding: `10px 12px`,
                        textAlign: `left`
                    },
                    children: (0, W.jsx)(l, {
                        h: 10,
                        r: 4
                    })
                }, t))
            })
        }), (0, W.jsx)(`tbody`, {
            children: Array.from({
                length: t
            }).map((t, n) => (0, W.jsx)(`tr`, {
                children: Array.from({
                    length: e
                }).map((e, t) => (0, W.jsx)(`td`, {
                    style: {
                        padding: `10px 12px`
                    },
                    children: (0, W.jsx)(l, {
                        h: 13,
                        r: 4
                    })
                }, t))
            }, n))
        })]
    })
}

function ge() {
    return (0, W.jsxs)(`div`, {
        className: `p2-card`,
        children: [(0, W.jsxs)(`div`, {
            style: {
                display: `flex`,
                alignItems: `center`,
                justifyContent: `space-between`,
                gap: 16
            },
            children: [(0, W.jsx)(l, {
                h: 16,
                w: 280
            }), (0, W.jsx)(l, {
                h: 30,
                w: 200,
                r: 8
            })]
        }), (0, W.jsxs)(`div`, {
            style: {
                display: `flex`,
                gap: 12,
                marginTop: 14
            },
            children: [(0, W.jsx)(l, {
                h: 34,
                w: 150,
                r: 8
            }), (0, W.jsx)(l, {
                h: 34,
                w: 150,
                r: 8
            })]
        }), (0, W.jsx)(`div`, {
            style: {
                marginTop: 12
            },
            children: (0, W.jsx)(l, {
                h: 16,
                w: 160
            })
        }), (0, W.jsx)(`hr`, {
            style: {
                border: `none`,
                borderTop: `1px solid var(--border, #e3e8ef)`,
                margin: `16px 0`
            }
        }), (0, W.jsx)(K, {
            cols: 7
        })]
    })
}

function _e() {
    return (0, W.jsxs)(`div`, {
        className: `p2-card`,
        children: [(0, W.jsx)(`div`, {
            style: {
                marginBottom: 18
            },
            children: (0, W.jsx)(l, {
                h: 16,
                w: 320
            })
        }), (0, W.jsx)(`div`, {
            style: {
                display: `grid`,
                gridTemplateColumns: `repeat(auto-fill, minmax(200px, 1fr))`,
                gap: 18
            },
            children: Array.from({
                length: 7
            }).map((e, t) => (0, W.jsxs)(`div`, {
                children: [(0, W.jsx)(l, {
                    h: 12,
                    w: 100
                }), (0, W.jsx)(`div`, {
                    style: {
                        marginTop: 6
                    },
                    children: (0, W.jsx)(l, {
                        h: 14,
                        w: `80%`
                    })
                })]
            }, t))
        })]
    })
}
var ve = e => [`Only PDF and Zip files with PDF can be uploaded.`, `Please ensure the uploaded file is saved in this name format: "PAN_Assessment year" (this is not case sensitive).`, `E.g Part A: HYUPT7892L_${e}.pdf`, `E.g Part B: HYUPT7892L_PARTB_${e}.pdf`];

function ye({
    exampleYear: e
}) {
    let [t, n] = (0, b.useState)(!1);
    return (0, W.jsxs)(`span`, {
        style: {
            position: `relative`,
            display: `inline-flex`
        },
        onMouseEnter: () => n(!0),
        onMouseLeave: () => n(!1),
        children: [(0, W.jsx)(`button`, {
            type: `button`,
            "aria-label": `Upload instructions`,
            onClick: () => n(e => !e),
            style: {
                width: 18,
                height: 18,
                borderRadius: `50%`,
                border: `none`,
                cursor: `pointer`,
                background: `var(--ink-muted)`,
                color: `#fff`,
                fontSize: 11,
                fontWeight: 700,
                display: `inline-flex`,
                alignItems: `center`,
                justifyContent: `center`,
                lineHeight: 1
            },
            children: `i`
        }), t && (0, W.jsx)(`div`, {
            role: `tooltip`,
            style: {
                position: `absolute`,
                top: 24,
                left: 0,
                zIndex: 20,
                width: 320,
                background: `var(--surface, #fff)`,
                color: `var(--ink, #07182B)`,
                border: `1px solid var(--border, #e3e8ef)`,
                borderRadius: 8,
                boxShadow: `0 4px 16px rgba(0,0,0,0.14)`,
                padding: `10px 12px`,
                fontSize: 12,
                lineHeight: 1.5
            },
            children: ve(e).map((e, t) => (0, W.jsxs)(`div`, {
                style: {
                    marginBottom: t < 3 ? 4 : 0
                },
                children: [`* `, e]
            }, t))
        })]
    })
}

function be({
    fy: e,
    fys: t,
    fyIdx: n,
    onFyChange: r
}) {
    let {
        toast: i
    } = o(), a = e.from_year, l = `${e.from_year}-${e.to_year}`, {
        data: u = [],
        isLoading: d,
        isError: f
    } = le(a), p = ue(a), m = de(a), h = fe(a), g = pe(a), [_, v] = (0, b.useState)(``), [y, x] = (0, b.useState)(new Set), S = (0, b.useRef)(null), C = (0, b.useRef)(null), w = Array.from(y).map(String);

    function T(e, t) {
        t && p.mutate({
            file: t,
            type: e
        }, {
            onSuccess: (e = {}) => i({
                title: `Upload`,
                variant: `success`,
                message: e.is_async ? `File is being processed in the background.` : `Successfully uploaded.`
            }),
            onError: e => i({
                title: `Upload failed`,
                message: e instanceof Error ? e.message : `Could not upload`,
                variant: `error`
            })
        })
    }

    function E(e) {
        w.length !== 0 && (e === `generate` ? m : h).mutate(w, {
            onSuccess: () => {
                i({
                    title: e === `generate` ? `Generate` : `Release`,
                    message: e === `generate` ? `Generating Form 16 for selected employees.` : `Released to selected employees.`,
                    variant: `success`
                }), x(new Set)
            },
            onError: e => i({
                title: `Failed`,
                message: e instanceof Error ? e.message : `Action failed`,
                variant: `error`
            })
        })
    }

    function D() {
        w.length !== 0 && g.mutate(w, {
            onSuccess: () => i({
                title: `Bulk Download`,
                message: `Your download is being prepared. Check File Manager.`,
                variant: `success`
            }),
            onError: e => i({
                title: `Failed`,
                message: e instanceof Error ? e.message : `Could not start download`,
                variant: `error`
            })
        })
    }
    let O = [{
        key: `select`,
        label: ``,
        width: 40,
        headerCheckbox: !0
    }, {
        key: `employee`,
        label: `Employee`,
        render: e => (0, W.jsxs)(`div`, {
            style: {
                display: `flex`,
                alignItems: `center`,
                gap: 8
            },
            children: [(0, W.jsx)(c, {
                src: e.employee_logo ? ? void 0,
                name: `${e.first_name} ${e.last_name}`,
                size: `sm`
            }), (0, W.jsxs)(`div`, {
                children: [(0, W.jsxs)(`div`, {
                    style: {
                        fontWeight: 600,
                        fontSize: 13
                    },
                    children: [e.first_name, ` `, e.last_name]
                }), (0, W.jsx)(`div`, {
                    style: {
                        fontSize: 11,
                        color: `var(--ink-muted)`
                    },
                    children: e.employee_number
                })]
            })]
        })
    }, {
        key: `pan_number`,
        label: `PAN`,
        render: e => e.pan_number || `—`
    }, {
        key: `part_a`,
        label: `Part A`,
        render: e => e.part_a ? (0, W.jsx)(`span`, {
            style: {
                color: `var(--success)`
            },
            children: `✓`
        }) : (0, W.jsx)(`span`, {
            style: {
                color: `var(--ink-muted)`
            },
            children: `—`
        })
    }, {
        key: `part_b`,
        label: `Part B`,
        render: e => e.part_b ? (0, W.jsx)(`span`, {
            style: {
                color: `var(--success)`
            },
            children: `✓`
        }) : (0, W.jsx)(`span`, {
            style: {
                color: `var(--ink-muted)`
            },
            children: `—`
        })
    }, {
        key: `generated_date`,
        label: `Generated Date`,
        render: e => e.generated_date || `—`
    }, {
        key: `released_on`,
        label: `Released on`,
        render: e => e.released_on || `—`
    }];
    if (f) return (0, W.jsx)(`div`, {
        style: {
            padding: `32px 0`,
            textAlign: `center`,
            color: `var(--danger)`,
            fontSize: 13
        },
        children: `Failed to load Form 16 data. Please refresh.`
    });
    let k = m.isPending || h.isPending;
    return (0, W.jsxs)(`div`, {
        className: `p2-card`,
        children: [(0, W.jsxs)(`div`, {
            style: {
                display: `flex`,
                alignItems: `center`,
                justifyContent: `space-between`,
                gap: 16,
                flexWrap: `wrap`
            },
            children: [(0, W.jsx)(`div`, {
                style: {
                    fontSize: 13.5,
                    fontWeight: 600
                },
                children: `Click on Generate to upload Part A and Part B`
            }), (0, W.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    alignItems: `center`,
                    gap: 8
                },
                children: [(0, W.jsx)(`span`, {
                    style: {
                        fontSize: 12.5,
                        fontWeight: 700
                    },
                    children: `Financial Year`
                }), (0, W.jsx)(`select`, {
                    className: `f-input f-select`,
                    style: {
                        width: `auto`,
                        padding: `5px 12px`,
                        fontSize: 13
                    },
                    value: n,
                    onChange: e => r(Number(e.target.value)),
                    children: t.map((e, t) => (0, W.jsx)(`option`, {
                        value: t,
                        children: e.label
                    }, t))
                })]
            })]
        }), (0, W.jsxs)(`div`, {
            style: {
                display: `flex`,
                alignItems: `center`,
                gap: 12,
                marginTop: 14
            },
            children: [(0, W.jsxs)(`button`, {
                className: `btn bp bsm`,
                type: `button`,
                disabled: p.isPending,
                onClick: () => S.current ? .click(),
                children: [p.isPending ? (0, W.jsx)(G, {}) : `⬆`, ` Upload Part A`]
            }), (0, W.jsx)(`div`, {
                style: {
                    width: 1,
                    height: 26,
                    background: `var(--border, #e3e8ef)`
                }
            }), (0, W.jsxs)(`button`, {
                className: `btn bp bsm`,
                type: `button`,
                disabled: p.isPending,
                onClick: () => C.current ? .click(),
                children: [p.isPending ? (0, W.jsx)(G, {}) : `⬆`, ` Upload Part B`]
            }), (0, W.jsx)(`input`, {
                ref: S,
                type: `file`,
                accept: `.pdf,.zip`,
                style: {
                    display: `none`
                },
                onChange: e => {
                    T(`parta`, e.target.files ? .[0]), e.target.value = ``
                }
            }), (0, W.jsx)(`input`, {
                ref: C,
                type: `file`,
                accept: `.pdf,.zip`,
                style: {
                    display: `none`
                },
                onChange: e => {
                    T(`partb`, e.target.files ? .[0]), e.target.value = ``
                }
            })]
        }), (0, W.jsxs)(`div`, {
            style: {
                display: `flex`,
                alignItems: `center`,
                justifyContent: `space-between`,
                gap: 16,
                marginTop: 12
            },
            children: [(0, W.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    alignItems: `center`,
                    gap: 6
                },
                children: [(0, W.jsx)(`span`, {
                    style: {
                        fontSize: 12.5,
                        fontWeight: 700
                    },
                    children: `Upload Instructions:`
                }), (0, W.jsx)(ye, {
                    exampleYear: l
                })]
            }), (0, W.jsxs)(`button`, {
                className: `btn bs bsm`,
                type: `button`,
                disabled: w.length === 0 || g.isPending,
                style: w.length === 0 ? {
                    opacity: .5,
                    cursor: `not-allowed`
                } : {},
                onClick: D,
                children: [g.isPending ? (0, W.jsx)(G, {}) : `⬇`, ` Bulk Download`]
            })]
        }), (0, W.jsx)(`hr`, {
            style: {
                border: `none`,
                borderTop: `1px solid var(--border, #e3e8ef)`,
                margin: `16px 0`
            }
        }), d ? (0, W.jsx)(K, {
            cols: 7
        }) : (0, W.jsx)(s, {
            columns: O,
            data: u,
            rowKey: (e, t) => e.employee_uu ? ? t,
            toolbarLeading: (0, W.jsxs)(`span`, {
                className: `srch`,
                style: {
                    width: 240
                },
                children: [(0, W.jsxs)(`svg`, {
                    fill: `none`,
                    stroke: `currentColor`,
                    strokeWidth: `2`,
                    viewBox: `0 0 16 16`,
                    children: [(0, W.jsx)(`circle`, {
                        cx: `6.5`,
                        cy: `6.5`,
                        r: `5`
                    }), (0, W.jsx)(`path`, {
                        d: `M11 11l3 3`
                    })]
                }), (0, W.jsx)(`input`, {
                    type: `text`,
                    value: _,
                    onChange: e => v(e.target.value),
                    placeholder: `Search…`
                })]
            }),
            filterFn: _ ? e => `${e.first_name} ${e.last_name}`.toLowerCase().includes(_.toLowerCase()) || String(e.employee_number ? ? ``).toLowerCase().includes(_.toLowerCase()) || String(e.pan_number ? ? ``).toLowerCase().includes(_.toLowerCase()) : void 0,
            isFiltering: !!_,
            defaultPageSize: 20,
            height: 360,
            onSelectionChange: x,
            emptyState: (0, W.jsx)(`span`, {
                children: `No employees found for this financial year`
            })
        }), (0, W.jsxs)(`div`, {
            style: {
                display: `flex`,
                justifyContent: `center`,
                gap: 12,
                marginTop: 16
            },
            children: [(0, W.jsxs)(`button`, {
                className: `btn bp bsm`,
                type: `button`,
                disabled: w.length === 0 || k,
                style: w.length === 0 ? {
                    opacity: .5,
                    cursor: `not-allowed`
                } : {},
                onClick: () => E(`generate`),
                children: [m.isPending ? (0, W.jsx)(G, {}) : null, ` Generate Form 16`]
            }), (0, W.jsxs)(`button`, {
                className: `btn bp bsm`,
                type: `button`,
                disabled: w.length === 0 || k,
                style: w.length === 0 ? {
                    opacity: .5,
                    cursor: `not-allowed`
                } : {},
                onClick: () => E(`release`),
                children: [h.isPending ? (0, W.jsx)(G, {}) : null, ` Release to Employees`]
            })]
        })]
    })
}
var xe = [{
        key: `admin_name`,
        label: `Name`
    }, {
        key: `father_name`,
        label: `Father's Name`
    }, {
        key: `designation_name`,
        label: `Designation`
    }, {
        key: `location`,
        label: `Location`
    }, {
        key: `tds_circle_addresss`,
        label: `TDS circle Address`
    }, {
        key: `signing_date`,
        label: `Signing Date`
    }, {
        key: `generated_date`,
        label: `Generated Date`
    }],
    q = [{
        key: `fatherName`,
        label: `Father's Name`,
        from: `father_name`,
        type: `text`
    }, {
        key: `location`,
        label: `Location`,
        from: `location`,
        type: `text`
    }, {
        key: `circleAdress`,
        label: `TDS circle Address`,
        from: `tds_circle_addresss`,
        type: `text`
    }, {
        key: `signingDate`,
        label: `Signing Date`,
        from: `signing_date`,
        type: `date`
    }, {
        key: `generatedDate`,
        label: `Generated Date`,
        from: `generated_date`,
        type: `date`
    }];

function J({
    label: e,
    options: t,
    value: n,
    onChange: r,
    getLabel: i,
    getSub: a,
    placeholder: o
}) {
    let s = t.find(e => e.uu === n),
        [c, l] = (0, b.useState)(!1),
        [u, d] = (0, b.useState)(``),
        f = u ? t.filter(e => `${i(e)} ${a?.(e)??``}`.toLowerCase().includes(u.toLowerCase())) : t;
    return (0, W.jsxs)(`label`, {
        style: {
            display: `block`,
            position: `relative`
        },
        children: [(0, W.jsx)(`span`, {
            style: {
                fontSize: 12,
                fontWeight: 600,
                color: `var(--ink-muted)`
            },
            children: e
        }), (0, W.jsx)(`input`, {
            className: `f-input`,
            type: `text`,
            value: c ? u : s ? i(s) : ``,
            placeholder: o ? ? `Search…`,
            onFocus: () => {
                d(``), l(!0)
            },
            onChange: e => {
                d(e.target.value), l(!0)
            },
            onBlur: () => setTimeout(() => l(!1), 150),
            style: {
                marginTop: 4,
                width: `100%`
            }
        }), c && (0, W.jsx)(`div`, {
            style: {
                position: `absolute`,
                top: `100%`,
                left: 0,
                right: 0,
                zIndex: 30,
                maxHeight: 220,
                overflowY: `auto`,
                background: `var(--surface, #fff)`,
                border: `1px solid var(--border, #e3e8ef)`,
                borderRadius: 8,
                boxShadow: `0 4px 16px rgba(0,0,0,0.14)`,
                marginTop: 2
            },
            children: f.length === 0 ? (0, W.jsx)(`div`, {
                style: {
                    padding: `10px 12px`,
                    fontSize: 12,
                    color: `var(--ink-muted)`
                },
                children: `No matches`
            }) : f.map(e => (0, W.jsxs)(`div`, {
                role: `option`,
                onMouseDown: () => {
                    r(e.uu), l(!1)
                },
                style: {
                    padding: `8px 12px`,
                    fontSize: 13,
                    cursor: `pointer`,
                    background: e.uu === n ? `var(--surface-2, #f4f6fa)` : void 0
                },
                children: [(0, W.jsx)(`div`, {
                    style: {
                        fontWeight: 600
                    },
                    children: i(e)
                }), a && (0, W.jsx)(`div`, {
                    style: {
                        fontSize: 11,
                        color: `var(--ink-muted)`
                    },
                    children: a(e)
                })]
            }, e.uu))
        })]
    })
}

function Se() {
    let {
        toast: e
    } = o(), {
        data: t,
        isLoading: n
    } = me(), r = he(), [i, a] = (0, b.useState)(!1), [s, c] = (0, b.useState)({}), [l, u] = (0, b.useState)(``), [d, f] = (0, b.useState)(``), p = t ? .employees ? ? [], m = t ? .designations ? ? [];

    function h() {
        let e = e => {
                let [t, n, r] = e.split(`/`);
                return r && n && t ? `${r}-${n}-${t}` : ``
            },
            n = {};
        for (let r of q) {
            let i = t ? .[r.from] ? ? ``;
            n[r.key] = r.type === `date` ? e(i) : i
        }
        c(n), u(t ? .admin_uu ? ? ``), f(t ? .designation_uu ? ? ``), a(!0)
    }

    function g() {
        if (!l) {
            e({
                title: `Form 16 Options`,
                message: `Please select an employee.`,
                variant: `error`
            });
            return
        }
        if (!d) {
            e({
                title: `Form 16 Options`,
                message: `Please select a designation.`,
                variant: `error`
            });
            return
        }
        let t = e => {
            let [t, n, r] = e.split(`-`);
            return t && n && r ? `${r}/${n}/${t}` : ``
        };
        r.mutate({ ...s,
            name: l,
            designation: d,
            signingDate: t(s.signingDate ? ? ``),
            generatedDate: t(s.generatedDate ? ? ``)
        }, {
            onSuccess: () => {
                e({
                    title: `Form 16 Options`,
                    message: `Successfully updated.`,
                    variant: `success`
                }), a(!1)
            },
            onError: t => e({
                title: `Failed`,
                message: t instanceof Error ? t.message : `Could not save`,
                variant: `error`
            })
        })
    }
    if (n) return (0, W.jsx)(_e, {});
    let _ = t ? ? {};
    return (0, W.jsxs)(`div`, {
        className: `p2-card`,
        children: [(0, W.jsxs)(`div`, {
            style: {
                display: `flex`,
                alignItems: `center`,
                justifyContent: `space-between`,
                marginBottom: 14
            },
            children: [(0, W.jsxs)(`div`, {
                className: `p2-card-title`,
                children: [`Form 16 Options `, (0, W.jsx)(`span`, {
                    style: {
                        marginLeft: 8,
                        fontSize: 11,
                        color: `var(--ink-muted)`,
                        fontWeight: 600
                    },
                    children: `Particulars of the person responsible for Form 16`
                })]
            }), !i && (0, W.jsx)(`button`, {
                className: `btn bs bsm`,
                type: `button`,
                onClick: h,
                children: `✎ Edit`
            })]
        }), i ? (0, W.jsxs)(W.Fragment, {
            children: [(0, W.jsxs)(`div`, {
                style: {
                    display: `grid`,
                    gridTemplateColumns: `repeat(auto-fill, minmax(220px, 1fr))`,
                    gap: 14
                },
                children: [(0, W.jsx)(J, {
                    label: `Name`,
                    options: p,
                    value: l,
                    onChange: u,
                    getLabel: e => e.name,
                    getSub: e => e.employee_number,
                    placeholder: `Search employee…`
                }), (0, W.jsx)(J, {
                    label: `Designation`,
                    options: m,
                    value: d,
                    onChange: f,
                    getLabel: e => e.name,
                    placeholder: `Search designation…`
                }), q.map(e => (0, W.jsxs)(`label`, {
                    style: {
                        display: `block`
                    },
                    children: [(0, W.jsx)(`span`, {
                        style: {
                            fontSize: 12,
                            fontWeight: 600,
                            color: `var(--ink-muted)`
                        },
                        children: e.label
                    }), (0, W.jsx)(`input`, {
                        className: `f-input`,
                        type: e.type,
                        value: s[e.key] ? ? ``,
                        onChange: t => c(n => ({ ...n,
                            [e.key]: t.target.value
                        })),
                        style: {
                            marginTop: 4,
                            width: `100%`
                        }
                    })]
                }, e.key))]
            }), (0, W.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    justifyContent: `flex-end`,
                    gap: 8,
                    marginTop: 16
                },
                children: [(0, W.jsx)(`button`, {
                    className: `btn bs bsm`,
                    type: `button`,
                    onClick: () => a(!1),
                    children: `Cancel`
                }), (0, W.jsxs)(`button`, {
                    className: `btn bp bsm`,
                    type: `button`,
                    disabled: r.isPending,
                    onClick: g,
                    children: [r.isPending ? (0, W.jsx)(G, {}) : null, ` Save`]
                })]
            })]
        }) : (0, W.jsx)(`div`, {
            style: {
                display: `grid`,
                gridTemplateColumns: `repeat(auto-fill, minmax(200px, 1fr))`,
                gap: 18
            },
            children: xe.map(e => (0, W.jsxs)(`div`, {
                children: [(0, W.jsx)(`div`, {
                    style: {
                        fontSize: 13,
                        fontWeight: 600,
                        color: `var(--ink, #07182B)`
                    },
                    children: e.label
                }), (0, W.jsx)(`div`, {
                    style: {
                        fontSize: 13,
                        color: `var(--ink-muted, #4E4B4B)`,
                        marginTop: 2
                    },
                    children: _[e.key] || `—`
                })]
            }, e.key))
        })]
    })
}

function Ce() {
    let [e, t] = (0, b.useState)(`generation`), {
        data: n = [],
        isLoading: r
    } = ce(), [i, a] = (0, b.useState)(0), o = n[i];
    return (0, W.jsxs)(`div`, {
        children: [(0, W.jsx)(`style`, {
            children: `@keyframes spin { to { transform: rotate(360deg); } }`
        }), (0, W.jsxs)(`div`, {
            className: `p2-subrow`,
            style: {
                marginBottom: 12
            },
            children: [(0, W.jsx)(`button`, {
                type: `button`,
                className: `p2-stab${e===`generation`?` active`:``}`,
                onClick: () => t(`generation`),
                children: `Form 16 Generation`
            }), (0, W.jsx)(`button`, {
                type: `button`,
                className: `p2-stab${e===`admin`?` active`:``}`,
                onClick: () => t(`admin`),
                children: `Form 16 Admin`
            })]
        }), e === `generation` && (r ? (0, W.jsx)(ge, {}) : n.length === 0 ? (0, W.jsx)(`div`, {
            className: `p2-card`,
            children: (0, W.jsx)(`div`, {
                style: {
                    padding: `32px 0`,
                    textAlign: `center`,
                    color: `var(--ink-muted)`,
                    fontSize: 13
                },
                children: `No financial years available.`
            })
        }) : o && (0, W.jsx)(be, {
            fy: o,
            fys: n,
            fyIdx: i,
            onFyChange: a
        }, o.from_year)), e === `admin` && (0, W.jsx)(Se, {})]
    })
}

function Y(e) {
    let t = parseFloat(String(e ? ? ``).replace(/,/g, ``));
    return Number.isNaN(t) ? null : t
}

function we() {
    let e = new Date,
        t = e.getMonth() >= 3 ? e.getFullYear() : e.getFullYear() - 1;
    return {
        fromYear: t,
        toYear: t + 1,
        label: `${t} – ${t+1}`
    }
}
var X = (() => {
    let e = we();
    return [e, {
        fromYear: e.fromYear - 1,
        toYear: e.toYear - 1,
        label: `${e.fromYear-1} – ${e.toYear-1}`
    }, {
        fromYear: e.fromYear - 2,
        toYear: e.toYear - 2,
        label: `${e.fromYear-2} – ${e.toYear-2}`
    }]
})();

function Te({
    h: e = 16,
    w: t = `100%`,
    r: n = 6
}) {
    return (0, W.jsx)(`div`, {
        className: `p2-shim`,
        style: {
            height: e,
            width: t,
            borderRadius: n
        }
    })
}

function Ee({
    cols: e
}) {
    return (0, W.jsx)(W.Fragment, {
        children: Array.from({
            length: 8
        }).map((t, n) => (0, W.jsx)(`tr`, {
            children: Array.from({
                length: e
            }).map((e, t) => (0, W.jsx)(`td`, {
                children: (0, W.jsx)(Te, {
                    h: 13,
                    r: 4
                })
            }, t))
        }, n))
    })
}

function Z({
    name: e
}) {
    let t = e.split(` `).map(e => e[0]).join(``).slice(0, 2).toUpperCase();
    return (0, W.jsxs)(`div`, {
        style: {
            display: `flex`,
            alignItems: `center`,
            gap: 9,
            minWidth: 0
        },
        children: [(0, W.jsx)(`div`, {
            className: `av av-sm av${Math.abs(e.charCodeAt(0)+(e.charCodeAt(1)||0))%6}`,
            style: {
                flexShrink: 0
            },
            children: t
        }), (0, W.jsx)(`span`, {
            style: {
                fontWeight: 500,
                overflow: `hidden`,
                textOverflow: `ellipsis`,
                whiteSpace: `nowrap`,
                minWidth: 0
            },
            children: e
        })]
    })
}

function Q({
    status: e
}) {
    let t = e.toLowerCase();
    return (0, W.jsx)(`span`, {
        className: t === `a` || t === `approved` ? `chip cp` : t === `r` || t === `rejected` ? `chip` : `chip ca`,
        children: t === `a` ? `Approved` : t === `r` ? `Rejected` : t === `s` ? `Submitted` : e
    })
}

function De({
    slab: e
}) {
    let t = e === `new_tax`;
    return (0, W.jsxs)(`span`, {
        style: {
            fontSize: 11,
            padding: `2px 8px`,
            borderRadius: 8,
            fontWeight: 700,
            background: t ? `rgba(91,91,255,.08)` : `rgba(138,77,255,.08)`,
            color: t ? `var(--accent)` : `var(--accent-2)`
        },
        children: [t ? `New` : `Old`, ` Regime`]
    })
}

function Oe() {
    return (0, W.jsxs)(`svg`, {
        width: `16`,
        height: `16`,
        viewBox: `0 0 16 16`,
        fill: `none`,
        style: {
            animation: `spin 0.7s linear infinite`,
            display: `block`
        },
        children: [(0, W.jsx)(`circle`, {
            cx: `8`,
            cy: `8`,
            r: `6`,
            stroke: `currentColor`,
            strokeWidth: `2`,
            strokeOpacity: `.2`
        }), (0, W.jsx)(`path`, {
            d: `M8 2a6 6 0 0 1 6 6`,
            stroke: `currentColor`,
            strokeWidth: `2`,
            strokeLinecap: `round`
        })]
    })
}

function ke({
    count: e,
    label: t,
    onConfirm: n,
    onCancel: r,
    loading: i
}) {
    return (0, W.jsxs)(u, {
        open: !0,
        onOpenChange: e => {
            e || r()
        },
        icon: `✓`,
        title: `Bulk Approve · ${t}`,
        size: `narrow`,
        footer: (0, W.jsxs)(W.Fragment, {
            children: [(0, W.jsx)(`button`, {
                className: `btn bs`,
                type: `button`,
                onClick: r,
                disabled: i,
                children: `Cancel`
            }), (0, W.jsx)(`button`, {
                className: `btn bp`,
                type: `button`,
                onClick: n,
                disabled: i,
                children: i ? `Approving…` : `✓ Approve ${e}`
            })]
        }),
        children: [(0, W.jsxs)(`div`, {
            style: {
                fontSize: 13,
                color: `var(--ink-muted)`,
                lineHeight: 1.6,
                marginBottom: 16
            },
            children: [`You are about to approve `, (0, W.jsxs)(`b`, {
                style: {
                    color: `var(--ink)`
                },
                children: [e, ` employee`, e === 1 ? `` : `s`]
            }), ` for `, (0, W.jsx)(`b`, {
                style: {
                    color: `var(--ink)`
                },
                children: t
            }), ` declaration.`]
        }), (0, W.jsxs)(`div`, {
            style: {
                background: `rgba(91,91,255,.06)`,
                borderRadius: 10,
                padding: `10px 14px`,
                fontSize: 12.5
            },
            children: [(0, W.jsx)(`b`, {
                children: e
            }), ` declaration`, e === 1 ? `` : `s`, ` will be approved`]
        })]
    })
}

function $({
    declType: e,
    label: t,
    fromYear: n,
    toYear: i,
    q: a,
    setQ: c,
    rows: l,
    isLoading: u,
    isError: d,
    columns: f,
    rowKey: p,
    actionUuid: m,
    statusOf: h,
    shimmerCols: g,
    rejectableAfterApprove: _ = !1,
    amountOf: v,
    zeroAmountAllowed: y
}) {
    let {
        toast: x
    } = o(), S = r(), C = T(n, i, e), [w, E] = (0, b.useState)(null), [D, O] = (0, b.useState)(new Set), [k, A] = (0, b.useState)(!1), [j, M] = (0, b.useState)(!1), [N, P] = (0, b.useState)({}), F = Array.from(D).flatMap(e => {
        let t = l.find(t => p(t) === e);
        return !t || ![`s`, `submitted`].includes(h(t).toLowerCase()) ? [] : [m(t)]
    });
    async function ee() {
        M(!0);
        let t = 0;
        for (let r of F) try {
            await C.mutateAsync({
                uuid: r,
                action: `Approve`,
                declaration_type: e,
                from_year: n,
                to_year: i
            })
        } catch {
            t++
        }
        M(!1), A(!1), O(new Set), S.invalidateQueries({
            queryKey: [`payroll`, `admin`, `declaration`, e, n, i]
        });
        let r = F.length;
        x({
            title: `Declarations`,
            message: t === 0 ? `${r} declaration${r>1?`s`:``} approved` : `${r-t} approved, ${t} failed`,
            variant: t === 0 ? `success` : `error`
        })
    }

    function I(e) {
        if (!v) return;
        let t = N[m(e)],
            n = t === void 0 ? v(e) : parseFloat(t);
        return n === null || Number.isNaN(n) ? void 0 : n
    }
    let L = f.map(t => t.key === `col_action` ? { ...t,
        width: v ? 230 : t.width,
        render: t => {
            let r = m(t),
                a = h(t).toLowerCase(),
                o = [`s`, `submitted`].includes(a),
                s = [`a`, `approved`].includes(a),
                c = o || _ && s,
                l = [`r`, `rejected`].includes(a),
                u = o || l,
                d = w === `${r}-Approve`,
                f = w === `${r}-Reject`,
                p = d || f;
            return !u && !c ? (0, W.jsx)(`span`, {
                style: {
                    fontSize: 12,
                    color: `var(--ink-muted)`
                },
                children: `—`
            }) : (0, W.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    gap: 4,
                    alignItems: `center`
                },
                children: [v && (0, W.jsx)(`input`, {
                    type: `number`,
                    "aria-label": `Approved amount`,
                    className: `f-input`,
                    disabled: p,
                    style: {
                        width: 110,
                        height: 28,
                        fontSize: 12
                    },
                    value: N[r] ? ? String(v(t) ? ? ``),
                    onChange: e => P(t => ({ ...t,
                        [r]: e.target.value
                    }))
                }), u && (0, W.jsx)(`button`, {
                    className: `btn bp bxs`,
                    type: `button`,
                    disabled: p,
                    style: {
                        minWidth: 28,
                        display: `flex`,
                        alignItems: `center`,
                        justifyContent: `center`
                    },
                    onClick: () => {
                        let a = I(t);
                        if (v && (a === void 0 || a <= 0) && !y ? .(t)) {
                            x({
                                title: `Failed`,
                                message: `Approved amount must be a number greater than 0.`,
                                variant: `error`
                            });
                            return
                        }
                        E(`${r}-Approve`), C.mutate({
                            uuid: r,
                            action: `Approve`,
                            declaration_type: e,
                            from_year: n,
                            to_year: i,
                            ...a === void 0 ? {} : {
                                approved_amount: a
                            }
                        }, {
                            onSuccess: () => {
                                x({
                                    title: `Approved`,
                                    message: `Declaration approved`,
                                    variant: `success`
                                }), E(null)
                            },
                            onError: e => {
                                x({
                                    title: `Failed`,
                                    message: e instanceof Error ? e.message : `Could not approve`,
                                    variant: `error`
                                }), E(null)
                            }
                        })
                    },
                    children: d ? (0, W.jsx)(Oe, {}) : `✓`
                }), c && (0, W.jsx)(`button`, {
                    className: `btn bs bxs`,
                    type: `button`,
                    disabled: p,
                    style: {
                        minWidth: 28,
                        display: `flex`,
                        alignItems: `center`,
                        justifyContent: `center`
                    },
                    onClick: () => {
                        E(`${r}-Reject`);
                        let a = I(t);
                        C.mutate({
                            uuid: r,
                            action: `Reject`,
                            declaration_type: e,
                            from_year: n,
                            to_year: i,
                            ...a === void 0 ? {} : {
                                approved_amount: a
                            }
                        }, {
                            onSuccess: () => {
                                x({
                                    title: `Rejected`,
                                    message: `Declaration rejected`,
                                    variant: `success`
                                }), E(null)
                            },
                            onError: e => {
                                x({
                                    title: `Failed`,
                                    message: e instanceof Error ? e.message : `Could not reject`,
                                    variant: `error`
                                }), E(null)
                            }
                        })
                    },
                    children: f ? (0, W.jsx)(Oe, {}) : `✕`
                })]
            })
        }
    } : t);
    if (d) return (0, W.jsx)(`div`, {
        style: {
            padding: `32px 0`,
            textAlign: `center`,
            color: `var(--danger)`,
            fontSize: 13
        },
        children: `Failed to load data. Please refresh.`
    });
    if (u) return (0, W.jsx)(`div`, {
        className: `p2-tbl`,
        children: (0, W.jsxs)(`table`, {
            children: [(0, W.jsx)(`thead`, {
                children: (0, W.jsx)(`tr`, {
                    children: Array.from({
                        length: g
                    }).map((e, t) => (0, W.jsx)(`th`, {
                        children: (0, W.jsx)(Te, {
                            h: 10,
                            r: 4
                        })
                    }, t))
                })
            }), (0, W.jsx)(`tbody`, {
                children: (0, W.jsx)(Ee, {
                    cols: g
                })
            })]
        })
    });
    let R = [{
        key: `select`,
        label: ``,
        width: 40,
        headerCheckbox: !0
    }, ...L];
    return (0, W.jsxs)(W.Fragment, {
        children: [(0, W.jsx)(`div`, {
            style: {
                display: `flex`,
                justifyContent: `flex-end`,
                marginBottom: 8
            },
            children: (0, W.jsxs)(`button`, {
                className: `btn bp bsm`,
                type: `button`,
                disabled: F.length === 0,
                style: F.length === 0 ? {
                    opacity: .5,
                    cursor: `not-allowed`
                } : {},
                onClick: () => A(!0),
                children: [`✓ Bulk Approve`, F.length > 0 ? ` (${F.length})` : ``]
            })
        }), (0, W.jsx)(s, {
            columns: R,
            data: l,
            rowKey: (e, t) => p(e) ? ? t,
            toolbarLeading: (0, W.jsxs)(`span`, {
                className: `srch`,
                style: {
                    width: 240
                },
                children: [(0, W.jsxs)(`svg`, {
                    fill: `none`,
                    stroke: `currentColor`,
                    strokeWidth: `2`,
                    viewBox: `0 0 16 16`,
                    children: [(0, W.jsx)(`circle`, {
                        cx: `6.5`,
                        cy: `6.5`,
                        r: `5`
                    }), (0, W.jsx)(`path`, {
                        d: `M11 11l3 3`
                    })]
                }), (0, W.jsx)(`input`, {
                    type: `text`,
                    value: a,
                    onChange: e => c(e.target.value),
                    placeholder: `Search employee…`
                })]
            }),
            filterFn: a ? e => {
                let t = e;
                return String(t.name ? ? ``).toLowerCase().includes(a.toLowerCase()) || String(t.employee_number ? ? ``).toLowerCase().includes(a.toLowerCase())
            } : void 0,
            isFiltering: !!a,
            defaultPageSize: 25,
            height: 360,
            onSelectionChange: O,
            emptyState: (0, W.jsxs)(`span`, {
                children: [`No `, t, ` declarations found for this financial year`]
            })
        }), k && (0, W.jsx)(ke, {
            count: F.length,
            label: t,
            onConfirm: ee,
            onCancel: () => A(!1),
            loading: j
        })]
    })
}

function Ae({
    fromYear: e,
    toYear: t,
    q: n,
    setQ: r
}) {
    let {
        data: i,
        isLoading: a,
        isError: o
    } = D(e, t);
    return (0, W.jsxs)(W.Fragment, {
        children: [(0, W.jsx)(`style`, {
            children: `@keyframes spin { to { transform: rotate(360deg); } }`
        }), (0, W.jsx)($, {
            declType: `taxScheme`,
            label: `Tax Scheme`,
            fromYear: e,
            toYear: t,
            q: n,
            setQ: r,
            rows: i ? ? [],
            isLoading: a,
            isError: o,
            columns: [{
                key: `col_employee`,
                label: `Employee`,
                width: 150,
                resizable: !0,
                truncate: !0,
                render: e => (0, W.jsx)(Z, {
                    name: e.name
                })
            }, {
                key: `col_id`,
                label: `ID`,
                width: 100,
                truncate: !0,
                render: e => (0, W.jsx)(`span`, {
                    style: {
                        color: `var(--ink-muted)`,
                        fontWeight: 600,
                        fontSize: 12
                    },
                    children: e.employee_number
                })
            }, {
                key: `col_regime`,
                label: `Regime`,
                width: 130,
                render: e => (0, W.jsx)(De, {
                    slab: e.tax_slab_type
                })
            }, {
                key: `col_status`,
                label: `Status`,
                width: 110,
                render: e => (0, W.jsx)(Q, {
                    status: e.status
                })
            }, {
                key: `col_action`,
                label: `Action`,
                width: 100,
                render: () => null
            }],
            rowKey: e => e.employee_uu,
            actionUuid: e => e.employee_uu,
            statusOf: e => e.status,
            shimmerCols: 5,
            rejectableAfterApprove: !0
        })]
    })
}

function je({
    fromYear: e,
    toYear: t,
    q: n,
    setQ: r
}) {
    let {
        data: i,
        isLoading: a,
        isError: o
    } = A(e, t);
    return (0, W.jsx)($, {
        declType: `hra`,
        label: `HRA`,
        fromYear: e,
        toYear: t,
        q: n,
        setQ: r,
        rows: i ? ? [],
        isLoading: a,
        isError: o,
        columns: [{
            key: `col_employee`,
            label: `Employee`,
            width: 150,
            resizable: !0,
            truncate: !0,
            render: e => (0, W.jsx)(Z, {
                name: e.name
            })
        }, {
            key: `col_id`,
            label: `ID`,
            width: 100,
            truncate: !0,
            render: e => (0, W.jsx)(`span`, {
                style: {
                    color: `var(--ink-muted)`,
                    fontWeight: 600,
                    fontSize: 12
                },
                children: e.employee_number
            })
        }, {
            key: `col_date`,
            label: `Date Range`,
            width: 160,
            truncate: !0,
            render: e => (0, W.jsx)(`span`, {
                style: {
                    fontSize: 12.5
                },
                children: e.date_range
            })
        }, {
            key: `col_rent`,
            label: `Annual Rent`,
            width: 120,
            render: e => (0, W.jsx)(`span`, {
                style: {
                    fontWeight: 600
                },
                children: e.annual_rent
            })
        }, {
            key: `col_pan`,
            label: `Landlord PAN`,
            width: 130,
            truncate: !0,
            render: e => (0, W.jsx)(`span`, {
                style: {
                    fontSize: 12,
                    fontFamily: `monospace`
                },
                children: e.landlord_pan || `—`
            })
        }, {
            key: `col_docs`,
            label: `Documents`,
            width: 130,
            render: e => (0, W.jsx)(v, {
                docs: e.documents
            })
        }, {
            key: `col_status`,
            label: `Status`,
            width: 110,
            render: e => (0, W.jsx)(Q, {
                status: e.status
            })
        }, {
            key: `col_action`,
            label: `Action`,
            width: 100,
            render: () => null
        }],
        rowKey: e => e.employee_uu,
        actionUuid: e => e.obj_uu,
        statusOf: e => e.status,
        shimmerCols: 8,
        amountOf: e => Y(e.annual_rent) === null ? null : Math.round(Y(e.annual_rent) / 12 * 100) / 100
    })
}

function Me({
    fromYear: e,
    toYear: t,
    q: n,
    setQ: r
}) {
    let {
        data: i,
        isLoading: a,
        isError: o
    } = M(e, t);
    return (0, W.jsx)($, {
        declType: `deduction_80c`,
        label: `Deductions · 80C`,
        fromYear: e,
        toYear: t,
        q: n,
        setQ: r,
        rows: i ? ? [],
        isLoading: a,
        isError: o,
        columns: [{
            key: `col_employee`,
            label: `Employee`,
            width: 150,
            resizable: !0,
            truncate: !0,
            render: e => (0, W.jsx)(Z, {
                name: e.name
            })
        }, {
            key: `col_id`,
            label: `ID`,
            width: 100,
            truncate: !0,
            render: e => (0, W.jsx)(`span`, {
                style: {
                    color: `var(--ink-muted)`,
                    fontWeight: 600,
                    fontSize: 12
                },
                children: e.employee_number
            })
        }, {
            key: `col_amount`,
            label: `Declared Amount`,
            width: 150,
            render: e => (0, W.jsx)(`span`, {
                style: {
                    fontWeight: 600
                },
                children: e.declared_amount
            })
        }, {
            key: `col_docs`,
            label: `Documents`,
            width: 130,
            render: e => (0, W.jsx)(v, {
                docs: e.documents
            })
        }, {
            key: `col_status`,
            label: `Status`,
            width: 110,
            render: e => (0, W.jsx)(Q, {
                status: e.status
            })
        }, {
            key: `col_action`,
            label: `Action`,
            width: 100,
            render: () => null
        }],
        rowKey: e => e.employee_uu,
        actionUuid: e => e.obj_uu,
        statusOf: e => e.status,
        shimmerCols: 6,
        amountOf: e => Y(e.declared_amount)
    })
}

function Ne({
    fromYear: e,
    toYear: t,
    q: n,
    setQ: r
}) {
    let {
        data: i,
        isLoading: a,
        isError: o
    } = P(e, t);
    return (0, W.jsx)($, {
        declType: `deduction_others`,
        label: `Deductions · Other Exemptions`,
        fromYear: e,
        toYear: t,
        q: n,
        setQ: r,
        rows: i ? ? [],
        isLoading: a,
        isError: o,
        columns: [{
            key: `col_employee`,
            label: `Employee`,
            width: 150,
            resizable: !0,
            truncate: !0,
            render: e => (0, W.jsx)(Z, {
                name: e.name
            })
        }, {
            key: `col_id`,
            label: `ID`,
            width: 100,
            truncate: !0,
            render: e => (0, W.jsx)(`span`, {
                style: {
                    color: `var(--ink-muted)`,
                    fontWeight: 600,
                    fontSize: 12
                },
                children: e.employee_number
            })
        }, {
            key: `col_amount`,
            label: `Declared Amount`,
            width: 150,
            render: e => (0, W.jsx)(`span`, {
                style: {
                    fontWeight: 600
                },
                children: e.declared_amount
            })
        }, {
            key: `col_docs`,
            label: `Documents`,
            width: 130,
            render: e => (0, W.jsx)(v, {
                docs: e.documents
            })
        }, {
            key: `col_status`,
            label: `Status`,
            width: 110,
            render: e => (0, W.jsx)(Q, {
                status: e.status
            })
        }, {
            key: `col_action`,
            label: `Action`,
            width: 100,
            render: () => null
        }],
        rowKey: e => e.employee_uu,
        actionUuid: e => e.obj_uu,
        statusOf: e => e.status,
        shimmerCols: 6,
        amountOf: e => Y(e.declared_amount)
    })
}

function Pe({
    fromYear: e,
    toYear: t,
    q: n,
    setQ: r
}) {
    let {
        data: i,
        isLoading: a,
        isError: o
    } = ee(e, t);
    return (0, W.jsx)($, {
        declType: `houseProperty`,
        label: `House Property`,
        fromYear: e,
        toYear: t,
        q: n,
        setQ: r,
        rows: i ? ? [],
        isLoading: a,
        isError: o,
        columns: [{
            key: `col_employee`,
            label: `Employee`,
            width: 150,
            resizable: !0,
            truncate: !0,
            render: e => (0, W.jsx)(Z, {
                name: e.name
            })
        }, {
            key: `col_id`,
            label: `ID`,
            width: 100,
            truncate: !0,
            render: e => (0, W.jsx)(`span`, {
                style: {
                    color: `var(--ink-muted)`,
                    fontWeight: 600,
                    fontSize: 12
                },
                children: e.employee_number
            })
        }, {
            key: `col_type`,
            label: `Type`,
            width: 140,
            render: e => (0, W.jsx)(`span`, {
                style: {
                    fontSize: 12.5
                },
                children: e.property_type
            })
        }, {
            key: `col_income`,
            label: `Income / Loss`,
            width: 140,
            render: e => (0, W.jsx)(`span`, {
                style: {
                    fontWeight: 600,
                    color: parseFloat(e.income_loss) >= 0 ? `var(--success)` : `var(--danger)`
                },
                children: e.income_loss
            })
        }, {
            key: `col_docs`,
            label: `Documents`,
            width: 130,
            render: e => (0, W.jsx)(v, {
                docs: e.documents
            })
        }, {
            key: `col_status`,
            label: `Status`,
            width: 110,
            render: e => (0, W.jsx)(Q, {
                status: e.status
            })
        }, {
            key: `col_action`,
            label: `Action`,
            width: 100,
            render: () => null
        }],
        rowKey: e => e.employee_uu,
        actionUuid: e => e.obj_uu,
        statusOf: e => e.status,
        shimmerCols: 7,
        amountOf: e => Y(e.income_loss),
        zeroAmountAllowed: e => /let out/i.test(e.property_type)
    })
}

function Fe({
    fromYear: e,
    toYear: t,
    q: n,
    setQ: r
}) {
    let {
        data: i,
        isLoading: a,
        isError: o
    } = L(e, t);
    return (0, W.jsx)($, {
        declType: `recurringDocumentSubmission`,
        label: `LTA`,
        fromYear: e,
        toYear: t,
        q: n,
        setQ: r,
        rows: i ? ? [],
        isLoading: a,
        isError: o,
        columns: [{
            key: `col_employee`,
            label: `Employee`,
            width: 150,
            resizable: !0,
            truncate: !0,
            render: e => (0, W.jsx)(Z, {
                name: e.name
            })
        }, {
            key: `col_id`,
            label: `ID`,
            width: 100,
            truncate: !0,
            render: e => (0, W.jsx)(`span`, {
                style: {
                    color: `var(--ink-muted)`,
                    fontWeight: 600,
                    fontSize: 12
                },
                children: e.employee_number
            })
        }, {
            key: `col_component`,
            label: `Component`,
            width: 140,
            truncate: !0,
            render: e => (0, W.jsx)(`span`, {
                style: {
                    fontSize: 12.5
                },
                children: e.lta_name
            })
        }, {
            key: `col_amount`,
            label: `Declared Amount`,
            width: 150,
            render: e => (0, W.jsx)(`span`, {
                style: {
                    fontWeight: 600
                },
                children: e.declared_amount
            })
        }, {
            key: `col_docs`,
            label: `Documents`,
            width: 130,
            render: e => (0, W.jsx)(v, {
                docs: e.documents
            })
        }, {
            key: `col_status`,
            label: `Status`,
            width: 110,
            render: e => (0, W.jsx)(Q, {
                status: e.status
            })
        }, {
            key: `col_action`,
            label: `Action`,
            width: 100,
            render: () => null
        }],
        rowKey: e => e.employee_uu,
        actionUuid: e => e.obj_uu,
        statusOf: e => e.status,
        shimmerCols: 7,
        amountOf: e => Y(e.declared_amount)
    })
}

function Ie({
    fromYear: e,
    toYear: t,
    q: n,
    setQ: r
}) {
    let {
        data: i,
        isLoading: a,
        isError: o
    } = te(e, t);
    return (0, W.jsx)($, {
        declType: `prevIncome`,
        label: `Prev Employer`,
        fromYear: e,
        toYear: t,
        q: n,
        setQ: r,
        rows: i ? ? [],
        isLoading: a,
        isError: o,
        columns: [{
            key: `col_employee`,
            label: `Employee`,
            width: 150,
            resizable: !0,
            truncate: !0,
            render: e => (0, W.jsx)(Z, {
                name: e.name
            })
        }, {
            key: `col_id`,
            label: `ID`,
            width: 100,
            truncate: !0,
            render: e => (0, W.jsx)(`span`, {
                style: {
                    color: `var(--ink-muted)`,
                    fontWeight: 600,
                    fontSize: 12
                },
                children: e.employee_number
            })
        }, {
            key: `col_income`,
            label: `Income`,
            width: 120,
            render: e => (0, W.jsx)(`span`, {
                style: {
                    fontWeight: 600
                },
                children: e.income
            })
        }, {
            key: `col_tax`,
            label: `Income Tax`,
            width: 120,
            render: e => (0, W.jsx)(`span`, {
                style: {
                    fontWeight: 600,
                    color: `var(--warning)`
                },
                children: e.income_tax
            })
        }, {
            key: `col_pf`,
            label: `PF`,
            width: 100,
            render: e => (0, W.jsx)(`span`, {
                children: e.pf
            })
        }, {
            key: `col_pt`,
            label: `PT`,
            width: 100,
            render: e => (0, W.jsx)(`span`, {
                children: e.pt
            })
        }, {
            key: `col_docs`,
            label: `Documents`,
            width: 130,
            render: e => (0, W.jsx)(v, {
                docs: e.documents
            })
        }, {
            key: `col_status`,
            label: `Status`,
            width: 110,
            render: e => (0, W.jsx)(Q, {
                status: e.status
            })
        }, {
            key: `col_action`,
            label: `Action`,
            width: 100,
            render: () => null
        }],
        rowKey: e => e.employee_uu,
        actionUuid: e => e.obj_uu,
        statusOf: e => e.status,
        shimmerCols: 9,
        amountOf: e => Y(e.income)
    })
}

function Le({
    fromYear: e,
    toYear: t,
    q: n,
    setQ: r
}) {
    let {
        data: i,
        isLoading: a,
        isError: o
    } = re(e, t);
    return (0, W.jsx)($, {
        declType: `reimbursementDocumentSubmission`,
        label: `Reimbursements`,
        fromYear: e,
        toYear: t,
        q: n,
        setQ: r,
        rows: i ? ? [],
        isLoading: a,
        isError: o,
        columns: [{
            key: `col_employee`,
            label: `Employee`,
            width: 150,
            resizable: !0,
            truncate: !0,
            render: e => (0, W.jsx)(Z, {
                name: e.name
            })
        }, {
            key: `col_id`,
            label: `ID`,
            width: 100,
            truncate: !0,
            render: e => (0, W.jsx)(`span`, {
                style: {
                    color: `var(--ink-muted)`,
                    fontWeight: 600,
                    fontSize: 12
                },
                children: e.employee_number
            })
        }, {
            key: `col_component`,
            label: `Components`,
            width: 140,
            truncate: !0,
            render: e => (0, W.jsx)(`span`, {
                style: {
                    fontSize: 12.5
                },
                children: e.reimbursement_name
            })
        }, {
            key: `col_amount`,
            label: `Declared Amount`,
            width: 150,
            render: e => (0, W.jsx)(`span`, {
                style: {
                    fontWeight: 600
                },
                children: e.declared_amount
            })
        }, {
            key: `col_docs`,
            label: `Documents`,
            width: 130,
            render: e => (0, W.jsx)(v, {
                docs: e.documents
            })
        }, {
            key: `col_status`,
            label: `Status`,
            width: 110,
            render: e => (0, W.jsx)(Q, {
                status: e.status
            })
        }, {
            key: `col_action`,
            label: `Action`,
            width: 100,
            render: () => null
        }],
        rowKey: e => e.employee_uu,
        actionUuid: e => e.obj_uu,
        statusOf: e => e.status,
        shimmerCols: 7,
        amountOf: e => Y(e.declared_amount)
    })
}

function Re() {
    let [e, t] = (0, b.useState)(`tax`), [n, r] = (0, b.useState)(0), [i, a] = (0, b.useState)(``), [s, c] = (0, b.useState)(`80c`), [l, u] = (0, b.useState)(`12bb`), [d, f] = (0, b.useState)(!1), [p, m] = (0, b.useState)(!1), {
        toast: h
    } = o(), g = X[n];
    async function _() {
        f(!0);
        try {
            h({
                variant: `success`,
                title: `Export started`,
                message: await ae(`approved`, g.fromYear, g.toYear)
            })
        } catch (e) {
            h({
                variant: `error`,
                title: `Export failed`,
                message: e instanceof Error ? e.message : `Could not export.`
            })
        } finally {
            f(!1)
        }
    }
    async function v() {
        m(!0);
        try {
            h({
                variant: `success`,
                title: `Proofs export started`,
                message: await oe(g.fromYear, g.toYear)
            })
        } catch (e) {
            h({
                variant: `error`,
                title: `Export failed`,
                message: e instanceof Error ? e.message : `Could not export proofs.`
            })
        } finally {
            m(!1)
        }
    }
    return (0, W.jsxs)(`div`, {
        children: [(0, W.jsx)(`style`, {
            children: `@keyframes spin { to { transform: rotate(360deg); } }`
        }), (0, W.jsxs)(`div`, {
            className: `p2-filter-row`,
            children: [(0, W.jsx)(`span`, {
                style: {
                    fontSize: 12.5,
                    fontWeight: 700
                },
                children: `Financial Year`
            }), (0, W.jsx)(`select`, {
                className: `f-input f-select`,
                style: {
                    width: `auto`,
                    padding: `5px 12px`,
                    fontSize: 13
                },
                value: n,
                onChange: e => {
                    r(Number(e.target.value)), a(``)
                },
                children: X.map((e, t) => (0, W.jsx)(`option`, {
                    value: t,
                    children: e.label
                }, t))
            }), (0, W.jsxs)(`span`, {
                style: {
                    marginLeft: `auto`,
                    display: `flex`,
                    gap: 7,
                    alignItems: `center`
                },
                children: [(0, W.jsx)(`button`, {
                    className: `btn bs bsm`,
                    type: `button`,
                    disabled: d,
                    onClick: _,
                    children: d ? `Exporting…` : `⬇ Export`
                }), (0, W.jsx)(`button`, {
                    className: `btn bs bsm`,
                    type: `button`,
                    disabled: p,
                    onClick: v,
                    children: p ? `Exporting…` : `⬇ Proofs`
                })]
            })]
        }), (0, W.jsx)(`div`, {
            className: `p2-subrow`,
            children: [{
                id: `tax`,
                label: `Tax Scheme`
            }, {
                id: `hra`,
                label: `HRA`
            }, {
                id: `ded`,
                label: `Deductions`
            }, {
                id: `house`,
                label: `House Property`
            }, {
                id: `lta`,
                label: `LTA`
            }, {
                id: `prev`,
                label: `Prev Employer`
            }, {
                id: `reimb`,
                label: `Reimbursements`
            }, {
                id: `forms`,
                label: `Forms`,
                badge: `●`,
                red: !0
            }].map(n => (0, W.jsxs)(`button`, {
                type: `button`,
                className: `p2-stab${e===n.id?` active`:``}`,
                onClick: () => {
                    t(n.id), a(``)
                },
                children: [n.label, n.badge && (0, W.jsx)(`span`, {
                    className: `p2-stab-n${n.red?` p2-stab-red`:``}`,
                    children: n.badge
                })]
            }, n.id))
        }), e === `ded` && (0, W.jsxs)(`div`, {
            style: {
                marginBottom: 10,
                display: `flex`,
                gap: 6
            },
            children: [(0, W.jsx)(`button`, {
                className: `btn bs bxs`,
                type: `button`,
                style: s === `80c` ? {
                    background: `var(--accent)`,
                    color: `#fff`
                } : {},
                onClick: () => c(`80c`),
                children: `Section 80C`
            }), (0, W.jsx)(`button`, {
                className: `btn bs bxs`,
                type: `button`,
                style: s === `oth` ? {
                    background: `var(--accent)`,
                    color: `#fff`
                } : {},
                onClick: () => c(`oth`),
                children: `Other Exemptions`
            })]
        }), e === `tax` && (0, W.jsx)(Ae, {
            fromYear: g.fromYear,
            toYear: g.toYear,
            q: i,
            setQ: a
        }), e === `hra` && (0, W.jsx)(je, {
            fromYear: g.fromYear,
            toYear: g.toYear,
            q: i,
            setQ: a
        }), e === `ded` && s === `80c` && (0, W.jsx)(Me, {
            fromYear: g.fromYear,
            toYear: g.toYear,
            q: i,
            setQ: a
        }), e === `ded` && s === `oth` && (0, W.jsx)(Ne, {
            fromYear: g.fromYear,
            toYear: g.toYear,
            q: i,
            setQ: a
        }), e === `house` && (0, W.jsx)(Pe, {
            fromYear: g.fromYear,
            toYear: g.toYear,
            q: i,
            setQ: a
        }), e === `lta` && (0, W.jsx)(Fe, {
            fromYear: g.fromYear,
            toYear: g.toYear,
            q: i,
            setQ: a
        }), e === `prev` && (0, W.jsx)(Ie, {
            fromYear: g.fromYear,
            toYear: g.toYear,
            q: i,
            setQ: a
        }), e === `reimb` && (0, W.jsx)(Le, {
            fromYear: g.fromYear,
            toYear: g.toYear,
            q: i,
            setQ: a
        }), e === `forms` && (0, W.jsxs)(`div`, {
            children: [(0, W.jsxs)(`div`, {
                className: `p2-subrow`,
                style: {
                    marginBottom: 12
                },
                children: [(0, W.jsx)(y, {
                    feature: `form_12bb`,
                    children: (0, W.jsx)(`button`, {
                        type: `button`,
                        className: `p2-stab${l===`12bb`?` active`:``}`,
                        onClick: () => u(`12bb`),
                        children: `Form 12BB`
                    })
                }), (0, W.jsx)(y, {
                    feature: `form_16`,
                    children: (0, W.jsx)(`button`, {
                        type: `button`,
                        className: `p2-stab${l===`16`?` active`:``}`,
                        onClick: () => u(`16`),
                        children: `Form 16`
                    })
                })]
            }), l === `12bb` && (0, W.jsxs)(`div`, {
                className: `p2-card`,
                children: [(0, W.jsxs)(`div`, {
                    className: `p2-card-title`,
                    children: [`Form 12BB · Investment Declaration `, (0, W.jsxs)(`span`, {
                        style: {
                            fontSize: 11,
                            color: `var(--ink-muted)`,
                            fontWeight: 600
                        },
                        children: [`FY `, g.label, ` · employee statement of claims`]
                    })]
                }), (0, W.jsx)(`div`, {
                    style: {
                        padding: `32px 0`,
                        textAlign: `center`,
                        color: `var(--ink-muted)`,
                        fontSize: 13
                    },
                    children: `Form 12BB generation coming soon`
                })]
            }), l === `16` && (0, W.jsx)(Ce, {})]
        })]
    })
}
var ze = Re;
export {
    ze as component
};