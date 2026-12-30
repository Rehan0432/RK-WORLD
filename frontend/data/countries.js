// File: frontend/data/countries.js
// Kaam: Data file: page ka content/data yahan rakha hai, code isse padhta hai.
// Kahan call hoti hai: frontend/components/PhoneField.js, frontend/components/RegionPicker.js
// Export: named exports: countries, findCountry, searchCountries.

// Country / region list: naam, ISO code, phone country code (dial) aur currency.
// Region picker aur phone number ka country-code dono yahin se aate hain.

// rows naam ki list (array) banate hain
const rows = [
    // list ka item: ["India", "IN", "+91", "INR"]
    ["India", "IN", "+91", "INR"],
    // list ka item: [ "United States", "US", "+1", "USD", ]
    [
        // list ka item: "United States"
        "United States",
        // list ka item: "US"
        "US",
        // list ka item: "+1"
        "+1",
        // list ka item: "USD"
        "USD",
    // list (array) ka end
    ],
    // list ka item: [ "United Kingdom", "GB", "+44", "GBP...
    [
        // list ka item: "United Kingdom"
        "United Kingdom",
        // list ka item: "GB"
        "GB",
        // list ka item: "+44"
        "+44",
        // list ka item: "GBP"
        "GBP",
    // list (array) ka end
    ],
    // list ka item: [ "United Arab Emirates", "AE", "+971...
    [
        // list ka item: "United Arab Emirates"
        "United Arab Emirates",
        // list ka item: "AE"
        "AE",
        // list ka item: "+971"
        "+971",
        // list ka item: "AED"
        "AED",
    // list (array) ka end
    ],
    // list ka item: ["Singapore", "SG", "+65", "SGD"]
    ["Singapore", "SG", "+65", "SGD"],
    // list ka item: ["France", "FR", "+33", "EUR"]
    ["France", "FR", "+33", "EUR"],
    // list ka item: ["Germany", "DE", "+49", "EUR"]
    ["Germany", "DE", "+49", "EUR"],
    // list ka item: ["Italy", "IT", "+39", "EUR"]
    ["Italy", "IT", "+39", "EUR"],
    // list ka item: ["Spain", "ES", "+34", "EUR"]
    ["Spain", "ES", "+34", "EUR"],
    // list ka item: ["Netherlands", "NL", "+31", "EUR"]
    ["Netherlands", "NL", "+31", "EUR"],
    // list ka item: ["Switzerland", "CH", "+41", "CHF"]
    ["Switzerland", "CH", "+41", "CHF"],
    // list ka item: ["Japan", "JP", "+81", "JPY"]
    ["Japan", "JP", "+81", "JPY"],
    // list ka item: ["China", "CN", "+86", "CNY"]
    ["China", "CN", "+86", "CNY"],
    // list ka item: ["South Korea", "KR", "+82", "KRW"]
    ["South Korea", "KR", "+82", "KRW"],
    // list ka item: ["Thailand", "TH", "+66", "THB"]
    ["Thailand", "TH", "+66", "THB"],
    // list ka item: ["Indonesia", "ID", "+62", "IDR"]
    ["Indonesia", "ID", "+62", "IDR"],
    // list ka item: ["Malaysia", "MY", "+60", "MYR"]
    ["Malaysia", "MY", "+60", "MYR"],
    // list ka item: ["Vietnam", "VN", "+84", "VND"]
    ["Vietnam", "VN", "+84", "VND"],
    // list ka item: ["Philippines", "PH", "+63", "PHP"]
    ["Philippines", "PH", "+63", "PHP"],
    // list ka item: ["Sri Lanka", "LK", "+94", "LKR"]
    ["Sri Lanka", "LK", "+94", "LKR"],
    // list ka item: ["Nepal", "NP", "+977", "NPR"]
    ["Nepal", "NP", "+977", "NPR"],
    // list ka item: ["Bangladesh", "BD", "+880", "BDT"]
    ["Bangladesh", "BD", "+880", "BDT"],
    // list ka item: ["Pakistan", "PK", "+92", "PKR"]
    ["Pakistan", "PK", "+92", "PKR"],
    // list ka item: ["Maldives", "MV", "+960", "MVR"]
    ["Maldives", "MV", "+960", "MVR"],
    // list ka item: ["Bhutan", "BT", "+975", "BTN"]
    ["Bhutan", "BT", "+975", "BTN"],
    // list ka item: ["Australia", "AU", "+61", "AUD"]
    ["Australia", "AU", "+61", "AUD"],
    // list ka item: ["New Zealand", "NZ", "+64", "NZD"]
    ["New Zealand", "NZ", "+64", "NZD"],
    // list ka item: ["Canada", "CA", "+1", "CAD"]
    ["Canada", "CA", "+1", "CAD"],
    // list ka item: ["Mexico", "MX", "+52", "MXN"]
    ["Mexico", "MX", "+52", "MXN"],
    // list ka item: ["Brazil", "BR", "+55", "BRL"]
    ["Brazil", "BR", "+55", "BRL"],
    // list ka item: ["Argentina", "AR", "+54", "ARS"]
    ["Argentina", "AR", "+54", "ARS"],
    // list ka item: ["Chile", "CL", "+56", "CLP"]
    ["Chile", "CL", "+56", "CLP"],
    // list ka item: ["Colombia", "CO", "+57", "COP"]
    ["Colombia", "CO", "+57", "COP"],
    // list ka item: ["Peru", "PE", "+51", "PEN"]
    ["Peru", "PE", "+51", "PEN"],
    // list ka item: [ "South Africa", "ZA", "+27", "ZAR", ]
    [
        // list ka item: "South Africa"
        "South Africa",
        // list ka item: "ZA"
        "ZA",
        // list ka item: "+27"
        "+27",
        // list ka item: "ZAR"
        "ZAR",
    // list (array) ka end
    ],
    // list ka item: ["Egypt", "EG", "+20", "EGP"]
    ["Egypt", "EG", "+20", "EGP"],
    // list ka item: ["Kenya", "KE", "+254", "KES"]
    ["Kenya", "KE", "+254", "KES"],
    // list ka item: ["Nigeria", "NG", "+234", "NGN"]
    ["Nigeria", "NG", "+234", "NGN"],
    // list ka item: ["Tanzania", "TZ", "+255", "TZS"]
    ["Tanzania", "TZ", "+255", "TZS"],
    // list ka item: ["Morocco", "MA", "+212", "MAD"]
    ["Morocco", "MA", "+212", "MAD"],
    // list ka item: ["Mauritius", "MU", "+230", "MUR"]
    ["Mauritius", "MU", "+230", "MUR"],
    // list ka item: ["Seychelles", "SC", "+248", "SCR"]
    ["Seychelles", "SC", "+248", "SCR"],
    // list ka item: [ "Saudi Arabia", "SA", "+966", "SAR", ]
    [
        // list ka item: "Saudi Arabia"
        "Saudi Arabia",
        // list ka item: "SA"
        "SA",
        // list ka item: "+966"
        "+966",
        // list ka item: "SAR"
        "SAR",
    // list (array) ka end
    ],
    // list ka item: ["Qatar", "QA", "+974", "QAR"]
    ["Qatar", "QA", "+974", "QAR"],
    // list ka item: ["Kuwait", "KW", "+965", "KWD"]
    ["Kuwait", "KW", "+965", "KWD"],
    // list ka item: ["Oman", "OM", "+968", "OMR"]
    ["Oman", "OM", "+968", "OMR"],
    // list ka item: ["Bahrain", "BH", "+973", "BHD"]
    ["Bahrain", "BH", "+973", "BHD"],
    // list ka item: ["Jordan", "JO", "+962", "JOD"]
    ["Jordan", "JO", "+962", "JOD"],
    // list ka item: ["Israel", "IL", "+972", "ILS"]
    ["Israel", "IL", "+972", "ILS"],
    // list ka item: ["Turkey", "TR", "+90", "TRY"]
    ["Turkey", "TR", "+90", "TRY"],
    // list ka item: ["Russia", "RU", "+7", "RUB"]
    ["Russia", "RU", "+7", "RUB"],
    // list ka item: ["Greece", "GR", "+30", "EUR"]
    ["Greece", "GR", "+30", "EUR"],
    // list ka item: ["Portugal", "PT", "+351", "EUR"]
    ["Portugal", "PT", "+351", "EUR"],
    // list ka item: ["Ireland", "IE", "+353", "EUR"]
    ["Ireland", "IE", "+353", "EUR"],
    // list ka item: ["Austria", "AT", "+43", "EUR"]
    ["Austria", "AT", "+43", "EUR"],
    // list ka item: ["Belgium", "BE", "+32", "EUR"]
    ["Belgium", "BE", "+32", "EUR"],
    // list ka item: ["Sweden", "SE", "+46", "SEK"]
    ["Sweden", "SE", "+46", "SEK"],
    // list ka item: ["Norway", "NO", "+47", "NOK"]
    ["Norway", "NO", "+47", "NOK"],
    // list ka item: ["Denmark", "DK", "+45", "DKK"]
    ["Denmark", "DK", "+45", "DKK"],
    // list ka item: ["Finland", "FI", "+358", "EUR"]
    ["Finland", "FI", "+358", "EUR"],
    // list ka item: ["Poland", "PL", "+48", "PLN"]
    ["Poland", "PL", "+48", "PLN"],
    // list ka item: ["Czechia", "CZ", "+420", "CZK"]
    ["Czechia", "CZ", "+420", "CZK"],
    // list ka item: ["Hungary", "HU", "+36", "HUF"]
    ["Hungary", "HU", "+36", "HUF"],
    // list ka item: ["Hong Kong", "HK", "+852", "HKD"]
    ["Hong Kong", "HK", "+852", "HKD"],
    // list ka item: ["Taiwan", "TW", "+886", "TWD"]
    ["Taiwan", "TW", "+886", "TWD"],
    // list ka item: ["Cambodia", "KH", "+855", "KHR"]
    ["Cambodia", "KH", "+855", "KHR"],
    // list ka item: ["Myanmar", "MM", "+95", "MMK"]
    ["Myanmar", "MM", "+95", "MMK"],
// list (array) ka end
];

// export: ye dusri files me import ho sakta hai
export const countries = rows.map(
    // argument: (row) => ({ name: row[0], iso: row[1]...
    (row) => ({
        // name = row[0]
        name: row[0],
        // iso = row[1]
        iso: row[1],
        // dial = row[2]
        dial: row[2],
        // currency = row[3]
        currency: row[3],
    // object ka end
    }),
// call ka end: rows.map(...) ke arguments yahan khatam
);

// Kahan call hota hai: findCountry: dusri files me call hota hai -> frontend/components/PhoneField.js, frontend/components/RegionPicker.js; export hota hai aur frontend/components/PhoneField.js, frontend/components/RegionPicker.js me import / require hota hai
// export: ye dusri files me import ho sakta hai
export function findCountry(iso) {
    // return: countries.find( (item) => item.iso === iso, ) |... wapas bhejte hain
    return (
        // countries (upar ke call / list ka hissa)
        countries.find(
            // argument: (item) => item.iso === iso
            (item) => item.iso === iso,
        // call ka end: countries.find(...) ke arguments yahan khatam
        ) || countries[0]
    // return ke UI / value ka end
    );
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: searchCountries: dusri files me call hota hai -> frontend/components/PhoneField.js, frontend/components/RegionPicker.js; export hota hai aur frontend/components/PhoneField.js, frontend/components/RegionPicker.js me import / require hota hai
// text se match: naam, ISO, dial code ya currency
export function searchCountries(text) {
    // q naam ka variable banate hain: String(text || "") .trim() .toLowerCase()
    const q = String(text || "")
        // chain: pichle result par .trim call karte hain
        .trim()
        // chain: pichle result par .toLowerCase call karte hain
        .toLowerCase();
    // if: agar !q to neeche ka kaam hota hai
    if (!q) return countries;
    // return: countries.filter((item) => ( item.name + " " + ... wapas bhejte hain
    return countries.filter((item) =>
        // (
        (
            // item (upar ke call / list ka hissa)
            item.name +
            // value: " "
            " " +
            // item (upar ke call / list ka hissa)
            item.iso +
            // value: " "
            " " +
            // item (upar ke call / list ka hissa)
            item.dial +
            // value: " "
            " " +
            // item (upar ke call / list ka hissa)
            item.currency
        // call ka end: .toLowerCase(...) ke arguments yahan khatam
        )
            // chain: pichle result par .toLowerCase call karte hain
            .toLowerCase()
            // chain: pichle result par .includes call karte hain
            .includes(q),
    // call ka end: countries.filter(...) ke arguments yahan khatam
    );
// function ka end (yahan function band hota hai)
}
