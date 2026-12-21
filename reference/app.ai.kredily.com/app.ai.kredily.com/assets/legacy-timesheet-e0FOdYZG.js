var e = `https://timesheet.kredily.com/timetracker`;

function t() {
    let e = document.cookie.match(/csrftoken=([^;]*)/) ? .[1] ? ? ``;
    return fetch(`/accounts/set_user_cookie/`, {
        method: `POST`,
        credentials: `include`,
        headers: {
            "X-CSRFToken": e,
            "Content-Type": `application/json`
        }
    })
}
async function n() {
    (await t()).ok && setTimeout(() => {
        window.open(e, `_blank`)
    }, 500)
}
async function r() {
    try {
        await t()
    } finally {
        window.location.href = e
    }
}
export {
    n,
    r as t
};