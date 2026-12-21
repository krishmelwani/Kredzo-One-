import {
    t as e
} from "./jsx-runtime-BqYSgJeI.js";
import {
    p as t,
    t as n
} from "./useQuery-DNYBQ5CA.js";
import {
    t as r
} from "./useMutation-BkznPyBG.js";
import {
    n as i
} from "./client-CDgxSnfv.js";
import {
    _ as a,
    d as o,
    f as s,
    g as c,
    h as l,
    m as u,
    o as d
} from "./schemas-0EXweDvc.js";
var f = s({
    active_pay_slip: l().nullable().optional(),
    address_type: l().nullable().optional()
});

function p() {
    return n({
        queryKey: [`payroll`, `payslip-settings`],
        queryFn: () => i(`/kapi/v1/payroll/core/advanced/payslip-settings/`).then(e => f.parse(e.data)),
        staleTime: 5 * 6e4
    })
}

function m() {
    let e = t();
    return r({
        mutationFn: e => i(`/kapi/v1/payroll/core/advanced/payslip-settings/`, {
            method: `POST`,
            body: JSON.stringify(e)
        }),
        onSuccess: () => {
            e.invalidateQueries({
                queryKey: [`payroll`, `payslip-settings`]
            })
        }
    })
}
var h = s({
        name: l(),
        value: c([l(), o()])
    }),
    g = s({
        mapped: d(h).default([]),
        available: d(h).default([])
    }),
    _ = s({
        sections: s({
            detail_left: g,
            detail_right: g,
            earnings: g,
            deductions: g
        }),
        footer_text: l().default(``),
        address_details: u(l(), a()).default({}),
        company: s({
            legal_name: l().nullable().optional(),
            cin: l().nullable().optional(),
            logo: l().nullable().optional(),
            address: u(l(), a()).default({})
        })
    });

function v() {
    return n({
        queryKey: [`payroll`, `payslip-builder`],
        queryFn: () => i(`/kapi/v1/payroll/core/advanced/payslip-builder/`).then(e => _.parse(e.data)),
        staleTime: 5 * 6e4
    })
}

function y() {
    let e = t();
    return r({
        mutationFn: e => i(`/kapi/v1/payroll/core/advanced/payslip-builder/`, {
            method: `POST`,
            body: JSON.stringify(e)
        }),
        onSuccess: () => {
            e.invalidateQueries({
                queryKey: [`payroll`, `payslip-builder`]
            })
        }
    })
}
var b = s({
        uu: l(),
        leave_name: l(),
        leave_type: l().nullable().optional()
    }),
    ee = s({
        uu: c([l(), o()]).transform(String),
        leave_name: l().optional(),
        leave_type: l().nullable().optional()
    }),
    te = s({
        leave_list: d(b).default([]),
        selected: d(ee).default([]),
        selected_uu: d(l()).default([]),
        max_selectable: o().default(2)
    });

function ne() {
    return n({
        queryKey: [`payroll`, `payslip-leaves`],
        queryFn: () => i(`/kapi/v1/payroll/core/advanced/payslip-leaves/`).then(e => te.parse(e.data)),
        staleTime: 5 * 6e4
    })
}

function re() {
    let e = t();
    return r({
        mutationFn: e => i(`/kapi/v1/payroll/core/advanced/payslip-leaves/`, {
            method: `POST`,
            body: JSON.stringify({
                leave_details: e
            })
        }),
        onSuccess: () => {
            e.invalidateQueries({
                queryKey: [`payroll`, `payslip-leaves`]
            })
        }
    })
}

function ie() {
    let e = t();
    return r({
        mutationFn: e => i(`/kapi/v1/payroll/core/advanced/payslip-footer/`, {
            method: `POST`,
            body: JSON.stringify({
                footer_text: e
            })
        }),
        onSuccess: () => {
            e.invalidateQueries({
                queryKey: [`payroll`, `payslip-builder`]
            })
        }
    })
}
var x = `(Rupees Eighty Five Thousand and One Hundred and Two Only)`,
    S = `Payslip for the Month of May, 2018`,
    C = [{
        label: `BASIC`,
        amount: `43,333`
    }, {
        label: `HRA`,
        amount: `17,333`
    }, {
        label: `CONVEYANCE`,
        amount: `800`
    }, {
        label: `SPECIAL ALLOWANCE`,
        amount: `45,617`
    }],
    w = [{
        label: `PF`,
        amount: `1,300`
    }, {
        label: `ESI`,
        amount: `600`
    }, {
        label: `PROF TAX`,
        amount: `200`
    }, {
        label: `INCOME TAX`,
        amount: `16,581`
    }],
    T = {
        label: `Total Earnings (Rs)`,
        amount: `1,07,083`
    },
    E = {
        label: `Total Deductions (Rs)`,
        amount: `21,981`
    },
    D = [{
        label: `BASIC`,
        amount: `43,333`,
        ytd: `86,666`
    }, {
        label: `HRA`,
        amount: `17,333`,
        ytd: `34,666`
    }, {
        label: `CONVEYANCE`,
        amount: `800`,
        ytd: `1,600`
    }, {
        label: `SPECIAL ALLOWANCE`,
        amount: `45,617`,
        ytd: `91,234`
    }],
    O = [{
        label: `PF`,
        amount: `5,200`,
        ytd: `10,400`
    }, {
        label: `INCOME TAX`,
        amount: `16,581`,
        ytd: `33,162`
    }, {
        label: `PROF TAX`,
        amount: `200`,
        ytd: `400`
    }],
    k = {
        label: `Total Earnings (Rs)`,
        amount: `1,07,083`,
        ytd: `2,14,166`
    },
    A = {
        label: `Total Deductions (Rs)`,
        amount: `21,981`,
        ytd: `43,962`
    },
    j = [{
        label: `BASIC`,
        amount: `43,333`,
        fixed: `43,333`
    }, {
        label: `HRA`,
        amount: `17,333`,
        fixed: `17,333`
    }, {
        label: `CONVEYANCE`,
        amount: `800`,
        fixed: `800`
    }, {
        label: `SPECIAL ALLOWANCE`,
        amount: `45,617`,
        fixed: `45,617`
    }],
    M = [{
        label: `PF`,
        amount: `5,200`,
        fixed: `5,200`
    }, {
        label: `INCOME TAX`,
        amount: `16,581`,
        fixed: `16,581`
    }, {
        label: `PROF TAX`,
        amount: `200`,
        fixed: `200`
    }],
    N = {
        label: `Total Earnings (Rs)`,
        amount: `1,07,083`,
        fixed: `1,07,083`
    },
    P = {
        label: `Total Deductions (Rs)`,
        amount: `21,981`,
        fixed: `21,981`
    },
    F = [{
        label: `PF Employee`,
        amount: `1,300`
    }, {
        label: `ESI Employee`,
        amount: `600`
    }, {
        label: `PROF TAX`,
        amount: `200`
    }, {
        label: `INCOME TAX`,
        amount: `16,581`
    }],
    I = [{
        label: `PF Employer`,
        value: `1,300`
    }, {
        label: `ESI Employer`,
        value: `1,300`
    }, {
        label: `LWF Employer`,
        value: `100`
    }],
    L = [{
        label: `Name`,
        value: `Jon Doe`
    }, {
        label: `Designation`,
        value: `Finance Manager`
    }, {
        label: `Department`,
        value: `Finance`
    }, {
        label: `Location`,
        value: `Bengaluru`
    }, {
        label: `Effective Work Days`,
        value: `31`
    }, {
        label: `LOP`,
        value: `0`
    }],
    ae = L.filter(e => e.label !== `Effective Work Days` && e.label !== `LOP`),
    R = e => [{
        label: `Employee ID`,
        value: `EMP 1`
    }, {
        label: `Bank Name`,
        value: `Citibank`
    }, {
        label: `Bank Account No`,
        value: `999888777`
    }, {
        label: `PAN No`,
        value: `ABCDE1234F`
    }, {
        label: `PF No`,
        value: e
    }],
    z = e => [{
        label: `Employee ID`,
        value: `EMP 1`
    }, {
        label: `Bank Name`,
        value: `Citibank`
    }, {
        label: `Bank Account No`,
        value: `999888777`
    }, {
        label: `PAN No`,
        value: `ABCDE1234F`
    }, {
        label: `UAN`,
        value: `123456789012`
    }, {
        label: `PF No`,
        value: e
    }, {
        label: `ESI Number`,
        value: `1234567`
    }],
    oe = {
        1: {
            key: `1`,
            header: `centered`,
            periodTitle: S,
            leftFields: L,
            rightFields: R(`AS/ASD/123/12345`),
            amountColumns: `amount`,
            earnings: C,
            deductions: w,
            totalEarnings: T,
            totalDeductions: E,
            netLabel: `Net Pay for the Month:`,
            netValue: `85,102`,
            netInWords: x,
            employer: {
                kind: `none`
            },
            extra: {
                kind: `none`
            }
        },
        2: {
            key: `2`,
            header: `centered`,
            periodTitle: S,
            leftFields: L,
            rightFields: R(`KN/80742/666/000`),
            amountColumns: `amount+ytd`,
            earnings: D,
            deductions: O,
            totalEarnings: k,
            totalDeductions: A,
            netLabel: `Net Pay for the Month:`,
            netValue: `85,102`,
            netInWords: x,
            employer: {
                kind: `none`
            },
            extra: {
                kind: `none`
            }
        },
        3: {
            key: `3`,
            header: `left-logo-right`,
            periodTitle: `Payslip for May - 2018`,
            colonPrefixed: !0,
            leftFields: [{
                label: `EMP ID`,
                value: `EMP 1`
            }, {
                label: `Name`,
                value: `Jon Doe`
            }, {
                label: `Designation`,
                value: `Finance Manager`
            }, {
                label: `Grade`,
                value: `H1`
            }, {
                label: `PAN`,
                value: `ABCDE1234F`
            }, {
                label: `Payment Mode`,
                value: `Bank Transfer`
            }, {
                label: `Bank Name`,
                value: `Citibank`
            }],
            rightFields: [{
                label: `PF No`,
                value: `KN/80742/666/000`
            }, {
                label: `Date of Joining`,
                value: `02/06/2016`
            }, {
                label: `Department`,
                value: `Finance`
            }, {
                label: `Standard Days`,
                value: `31`
            }, {
                label: `Days Worked`,
                value: `28`
            }, {
                label: `Grade`,
                value: `H1`
            }, {
                label: `A/C Number`,
                value: `999888777`
            }],
            amountColumns: `amount`,
            earnings: [{
                label: `Basic`,
                amount: `48,102`
            }, {
                label: `HRA`,
                amount: `19,241`
            }, {
                label: `Conveyance Allowance`,
                amount: `747`
            }, {
                label: `Medical Allowance`,
                amount: `1,167`
            }, {
                label: `Food Coupon`,
                amount: `2,053`
            }, {
                label: `Special Allowance`,
                amount: `39,224`
            }],
            deductions: [{
                label: `Provident Fund`,
                amount: `780`
            }, {
                label: `Professional Tax`,
                amount: `200`
            }, {
                label: `Income Tax`,
                amount: `19,999`
            }],
            totalEarnings: {
                label: ``,
                amount: `1,10,534`
            },
            totalDeductions: {
                label: ``,
                amount: `20,979`
            },
            netInDeductions: !0,
            netLabel: `Net Salary Rs.`,
            netValue: `89,555`,
            netInWords: x,
            employer: {
                kind: `none`
            },
            extra: {
                kind: `none`
            }
        },
        4: {
            key: `4`,
            header: `left-logo-right`,
            periodTitle: `Payslip for May - 2018`,
            colonPrefixed: !0,
            leftFields: [{
                label: ``,
                value: `Jon Doe`
            }, {
                label: `Employee ID`,
                value: `EMP 1`
            }, {
                label: `Designation`,
                value: `Finance Manager`
            }, {
                label: `Location`,
                value: `Bengaluru`
            }, {
                label: `Date of Joining`,
                value: `02/06/2016`
            }],
            rightFields: [{
                label: ``,
                value: ``
            }, {
                label: `PAN`,
                value: `ABCDE1234F`
            }, {
                label: `PF No`,
                value: `KN/80742/666/000`
            }, {
                label: `Standard Days`,
                value: `31`
            }, {
                label: `LOP`,
                value: `0`
            }],
            amountColumns: `amount+ytd`,
            earnings: [{
                label: `Basic`,
                amount: `48,102`,
                ytd: `96,204`
            }, {
                label: `HRA`,
                amount: `19,241`,
                ytd: `38,482`
            }, {
                label: `Conveyance Allowance`,
                amount: `747`,
                ytd: `1,494`
            }, {
                label: `Medical Allowance`,
                amount: `1,167`,
                ytd: `2,334`
            }, {
                label: `Food Coupon`,
                amount: `2,053`,
                ytd: `4,106`
            }, {
                label: `Special Allowance`,
                amount: `39,224`,
                ytd: `78,448`
            }],
            deductions: [{
                label: `Provident Fund`,
                amount: `780`,
                ytd: `1,560`
            }, {
                label: `Professional Tax`,
                amount: `200`,
                ytd: `400`
            }, {
                label: `Income Tax`,
                amount: `19,999`,
                ytd: `39,998`
            }],
            totalEarnings: {
                label: ``,
                amount: `1,10,534`,
                ytd: `2,21,068`
            },
            totalDeductions: {
                label: ``,
                amount: `20,979`,
                ytd: `52,124`
            },
            netInDeductions: !0,
            netLabel: `Net Salary Rs.`,
            netValue: `89,555`,
            netInWords: x,
            employer: {
                kind: `none`
            },
            extra: {
                kind: `none`
            }
        },
        5: {
            key: `5`,
            header: `centered`,
            periodTitle: S,
            leftFields: L,
            rightFields: [{
                label: `Employee ID`,
                value: `EMP 1`
            }, {
                label: `Bank Name`,
                value: `Citibank`
            }, {
                label: `Bank Account No`,
                value: `999888777`
            }, {
                label: `PAN No`,
                value: `ABCDE1234F`
            }, {
                label: `UAN`,
                value: `123456789012`
            }, {
                label: `PF No`,
                value: `AS/ASD/123/12345`
            }, {
                label: `ESI Number`,
                value: `1234567`
            }],
            amountColumns: `amount`,
            earnings: C,
            deductions: w,
            totalEarnings: T,
            totalDeductions: E,
            netLabel: `Net Pay for the Month:`,
            netValue: `85,102`,
            netInWords: x,
            employer: {
                kind: `none`
            },
            extra: {
                kind: `none`
            }
        },
        6: {
            key: `6`,
            header: `centered`,
            periodTitle: S,
            leftFields: L,
            rightFields: [{
                label: `Employee ID`,
                value: `EMP 1`
            }, {
                label: `PAN No`,
                value: `ABCDE1234`
            }, {
                label: `UAN`,
                value: `123456789012`
            }, {
                label: `PF No`,
                value: `AS/ASD/123/12345`
            }, {
                label: `ESI Number`,
                value: `1234567`
            }],
            amountColumns: `amount`,
            wideLabel: !0,
            earnings: C,
            deductions: F,
            totalEarnings: T,
            totalDeductions: E,
            netLabel: `Net Pay for the Month:`,
            netValue: `85,102`,
            netInWords: x,
            employer: {
                kind: `boxed`,
                rows: I
            },
            extra: {
                kind: `none`
            }
        },
        7: {
            key: `7`,
            header: `centered`,
            periodTitle: S,
            leftFields: L,
            rightFields: [{
                label: `Employee ID`,
                value: `EMP 1`
            }, {
                label: `Bank Name`,
                value: `Citibank`
            }, {
                label: `Bank Account No`,
                value: `999888777`
            }, {
                label: `PAN No`,
                value: `ABCDE1234F`
            }, {
                label: `UAN`,
                value: `123456789012`
            }, {
                label: `PF No`,
                value: `KN/80742/666/000`
            }, {
                label: `ESI Number`,
                value: `1234567`
            }],
            amountColumns: `amount+ytd`,
            earnings: D,
            deductions: O,
            totalEarnings: k,
            totalDeductions: A,
            netLabel: `Net Pay for the Month:`,
            netValue: `85,102`,
            netInWords: x,
            employer: {
                kind: `none`
            },
            extra: {
                kind: `none`
            }
        },
        8: {
            key: `8`,
            header: `centered`,
            periodTitle: S,
            leftFields: [...L.slice(0, 4), {
                label: `Date of Joining`,
                value: `1 Jan 2021`
            }, ...L.slice(4)],
            rightFields: z(`AS/ASD/123/12345`),
            amountColumns: `amount`,
            wideLabel: !0,
            earnings: C,
            deductions: F,
            totalEarnings: T,
            totalDeductions: E,
            netLabel: `Net Pay for the Month:`,
            netValue: `85,102`,
            netInWords: x,
            employer: {
                kind: `boxed`,
                rows: I
            },
            extra: {
                kind: `none`
            }
        },
        9: {
            key: `9`,
            header: `centered`,
            periodTitle: S,
            leftFields: L,
            rightFields: R(`KN/80742/666/000`),
            amountColumns: `amount+fixed`,
            earnings: j,
            deductions: M,
            totalEarnings: N,
            totalDeductions: P,
            netLabel: `Net Pay for the Month:`,
            netValue: `85,102`,
            netInWords: x,
            employer: {
                kind: `none`
            },
            extra: {
                kind: `none`
            }
        },
        10: {
            key: `10`,
            header: `centered`,
            periodTitle: S,
            leftFields: [{
                label: `Name`,
                value: `Jon Doe`
            }, {
                label: `Designation`,
                value: `Finance Manager`
            }, {
                label: `Sites`,
                value: `Finance`
            }, {
                label: `Location`,
                value: `Bengaluru`
            }, {
                label: `Date of Joining`,
                value: `1 Jan 2021`
            }, {
                label: `Effective Work Days`,
                value: `31`
            }, {
                label: `LOP`,
                value: `0`
            }],
            rightFields: z(`AS/ASD/123/12345`),
            amountColumns: `amount`,
            wideLabel: !0,
            earnings: C,
            deductions: F,
            totalEarnings: T,
            totalDeductions: E,
            netLabel: `Net Pay for the Month:`,
            netValue: `85,102`,
            netInWords: x,
            employer: {
                kind: `boxed`,
                rows: I
            },
            extra: {
                kind: `none`
            }
        },
        11: {
            key: `11`,
            header: `centered`,
            periodTitle: S,
            leftFields: L,
            rightFields: R(`KN/80742/666/000`),
            amountColumns: `amount+fixed`,
            earnings: j,
            deductions: M,
            totalEarnings: N,
            totalDeductions: P,
            netLabel: `Net Pay for the Month:`,
            netValue: `85,102`,
            netInWords: x,
            employer: {
                kind: `boxed`,
                rows: I
            },
            extra: {
                kind: `none`
            }
        },
        12: {
            key: `12`,
            header: `centered`,
            periodTitle: `Payslip for the Month of May, 2024`,
            leftFields: L,
            rightFields: [{
                label: `Employee ID`,
                value: `EMP 1`
            }, {
                label: `Bank Name`,
                value: `Citibank`
            }, {
                label: `Bank Account No`,
                value: `999888777`
            }, {
                label: `PAN No`,
                value: `ABCDE1234F`
            }, {
                label: `PF No`,
                value: `KN/80742/666/000`
            }, {
                label: `UAN`,
                value: `123456789012`
            }, {
                label: `ESI Number`,
                value: `1234567`
            }],
            amountColumns: `amount+fixed`,
            earnings: j,
            deductions: M,
            totalEarnings: N,
            totalDeductions: P,
            netLabel: `Net Pay for the Month:`,
            netValue: `85,102`,
            netInWords: x,
            employer: {
                kind: `ctc`,
                header: `Employer's Contribution`,
                totalLabel: `CTC`,
                totalValue: `1,11,483`,
                rows: [{
                    label: `BASIC`,
                    amount: `53,333`
                }, {
                    label: `HRA`,
                    amount: `17,333`
                }, {
                    label: `PF EMPLOYER`,
                    amount: `5,200`
                }, {
                    label: `SPECIAL ALLOWANCE`,
                    amount: `45,617`
                }]
            },
            extra: {
                kind: `none`
            }
        },
        13: {
            key: `13`,
            header: `centered`,
            periodTitle: S,
            leftFields: L,
            rightFields: R(`AS/ASD/123/12345`),
            amountColumns: `amount`,
            earnings: [...C, {
                label: `GRATUITY`,
                amount: `56,657`
            }, {
                label: `PF EMPLOYER`,
                amount: `833`
            }, {
                label: `ESI EMPLOYER`,
                amount: `691`
            }],
            deductions: [...w, {
                label: `GRATUITY`,
                amount: `56,657`
            }, {
                label: `PF EMPLOYER`,
                amount: `833`
            }, {
                label: `ESI EMPLOYER`,
                amount: `691`
            }],
            totalEarnings: T,
            totalDeductions: E,
            netLabel: `Net Pay for the Month:`,
            netValue: `85,102`,
            netInWords: x,
            employer: {
                kind: `none`
            },
            extra: {
                kind: `none`
            }
        },
        14: {
            key: `14`,
            header: `centered`,
            periodTitle: S,
            leftFields: L,
            rightFields: R(`AS/ASD/123/12345`),
            amountColumns: `amount`,
            earnings: C,
            deductions: w,
            totalEarnings: T,
            totalDeductions: E,
            netLabel: `Net Pay for the Month:`,
            netValue: `85,102`,
            netInWords: x,
            employer: {
                kind: `none`
            },
            extra: {
                kind: `leaveSummary`
            }
        },
        15: {
            key: `15`,
            header: `centered`,
            periodTitle: S,
            leftFields: L,
            rightFields: R(`AS/ASD/123/12345`),
            amountColumns: `amount`,
            earnings: C,
            deductions: w,
            totalEarnings: T,
            totalDeductions: E,
            netLabel: `Net Pay for the Month:`,
            netValue: `85,102`,
            netInWords: x,
            employer: {
                kind: `none`
            },
            extra: {
                kind: `footerText`
            }
        },
        16: {
            key: `16`,
            header: `centered`,
            periodTitle: S,
            leftFields: ae,
            rightFields: R(`AS/ASD/123/12345`),
            amountColumns: `amount`,
            earnings: C,
            deductions: w,
            totalEarnings: T,
            totalDeductions: E,
            netLabel: `Net Pay for the Month:`,
            netValue: `85,102`,
            netInWords: x,
            employer: {
                kind: `none`
            },
            extra: {
                kind: `none`
            },
            attendance: {
                rows: [{
                    label: `Pay Days`,
                    value: `22.0`
                }, {
                    label: `Weekly Off Days`,
                    value: `4.0`
                }, {
                    label: `Holidays`,
                    value: `2.0`
                }, {
                    label: `Leave Days`,
                    value: `2.0`
                }, {
                    label: `LOP Days`,
                    value: `1.0`
                }],
                totalLabel: `Total Days In The Month`,
                totalValue: `31.0`
            }
        },
        17: {
            key: `17`,
            header: `centered`,
            periodTitle: `Payslip for the Month of May, 2024`,
            leftFields: L,
            rightFields: [{
                label: `Employee ID`,
                value: `EMP 1`
            }, {
                label: `Bank Name`,
                value: `Citibank`
            }, {
                label: `Bank Account No`,
                value: `999888777`
            }, {
                label: `PAN No`,
                value: `ABCDE1234F`
            }, {
                label: `PF No`,
                value: `KN/80742/666/000`
            }, {
                label: `UAN`,
                value: `123456789012`
            }, {
                label: `ESI Number`,
                value: `1234567`
            }],
            amountColumns: `amount+fixed`,
            earnings: j,
            deductions: M,
            totalEarnings: N,
            totalDeductions: P,
            netLabel: `Net Pay for the Month:`,
            netValue: `85,102`,
            netInWords: x,
            employer: {
                kind: `ctc`,
                header: `Employer's Contribution`,
                rows: [{
                    label: `PF EMPLOYER`,
                    amount: `5,200`
                }]
            },
            extra: {
                kind: `none`
            }
        }
    },
    B = {
        legalName: `Your Company Pvt. Ltd.`,
        addressPlaceholder: `[ Your Address Here ]`,
        cin: `U-6499-SL-2031-PTC-218992`,
        logoPlaceholder: `[ Your Logo Here ]`
    },
    V = e();

function H(e) {
    if (!e) return ``;
    let t = t => String(e[t] ? ? ``).trim(),
        n = [t(`address_line_1`), t(`address_line_2`), t(`city`), t(`state`)].filter(Boolean).join(`, `),
        r = t(`pin`) || t(`pincode`) || t(`pin_code`);
    return r ? n ? `${n} - ${r}` : r : n
}

function U({
    logo: e
}) {
    return (0, V.jsx)(`div`, {
        className: `ps-logo-wrapper`,
        children: e ? (0, V.jsx)(`img`, {
            src: e,
            className: `ps-company-logo img-fluid`,
            alt: ``
        }) : (0, V.jsx)(`p`, {
            children: B.logoPlaceholder
        })
    })
}

function W({
    info: e,
    align: t
}) {
    let n = e.addressDetails,
        r = (e, t) => String(e ? .[t] ? ? ``).trim(),
        i = r(n, `company_legal_name`) || e.legalName || B.legalName,
        a = H(n) || H(e.address),
        o = r(n, `cin`) || e.cin || ``;
    return (0, V.jsxs)(`div`, {
        className: `ps-company-title-wrapper${t===`center`?` text-center`:``}`,
        children: [(0, V.jsx)(`h2`, {
            className: `ps-main-title`,
            children: i
        }), (0, V.jsx)(`p`, {
            className: `m-0 ps-main-address`,
            children: a || B.addressPlaceholder
        }), o && (0, V.jsx)(`p`, {
            className: `m-0 ps-main-address`,
            children: (0, V.jsxs)(`span`, {
                children: [`CIN: `, o]
            })
        })]
    })
}

function G({
    kind: e,
    ...t
}) {
    return e === `left-logo-right` ? (0, V.jsx)(`table`, {
        className: `ps-table-common`,
        children: (0, V.jsx)(`tbody`, {
            children: (0, V.jsxs)(`tr`, {
                children: [(0, V.jsx)(`td`, {
                    width: `50%`,
                    children: (0, V.jsx)(W, {
                        info: t,
                        align: `left`
                    })
                }), (0, V.jsx)(`td`, {
                    width: `50%`,
                    children: (0, V.jsx)(U, {
                        logo: t.logo
                    })
                })]
            })
        })
    }) : (0, V.jsx)(`table`, {
        className: `ps-table-common`,
        children: (0, V.jsx)(`tbody`, {
            children: (0, V.jsxs)(`tr`, {
                children: [(0, V.jsx)(`td`, {
                    width: `20%`,
                    children: (0, V.jsx)(U, {
                        logo: t.logo
                    })
                }), (0, V.jsx)(`td`, {
                    width: `60%`,
                    children: (0, V.jsx)(W, {
                        info: t,
                        align: `center`
                    })
                }), (0, V.jsx)(`td`, {
                    width: `20%`
                })]
            })
        })
    })
}
var se = [{
        name: `Name`,
        value: `Jon Doe`
    }, {
        name: `Designation`,
        value: `Finance Manager`
    }, {
        name: `Department`,
        value: `Finance`
    }, {
        name: `Location`,
        value: `Bengaluru`
    }, {
        name: `Effective Work Days`,
        value: `31`
    }, {
        name: `LOP`,
        value: `0`
    }],
    ce = [{
        name: `Employee ID`,
        value: `EMP 1`
    }, {
        name: `Bank Name`,
        value: `Citibank`
    }, {
        name: `Bank Account No`,
        value: `999888777`
    }, {
        name: `PAN No`,
        value: `ABCDE1234F`
    }, {
        name: `PF No`,
        value: `AS/ASD/123/12345`
    }],
    le = [{
        name: `Basic`,
        value: `43,333`
    }, {
        name: `HRA`,
        value: `17,333`
    }, {
        name: `Conveyance Allowance`,
        value: `800`
    }, {
        name: `Medical Allowance`,
        value: `1,250`
    }, {
        name: `Special Allowance`,
        value: `45,617`
    }],
    ue = [{
        name: `PF`,
        value: `5,200`
    }, {
        name: `Income Tax`,
        value: `16,581`
    }, {
        name: `Prof Tax`,
        value: `200`
    }, {
        name: `ESI`,
        value: `600`
    }],
    K = [{
        key: `address_line_1`,
        label: `Address Line 1`
    }, {
        key: `address_line_2`,
        label: `Address Line 2`
    }, {
        key: `city`,
        label: `City`
    }, {
        key: `state`,
        label: `State`
    }, {
        key: `country`,
        label: `Country`
    }, {
        key: `pin`,
        label: `Pincode`
    }, {
        key: `cin`,
        label: `CIN`
    }],
    q = e => typeof e == `number` ? String(e) : String(e).trim(),
    J = e => e.map(e => ({
        name: String(e.name).trim(),
        value: q(e.value)
    }));

function Y(e) {
    let t = (t, n) => J(e ? .sections[t].mapped ? .length ? e.sections[t].mapped : n);
    return {
        detail_left: t(`detail_left`, se),
        detail_right: t(`detail_right`, ce),
        earnings: t(`earnings`, le),
        deductions: t(`deductions`, ue)
    }
}

function X(e) {
    let t = e ? .address_details ? ? {},
        n = {};
    for (let {
            key: e
        } of K) n[e] = String(t[e] ? ? ``);
    return n.company_legal_name = String(t.company_legal_name ? ? ``), n
}

function Z(e, t, n, r = []) {
    let i = new Set([...n, ...r].map(e => String(e.name).trim().toLowerCase()));
    return (e ? .sections[t].available ? ? []).filter(e => !i.has(String(e.name).trim().toLowerCase()))
}

function Q({
    row: e,
    editing: t,
    onMoveUp: n,
    onMoveDown: r,
    onRemove: i,
    rightAlign: a
}) {
    return (0, V.jsxs)(`div`, {
        className: `d-flex h-100 ps-row${t?` ps-row-edit`:``}`,
        children: [(0, V.jsx)(`div`, {
            className: `half`,
            children: (0, V.jsx)(`span`, {
                className: `text-name`,
                children: (() => {
                    let t = e.name;
                    return t.endsWith(`:`) && (t = t.slice(0, -1).trimEnd()), t.endsWith(`No.`) && (t = t.slice(0, -1)), t
                })()
            })
        }), (0, V.jsxs)(`div`, {
            className: `half${a?` text-right`:` text-value`}`,
            children: [a ? `` : `: `, q(e.value)]
        }), t && (0, V.jsxs)(`span`, {
            className: `ps-row-controls`,
            children: [(0, V.jsx)(`button`, {
                className: `btn bs bxs`,
                type: `button`,
                title: `Move up`,
                onClick: n,
                children: `↑`
            }), (0, V.jsx)(`button`, {
                className: `btn bs bxs`,
                type: `button`,
                title: `Move down`,
                onClick: r,
                children: `↓`
            }), (0, V.jsx)(`button`, {
                className: `btn bs bxs`,
                type: `button`,
                title: `Remove`,
                onClick: i,
                children: `✕`
            })]
        })]
    })
}

function $({
    builder: e,
    k: t,
    label: n,
    mapped: r,
    otherSide: i,
    onAdd: a
}) {
    let o = Z(e, t, r, i);
    return (0, V.jsxs)(`select`, {
        className: `p2-cfg-input`,
        style: {
            margin: `6px 10px`,
            width: `calc(100% - 20px)`
        },
        value: ``,
        disabled: o.length === 0,
        onChange: e => {
            a(e.target.value), e.currentTarget.value = ``
        },
        children: [(0, V.jsx)(`option`, {
            value: ``,
            children: o.length === 0 ? `No more to add` : `+ Add ${n}…`
        }), o.map(e => (0, V.jsx)(`option`, {
            value: e.name,
            children: String(e.name).trim()
        }, e.name))]
    })
}

function de({
    builder: e,
    addr: t,
    onChange: n
}) {
    let r = (e, r) => n ? .({ ...t,
        [e]: r
    });
    return (0, V.jsx)(`table`, {
        className: `ps-table-common`,
        children: (0, V.jsx)(`tbody`, {
            children: (0, V.jsxs)(`tr`, {
                children: [(0, V.jsx)(`td`, {
                    width: `20%`,
                    children: (0, V.jsx)(`div`, {
                        className: `ps-logo-wrapper`,
                        children: e ? .company ? .logo ? (0, V.jsx)(`img`, {
                            src: e.company.logo,
                            className: `ps-company-logo img-fluid`,
                            alt: ``
                        }) : (0, V.jsx)(`p`, {
                            children: `[ Your Logo Here ]`
                        })
                    })
                }), (0, V.jsx)(`td`, {
                    width: `60%`,
                    children: (0, V.jsxs)(`div`, {
                        className: `ps-company-title-wrapper text-center`,
                        children: [(0, V.jsx)(`input`, {
                            className: `p2-cfg-input`,
                            style: {
                                fontSize: 22,
                                fontWeight: 600,
                                textAlign: `center`,
                                width: `100%`,
                                marginBottom: 6
                            },
                            placeholder: e ? .company ? .legal_name ? ? `Company name`,
                            value: t.company_legal_name,
                            onChange: e => r(`company_legal_name`, e.target.value)
                        }), (0, V.jsx)(`div`, {
                            style: {
                                display: `grid`,
                                gridTemplateColumns: `1fr 1fr`,
                                gap: 4
                            },
                            children: K.map(e => (0, V.jsx)(`input`, {
                                className: `p2-cfg-input`,
                                style: {
                                    fontSize: 12
                                },
                                placeholder: e.label,
                                value: t[e.key] ? ? ``,
                                onChange: t => r(e.key, t.target.value)
                            }, e.key))
                        })]
                    })
                }), (0, V.jsx)(`td`, {
                    width: `20%`
                })]
            })
        })
    })
}

function fe({
    builder: e,
    editing: t = !1,
    sections: n,
    address: r,
    onSectionsChange: i,
    onAddressChange: a,
    periodLabel: o
}) {
    let s = n ? ? Y(e),
        c = r ? ? X(e),
        l = (e, t, n) => {
            let r = [...s[e]],
                a = t + n;
            a < 0 || a >= r.length || ([r[t], r[a]] = [r[a], r[t]], i ? .({ ...s,
                [e]: r
            }))
        },
        u = (e, t) => i ? .({ ...s,
            [e]: s[e].filter((e, n) => n !== t)
        }),
        d = (t, n) => {
            if (!n) return;
            let r = e ? .sections[t].available.find(e => e.name === n);
            i ? .({ ...s,
                [t]: [...s[t], {
                    name: n,
                    value: r ? .value ? ? ``
                }]
            })
        },
        {
            detail_left: f,
            detail_right: p,
            earnings: m,
            deductions: h
        } = s;
    return (0, V.jsx)(`div`, {
        className: `ps-preview`,
        children: (0, V.jsxs)(`div`, {
            className: `ps-wrapper`,
            style: {
                padding: 16
            },
            children: [t ? (0, V.jsx)(de, {
                builder: e,
                addr: c,
                onChange: a
            }) : (0, V.jsx)(G, {
                kind: `centered`,
                legalName: e ? .company ? .legal_name,
                logo: e ? .company ? .logo,
                cin: e ? .company ? .cin,
                address: e ? .company ? .address,
                addressDetails: e ? .address_details
            }), (0, V.jsxs)(`h5`, {
                className: `text-center ps-time-period`,
                children: [`Payslip for the Month of `, o ? ? `May, 2018`]
            }), (0, V.jsx)(`table`, {
                className: `ps-table-common br`,
                children: (0, V.jsxs)(`tbody`, {
                    children: [Array.from({
                        length: Math.max(f.length, p.length)
                    }).map((e, n) => (0, V.jsxs)(`tr`, {
                        children: [(0, V.jsx)(`td`, {
                            width: `50%`,
                            children: f[n] ? (0, V.jsx)(Q, {
                                row: f[n],
                                editing: t,
                                onMoveUp: () => l(`detail_left`, n, -1),
                                onMoveDown: () => l(`detail_left`, n, 1),
                                onRemove: () => u(`detail_left`, n)
                            }) : null
                        }), (0, V.jsx)(`td`, {
                            width: `50%`,
                            children: p[n] ? (0, V.jsx)(Q, {
                                row: p[n],
                                editing: t,
                                onMoveUp: () => l(`detail_right`, n, -1),
                                onMoveDown: () => l(`detail_right`, n, 1),
                                onRemove: () => u(`detail_right`, n)
                            }) : null
                        })]
                    }, n)), t && (0, V.jsxs)(`tr`, {
                        children: [(0, V.jsx)(`td`, {
                            width: `50%`,
                            children: (0, V.jsx)($, {
                                builder: e,
                                k: `detail_left`,
                                label: `field`,
                                mapped: f,
                                otherSide: p,
                                onAdd: e => d(`detail_left`, e)
                            })
                        }), (0, V.jsx)(`td`, {
                            width: `50%`,
                            children: (0, V.jsx)($, {
                                builder: e,
                                k: `detail_right`,
                                label: `field`,
                                mapped: p,
                                otherSide: f,
                                onAdd: e => d(`detail_right`, e)
                            })
                        })]
                    })]
                })
            }), (0, V.jsx)(`br`, {}), (0, V.jsx)(`table`, {
                className: `ps-table-common br`,
                children: (0, V.jsxs)(`tbody`, {
                    children: [(0, V.jsxs)(`tr`, {
                        className: `header`,
                        children: [(0, V.jsx)(`td`, {
                            width: `50%`,
                            children: (0, V.jsxs)(`div`, {
                                className: `d-flex h-100`,
                                children: [(0, V.jsx)(`div`, {
                                    className: `half`,
                                    children: `Earnings`
                                }), (0, V.jsx)(`div`, {
                                    className: `half text-right`,
                                    children: `Amount`
                                })]
                            })
                        }), (0, V.jsx)(`td`, {
                            width: `50%`,
                            children: (0, V.jsxs)(`div`, {
                                className: `d-flex h-100`,
                                children: [(0, V.jsx)(`div`, {
                                    className: `half`,
                                    children: `Deductions`
                                }), (0, V.jsx)(`div`, {
                                    className: `half text-right`,
                                    children: `Amount`
                                })]
                            })
                        })]
                    }), Array.from({
                        length: Math.max(m.length, h.length)
                    }).map((e, n) => (0, V.jsxs)(`tr`, {
                        children: [(0, V.jsx)(`td`, {
                            width: `50%`,
                            children: m[n] ? (0, V.jsx)(Q, {
                                row: m[n],
                                editing: t,
                                rightAlign: !0,
                                onMoveUp: () => l(`earnings`, n, -1),
                                onMoveDown: () => l(`earnings`, n, 1),
                                onRemove: () => u(`earnings`, n)
                            }) : null
                        }), (0, V.jsx)(`td`, {
                            width: `50%`,
                            children: h[n] ? (0, V.jsx)(Q, {
                                row: h[n],
                                editing: t,
                                rightAlign: !0,
                                onMoveUp: () => l(`deductions`, n, -1),
                                onMoveDown: () => l(`deductions`, n, 1),
                                onRemove: () => u(`deductions`, n)
                            }) : null
                        })]
                    }, n)), t && (0, V.jsxs)(`tr`, {
                        children: [(0, V.jsx)(`td`, {
                            width: `50%`,
                            children: (0, V.jsx)($, {
                                builder: e,
                                k: `earnings`,
                                label: `earning`,
                                mapped: m,
                                onAdd: e => d(`earnings`, e)
                            })
                        }), (0, V.jsx)(`td`, {
                            width: `50%`,
                            children: (0, V.jsx)($, {
                                builder: e,
                                k: `deductions`,
                                label: `deduction`,
                                mapped: h,
                                onAdd: e => d(`deductions`, e)
                            })
                        })]
                    }), (0, V.jsxs)(`tr`, {
                        className: `footer`,
                        children: [(0, V.jsx)(`td`, {
                            width: `50%`,
                            children: (0, V.jsxs)(`div`, {
                                className: `d-flex h-100`,
                                children: [(0, V.jsx)(`div`, {
                                    className: `half`,
                                    children: `Total Earnings (Rs)`
                                }), (0, V.jsx)(`div`, {
                                    className: `half text-right`,
                                    children: `1,07,083`
                                })]
                            })
                        }), (0, V.jsx)(`td`, {
                            width: `50%`,
                            children: (0, V.jsxs)(`div`, {
                                className: `d-flex h-100`,
                                children: [(0, V.jsx)(`div`, {
                                    className: `half`,
                                    children: `Total Deductions (Rs)`
                                }), (0, V.jsx)(`div`, {
                                    className: `half text-right`,
                                    children: `21,981`
                                })]
                            })
                        })]
                    })]
                })
            }), (0, V.jsx)(`table`, {
                className: `ps-table-common mbott-10`,
                children: (0, V.jsx)(`tbody`, {
                    children: (0, V.jsxs)(`tr`, {
                        children: [(0, V.jsx)(`td`, {
                            width: `50%`,
                            children: (0, V.jsxs)(`div`, {
                                className: `d-flex h-100`,
                                children: [(0, V.jsx)(`div`, {
                                    className: `half`,
                                    style: {
                                        fontWeight: 600
                                    },
                                    children: `Net Pay for the Month:`
                                }), (0, V.jsx)(`div`, {
                                    className: `half text-right`,
                                    children: (0, V.jsx)(`span`, {
                                        className: `semibold`,
                                        children: `85,102`
                                    })
                                })]
                            })
                        }), (0, V.jsx)(`td`, {
                            width: `50%`
                        })]
                    })
                })
            }), (0, V.jsx)(`span`, {
                className: `amount-text m-0`,
                children: `(Rupees Eighty Five Thousand and One Hundred and Two Only)`
            }), (0, V.jsxs)(`div`, {
                className: `ps-wrapper-bottom`,
                children: [(0, V.jsx)(`hr`, {
                    className: `ps-hr`
                }), (0, V.jsx)(`p`, {
                    className: `text-center m-0`,
                    children: `This is a system generated payslip and does not require signature.`
                })]
            })]
        })
    })
}
export {
    X as a, oe as c, ne as d, p as f, m as g, re as h, J as i, _ as l, ie as m, K as n, Y as o, y as p, Z as r, G as s, fe as t, v as u
};