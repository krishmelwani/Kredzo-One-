function e(e, t, n = `text/csv;charset=utf-8`) {
    let r = typeof t == `string` ? new Blob([t], {
            type: n
        }) : t,
        i = URL.createObjectURL(r),
        a = document.createElement(`a`);
    a.href = i, a.download = e, document.body.appendChild(a), a.click(), a.remove(), URL.revokeObjectURL(i)
}

function t(e, t) {
    let n = e => {
        let t = String(e ? ? ``);
        return typeof e == `string` && /^[=+\-@\t\r]/.test(t) && (t = `'${t}`), /[",\n\r]/.test(t) ? `"${t.replace(/"/g,`""`)}"` : t
    };
    return [e, ...t].map(e => e.map(n).join(`,`)).join(`\r
`)
}

function n(e, t) {
    let n = t.map((e, t) => [`BEGIN:VEVENT`, `UID:ca-${t}-${e.date}@kredily`, `DTSTAMP:20260801T000000Z`, `DTSTART;VALUE=DATE:${e.date.replace(/-/g,``)}`, `SUMMARY:${e.cat?`[${e.cat}] `:``}${e.title}`, `END:VEVENT`].join(`\r
`)).join(`\r
`);
    return [`BEGIN:VCALENDAR`, `VERSION:2.0`, `PRODID:-//Kredily//CA Portal//EN`, `X-WR-CALNAME:${e}`, n, `END:VCALENDAR`].join(`\r
`)
}
export {
    e as n, n as r, t
};