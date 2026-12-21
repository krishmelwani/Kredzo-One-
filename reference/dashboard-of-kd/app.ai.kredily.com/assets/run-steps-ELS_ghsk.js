var e = [{
        id: `precheck`,
        label: `Pre-check`
    }, {
        id: `inputs`,
        label: `Inputs`
    }, {
        id: `calculate`,
        label: `Calculate`
    }, {
        id: `approve`,
        label: `Approve`
    }, {
        id: `disburse`,
        label: `Disburse`
    }],
    t = e.map(e => e.label);

function n(t) {
    return typeof t == `number` && Number.isInteger(t) && t >= 1 && t <= e.length
}

function r(t) {
    return n(t) ? e.map((e, n) => n + 1 < t ? `done` : n + 1 === t ? `active` : `upcoming`) : e.map(() => `upcoming`)
}

function i(t) {
    return n(t) ? e[t - 1].label : null
}
export {
    r as i, t as n, i as r, e as t
};