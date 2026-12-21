import {
    i as e
} from "./chunk-aKtaBQYM.js";
import {
    t
} from "./react-DxZHKUKd.js";
import {
    t as n
} from "./link-5quioLes.js";
import {
    t as r
} from "./jsx-runtime-BqYSgJeI.js";
import {
    n as i
} from "./useNavigate-BdPvFcYt.js";
import {
    t as a
} from "./useQuery-DNYBQ5CA.js";
import {
    s as o
} from "./client-CDgxSnfv.js";
import {
    t as s
} from "./useAuth-DkEkuI-s.js";
import {
    n as c
} from "./Toast-3fL0CG5X.js";
import {
    r as l
} from "./schemas-IsLlSFHx.js";
import {
    Ca as u,
    Sa as d,
    Ta as f,
    ba as p,
    ni as m,
    u as h,
    wa as g,
    xa as ee
} from "./index-BxvwRR6o.js";
async function _() {
    let e = await fetch(`/kapi/v1/payroll/core/admin/insights/`, {
        credentials: `include`
    });
    if (!e.ok) throw Error(`Failed to fetch payroll insights`);
    let t = await e.json();
    return l.parse(t.data)
}

function v() {
    return a({
        queryKey: [`payroll`, `admin`, `insights`],
        queryFn: _,
        staleTime: 6e4
    })
}
var y = e(t(), 1),
    b = `#E0483C`,
    x = `#3E5C9A`,
    S = `#E9A23B`,
    C = `#E0483C`,
    w = `#3E5C9A`,
    T = `#9AA0AA`,
    E = e => String(e ? ? ``).replace(/[&<>"']/g, e => ({
        "&": `&amp;`,
        "<": `&lt;`,
        ">": `&gt;`,
        '"': `&quot;`,
        "'": `&#39;`
    })[e]),
    D = (e, t) => {
        let n = Math.abs(+e || 0);
        return (e < 0 ? `−` : ``) + n.toLocaleString(`en-IN`, {
            minimumFractionDigits: t || 0,
            maximumFractionDigits: t || 0
        })
    },
    O = e => (e < 0 ? `−₹` : `₹`) + D(Math.abs(e));

function k(e) {
    let t = Math.abs(e),
        n = e < 0 ? `−` : ``;
    return t >= 1e7 ? `${n}₹${(t/1e7).toFixed(2)} Cr` : t >= 1e5 ? `${n}₹${(t/1e5).toFixed(2)} L` : `${n}₹${D(t)}`
}
var A = e => e == null ? `—` : (e > 0 ? `+` : e < 0 ? `−` : `±`) + Math.abs(e).toFixed(1) + `%`,
    j = (e, t, n = 100) => t ? e / t * n : 0;

function M(e, t) {
    if (!t) return `<span class="prr-m">new</span>`;
    let n = (e - t) / Math.abs(t) * 100;
    return `<b class="${Math.abs(n)>=.05?n>0?`prr-up`:`prr-dn`:``}">${A(n)}</b>`
}
var N = {
    high: `Act now`,
    attention: `This week`,
    info: `FYI`
};

function P(e, t, n, r, i, a) {
    return r <= 0 ? `` : (i = Math.min(i, n / 2, r), a ? `M${e},${t+r} V${t+i} Q${e},${t} ${e+i},${t} H${e+n-i} Q${e+n},${t} ${e+n},${t+i} V${t+r} Z` : `M${e},${t} H${e+n} V${t+r} H${e} Z`)
}

function F(e) {
    if (!e.length) return ``;
    let t = e.length,
        n = Math.max(...e.map(e => e.cost)) * 1.08 || 1,
        r = 624 / t,
        i = Math.min(46, r * .52),
        a = `<svg viewBox="0 0 640 150" width="100%" role="img" aria-label="Payroll cost, last ${t} months">`;
    for (let e = 0; e < 4; e++) {
        let t = 22 + 106 * e / 4;
        a += `<line x1="8" x2="632" y1="${t}" y2="${t}" stroke="#E6E7EA"/>`
    }
    return a += `<line x1="8" x2="632" y1="128" y2="128" stroke="#C9CCD1"/>`, e.forEach((e, o) => {
        let s = 8 + r * o + (r - i) / 2,
            c = 128;
        [
            [e.net, b],
            [e.deductions, x],
            [e.employer, S]
        ].forEach(([t, r], o) => {
            let l = t / n * 106,
                u = o ? 2 : 0;
            c -= l, a += `<path d="${P(s,c+u,i,Math.max(l-u,0),3,o===2)}" fill="${r}"><title>${E(e.label)}: ${k(t)}</title></path>`
        });
        let l = o === t - 1;
        a += `<text x="${s+i/2}" y="${c-6}" text-anchor="middle" font-size="10" font-weight="${l?700:500}" fill="${l?`#0E1116`:`#4A4F57`}">${k(e.cost).replace(`₹`,``)}</text>`, a += `<text x="${s+i/2}" y="144" text-anchor="middle" font-size="10.5" font-weight="${l?700:500}" fill="${l?`#0E1116`:`#7A7F87`}">${E(e.label)}</text>`
    }), `${a}</svg>`
}

function I(e, t, n, r, i) {
    let a = [
            [e, t, `total`], ...n.map(e => [e.label, e.amount, `step`]), [r, i, `total`]
        ],
        o = Math.min(t, i) * .965,
        s = t,
        c = Math.max(t, i),
        l = [];
    a.forEach(([e, t, n]) => {
        if (n === `total`) l.push([e, o, t, n, t, t]);
        else {
            let n = s,
                r = s + t;
            l.push([e, Math.min(n, r), Math.max(n, r), t >= 0 ? `up` : `down`, t, r]), s = r, c = Math.max(c, s)
        }
    }), c *= 1.003;
    let u = c - o || 1,
        d = e => 210 + (e - o) / u * 346,
        f = `<svg viewBox="0 0 640 ${22*a.length+6}" width="100%" role="img" aria-label="Gross pay bridge">`;
    return l.forEach(([e, t, n, r, i, a], o) => {
        let s = 3 + o * 22,
            c = r === `total`;
        f += `<text x="0" y="${s+22*.62}" font-size="10.5" font-weight="${c?700:500}" fill="${c?`#0E1116`:`#4A4F57`}">${E(e)}</text>`, f += `<rect x="${d(t)}" y="${s+5}" width="${Math.max(d(n)-d(t),1.5)}" height="12" rx="2.5" fill="${c?T:r===`up`?C:w}"><title>${E(e)}: ${k(i)}</title></rect>`, o < l.length - 1 && (f += `<line x1="${d(a)}" x2="${d(a)}" y1="${s+22-5}" y2="${s+22+5}" stroke="#B8BCC2" stroke-dasharray="2 2"/>`), f += `<text x="640" y="${s+22*.62}" text-anchor="end" font-size="10.5" font-weight="${c?700:600}" fill="#0E1116">${c?k(i):(i>=0?`+`:``)+k(i)}</text>`
    }), `${f}</svg>`
}

function te(e) {
    let t = e.reduce((e, t) => e + t[0], 0) || 1,
        n = 0,
        r = `<svg viewBox="0 0 640 12" width="100%" preserveAspectRatio="none">`;
    return e.forEach(([i, a], o) => {
        let s = i / t * 640;
        s > 0 && (r += `<rect x="${n}" y="0" width="${Math.max(s-(o<e.length-1?2:0),1)}" height="12" rx="3" fill="${a}"/>`), n += s
    }), `${r}</svg>`
}
var ne = (e, t) => `<span class="prr-mini"><i style="width:${Math.max(j(e,t),2).toFixed(1)}%"></i></span>`,
    L = (e, t, n, r) => `<div class="prr-card ${r||``}"><h4>${e}${t?` <span class="prr-sub">${t}</span>`:``}</h4>${n}</div>`,
    R = (e, t) => `<div class="prr-shead"><h3>${e}</h3><span>${t}</span></div>`;

function z(e, t) {
    return `<table class="prr-act">${e.slice(0,t||99).map(e=>`<tr><td style="width:74px"><span class="prr-sev ${E(e.sev)}">${E(N[e.sev]??e.sev)}</span></td><td>${E(e.text)}</td><td class="prr-own">${E(e.owner)}</td></tr>`).join(``)}</table>`
}

function B(e, t, n, r) {
    let i = e.meta,
        a = e.status,
        o = t === `founder` ? `Your payroll for` : `Payroll run report,`,
        s = n || r;
    return `<div class="prr-cover"><div>
      <div class="prr-brand">Kredily Payroll<span>Monthly payroll report</span></div>
      <div class="prr-co">${E(i.company)}</div>
      <div class="prr-title">${o} <em>${E(i.month_full)} ${E(i.year)}</em></div>
      <div class="prr-meta">Pay cycle ${E(i.cycle)} · ${E(i.working_days)} calendar days · compared with ${E(i.prev_period)}</div>
      <div class="prr-meta prr-m" style="font-size:10.5px">Snapshot of payroll close ${E(i.closed_on)} · v${E(i.report_version)} · ${E(i.payroll_run_id)}</div>
    </div><div style="text-align:right">
      <span class="prr-chip ${a.exceptions?`warn`:`ok`}">${a.exceptions?`!`:`✓`} ${E(i.run_label)}</span><br>
      <span class="prr-chip acc" style="margin-top:5px">${t===`founder`?`Founder`:`HR admin`} edition</span>
      <div class="prr-by"><div class="k">${n?`Downloaded by`:`Preview for`}</div><div class="n">${E(s.name)}</div>
          <div class="d">${E(s.designation)}</div>${n?`<div class="t">${E(n.at)} · ${E(n.id)}</div>`:`<div class="t">Downloading stamps this on every page</div>`}</div>
      ${i.sample?`<div class="prr-m" style="font-size:10px;margin-top:6px">Fictional sample company and figures</div>`:``}
    </div></div>
    <div class="prr-conf"><span><b>CONFIDENTIAL</b>&nbsp; Salary data. For ${t===`founder`?`founders and finance admins`:`payroll administrators`} of ${E(i.company)} only. Do not forward.</span>
      <span>${n?`Downloaded by <b style="letter-spacing:0;color:#8E1D22">${E(n.name)}</b>, ${E(n.designation)} · ${E(n.email)} · ${E(n.at)} · ${E(n.id)}`:`Preview · downloading stamps <b style="letter-spacing:0;color:#8E1D22">${E(r.name)}</b>, ${E(r.designation)}, the time and a download ID on every page`}</span></div>`
}

function V(e, t) {
    let n = e.cur,
        r = e.prev,
        i = e.status,
        a = (e, t, n, r) => `<div class="prr-kpi${r?` hero`:``}"><div class="l">${e}</div><div class="v">${t}</div><div class="d">${n}</div></div>`,
        o = e.statutory ? .[0] ? .due_label;
    if (t === `founder`) return `<div class="prr-kpis">${a(`Payroll cost`,k(n.employer_cost),`${M(n.employer_cost,r.employer_cost)} vs ${E(e.meta.prev_short)} · gross + employer PF/ESI`,!0)}${a(`Net pay`,k(n.net),`${M(n.net,r.net)} · ${k(i.paid_amount)} paid · ${k(i.exceptions_amount)} in exceptions`)}${a(`Statutory dues`,k(n.statutory_deposit),`TDS, PF, ESI, PT · first due <b>${E(o??`—`)}</b>`)}${a(`People in payroll`,E(i.in_run),`<b>${E(i.paid)}</b> paid · <b>${E(i.exceptions)}</b> exceptions · <b>${E(i.nothing_to_pay)}</b> nothing to pay`)}</div>`;
    let s = n.headcount - r.headcount;
    return `<div class="prr-kpis">${a(`Calculated`,`${E(i.calculated)} / ${E(i.in_run)}`,`${E(i.calc_failed)} calculation errors · ${E(i.payslips)} payslips generated`,!0)}${a(`Paid`,E(i.paid),`${k(i.paid_amount)} disbursed · ${E(i.nothing_to_pay)} had nothing to pay`)}${a(`Payout exceptions`,E(i.exceptions),`<b>${E(i.failed)}</b> failed · <b>${E(i.on_hold)}</b> on hold · ${k(i.exceptions_amount)}`)}${a(`People movement`,`+${e.joiners.length} / −${e.exits.length}`,`${E(i.in_run)} in run · ${(s>=0?`+`:``)+s} vs ${E(e.meta.prev_short)}`)}</div>`
}

function H(e, t) {
    return `<div class="prr-kai"><div class="t">Kai summary<span>${t}</span></div><ul>${e.narrative.map(e=>`<li>${E(e)}</li>`).join(``)}</ul></div>`
}

function U(e) {
    let t = e.trend;
    return L(`Payroll cost, last ${t.length} months`, `₹ · what employees received, what was withheld, and what the company added`, `<div class="prr-leg"><span><i style="background:${b}"></i>Net pay</span><span><i style="background:${x}"></i>Withheld from employees (TDS, PF, ESI, PT, recoveries)</span><span><i style="background:${S}"></i>Employer PF / ESI / LWF</span></div>${F(t)}
     <table class="prr-t"><tr><th>Month</th>${t.map(e=>`<th class="n">${E(e.label)}</th>`).join(``)}</tr>
     <tr><td>Cost</td>${t.map((e,n)=>`<td class="n${n===t.length-1?` b`:``}">${k(e.cost)}</td>`).join(``)}</tr>
     <tr><td>People</td>${t.map((e,n)=>`<td class="n${n===t.length-1?` b`:``}">${E(e.headcount)}</td>`).join(``)}</tr></table>`)
}

function W(e) {
    let t = e.cur,
        n = e.meta,
        r = e => e.status === `not_recorded` ? `<span class="prr-chip">Not recorded</span>` : e.status === `paid` ? `<span class="prr-chip ok">✓ Paid</span>` : e.status === `overdue` ? `<span class="prr-chip bad">Overdue</span>` : `<span class="prr-chip warn">Due</span>`;
    return L(`Statutory dues for ${E(n.month_full)} wages`, `sorted by due date · deposit before the date to avoid interest and penalty`, `<table class="prr-t c"><tr><th>What</th><th>Form</th><th class="n">People</th><th class="n">Employee share</th><th class="n">Employer share</th><th class="n">Total</th><th class="n">Due</th><th>Status</th></tr>
     ${e.statutory.map(e=>`<tr><td class="nm">${E(e.item)}</td><td class="prr-m">${E(e.form)}</td><td class="n">${E(e.employees)}</td><td class="n">₹${D(e.employee)}</td>
       <td class="n">${e.employer?`₹${D(e.employer)}`:`—`}</td><td class="n b">₹${D(e.total)}</td><td class="n">${E(e.due_label)}</td><td>${r(e)}</td></tr>`).join(``)}
     <tr class="tot"><td colspan="5">Total to deposit</td><td class="n">₹${D(t.statutory_deposit)}</td><td colspan="2"></td></tr></table>
     <p class="prr-note">${e.lwf_total?`Includes LWF ₹${D(e.lwf_total)}.`:`Labour Welfare Fund isn't part of the payroll run, so it isn't included here.`}
     <b>Due / Paid / Overdue</b> apply where Kredily records the deposit (TDS, via Form 24Q challans). PF, ESI and PT deposits aren't recorded in Kredily yet, so they show <b>Not recorded</b>, which doesn't mean unpaid.</p>`)
}

function G(e, t) {
    let n = e.checks,
        r = n.filter(e => e.status === `compliant`).length,
        i = {
            compliant: `✓ Compliant`,
            warning: `! Warning`,
            violation: `✕ Violation`,
            not_applicable: `– N/A`
        };
    return L(`Compliance Cop checks`, `run on the closed payroll · ${r} of ${n.length} compliant`, `<table class="prr-t c"><tr><th style="width:18%">Check</th><th style="width:13%">Result</th><th>What we found</th><th style="width:33%">What to do</th></tr>
     ${n.map(e=>`<tr><td class="nm">${E(e.area)}${e.source===`proposed`?`<span class="s">new check</span>`:``}</td><td><span class="prr-st ${E(e.status)}">${E(i[e.status]??e.status)}</span></td>
       <td>${E(e.summary)}${t===`hr`&&e.samples?.length?`<span class="s">${E(e.samples.slice(0,4).join(`, `))}${e.samples.length>4?` +${e.samples.length-4}`:``}</span>`:``}</td>
       <td class="prr-m">${E(e.recommendation)}</td></tr>`).join(``)}</table>`)
}

function K(e) {
    let t = e.tax,
        n = e.cur,
        r = j(t.new, t.total);
    return L(`Income tax`, `regime choice for the financial year and this month’s TDS`, `<div class="prr-row" style="align-items:center"><div style="flex:1.4">
       <div class="prr-split"><i style="width:calc(${r.toFixed(1)}% - 2px);background:${b}"></i><i style="width:${(100-r).toFixed(1)}%;background:${x}"></i></div>
       <div class="prr-leg" style="margin-top:6px"><span><i style="background:${b}"></i>New regime <b>${E(t.new)}</b> (${Math.round(r)}%), incl. ${E(t.defaulted)} who didn't choose</span><span><i style="background:${x}"></i>Old regime <b>${E(t.old)}</b> (${Math.round(100-r)}%)</span></div></div>
     <div class="prr-pills" style="flex:1.1;justify-content:flex-end"><div><b>${k(n.tds)}</b>TDS deducted</div><div><b>${E(t.tds_employees)}</b>people with TDS</div><div><b>${E(t.no_pan)}</b>no PAN on record</div></div></div>`)
}

function q(e, t) {
    let n = e.findings,
        r = n.groups.reduce((e, t) => e + (Number(t.count) || 0), 0),
        i;
    i = t ? `<table class="prr-t"><tr><th style="width:12%">Severity</th><th style="width:26%">Employee</th><th>What changed</th><th class="n" style="width:16%">Net pay</th></tr>
      ${n.review.map(e=>`<tr><td><span class="prr-sev ${E(e.severity)}">${E(e.severity)}</span></td><td class="nm">${E(e.name)}<span class="s">${E(e.employee_number)} · ${E(e.department)}</span></td>
        <td>${E(e.detail)}</td><td class="n">${e.netpay==null?`—`:O(e.netpay)+(e.prev_netpay==null?``:`<span class="s">was ${O(e.prev_netpay)}</span>`)}</td></tr>`).join(``)}</table>` : `<table class="prr-t"><tr><th style="width:14%">Severity</th><th>What changed</th><th class="n" style="width:12%">People</th><th class="n" style="width:18%">Net pay involved</th></tr>
      ${n.review_summary.map(e=>`<tr><td><span class="prr-sev ${E(e.severity)}">${E(e.severity)}</span></td><td class="nm">${E(e.label)}</td><td class="n">${E(e.count)}</td><td class="n">${e.amount?O(e.amount):`—`}</td></tr>`).join(``)}</table>
      <p class="prr-note">Names and per-employee detail are in the HR admin edition.</p>`;
    let a = t ? n.review.length : n.review_summary.reduce((e, t) => e + (Number(t.count) || 0), 0);
    return L(`Changes vs ${E(e.meta.prev_short)} that need a look`, `${E(a)} to review · ${E(r)} explained and grouped below`, `${i}<h4 style="margin-top:12px">Explained — no action needed</h4><table class="prr-t">${n.groups.map(e=>`<tr><td class="nm" style="width:60%">${E(e.label)}</td><td class="n">${E(e.count)} ${e.count===1?`person`:`people`}</td>
      <td class="n prr-m">${e.delta?`${(e.delta>0?`+`:``)+k(e.delta)} net`:``}</td></tr>`).join(``)}</table>`)
}

function J(e) {
    let t = e.cur,
        n = e.prev,
        r = e.departments,
        i = Math.max(0, ...r.map(e => e.employer_cost));
    return `<table class="prr-t"><tr><th>Department</th><th class="n">People</th><th class="n">Payroll cost</th><th class="n">vs ${E(e.meta.prev_short)}</th><th class="n">Avg / person</th><th style="width:22%"></th></tr>
    ${r.map(e=>`<tr><td class="nm">${E(e.name)}</td><td class="n">${e.headcount===e.prev_headcount?``:`<span class="prr-m" style="font-size:10px">${(e.headcount-e.prev_headcount>0?`+`:``)+(e.headcount-e.prev_headcount)}</span>&nbsp; `}${E(e.headcount)}</td>
      <td class="n">${k(e.employer_cost)}</td><td class="n">${M(e.employer_cost,e.prev_employer_cost)}</td><td class="n">₹${D(e.avg_cost)}</td><td>${ne(e.employer_cost,i)}</td></tr>`).join(``)}
    <tr class="tot"><td>Total</td><td class="n">${E(t.headcount)}</td><td class="n">${k(t.employer_cost)}</td><td class="n">${M(t.employer_cost,n.employer_cost)}</td><td class="n">₹${D(j(t.employer_cost,t.headcount,1))}</td><td></td></tr></table>`
}

function re(e) {
    let t = `The month's payroll as one journal entry, ready to post to Tally or your books.`;
    return e.jv.matches_system === !0 ? `${t} It matches the JV export in Payroll → Compliance.` : e.jv.matches_system === !1 ? `${t} The JV export in Payroll → Compliance totals ₹${D(e.jv.system_total_debit)}; check the difference before posting.` : t
}

function ie(e, t, n) {
    let r = e.cur,
        i = e.prev,
        a = e.meta,
        o = e.actions,
        s = e => `₹${j(e,r.employer_cost).toFixed(1)}`,
        c = (e, t, n, r) => `<tr><td class="nm"><i class="prr-sw" style="background:${e}"></i>${t}</td><td class="n">₹${D(n)}</td><td class="n">${s(n)}</td><td class="n">${M(n,r)}</td></tr>`,
        l = r.pf_ee + r.vpf + r.esi_ee + r.pt + r.lwf_ee,
        u = i.pf_ee + i.vpf + i.esi_ee + i.pt + i.lwf_ee,
        d = Object.entries(r.components),
        f = E(String(a.month_full).slice(0, 3));
    return [B(e, `founder`, t, n) + V(e, `founder`) + H(e, `built from this month's numbers — every figure is traceable to the tables that follow`) + U(e) + L(`Needs your attention`, `counts and amounts · names are in the HR admin edition`, z(o, 3) + (o.length > 3 ? `<p class="prr-note">+${o.length-3} more under Needs attention.</p>` : ``)), R(`Where the money went`, `02 · Cost`) + `<p class="prr-lede">${k(r.employer_cost)} of payroll cost this month. ${Math.round(j(r.net,r.employer_cost))}% reached employees' bank accounts; the rest was withheld for tax and statutory funds or paid by the company on top of salaries.</p>` + L(`For every ₹100 of payroll cost`, ``, te([
        [r.net, b],
        [r.employee_deductions, x],
        [r.employer_contrib, S]
    ]) + `<table class="prr-t" style="margin-top:8px"><tr><th>Part</th><th class="n">Amount</th><th class="n">Per ₹100</th><th class="n">vs ${E(a.prev_short)}</th></tr>
         ${c(b,`Net pay to employees`,r.net,i.net)}${c(x,`Income tax (TDS)`,r.tds,i.tds)}${c(x,`Employee PF + ESI + PT`,l,u)}
         ${c(x,`Recoveries (advances, notice pay)`,r.adhoc_d+r.rec_d,i.adhoc_d+i.rec_d)}${c(S,`Employer PF + ESI + LWF`,r.employer_contrib,i.employer_contrib)}
         <tr class="tot"><td>Payroll cost</td><td class="n">₹${D(r.employer_cost)}</td><td class="n">₹100</td><td class="n">${M(r.employer_cost,i.employer_cost)}</td></tr></table>`) + L(`Why gross pay moved ${k(r.gross-i.gross)}`, `every rupee of change from ${E(a.prev_short)}, attributed employee by employee`, `<div class="prr-leg"><span><i style="background:${C}"></i>Increase</span><span><i style="background:${w}"></i>Decrease</span><span><i style="background:${T}"></i>Month total</span></div>` + I(`${a.prev_short} gross pay`, i.gross, e.bridge, `${String(a.month_full).slice(0,3)} gross pay`, r.gross) + `<p class="prr-note">Variable pay and ad-hoc earnings (₹${D(r.bonus+r.adhoc_e)}) are one-off. Without them, recurring gross is ${k(r.gross-r.bonus-r.adhoc_e)}, ${M(r.gross-r.bonus-r.adhoc_e,i.gross-i.bonus-i.adhoc_e)} vs ${E(a.prev_short)}.</p>`) + L(`Earnings by component`, ``, `<table class="prr-t"><tr><th>Component</th><th class="n">${f}</th><th class="n">${E(a.prev_short)}</th><th class="n">Change</th><th class="n">Share of gross</th></tr>
        ${d.map(([e,t])=>`<tr><td class="nm">${E(e)}</td><td class="n">₹${D(t)}</td><td class="n prr-m">${i.components?.[e]?`₹${D(i.components[e])}`:`—`}</td><td class="n">${M(t,i.components?.[e]||0)}</td><td class="n">${j(t,r.gross).toFixed(1)}%</td></tr>`).join(``)}
        <tr class="tot"><td>Gross pay</td><td class="n">₹${D(r.gross)}</td><td class="n">₹${D(i.gross)}</td><td class="n">${M(r.gross,i.gross)}</td><td class="n">100%</td></tr></table>`), R(`Teams and roles`, `03 · Variance`) + L(`Cost by department`, `payroll cost = gross + employer PF/ESI/LWF, from this month’s processed payroll`, J(e)) + L(`Pay by role`, `fixed monthly pay, full-month equivalent, so LOP, joining dates and incentives don’t look like pay changes · top 8 roles by cost`, `<table class="prr-t"><tr><th>Role</th><th class="n">People</th><th class="n">Avg fixed pay</th><th class="n">vs ${E(a.prev_short)}</th><th class="n">Lowest</th><th class="n">Median</th><th class="n">Highest</th></tr>
         ${e.roles.slice(0,8).map(e=>`<tr><td class="nm">${E(e.role)}</td><td class="n">${E(e.headcount)}</td><td class="n">₹${D(e.avg_fixed)}</td><td class="n">${M(e.avg_fixed,e.prev_avg_fixed)}</td>
           <td class="n prr-m">₹${D(e.min)}</td><td class="n">₹${D(e.median)}</td><td class="n prr-m">₹${D(e.max)}</td></tr>`).join(``)}</table>
         <p class="prr-note">A role average moves when its people change: joiners and leavers shift it even with no revision. Revisions effective this month: ${E(e.change_counts.ctc_changed)}.</p>`) + (e.outliers.length ? L(`Outside their role’s pay band`, `more than 25% from the role median (roles with 4+ people) · worth a look at the next review cycle`, `<table class="prr-t"><tr><th>Employee</th><th>Role</th><th class="n">Fixed pay</th><th class="n">Role median</th><th class="n">Difference</th></tr>
         ${e.outliers.slice(0,4).map(e=>`<tr><td class="nm">${E(e.name)} <span class="prr-m" style="font-weight:500">${E(e.employee_number)}</span></td><td>${E(e.role)}</td><td class="n">₹${D(e.fixed)}</td><td class="n prr-m">₹${D(e.median)}</td><td class="n b">${A(e.dev_pct)}</td></tr>`).join(``)}</table>`) : ``), R(`What you owe, and compliance`, `04 · Liabilities`) + W(e) + K(e) + G(e, `founder`), R(`Needs attention`, `05 · Risk`) + L(`Action list`, `who does what, and by when`, z(o)) + q(e, !1), R(`Accounting entry`, `06 · Journal voucher`) + `<p class="prr-lede">${E(re(e))}</p><div class="prr-row">${L(`Debit · expense`,``,`<table class="prr-t">${e.jv.debit.map(e=>`<tr><td>${E(e.name)}</td><td class="n">₹${D(e.amount)}</td></tr>`).join(``)}<tr class="tot"><td>Total debit</td><td class="n">₹${D(e.jv.total_debit)}</td></tr></table>`)}
        ${L(`Credit · payable`,``,`<table class="prr-t">${e.jv.credit.map(e=>`<tr><td>${E(e.name)}</td><td class="n">₹${D(e.amount)}</td></tr>`).join(``)}<tr class="tot"><td>Total credit</td><td class="n">₹${D(e.jv.total_credit)}</td></tr></table>`)}</div><p class="prr-ok">${Math.abs(e.jv.total_debit-e.jv.total_credit)<1?`✓ Debits equal credits, and both equal payroll cost (${k(r.employer_cost)}).`:`✕ Out of balance by ₹${D(e.jv.total_debit-e.jv.total_credit,2)}.`}</p>` + L(`How the numbers are defined`, ``, `<div class="prr-defs">
        <p><b>Payroll cost</b> = gross pay + employer PF + employer ESI + employer LWF. PF admin and EDLI charges are billed on the ECR and are not included yet.</p>
        <p><b>Net pay</b> = gross − TDS − employee PF/VPF − employee ESI − PT − employee LWF − recoveries. Checked: the gap this month is ₹${D(r.recon_diff,2)}.</p>
        <p><b>People in payroll</b> = employees in this run. Each is in exactly one payout bucket: <b>paid</b>, <b>failed</b>, <b>on hold</b> or <b>nothing to pay</b> (net ≤ 0). <b>Payout exceptions</b> = failed + on hold.</p>
        <p><b>Fixed pay (role table)</b> = base components + special allowance, scaled to a full month.</p>
        <p><b>Changes to review</b> come from Kai's month-on-month variance check. Swings with a known cause are grouped.</p>
        <p><b>Snapshot</b>: taken when the ${E(a.period)} run closed (${E(a.closed_on)}, ${E(a.payroll_run_id)}, v${E(a.report_version)}). Later edits to employee records never change it.</p>
        ${t?`<p><b>Download record</b>: this copy was downloaded by ${E(t.name)}, ${E(t.designation)} (${E(t.email)}) on ${E(t.at)} as ${E(t.id)}. Every download is logged in the Payroll audit log.</p>`:``}</div>`)]
}

function ae(e, t, n) {
    let r = e.meta,
        i = e.status,
        a = e.variable,
        o = e.lop,
        s = e => `<div class="prr-pills">${e.map(([e,t])=>`<div><b>${E(e)}</b>${t}</div>`).join(``)}</div>`,
        c = (e, t) => `<tr><td colspan="${e}" class="prr-m">${t}</td></tr>`,
        l = e.joiners,
        u = e.exits,
        d = o.top.slice(0, 6);
    return [B(e, `hr`, t, n) + V(e, `hr`) + H(e, `what happened in this run, and what is left to do`) + L(`Open items`, `payroll is closed; these remain`, z(e.actions)) + L(`Variable and one-off pay`, ``, `<table class="prr-t c"><tr><th>Item</th><th class="n">Amount</th></tr>${a.items.map(e=>`<tr><td class="nm">${E(e.name)}</td><td class="n">₹${D(e.amount)}</td></tr>`).join(``)}
        <tr><td class="nm">Recoveries deducted (advances, notice pay)</td><td class="n">−₹${D(a.adhoc_d)}</td></tr></table><p class="prr-note">${E(a.bonus_employees)} employees received variable pay this month.</p>`), R(`Payouts, holds and LOP`, `02 · Run`) + (e.failed_payouts.length ? L(`Failed payouts`, `re-initiate after fixing the bank details`, `<table class="prr-t"><tr><th>Employee</th><th>Reason</th><th class="n">Net pay</th></tr>${e.failed_payouts.map(e=>`<tr><td class="nm">${E(e.name)}<span class="s">${E(e.employee_number)}</span></td><td>${E(e.reason)}</td><td class="n b">₹${D(e.amount)}</td></tr>`).join(``)}</table>`) : ``) + (e.held.length ? L(`Salaries on hold`, `calculated, not disbursed · release or keep holding`, `<table class="prr-t"><tr><th>Employee</th><th>Department</th><th class="n">Net pay held</th></tr>${e.held.map(e=>`<tr><td class="nm">${E(e.name)}<span class="s">${E(e.employee_number)}</span></td><td>${E(e.department)}</td><td class="n b">₹${D(e.amount)}</td></tr>`).join(``)}</table>`) : ``) + `<div class="prr-row">${L(`Payout status`,`salary payment records`,`<table class="prr-t c"><tr><th>Status</th><th class="n">People</th><th class="n">Net pay</th></tr>
          ${e.payout.map(e=>`<tr><td class="nm">${E(e.status)}${e.code===`nothing_to_pay`?` <span class="prr-m">(net ≤ 0)</span>`:``}</td><td class="n">${E(e.count)}</td><td class="n">${e.code===`nothing_to_pay`?`—`:`₹${D(e.amount)}`}</td></tr>`).join(``)}</table>`)}
        ${L(`Paid by`,`payment mode`,`<table class="prr-t c"><tr><th>Mode</th><th class="n">People</th><th class="n">Amount</th></tr>${e.modes.map(e=>`<tr><td class="nm">${E(e.mode)}</td><td class="n">${E(e.count)}</td><td class="n">₹${D(e.amount)}</td></tr>`).join(``)}</table>`)}</div>` + L(`Run health`, ``, s([
        [i.calc_failed, `calculation errors`],
        [i.payslips, `payslips generated`],
        [e.overrides.lop, `LOP entries`]
    ])) + L(`Loss of pay`, `${o.employees>6?`top 6 shown · `:``}${E(o.days)} days across ${E(o.employees)} people · ${E(o.prev_days)} days across ${E(o.prev_employees)} in ${E(r.prev_short)} · about ${k(o.impact)} of CTC not paid`, `<table class="prr-t"><tr><th>Employee</th><th>Department</th><th class="n">LOP days</th><th class="n">CTC not paid</th></tr>${d.length?d.map(e=>`<tr><td class="nm">${E(e.name)}<span class="s">${E(e.employee_number)}</span></td><td>${E(e.department)}</td><td class="n b">${E(e.lop)}</td><td class="n">₹${D(e.impact)}</td></tr>`).join(``):c(4,`No LOP this month.`)}</table>`), R(`People and attendance`, `03 · Movement`) + L(`Flags from the pay register`, `same flags as the Changes column in Run Payroll`, s([
        [`new_joinee`, `new joiners`],
        [`exited_employee`, `exited`],
        [`ctc_changed`, `CTC changed`],
        [`bank_account_changed`, `bank account changed`]
    ].map(([t, n]) => [e.change_counts[t] ? ? 0, n]))) + L(`Joined in ${E(r.month_full)}`, `paid from their joining date`, `<table class="prr-t"><tr><th>Employee</th><th>Role</th><th class="n">Joined</th><th class="n">Paid days</th><th class="n">Gross</th></tr>${l.length?l.map(e=>`<tr><td class="nm">${E(e.name)}<span class="s">${E(e.employee_number)}</span></td><td>${E(e.designation)}<span class="s">${E(e.department)}</span></td><td class="n">${E(e.doj)}</td><td class="n">${Math.round(e.paid_days)} / ${E(r.working_days)}</td><td class="n">₹${D(e.gross)}</td></tr>`).join(``):c(5,`No one joined this month.`)}</table>`) + L(`Left in ${E(r.month_full)}`, `paid up to their last working day · settle in F&amp;F`, `<table class="prr-t"><tr><th>Employee</th><th>Role</th><th class="n">Last day</th><th class="n">Paid days</th><th class="n">Net pay</th><th>F&amp;F</th></tr>${u.length?u.map(e=>`<tr><td class="nm">${E(e.name)}<span class="s">${E(e.employee_number)}</span></td><td>${E(e.designation)}<span class="s">${E(e.department)}</span></td><td class="n">${E(e.dot)}</td><td class="n">${Math.round(e.paid_days)}</td><td class="n ${e.net<0?`prr-up b`:``}">${O(e.net)}</td><td><span class="prr-chip warn">${E(e.fnf)}</span></td></tr>`).join(``):c(6,`No one left this month.`)}</table>`), R(`Changes vs ${E(r.prev_period)}`, `04 · Review`) + q(e, !0), R(`Statutory and compliance`, `05 · Filing`) + W(e) + K(e) + G(e, `hr`)]
}

function oe(e, t, n, r) {
    let i = t === `founder` ? ie(e, n, r) : ae(e, n, r),
        a = t === `founder` ? `Founder` : `HR admin`,
        o = n ? `CONFIDENTIAL · Downloaded by ${E(n.name)}, ${E(n.designation)} · ${E(n.at)} · ${E(n.id)}` : `CONFIDENTIAL · Preview · downloads are stamped with the downloader's name`;
    return i.map((t, n) => `<section class="prr-page">${n?`<div class="prr-runhead"><span>${E(e.meta.short)} · ${E(e.meta.period)}</span><b>CONFIDENTIAL</b><span>${a} edition · v${E(e.meta.report_version)}</span></div>`:``}${t}
     <div class="prr-pfoot"><span>${o}</span><span>${a} edition · v${E(e.meta.report_version)}${e.meta.sample?` · sample`:``} · Page ${n+1} of ${i.length}</span></div></section>`).join(``)
}
var Y = r(),
    X = [`Jan`, `Feb`, `Mar`, `Apr`, `May`, `Jun`, `Jul`, `Aug`, `Sep`, `Oct`, `Nov`, `Dec`],
    se = {
        founder: `Founder PDF`,
        hr: `HR admin PDF`,
        jv: `JV (CSV)`
    },
    Z = e => `${e.year}-${String(e.month).padStart(2,`0`)}`;

function ce(e) {
    let t = /^(\d{4})-(\d{2})$/.exec(e ? ? ``);
    if (!t) return null;
    let n = Number(t[2]);
    return n >= 1 && n <= 12 ? {
        month: n,
        year: Number(t[1])
    } : null
}

function le(e) {
    let t = new Date(e);
    return Number.isNaN(t.getTime()) ? e : `${t.getDate()} ${X[t.getMonth()]} ${t.getFullYear()}, ${String(t.getHours()).padStart(2,`0`)}:${String(t.getMinutes()).padStart(2,`0`)}`
}

function ue(e) {
    return e.file_status === `S` ? (0, Y.jsx)(n, {
        className: `prr-link`,
        to: `/my-profile/$tab`,
        params: {
            tab: `filemgr`
        },
        children: `File Manager`
    }) : e.file_status === `F` ? (0, Y.jsx)(`span`, {
        className: `prr-chip bad`,
        children: `Failed`
    }) : e.file_status === `I` || e.file_status === `ST` ? (0, Y.jsx)(`span`, {
        className: `prr-m`,
        children: `Preparing…`
    }) : (0, Y.jsx)(`span`, {
        className: `prr-m`,
        children: `—`
    })
}

function de({
    period: e,
    month: t,
    year: n,
    showAll: r,
    onChange: i
}) {
    let {
        user: a
    } = s(), {
        toast: l
    } = c(), h = g(), _ = h.data ? .months ? ? [], v = _.filter(e => e.latest_version != null), b = t && n ? {
        month: t,
        year: n
    } : null, x = ce(e) ? ? (v[0] ? {
        month: v[0].month,
        year: v[0].year
    } : h.isLoading ? null : b), S = h.data ? .default_edition ? ? `founder`, C = d(x ? .month, x ? .year, S), w = u(C.data ? x ? .month : void 0, C.data ? x ? .year : void 0), T = f(x ? .month, x ? .year), E = ee(x ? .month, x ? .year), D = h.data ? .viewer, O = D ? .name ? ? (a ? .name || `Payroll admin`), k = D ? .designation ? ? `Payroll admin`, A = (0, y.useMemo)(() => C.data ? oe(C.data, S, null, {
        name: O,
        designation: k
    }) : ``, [C.data, S, O, k]);
    if (h.isLoading) return (0, Y.jsx)(m, {
        rows: 4
    });
    if (h.isError) return (0, Y.jsx)(Q, {
        title: `Couldn't load payroll reports`,
        sub: h.error instanceof Error ? h.error.message : `Please try again.`
    });
    if (h.data ? .forbidden) return (0, Y.jsx)(Q, {
        title: `Finance admin access required`,
        sub: `Monthly payroll reports are available to finance and payroll admins.`
    });
    if (!x) return (0, Y.jsx)(Q, {
        title: `No monthly payroll report yet`,
        sub: `A report is created automatically when a payroll run closes and its payslips are released. It will appear here.`
    });

    function j(e) {
        T.mutate({
            edition: e,
            version: C.data ? .meta.report_version
        }, {
            onSuccess: t => l({
                title: e === `jv` ? `Preparing your JV` : `Preparing your PDF`,
                message: `${t.download_id} · stamped with your name on every page · it will appear in File Manager`,
                variant: `success`
            }),
            onError: e => l({
                title: `Download failed`,
                message: e instanceof Error ? e.message : `Please try again.`,
                variant: `error`
            })
        })
    }
    let M = _.some(e => e.month === x.month && e.year === x.year) ? _ : [{ ...x,
            versions: 0,
            latest_version: null,
            snapshot_at: null
        }, ..._],
        N = C.data,
        P = p(C.error),
        F = w.data ? ? [],
        I = r ? F : F.slice(0, 4);
    return (0, Y.jsxs)(`div`, {
        children: [(0, Y.jsxs)(`div`, {
            className: `p2-card prr-bar`,
            children: [(0, Y.jsxs)(`div`, {
                className: `prr-bar-l`,
                children: [(0, Y.jsxs)(`div`, {
                    className: `prr-bar-t`,
                    children: [`Monthly payroll report `, (0, Y.jsx)(`span`, {
                        className: `prr-chip bad`,
                        children: `🔒 Confidential`
                    }), N ? .meta.reopened ? (0, Y.jsx)(`span`, {
                        className: `prr-chip warn`,
                        children: `Payroll reopened after this snapshot`
                    }) : null, N && N.meta.report_version !== N.meta.latest_version ? (0, Y.jsxs)(`span`, {
                        className: `prr-chip warn`,
                        children: [`Superseded by v`, N.meta.latest_version]
                    }) : null]
                }), (0, Y.jsx)(`div`, {
                    className: `prr-bar-s`,
                    children: N ? `Created automatically when a payroll run closes · snapshot ${N.meta.closed_on} · v${N.meta.report_version} · ${N.meta.payroll_run_id}` : `Created automatically when a payroll run closes`
                })]
            }), (0, Y.jsxs)(`div`, {
                className: `prr-bar-r`,
                children: [(0, Y.jsx)(`select`, {
                    className: `p2-cfg-input`,
                    id: `prr-month`,
                    "aria-label": `Report month`,
                    value: Z(x),
                    onChange: e => i({
                        period: e.target.value,
                        showAll: void 0
                    }),
                    children: M.map(e => (0, Y.jsxs)(`option`, {
                        value: Z(e),
                        children: [X[e.month - 1], ` `, e.year, ` · `, e.latest_version == null ? e.blocked ? `blocked` : `no report yet` : `closed`]
                    }, Z(e)))
                }), (0, Y.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bsm`,
                    disabled: !N || T.isPending,
                    onClick: () => j(`jv`),
                    children: `⬇ Download JV`
                }), (0, Y.jsx)(`button`, {
                    type: `button`,
                    className: `btn bp bsm`,
                    disabled: !N || T.isPending,
                    onClick: () => j(S),
                    children: `⬇ Download PDF`
                })]
            }), N ? (0, Y.jsxs)(`div`, {
                className: `prr-dl`,
                children: [(0, Y.jsxs)(`div`, {
                    className: `prr-dl-h`,
                    children: [(0, Y.jsx)(`b`, {
                        children: `Downloaded by`
                    }), ` `, (0, Y.jsxs)(`span`, {
                        className: `prr-m`,
                        children: [F.length ? `${F.length} download${F.length>1?`s`:``} of this report` : `no downloads yet`, ` · each copy carries the downloader's name on every page · logged to the Payroll audit log`]
                    })]
                }), F.length ? (0, Y.jsx)(`table`, {
                    className: `prr-t prr-logt`,
                    children: (0, Y.jsxs)(`tbody`, {
                        children: [(0, Y.jsxs)(`tr`, {
                            children: [(0, Y.jsx)(`th`, {
                                children: `Name`
                            }), (0, Y.jsx)(`th`, {
                                children: `Designation`
                            }), (0, Y.jsx)(`th`, {
                                children: `File`
                            }), (0, Y.jsx)(`th`, {
                                children: `When`
                            }), (0, Y.jsx)(`th`, {
                                children: `Download ID`
                            }), (0, Y.jsx)(`th`, {
                                children: `Copy`
                            })]
                        }), I.map(e => (0, Y.jsxs)(`tr`, {
                            children: [(0, Y.jsxs)(`td`, {
                                className: `nm`,
                                children: [(0, Y.jsx)(`span`, {
                                    className: `prr-av`,
                                    children: e.name.split(` `).map(e => e[0] ? ? ``).slice(0, 2).join(``)
                                }), e.name, ` `, (0, Y.jsx)(`span`, {
                                    className: `prr-m`,
                                    style: {
                                        fontWeight: 500
                                    },
                                    children: e.email
                                })]
                            }), (0, Y.jsxs)(`td`, {
                                children: [e.designation, ` `, (0, Y.jsxs)(`span`, {
                                    className: `prr-m`,
                                    children: [`· `, e.role, ` access`]
                                })]
                            }), (0, Y.jsxs)(`td`, {
                                children: [se[e.edition], e.version == null ? `` : ` · v${e.version}`]
                            }), (0, Y.jsx)(`td`, {
                                children: le(e.downloaded_at)
                            }), (0, Y.jsx)(`td`, {
                                className: `prr-m`,
                                children: e.download_id
                            }), (0, Y.jsx)(`td`, {
                                children: ue(e)
                            })]
                        }, e.download_id))]
                    })
                }) : null, F.length > 4 ? (0, Y.jsx)(`button`, {
                    type: `button`,
                    className: `prr-link`,
                    onClick: () => i({
                        showAll: !r || void 0
                    }),
                    children: r ? `Show latest 4` : `Show all ${F.length}`
                }) : null]
            }) : null]
        }), C.isLoading ? (0, Y.jsx)(m, {
            rows: 4
        }) : null, N ? (0, Y.jsx)(`div`, {
            className: `prr-doc prr-screen`,
            dangerouslySetInnerHTML: {
                __html: A
            }
        }) : null, !N && !C.isLoading && P ? (0, Y.jsx)(fe, {
            d: P,
            busy: E.isPending,
            onBuild: () => E.mutate(void 0, {
                onSuccess: () => l({
                    title: `Building the report`,
                    message: `It will appear here shortly.`,
                    variant: `success`
                }),
                onError: e => l({
                    title: e instanceof o && e.status === 409 ? `Payroll is not closed yet` : `Could not build the report`,
                    message: e instanceof Error ? e.message : `Please try again.`,
                    variant: `error`
                })
            })
        }) : null, !N && !C.isLoading && !P && C.isError ? (0, Y.jsx)(Q, {
            title: `Couldn't load this report`,
            sub: C.error instanceof Error ? C.error.message : `Please try again.`
        }) : null]
    })
}

function Q({
    title: e,
    sub: t,
    children: n
}) {
    return (0, Y.jsxs)(`div`, {
        className: `p2-card prr-empty`,
        children: [(0, Y.jsx)(`div`, {
            className: `t`,
            children: e
        }), (0, Y.jsx)(`div`, {
            className: `s`,
            children: t
        }), n]
    })
}

function fe({
    d: e,
    busy: t,
    onBuild: n
}) {
    if (e.closed === void 0 && !e.blocked) return (0, Y.jsx)(Q, {
        title: `No payroll run for this month`,
        sub: `There is no payroll run for this month, so there is no report.`
    });
    if (e.blocked ? .checks ? .length) return (0, Y.jsxs)(Q, {
        title: `Report blocked`,
        sub: `The report was not created because these checks failed on the closed payroll. Fix them, then build it again.`,
        children: [(0, Y.jsx)(`ul`, {
            children: e.blocked.checks.map(e => (0, Y.jsx)(`li`, {
                children: e
            }, e))
        }), (0, Y.jsx)(`div`, {
            style: {
                marginTop: 10
            },
            children: (0, Y.jsx)(`button`, {
                type: `button`,
                className: `btn bs bsm`,
                disabled: t,
                onClick: n,
                children: `Build report again`
            })
        })]
    });
    if (e.closed) return (0, Y.jsx)(Q, {
        title: `No report for this month yet`,
        sub: `Payroll for this month is closed. The report is created when payslips are released; you can also build it now.`,
        children: (0, Y.jsx)(`div`, {
            style: {
                marginTop: 10
            },
            children: (0, Y.jsx)(`button`, {
                type: `button`,
                className: `btn bp bsm`,
                disabled: t,
                onClick: n,
                children: `Build report now`
            })
        })
    });
    let r = [e.pending ? `${e.pending} pending` : ``, e.in_flight ? `${e.in_flight} being processed` : ``, e.failed ? `${e.failed} failed calculation` : ``].filter(Boolean).join(` · `);
    return (0, Y.jsx)(Q, {
        title: `Payroll for this month is still open`,
        sub: `The report is created when the run closes${r?` · ${r}`:``}.`
    })
}
var $ = 2 * Math.PI * 42;

function pe({
    search: e = {},
    onSearch: t
}) {
    let n = e.tab === `report` ? `report` : `dash`,
        r = e => t ? .(e);
    return (0, Y.jsxs)(`div`, {
        children: [(0, Y.jsxs)(`div`, {
            className: `p2-itabs`,
            id: `p2-ins-tabs`,
            role: `tablist`,
            "aria-label": `Insights`,
            children: [(0, Y.jsx)(`button`, {
                type: `button`,
                role: `tab`,
                "aria-selected": n === `dash`,
                className: `p2-itab${n===`dash`?` active`:``}`,
                "data-k": `dash`,
                onClick: () => r({
                    tab: void 0
                }),
                children: `Dashboard`
            }), (0, Y.jsx)(`button`, {
                type: `button`,
                role: `tab`,
                "aria-selected": n === `report`,
                className: `p2-itab${n===`report`?` active`:``}`,
                "data-k": `report`,
                onClick: () => r({
                    tab: `report`
                }),
                children: `Monthly report`
            })]
        }), n === `report` ? (0, Y.jsx)(`div`, {
            id: `p2-ins-report`,
            children: (0, Y.jsx)(de, {
                period: e.period,
                month: e.month,
                year: e.year,
                showAll: e.all === 1,
                onChange: e => r({ ...`period` in e ? {
                        period: e.period
                    } : {},
                    ...`showAll` in e ? {
                        all: e.showAll ? 1 : void 0
                    } : {}
                })
            })
        }) : (0, Y.jsx)(`div`, {
            id: `p2-ins-dash`,
            children: (0, Y.jsx)(me, {})
        })]
    })
}

function me() {
    let {
        data: e,
        isLoading: t,
        isError: n,
        error: r
    } = v();
    if (t) return (0, Y.jsx)(m, {
        rows: 4
    });
    if (n || !e) return (0, Y.jsxs)(`div`, {
        className: `p2-card`,
        style: {
            padding: 20
        },
        children: [(0, Y.jsx)(`div`, {
            className: `p2-card-title`,
            children: `Couldn't load payroll insights`
        }), (0, Y.jsx)(`div`, {
            style: {
                fontSize: 12.5,
                color: `var(--ink-muted)`,
                marginTop: 6
            },
            children: r instanceof Error ? r.message : `Please try again.`
        })]
    });
    let {
        trend: i,
        regime: a,
        dept: o,
        yoy: s
    } = e, c = Math.max(1, ...i.map(e => e.v)), l = Math.max(1, ...s.map(e => e.hc)), u = Math.max(1, ...s.map(e => e.cost)), d = a.new.pct / 100 * $, f = a.old.pct / 100 * $;
    return (0, Y.jsxs)(`div`, {
        children: [(0, Y.jsxs)(`div`, {
            style: {
                display: `grid`,
                gridTemplateColumns: `2fr 1fr`,
                gap: 14
            },
            children: [(0, Y.jsxs)(`div`, {
                className: `p2-card`,
                children: [(0, Y.jsxs)(`div`, {
                    className: `p2-card-title`,
                    children: [`Monthly Payroll Trend · ₹ Cr `, (0, Y.jsx)(`span`, {
                        style: {
                            fontSize: 11,
                            color: `var(--ink-muted)`,
                            fontWeight: 600
                        },
                        children: `Last 6 months`
                    })]
                }), (0, Y.jsx)(`div`, {
                    className: `p2-bars`,
                    style: {
                        height: 140,
                        paddingTop: 10
                    },
                    children: i.map((e, t) => {
                        let n = Math.round(e.v / c * 100),
                            r = t === i.length - 1;
                        return (0, Y.jsxs)(`div`, {
                            className: `p2-bar-col`,
                            children: [(0, Y.jsx)(`div`, {
                                className: `p2-bar-val`,
                                children: e.v
                            }), (0, Y.jsx)(`div`, {
                                className: `p2-bar`,
                                style: {
                                    height: n,
                                    background: r ? `linear-gradient(180deg,var(--accent),var(--accent-2))` : `rgba(91,91,255,.25)`
                                }
                            }), (0, Y.jsx)(`div`, {
                                className: `p2-bar-lbl`,
                                children: e.m
                            })]
                        }, `${e.m}-${t}`)
                    })
                })]
            }), (0, Y.jsxs)(`div`, {
                className: `p2-card`,
                children: [(0, Y.jsx)(`div`, {
                    className: `p2-card-title`,
                    children: `Tax Regime Split`
                }), (0, Y.jsxs)(`div`, {
                    className: `p2-donut-wrap`,
                    children: [(0, Y.jsxs)(`div`, {
                        className: `p2-donut`,
                        children: [(0, Y.jsxs)(`svg`, {
                            viewBox: `0 0 100 100`,
                            children: [(0, Y.jsx)(`circle`, {
                                cx: `50`,
                                cy: `50`,
                                fill: `none`,
                                r: `42`,
                                stroke: `rgba(15,18,30,.07)`,
                                strokeWidth: `14`
                            }), (0, Y.jsx)(`circle`, {
                                cx: `50`,
                                cy: `50`,
                                fill: `none`,
                                r: `42`,
                                stroke: `var(--accent)`,
                                strokeDasharray: `${d} ${$}`,
                                strokeDashoffset: `0`,
                                strokeWidth: `14`
                            }), (0, Y.jsx)(`circle`, {
                                cx: `50`,
                                cy: `50`,
                                fill: `none`,
                                r: `42`,
                                stroke: `var(--accent-2)`,
                                strokeDasharray: `${f} ${$}`,
                                strokeDashoffset: `${-d}`,
                                strokeWidth: `14`
                            })]
                        }), (0, Y.jsxs)(`div`, {
                            className: `p2-donut-center`,
                            children: [(0, Y.jsx)(`div`, {
                                className: `p2-donut-val`,
                                children: a.total
                            }), (0, Y.jsx)(`div`, {
                                className: `p2-donut-lbl`,
                                children: `Employees`
                            })]
                        })]
                    }), (0, Y.jsxs)(`div`, {
                        className: `p2-donut-legend`,
                        children: [(0, Y.jsxs)(`div`, {
                            className: `p2-donut-leg`,
                            children: [(0, Y.jsx)(`div`, {
                                className: `p2-donut-leg-sw`,
                                style: {
                                    background: `var(--accent)`
                                }
                            }), (0, Y.jsx)(`div`, {
                                className: `p2-donut-leg-name`,
                                children: `New Regime`
                            }), (0, Y.jsxs)(`div`, {
                                className: `p2-donut-leg-val`,
                                children: [a.new.count, ` · `, a.new.pct, ` %`]
                            })]
                        }), (0, Y.jsxs)(`div`, {
                            className: `p2-donut-leg`,
                            children: [(0, Y.jsx)(`div`, {
                                className: `p2-donut-leg-sw`,
                                style: {
                                    background: `var(--accent-2)`
                                }
                            }), (0, Y.jsx)(`div`, {
                                className: `p2-donut-leg-name`,
                                children: `Old Regime`
                            }), (0, Y.jsxs)(`div`, {
                                className: `p2-donut-leg-val`,
                                children: [a.old.count, ` · `, a.old.pct, ` %`]
                            })]
                        })]
                    })]
                })]
            })]
        }), (0, Y.jsxs)(`div`, {
            style: {
                display: `grid`,
                gridTemplateColumns: `1fr 1fr`,
                gap: 14,
                marginTop: 14
            },
            children: [(0, Y.jsxs)(`div`, {
                className: `p2-card`,
                children: [(0, Y.jsx)(`div`, {
                    className: `p2-card-title`,
                    children: `Cost by Department`
                }), (0, Y.jsx)(`div`, {
                    style: {
                        display: `flex`,
                        flexDirection: `column`,
                        gap: 9,
                        marginTop: 8
                    },
                    children: o.map(e => (0, Y.jsxs)(`div`, {
                        style: {
                            display: `flex`,
                            alignItems: `center`,
                            gap: 10
                        },
                        children: [(0, Y.jsx)(`div`, {
                            style: {
                                fontSize: 12,
                                fontWeight: 600,
                                color: `var(--ink-muted)`,
                                width: 110,
                                flexShrink: 0,
                                overflow: `hidden`,
                                textOverflow: `ellipsis`,
                                whiteSpace: `nowrap`
                            },
                            children: e.d
                        }), (0, Y.jsx)(`div`, {
                            style: {
                                flex: 1,
                                height: 8,
                                borderRadius: 4,
                                background: `rgba(91,91,255,.08)`,
                                overflow: `hidden`
                            },
                            children: (0, Y.jsx)(`div`, {
                                style: {
                                    width: `${e.pct}%`,
                                    height: `100%`,
                                    borderRadius: 4,
                                    background: `linear-gradient(90deg,var(--accent),var(--accent-2))`
                                }
                            })
                        }), (0, Y.jsxs)(`div`, {
                            style: {
                                fontSize: 11.5,
                                fontWeight: 700,
                                width: 48,
                                textAlign: `right`,
                                flexShrink: 0
                            },
                            children: [`₹`, e.cr, ` Cr`]
                        })]
                    }, e.d))
                })]
            }), (0, Y.jsxs)(`div`, {
                className: `p2-card`,
                children: [(0, Y.jsx)(`div`, {
                    className: `p2-card-title`,
                    children: `YOY Headcount & Cost`
                }), (0, Y.jsx)(`div`, {
                    className: `p2-bars`,
                    style: {
                        height: 120,
                        justifyContent: `center`,
                        gap: 28
                    },
                    children: s.map((e, t) => {
                        let n = Math.round(e.hc / l * 90),
                            r = Math.round(e.cost / u * 90),
                            i = t === s.length - 1;
                        return (0, Y.jsxs)(`div`, {
                            style: {
                                display: `flex`,
                                flexDirection: `column`,
                                alignItems: `center`,
                                gap: 4
                            },
                            children: [(0, Y.jsxs)(`div`, {
                                style: {
                                    display: `flex`,
                                    gap: 4,
                                    alignItems: `flex-end`
                                },
                                children: [(0, Y.jsxs)(`div`, {
                                    style: {
                                        display: `flex`,
                                        flexDirection: `column`,
                                        alignItems: `center`,
                                        gap: 2
                                    },
                                    children: [(0, Y.jsx)(`div`, {
                                        style: {
                                            fontSize: 10,
                                            fontWeight: 700,
                                            color: `var(--accent)`
                                        },
                                        children: e.hc
                                    }), (0, Y.jsx)(`div`, {
                                        style: {
                                            width: 22,
                                            height: n,
                                            borderRadius: `3px 3px 0 0`,
                                            background: `rgba(91,91,255,.35)`
                                        }
                                    })]
                                }), (0, Y.jsxs)(`div`, {
                                    style: {
                                        display: `flex`,
                                        flexDirection: `column`,
                                        alignItems: `center`,
                                        gap: 2
                                    },
                                    children: [(0, Y.jsx)(`div`, {
                                        style: {
                                            fontSize: 10,
                                            fontWeight: 700,
                                            color: `var(--success)`
                                        },
                                        children: e.cost
                                    }), (0, Y.jsx)(`div`, {
                                        style: {
                                            width: 22,
                                            height: r,
                                            borderRadius: `3px 3px 0 0`,
                                            background: i ? `var(--success)` : `rgba(22,163,74,.3)`
                                        }
                                    })]
                                })]
                            }), (0, Y.jsx)(`div`, {
                                style: {
                                    fontSize: 11,
                                    fontWeight: 700,
                                    color: `var(--ink-muted)`
                                },
                                children: e.yr
                            })]
                        }, e.yr)
                    })
                })]
            })]
        })]
    })
}

function he() {
    let e = h.useSearch(),
        t = i();
    return (0, Y.jsx)(pe, {
        search: e,
        onSearch: e => t({
            to: `/payroll/admin/ins`,
            search: t => ({ ...t,
                ...e
            }),
            replace: !0
        })
    })
}
export {
    he as component
};