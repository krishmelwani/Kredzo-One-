function e(e, t, n) {
    let r = navigator.clipboard;
    r ? .writeText ? r.writeText(e).then(() => n({
        variant: `success`,
        title: t
    })).catch(() => n({
        variant: `info`,
        title: e
    })) : n({
        variant: `info`,
        title: e
    })
}

function t(e) {
    if (typeof window > `u`) return `/careers/`;
    let t = window.location.hostname,
        n = t.split(`.`)[0];
    if (n !== `app` && n !== `localhost`) return `${window.location.origin}/careers/`;
    if (e) {
        let n = t.substring(t.indexOf(`.`) + 1);
        return `${window.location.protocol}//${e}.${n}/careers/`
    }
    return `${window.location.origin}/careers/`
}
export {
    e as n, t
};