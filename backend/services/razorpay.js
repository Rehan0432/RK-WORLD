// File: backend/services/razorpay.js
// Kaam: Service (helper): routes ke liye alag kaam karne wale functions ({ credentials, isConfigured, keyMode, createOrder, fetchOrder, refundPayment, verifySignature, checkKeys, }).
// Kahan call hoti hai: backend/routes/bookings.js, backend/routes/payments.js, backend/scripts/testRazorpay.js, backend/server.js
// Export: module.exports = { credentials, isConfigured, keyMode, createOrder, fetchOrder, refundPayment, verifySignature, checkKeys, }.

// require: crypto ko package "crypto" se laate hain
const crypto = require("crypto");

// Kahan call hota hai: cleanValue: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// Function cleanValue(value): ye kaam karta hai
function cleanValue(value) {
    // return: String(value || "") .replace(/^["']+|["']+$/g, ... wapas bhejte hain
    return (
        // String (upar ke call / list ka hissa)
        String(value || "")
            // pehle aage peeche ki khaali jagah hatate hain
            .trim()
            // phir aage peeche ke quotes hatate hain
            .replace(/^["']+|["']+$/g, "")
            // beech ki khaali jagah aur line-break bhi hata dete hain
            .replace(/\s+/g, "")
    // return ke UI / value ka end
    );
    // function ka end (yahan function band hota hai)
}

// Kahan call hota hai: credentials: dusri files me call hota hai -> backend/routes/bookings.js, backend/routes/payments.js, backend/server.js; export hota hai aur backend/routes/bookings.js, backend/routes/payments.js, backend/scripts/testRazorpay.js ... me import / require hota hai
// Function credentials(): ye kaam karta hai
function credentials() {
    // keyId naam ka variable banate hain: cleanValue(process.env.RAZORPAY_KEY_ID)
    const keyId = cleanValue(process.env.RAZORPAY_KEY_ID);
    // keySecret naam ka variable banate hain: cleanValue( process.env.RAZORPAY_KEY_SECRET, )
    const keySecret = cleanValue(
        // process (upar ke call / list ka hissa)
        process.env.RAZORPAY_KEY_SECRET,
        // call ka end: cleanValue(...) ke arguments yahan khatam
    );
    // return: { keyId: keyId, keySecret: keySecret } wapas bhejte hain
    return { keyId: keyId, keySecret: keySecret };
    // function ka end (yahan function band hota hai)
}

// Kahan call hota hai: isConfigured: dusri files me call hota hai -> backend/routes/bookings.js, backend/routes/payments.js; export hota hai aur backend/routes/bookings.js, backend/routes/payments.js, backend/scripts/testRazorpay.js ... me import / require hota hai
// Function isConfigured(): ye kaam karta hai
function isConfigured() {
    // c naam ka variable banate hain: credentials()
    const c = credentials();
    // return: Boolean(c.keyId && c.keySecret) wapas bhejte hain
    return Boolean(c.keyId && c.keySecret);
    // function ka end (yahan function band hota hai)
}

// Kahan call hota hai: keyMode: sirf isi file ke andar call hota hai; export hota hai aur backend/routes/bookings.js, backend/routes/payments.js, backend/scripts/testRazorpay.js ... me import / require hota hai
// Function keyMode(keyId): ye kaam karta hai
function keyMode(keyId) {
    // if: agar String(keyId).startsWith("rzp_test_") to neeche ka kaam hota hai
    if (String(keyId).startsWith("rzp_test_")) {
        // return: "test" wapas bhejte hain
        return "test";
        // if block ka end
    }
    // if: agar String(keyId).startsWith("rzp_live_") to neeche ka kaam hota hai
    if (String(keyId).startsWith("rzp_live_")) {
        // return: "live" wapas bhejte hain
        return "live";
        // if block ka end
    }
    // return: "unknown" wapas bhejte hain
    return "unknown";
    // function ka end (yahan function band hota hai)
}

// Kahan call hota hai: maskKey: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// Function maskKey(keyId): ye kaam karta hai
function maskKey(keyId) {
    // if: agar !keyId to neeche ka kaam hota hai
    if (!keyId) {
        // return: "" wapas bhejte hain
        return "";
        // if block ka end
    }
    // return: keyId.slice(0, 9) + "..." + keyId.slice(-4) wapas bhejte hain
    return keyId.slice(0, 9) + "..." + keyId.slice(-4);
    // function ka end (yahan function band hota hai)
}

// Kahan call hota hai: authHeader: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// Function authHeader(): ye kaam karta hai
function authHeader() {
    // c naam ka variable banate hain: credentials()
    const c = credentials();
    // return: "Basic " + Buffer.from(c.keyId + ":" + c.keySec... wapas bhejte hain
    return (
        // value: "Basic "
        "Basic " +
        // Buffer (upar ke call / list ka hissa)
        Buffer.from(c.keyId + ":" + c.keySecret).toString(
            // argument: "base64"
            "base64",
            // call ka end: Buffer.from().toString(...) ke arguments yahan khatam
        )
        // return ke UI / value ka end
    );
    // function ka end (yahan function band hota hai)
}

// Kahan call hota hai: friendlyError: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// Function friendlyError(status, data): ye kaam karta hai
function friendlyError(status, data) {
    // description naam ka variable banate hain: data && data.error && data.error.description ? ...
    const description =
        // data (upar ke call / list ka hissa)
        data && data.error && data.error.description
            // ternary: shart sach ho to ye value / UI
            ? // ternary: shart sach ho to ye value / UI
              // data (upar ke call / list ka hissa)
              data.error.description
            // ternary: shart galat ho to ye value / UI
            : // ternary: shart galat ho to ye value / UI
              // value: ""
              "";
    // if: agar status === 401 || /authentication failed/i.test(description) to neeche ka kaam hota hai
    if (
        // status (upar ke call / list ka hissa)
        status === 401 ||
        // hisaab / jodne ka agla hissa
        /authentication failed/i.test(description)
        // if ka end
    ) {
        // c naam ka variable banate hain: credentials()
        const c = credentials();
        // return: "Razorpay ne aapki key reject kar di (Authentic... wapas bhejte hain
        return (
            // value: "Razorpay ne aapki key reject kar di ...
            "Razorpay ne aapki key reject kar di (Authentication failed). " +
            // value: "RAZORPAY_KEY_ID ("
            "RAZORPAY_KEY_ID (" +
            // maskKey (upar ke call / list ka hissa)
            maskKey(c.keyId) +
            // value: ") aur RAZORPAY_KEY_SECRET ek hi jodi...
            ") aur RAZORPAY_KEY_SECRET ek hi jodi ke aur ek hi mode (test ya live) ke hone chahiye. " +
            // value: "Dashboard me nayi key Generate karke...
            "Dashboard me nayi key Generate karke dono dobara backend/.env me daalo aur backend restart karo."
            // return ke UI / value ka end
        );
        // if block ka end
    }
    // return: description || "Razorpay ne request accept nahi... wapas bhejte hain
    return description || "Razorpay ne request accept nahi ki.";
    // function ka end (yahan function band hota hai)
}

// Kahan call hota hai: callRazorpay: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// Function callRazorpay(method, path, body): async/await use karta hai, isliye jawab aane tak ruk jata hai
async function callRazorpay(method, path, body) {
    // options naam ka object (key: value ka data) banate hain
    const options = {
        // method = method
        method: method,
        // headers: andar ka object shuru
        headers: {
            // Authorization = authHeader()
            Authorization: authHeader(),
            // Content-Type = "application/json"
            "Content-Type": "application/json",
            // object ka end
        },
        // object ka end
    };
    // if: agar body to neeche ka kaam hota hai
    if (body) {
        // options.body me nayi value rakhte hain
        options.body = JSON.stringify(body);
        // if block ka end
    }
    // fetch: server (API) ko request bhejte hain (async/await: jawab aane tak ruk kar response me rakhte hain)
    let response;
    // try: internet / Razorpay tak na pahunch paye to saaf message
    try {
        // fetch: Razorpay ko request bhejte hain
        response = await fetch(
            // value: "https://api.razorpay.com/v1"
            "https://api.razorpay.com/v1" + path,
            // argument: options
            options,
        // call ka end: fetch(...) ke arguments yahan khatam
        );
        // catch: network error
    } catch (error) {
        // naya error: internet ya firewall ki dikkat
        const netError = new Error(
            // argument: "Razorpay server tak connection nahi ...
            "Razorpay server tak connection nahi ho paya. Internet / firewall / VPN check karo.",
        // new object banane ke arguments ka end
        );
        // status 503
        netError.status = 503;
        // throw: error upar bhejte hain
        throw netError;
        // catch ka end
    }
    // data naam ka object (key: value ka data) banate hain
    let data = {};
    // try: yahan error aa sakta hai, isliye try me chalate hain
    try {
        // json: data ko JSON ki tarah bhejte / padhte hain. async/await: jawab aane tak ruk kar data me rakhte hain
        data = await response.json();
        // catch: try me error aaye to yahan aata hai
    } catch (error) {
        // data me nayi value rakhte hain
        data = {};
        // catch block ka end
    }
    // if: agar !response.ok to neeche ka kaam hota hai
    if (!response.ok) {
        // err ke liye naya Error object banate hain
        const err = new Error(
            // friendlyError (upar ke call / list ka hissa)
            friendlyError(response.status, data),
            // new object banane ke arguments ka end
        );
        // err.status me nayi value rakhte hain
        err.status = response.status;
        // throw: error uthate hain, jo catch me pakda jata hai
        throw err;
        // if block ka end
    }
    // return: data wapas bhejte hain
    return data;
    // function ka end (yahan function band hota hai)
}

// Kahan call hota hai: createOrder: dusri files me call hota hai -> backend/routes/bookings.js, backend/routes/payments.js; export hota hai aur backend/routes/bookings.js, backend/routes/payments.js, backend/scripts/testRazorpay.js ... me import / require hota hai
// Function createOrder(amountInRupees, receipt, notes): async/await use karta hai, isliye jawab aane tak ruk jata hai
async function createOrder(amountInRupees, receipt, notes) {
    // return: callRazorpay("POST", "/orders", { amount: Math.... wapas bhejte hain
    return callRazorpay("POST", "/orders", {
        // amount = Math.round(amountInRupees * 100)
        amount: Math.round(amountInRupees * 100),
        // currency = "INR"
        currency: "INR",
        // receipt = String(receipt).slice(0, 40)
        receipt: String(receipt).slice(0, 40),
        // notes = notes || {}
        notes: notes || {},
        // object ka end
    });
    // function ka end (yahan function band hota hai)
}

// Kahan call hota hai: fetchOrder: dusri files me call hota hai -> backend/routes/bookings.js, backend/routes/payments.js; export hota hai aur backend/routes/bookings.js, backend/routes/payments.js, backend/scripts/testRazorpay.js ... me import / require hota hai
// Function fetchOrder(orderId): async/await use karta hai, isliye jawab aane tak ruk jata hai
async function fetchOrder(orderId) {
    // return: callRazorpay( "GET", "/orders/" + encodeURIComp... wapas bhejte hain
    return callRazorpay(
        // argument: "GET"
        "GET",
        // value: "/orders/"
        "/orders/" + encodeURIComponent(orderId),
        // call ka end: callRazorpay(...) ke arguments yahan khatam
    );
    // function ka end (yahan function band hota hai)
}

// Kahan call hota hai: refundPayment: dusri files me call hota hai -> backend/routes/bookings.js; export hota hai aur backend/routes/bookings.js, backend/routes/payments.js, backend/scripts/testRazorpay.js ... me import / require hota hai
// Function refundPayment(paymentId, amountInRupees): async/await use karta hai, isliye jawab aane tak ruk jata hai
async function refundPayment(paymentId, amountInRupees) {
    // return: callRazorpay( "POST", "/payments/" + encodeURIC... wapas bhejte hain
    return callRazorpay(
        // argument: "POST"
        "POST",
        // value: "/payments/"
        "/payments/" +
            // encodeURIComponent (upar ke call / list ka hissa)
            encodeURIComponent(paymentId) +
            // value: "/refund"
            "/refund",
        // argument: { amount: Math.round(amountInRupees *...
        {
            // amount = Math.round(amountInRupees * 100)
            amount: Math.round(amountInRupees * 100),
            // object ka end
        },
        // call ka end: callRazorpay(...) ke arguments yahan khatam
    );
    // function ka end (yahan function band hota hai)
}

// Kahan call hota hai: verifySignature: dusri files me call hota hai -> backend/routes/bookings.js, backend/routes/payments.js; export hota hai aur backend/routes/bookings.js, backend/routes/payments.js, backend/scripts/testRazorpay.js ... me import / require hota hai
// Function verifySignature(orderId, paymentId, signature): ye kaam karta hai
function verifySignature(orderId, paymentId, signature) {
    // c naam ka variable banate hain: credentials()
    const c = credentials();
    // expected naam ka variable banate hain: crypto .createHmac("sha256", c.keySecret) .upda...
    const expected = crypto
        // chain: pichle result par .createHmac call karte hain
        .createHmac("sha256", c.keySecret)
        // chain: pichle result par .update call karte hain
        .update(orderId + "|" + paymentId)
        // chain: pichle result par .digest call karte hain
        .digest("hex");
    // a naam ka variable banate hain: Buffer.from(expected)
    const a = Buffer.from(expected);
    // b naam ka variable banate hain: Buffer.from(String(signature || ""))
    const b = Buffer.from(String(signature || ""));
    // if: agar a.length !== b.length to neeche ka kaam hota hai
    if (a.length !== b.length) {
        // return: false wapas bhejte hain
        return false;
        // if block ka end
    }
    // return: crypto.timingSafeEqual(a, b) wapas bhejte hain
    return crypto.timingSafeEqual(a, b);
    // function ka end (yahan function band hota hai)
}

// Kahan call hota hai: checkKeys: dusri files me call hota hai -> backend/routes/payments.js, backend/scripts/testRazorpay.js, backend/server.js; export hota hai aur backend/routes/bookings.js, backend/routes/payments.js, backend/scripts/testRazorpay.js ... me import / require hota hai
// Function checkKeys(): async/await use karta hai, isliye jawab aane tak ruk jata hai
async function checkKeys() {
    // c naam ka variable banate hain: credentials()
    const c = credentials();
    // if: agar !c.keyId || !c.keySecret to neeche ka kaam hota hai
    if (!c.keyId || !c.keySecret) {
        // return: { configured: false, ok: false, message: "RAZOR... wapas bhejte hain
        return {
            // configured = false
            configured: false,
            // ok = false
            ok: false,
            // message = "RAZORPAY_KEY_ID ya RAZORPAY_KEY_SECR...
            message:
                // value: "RAZORPAY_KEY_ID ya RAZORPAY_KEY_SECR...
                "RAZORPAY_KEY_ID ya RAZORPAY_KEY_SECRET backend/.env me khali hai.",
            // object ka end
        };
        // if block ka end
    }
    // info naam ka object (key: value ka data) banate hain
    const info = {
        // configured = true
        configured: true,
        // mode = keyMode(c.keyId)
        mode: keyMode(c.keyId),
        // keyId = maskKey(c.keyId)
        keyId: maskKey(c.keyId),
        // secretLength = c.keySecret.length
        secretLength: c.keySecret.length,
        // object ka end
    };
    // try: yahan error aa sakta hai, isliye try me chalate hain
    try {
        // async/await: callRazorpay ka kaam khatam hone tak ruk jate hain
        await callRazorpay("GET", "/orders?count=1");
        // info.ok me nayi value rakhte hain
        info.ok = true;
        // info.message me nayi value rakhte hain
        info.message =
            // value: "Razorpay keys sahi hain ("
            "Razorpay keys sahi hain (" + info.mode + " mode).";
        // catch: try me error aaye to yahan aata hai
    } catch (error) {
        // info.ok me nayi value rakhte hain
        info.ok = false;
        // info.message me nayi value rakhte hain
        info.message = error.message;
        // if: agar info.mode === "unknown" to neeche ka kaam hota hai
        if (info.mode === "unknown") {
            // info.message me nayi value rakhte hain
            info.message +=
                // value: " Key ID rzp_test_ ya rzp_live_ se sh...
                " Key ID rzp_test_ ya rzp_live_ se shuru honi chahiye.";
            // if block ka end
        }
        // if: agar info.secretLength !== 24 to neeche ka kaam hota hai
        if (info.secretLength !== 24) {
            // info.message me nayi value rakhte hain
            info.message +=
                // value: " Key Secret ki lambai "
                " Key Secret ki lambai " +
                // info (upar ke call / list ka hissa)
                info.secretLength +
                // value: " hai, normally 24 hoti hai, shayad c...
                " hai, normally 24 hoti hai, shayad copy adhura hua.";
            // if block ka end
        }
        // catch block ka end
    }
    // return: info wapas bhejte hain
    return info;
    // function ka end (yahan function band hota hai)
}

// module.exports: ye export hoti hai, dusri files isse require karti hain
// fetchRefund: refund ka status Razorpay se laata hai.
// Kahan call hota hai: routes/bookings.js (refund-status) aur routes/admin.js me.
async function fetchRefund(refundId) {
    // GET /refunds/:id
    return callRazorpay("GET", "/refunds/" + encodeURIComponent(refundId));
}

module.exports = {
    fetchRefund,
    // credentials = credentials
    credentials,
    // isConfigured = isConfigured
    isConfigured,
    // keyMode = keyMode
    keyMode,
    // createOrder = createOrder
    createOrder,
    // fetchOrder = fetchOrder
    fetchOrder,
    // refundPayment = refundPayment
    refundPayment,
    // verifySignature = verifySignature
    verifySignature,
    // checkKeys = checkKeys
    checkKeys,
    // object ka end
};
