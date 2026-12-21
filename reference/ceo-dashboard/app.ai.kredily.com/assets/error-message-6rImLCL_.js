function e(e, t) {
    let n = e ? .error ? .message;
    if (n) return n;
    if (e === void 0 || t >= 500) return `Something went wrong on our side. Please try again in a moment.`;
    switch (t) {
        case 401:
            return `Your session has expired. Sign in again to continue.`;
        case 403:
            return `You don't have access to do that.`;
        case 404:
            return `This isn't available yet.`;
        case 409:
            return `This changed since you opened it. Refresh and try again.`;
        case 429:
            return `Too many attempts. Wait a moment and try again.`;
        default:
            return `That request wasn't accepted. Check the details and try again.`
    }
}
export {
    e as t
};