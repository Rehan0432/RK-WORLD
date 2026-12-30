// File: backend/services/rates.js
// Kaam: Cab/bus/train ka per km rate dena (DB ki Setting se, na mile to default) aur distance se approx price nikalna.
// Kahan call hoti hai: routes/route.js (getRates, priceFor) aur routes/admin.js (getRates, defaultRates) me require hoti hai.
// Export: getRates, priceFor, defaultRates (module.exports se). Inhe routes/route.js aur routes/admin.js use karte hain.

// Setting model: models/Setting.js se aata hai, DB se saved rates padhne ke kaam aata hai
const Setting = require("../models/Setting");

// Default rate (Rs per km). Admin panel se badal sakte hain.
const defaultRates = {
    // cab mini ka rate
    cabMini: 12,
    // cab sedan ka rate
    cabSedan: 16,
    // cab suv ka rate
    cabSuv: 22,
    // bus ka rate
    bus: 2.5,
    // train ka rate
    train: 1.5,
// object ka end
};

// Kahan call hota hai: getRates: dusri files me call hota hai -> backend/routes/admin.js, backend/routes/route.js, backend/services/fare.js; export hota hai aur backend/routes/admin.js, backend/routes/route.js, backend/services/fare.js me import / require hota hai
// getRates function: saved rates (agar hain) aur default rates mila kar deta hai
async function getRates() {
    // async/await: DB se key "rates" wali setting dhundo
    const saved = await Setting.findOne({ key: "rates" });

    // if: agar DB me saved rates nahi hain
    if (!saved) {
        // sirf default rates ki copy return karo
        return { ...defaultRates };
    // if block ka end
    }

    // default ke upar saved rates laga kar return karo
    return { ...defaultRates, ...saved.value };
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: priceFor: dusri files me call hota hai -> backend/routes/route.js, backend/services/fare.js; export hota hai aur backend/routes/admin.js, backend/routes/route.js, backend/services/fare.js me import / require hota hai
// Distance se approx price (10 ke gunak me)
// priceFor function: distance aur rate se price nikal kar 10 ke nazdik round karta hai
function priceFor(distanceKm, rate) {
    // distance * rate ko 10 se bhaag do, round karo, phir 10 se guna karo
    return Math.round((distanceKm * rate) / 10) * 10;
// function ka end (yahan function band hota hai)
}

// Ye export hoti hai, ab ise routes/route.js aur routes/admin.js me require kiya jata hai
module.exports = { getRates, priceFor, defaultRates };
