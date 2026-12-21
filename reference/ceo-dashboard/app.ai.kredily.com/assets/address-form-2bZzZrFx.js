var e = {
        title: ``,
        address_line_1: ``,
        address_line_2: ``,
        city: ``,
        state: `Karnataka`,
        country: `India`,
        pin: ``
    },
    t = `Andhra Pradesh.Arunachal Pradesh.Assam.Bihar.Chhattisgarh.Gujarat.Goa.Haryana.Himachal Pradesh.Jharkhand.Karnataka.Kerala.Madhya Pradesh.Maharashtra.Manipur.Meghalaya.Mizoram.Nagaland.Odisha.Punjab.Rajasthan.Sikkim.Tamil Nadu.Telangana.Tripura.Uttar Pradesh.Uttarakhand.West Bengal.Andaman and Nicobar Islands.Chandigarh.Dadra and Nagar Haveli and Daman and Diu.Delhi.Jammu and Kashmir.Ladakh.Lakshadweep.Puducherry`.split(`.`);

function n(e, t) {
    return !t && !e.title.trim() ? `Address title is required` : e.pin.trim() ? null : `Pincode is required`
}
export {
    e as n, n as r, t
};