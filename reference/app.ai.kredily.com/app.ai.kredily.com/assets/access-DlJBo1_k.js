var e = [`overview`, `candidates`, `pipeline`, `interviews`, `feedback`, `scorecards`, `talent-pools`, `email-templates`],
    t = `/hiring/admin/overview`;

function n(t) {
    return e.includes(t)
}

function r(e) {
    return e.map(e => ({ ...e,
        tabs: e.tabs.filter(e => n(e.key))
    })).filter(e => e.tabs.length > 0)
}
export {
    n,
    r,
    t
};