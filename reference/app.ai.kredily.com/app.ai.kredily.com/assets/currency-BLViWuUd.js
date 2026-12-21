import {
    d as e
} from "./useAuth-DkEkuI-s.js";
new Intl.NumberFormat(`en-IN`, {
    style: `currency`,
    currency: `INR`,
    maximumFractionDigits: 0
}), new Intl.NumberFormat(`en-IN`, {
    style: `currency`,
    currency: `INR`,
    notation: `compact`,
    maximumFractionDigits: 1
});

function t(t) {
    return t ? (e[t.currency] ? ? e.INR).symbol : `₹`
}
export {
    t
};