// File: frontend/lib/serp.js
// Kaam: Helper functions (serpGet, inr, currencyFormat, minutesToText, resolveCode, today): kai jagah kaam aate hain.
// Kahan call hoti hai: frontend/components/vx/Autocomplete.js, frontend/components/vx/DealsStrip.js, frontend/components/vx/DestinationImage.js, frontend/components/vx/HomeSearch.js, frontend/components/vx/panels/DealsPanel.js, frontend/components/vx/panels/FlightsPanel.js aur 2 files
// Export: named exports: serpGet, inr, currencyFormat, minutesToText, resolveCode, today.

// Frontend se backend ke SerpApi routes call karne ka helper.
// SerpApi key yahan kabhi nahi aati, wo sirf backend/.env me rehti hai.

// API naam ka variable banate hain: process.env.NEXT_PUBLIC_API_URL || "http://loca...
const API =
    // process (upar ke call / list ka hissa)
    process.env.NEXT_PUBLIC_API_URL ||
    // value: "http://localhost:5000"
    "http://localhost:5000";

// Kahan call hota hai: serpGet: dusri files me call hota hai -> frontend/components/vx/Autocomplete.js, frontend/components/vx/DealsStrip.js, frontend/components/vx/DestinationImage.js, frontend/components/vx/ui.js; export hota hai aur frontend/components/vx/Autocomplete.js, frontend/components/vx/DealsStrip.js, frontend/components/vx/DestinationImage.js ... me import / require hota hai
// export: ye dusri files me import ho sakta hai
export async function serpGet(
    // parameter: path
    path,
    // parameter: params
    params,
// function ka end
) {
    // query ke liye naya URLSearchParams object banate hain
    const query = new URLSearchParams();
    // Object.keys().forEach ko call karte hain
    Object.keys(params || {}).forEach(
        // argument: (key) => { const value = params[key];...
        (key) => {
            // value naam ka variable banate hain: params[key]
            const value = params[key];
            // if: agar value !== undefined && value !== null && value !== "" to neeche ka kaam hota hai
            if (
                // value (upar ke call / list ka hissa)
                value !== undefined &&
                // value (upar ke call / list ka hissa)
                value !== null &&
                // value (upar ke call / list ka hissa)
                value !== ""
            // if ka end
            )
                // query.set ko call karte hain
                query.set(key, value);
        // function ka end (yahan function band hota hai)
        },
    // call ka end: Object.keys().forEach(...) ke arguments yahan khatam
    );

    // response naam ka variable banate hain
    let response;
    // try: yahan error aa sakta hai, isliye try me chalate hain
    try {
        // fetch: server (API) ko request bhejte hain. async/await: jawab aane tak ruk kar response me rakhte hain
        response = await fetch(
            // API (upar ke call / list ka hissa)
            API +
                // value: "/api/serp/"
                "/api/serp/" +
                // path (upar ke call / list ka hissa)
                path +
                // argument: API + "/api/serp/" + path + (query.to...
                (query.toString()
                    // ternary: shart sach ho to ye value / UI
                    ? "?" +
                      // query (upar ke call / list ka hissa)
                      query.toString()
                    // ternary: shart galat ho to ye value / UI
                    : ""),
        // call ka end: fetch(...) ke arguments yahan khatam
        );
    // catch: try me error aaye to yahan aata hai
    } catch (networkError) {
        // error ke liye naya Error object banate hain
        const error = new Error(
            // argument: "Cannot reach the server. Check that ...
            "Cannot reach the server. Check that the backend is running.",
        // new object banane ke arguments ka end
        );
        // error.notConfigured me nayi value rakhte hain
        error.notConfigured = false;
        // throw: error uthate hain, jo catch me pakda jata hai
        throw error;
    // catch block ka end
    }

    // data naam ka variable banate hain: null
    let data = null;
    // try: yahan error aa sakta hai, isliye try me chalate hain
    try {
        // json: data ko JSON ki tarah bhejte / padhte hain. async/await: jawab aane tak ruk kar data me rakhte hain
        data = await response.json();
    // catch: try me error aaye to yahan aata hai
    } catch (parseError) {
        // data me nayi value rakhte hain
        data = null;
    // catch block ka end
    }

    // if: agar !response.ok || !data to neeche ka kaam hota hai
    if (!response.ok || !data) {
        // error ke liye naya Error object banate hain
        const error = new Error(
            // argument: (data && data.message) || "Something ...
            (data && data.message) ||
                // value: "Something went wrong. Please try aga...
                "Something went wrong. Please try again.",
        // new object banane ke arguments ka end
        );
        // error.notConfigured me nayi value rakhte hain
        error.notConfigured = Boolean(
            // data (upar ke call / list ka hissa)
            data &&
            // data (upar ke call / list ka hissa)
            data.configured === false,
        // call ka end: Boolean(...) ke arguments yahan khatam
        );
        // throw: error uthate hain, jo catch me pakda jata hai
        throw error;
    // if block ka end
    }

    // return: data wapas bhejte hain
    return data;
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: inr: dusri files me call hota hai -> frontend/components/vx/panels/FlightsPanel.js; export hota hai aur frontend/components/vx/Autocomplete.js, frontend/components/vx/DealsStrip.js, frontend/components/vx/DestinationImage.js ... me import / require hota hai
// export: ye dusri files me import ho sakta hai
export function inr(value) {
    // number naam ka variable banate hain: Number(value)
    const number = Number(value);
    // if: agar !Number.isFinite(number) to neeche ka kaam hota hai
    if (!Number.isFinite(number))
        // return: value || "" wapas bhejte hain
        return value || "";
    // try: yahan error aa sakta hai, isliye try me chalate hain
    try {
        // return: new Intl.NumberFormat( "en-IN", { style: "curre... wapas bhejte hain
        return new Intl.NumberFormat(
            // argument: "en-IN"
            "en-IN",
            // argument: { style: "currency", currency: "INR",...
            {
                // style = "currency"
                style: "currency",
                // currency = "INR"
                currency: "INR",
                // maximumFractionDigits = 0
                maximumFractionDigits: 0,
            // object ka end
            },
        // new object banane ke arguments ka end
        ).format(number);
    // catch: try me error aaye to yahan aata hai
    } catch (formatError) {
        // return: "₹" + number wapas bhejte hain
        return "₹" + number;
    // catch block ka end
    }
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: currencyFormat: dusri files me call hota hai -> frontend/components/vx/DealsStrip.js, frontend/components/vx/panels/DealsPanel.js; export hota hai aur frontend/components/vx/Autocomplete.js, frontend/components/vx/DealsStrip.js, frontend/components/vx/DestinationImage.js ... me import / require hota hai
// export: ye dusri files me import ho sakta hai
export function currencyFormat(
    // parameter: value
    value,
    // parameter: currency
    currency,
// function ka end
) {
    // number naam ka variable banate hain: Number(value)
    const number = Number(value);
    // if: agar !Number.isFinite(number) to neeche ka kaam hota hai
    if (!Number.isFinite(number))
        // return: value || "" wapas bhejte hain
        return value || "";
    // try: yahan error aa sakta hai, isliye try me chalate hain
    try {
        // return: new Intl.NumberFormat( "en-IN", { style: "curre... wapas bhejte hain
        return new Intl.NumberFormat(
            // argument: "en-IN"
            "en-IN",
            // argument: { style: "currency", currency: curren...
            {
                // style = "currency"
                style: "currency",
                // currency = currency || "INR"
                currency:
                    // currency (upar ke call / list ka hissa)
                    currency || "INR",
                // maximumFractionDigits = 0
                maximumFractionDigits: 0,
            // object ka end
            },
        // new object banane ke arguments ka end
        ).format(number);
    // catch: try me error aaye to yahan aata hai
    } catch (formatError) {
        // return: String(number) wapas bhejte hain
        return String(number);
    // catch block ka end
    }
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: minutesToText: dusri files me call hota hai -> frontend/components/vx/panels/FlightsPanel.js; export hota hai aur frontend/components/vx/Autocomplete.js, frontend/components/vx/DealsStrip.js, frontend/components/vx/DestinationImage.js ... me import / require hota hai
// export: ye dusri files me import ho sakta hai
export function minutesToText(minutes) {
    // total naam ka variable banate hain: Number(minutes)
    const total = Number(minutes);
    // if: agar !total to neeche ka kaam hota hai
    if (!total) return "";
    // h naam ka variable banate hain: Math.floor(total / 60)
    const h = Math.floor(total / 60);
    // m naam ka variable banate hain: total % 60
    const m = total % 60;
    // return: (h ? h + "h " : "") + (m ? m + "m" : "") wapas bhejte hain
    return (
        // (h ? h + "h " : "") +
        (h ? h + "h " : "") +
        // (m ? m + "m" : "")
        (m ? m + "m" : "")
    // return ke UI / value ka end
    );
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: resolveCode: dusri files me call hota hai -> frontend/components/vx/HomeSearch.js, frontend/components/vx/panels/DealsPanel.js, frontend/components/vx/panels/FlightsPanel.js; export hota hai aur frontend/components/vx/Autocomplete.js, frontend/components/vx/DealsStrip.js, frontend/components/vx/DestinationImage.js ... me import / require hota hai
// "Delhi (DEL)" ya "del" se 3-letter code nikalta hai
export function resolveCode(
    // parameter: text
    text,
    // parameter: pickedCode
    pickedCode,
// function ka end
) {
    // if: agar pickedCode to neeche ka kaam hota hai
    if (pickedCode) return pickedCode;
    // value naam ka variable banate hain: String( text || "", ).trim()
    const value = String(
        // text (upar ke call / list ka hissa)
        text || "",
    // call ka end: String(...) ke arguments yahan khatam
    ).trim();
    // inBrackets naam ka variable banate hain: value.match( /\(([A-Za-z]{3})\)/, )
    const inBrackets = value.match(
        // hisaab / jodne ka agla hissa
        /\(([A-Za-z]{3})\)/,
    // call ka end: value.match(...) ke arguments yahan khatam
    );
    // if: agar inBrackets to neeche ka kaam hota hai
    if (inBrackets)
        // return: inBrackets[1].toUpperCase() wapas bhejte hain
        return inBrackets[1].toUpperCase();
    // if: agar /^[A-Za-z]{3}$/.test(value) to neeche ka kaam hota hai
    if (/^[A-Za-z]{3}$/.test(value))
        // return: value.toUpperCase() wapas bhejte hain
        return value.toUpperCase();
    // return: "" wapas bhejte hain
    return "";
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: today: dusri files me call hota hai -> frontend/components/vx/HomeSearch.js, frontend/components/vx/panels/FlightsPanel.js, frontend/components/vx/panels/HotelsPanel.js; export hota hai aur frontend/components/vx/Autocomplete.js, frontend/components/vx/DealsStrip.js, frontend/components/vx/DestinationImage.js ... me import / require hota hai
// export: ye dusri files me import ho sakta hai
export function today(offsetDays) {
    // date ke liye naya Date object banate hain
    const date = new Date();
    // date.setDate ko call karte hain
    date.setDate(
        // date (upar ke call / list ka hissa)
        date.getDate() +
            // argument: date.getDate() + (offsetDays || 0)
            (offsetDays || 0),
    // call ka end: date.setDate(...) ke arguments yahan khatam
    );
    // month naam ka variable banate hain: String( date.getMonth() + 1, ).padStart(2, "0")
    const month = String(
        // date (upar ke call / list ka hissa)
        date.getMonth() + 1,
    // call ka end: String(...) ke arguments yahan khatam
    ).padStart(2, "0");
    // day naam ka variable banate hain: String( date.getDate(), ).padStart(2, "0")
    const day = String(
        // date (upar ke call / list ka hissa)
        date.getDate(),
    // call ka end: String(...) ke arguments yahan khatam
    ).padStart(2, "0");
    // return: date.getFullYear() + "-" + month + "-" + day wapas bhejte hain
    return (
        // date (upar ke call / list ka hissa)
        date.getFullYear() +
        // value: "-"
        "-" +
        // month (upar ke call / list ka hissa)
        month +
        // value: "-"
        "-" +
        // day (upar ke call / list ka hissa)
        day
    // return ke UI / value ka end
    );
// function ka end (yahan function band hota hai)
}
