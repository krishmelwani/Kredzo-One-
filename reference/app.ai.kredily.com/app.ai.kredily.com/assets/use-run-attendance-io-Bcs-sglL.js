function e(e, t, n) {
    let r = n;
    if (t) {
        let e = /filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/.exec(t);
        e ? .[1] && (r = e[1].replace(/['"]/g, ``))
    }
    let i = URL.createObjectURL(e),
        a = document.createElement(`a`);
    a.href = i, a.download = r, document.body.appendChild(a), a.click(), a.remove(), setTimeout(() => URL.revokeObjectURL(i), 100)
}

function t() {
    let e = document.cookie.match(/(?:^|;\s*)csrftoken=([^;]*)/);
    return e ? decodeURIComponent(e[1]) : ``
}
async function n(t, n) {
    let r = await fetch(`/kapi/v1/payroll/run/attendance/${t}/${n}/template/`, {
        method: `GET`,
        credentials: `include`
    });
    if (!r.ok) throw Error(`Failed to download template`);
    e(await r.blob(), r.headers.get(`Content-Disposition`), `attendance_template.xlsx`)
}
async function r(e, n, r) {
    let i = new FormData;
    i.append(`file`, e);
    let a = await fetch(`/kapi/v1/payroll/run/attendance/${n}/${r}/import/`, {
            method: `POST`,
            credentials: `include`,
            headers: {
                "X-CSRFToken": t()
            },
            body: i
        }),
        o = await a.json().catch(() => ({}));
    if (!a.ok) throw Error(o ? .error ? .message || o ? .message || `Import failed`);
    return o ? .data ? .message ? ? `Import submitted.`
}
export {
    r as n, n as t
};