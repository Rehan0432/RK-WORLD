// File: backend/routes/currency.js
// Kaam: Currency converter: live rates (free open.er-api.com) laata hai, 1 ghante tak yaad rakhta hai.
// Kahan call hota hai: server.js me app.use("/api/currency", ...).
// Export: module.exports = router.

// express.
const express = require("express");

// Router.
const router = express.Router();

// Rates ka cache (base=USD).
let cache = { at: 0, rates: null, live: false };

// Agar internet se rates na mile to ye lagbhag wale rates (sirf backup).
const FALLBACK = { USD: 1, INR: 83.5, EUR: 0.92, GBP: 0.79, AED: 3.67, SGD: 1.35, THB: 35.5, JPY: 150, AUD: 1.52, CAD: 1.36, CHF: 0.88, CNY: 7.2, MYR: 4.7, IDR: 15700, NPR: 133.6, LKR: 300, BDT: 110, SAR: 3.75, QAR: 3.64, NZD: 1.64, ZAR: 18.5, TRY: 32, KRW: 1330, VND: 24500, MVR: 15.4 };

// loadRates: cache ya internet se rates laata hai.
async function loadRates() {
    // Cache 1 ghante se naya ho to wahi do.
    if (cache.rates && Date.now() - cache.at < 60 * 60 * 1000) {
        return cache;
    }
    // try: internet na ho sakta hai.
    try {
        // Free API (key nahi chahiye).
        const response = await fetch("https://open.er-api.com/v6/latest/USD");
        // JSON.
        const data = await response.json();
        // Sahi data hai to cache karo.
        if (data && data.result === "success" && data.rates) {
            cache = { at: Date.now(), rates: data.rates, live: true };
            return cache;
        }
    } catch (error) {
        // Fail hua to fallback.
    }
    // Fallback.
    cache = { at: Date.now(), rates: FALLBACK, live: false };
    return cache;
}

// GET /api/currency/rates: sab currencies ke rates (USD base).
router.get("/rates", async (req, res) => {
    // Rates lao.
    const got = await loadRates();
    // Jawab.
    res.json({ base: "USD", rates: got.rates, live: got.live, updatedAt: new Date(got.at).toISOString() });
});

// GET /api/currency/convert?from=INR&to=USD&amount=1000
router.get("/convert", async (req, res) => {
    // Inputs.
    const from = String(req.query.from || "INR").toUpperCase();
    const to = String(req.query.to || "USD").toUpperCase();
    const amount = Number(req.query.amount || 1);
    // Rates lao.
    const got = await loadRates();
    // Dono currency milni chahiye.
    if (!got.rates[from] || !got.rates[to] || !Number.isFinite(amount)) {
        res.status(400).json({ message: "Currency ya amount galat hai." });
        return;
    }
    // Convert: amount / from * to.
    const result = (amount / got.rates[from]) * got.rates[to];
    // Jawab.
    res.json({ from: from, to: to, amount: amount, result: Math.round(result * 100) / 100, rate: got.rates[to] / got.rates[from], live: got.live });
});

// Export.
module.exports = router;
