// File: backend/routes/alerts.js
// Kaam: Price alert: user route aur target daam deta hai, daam kam hone par email + bell aata hai.
// Kahan call hota hai: server.js me app.use("/api/alerts", ...).
// Export: module.exports = router.

// express, model, login, fare.
const express = require("express");
const PriceAlert = require("../models/PriceAlert");
const { protect } = require("../middleware/auth");
const { estimateFare } = require("../services/fare");

// Router.
const router = express.Router();

// GET /api/alerts: mere alerts.
router.get("/", protect, async (req, res) => {
    // try: database error aa sakta hai.
    try {
        // Latest pehle.
        const items = await PriceAlert.find({ user: req.user._id }).sort({ createdAt: -1 }).limit(50);
        // Jawab.
        res.json({ items: items });
    } catch (error) {
        // Error.
        res.status(500).json({ message: "Alerts load nahi ho paye." });
    }
});

// POST /api/alerts: naya alert (max 10 active).
router.post("/", protect, async (req, res) => {
    // try: fare ya database me error aa sakta hai.
    try {
        // Route aur target daam.
        const from = String(req.body.from || "").trim().slice(0, 80);
        const to = String(req.body.to || "").trim().slice(0, 80);
        const target = Math.round(Number(req.body.targetPrice));
        // Zaruri fields.
        if (!from || !to || !(target > 0)) {
            res.status(400).json({ message: "From, To aur target price bharo." });
            return;
        }
        // countDocuments: active alerts ginti.
        if ((await PriceAlert.countDocuments({ user: req.user._id, active: true })) >= 10) {
            res.status(400).json({ message: "Ek saath 10 se zyada active alerts nahi ho sakte." });
            return;
        }
        // Abhi ka estimate (1 traveller).
        const classType = String(req.body.classType || "economy").slice(0, 20);
        const fare = await estimateFare({ kind: "flight", from: from, to: to, travellers: 1, classType: classType });
        // Model.create: alert save.
        const alert = await PriceAlert.create({ user: req.user._id, from: from, to: to, date: String(req.body.date || "").slice(0, 10), classType: classType, targetPrice: target, lastPrice: fare.total });
        // Jawab.
        res.status(201).json({ alert: alert, currentPrice: fare.total, message: "Alert set ho gaya. Daam Rs " + target + " ya kam hote hi batayenge." });
    } catch (error) {
        // Error.
        res.status(error.status || 500).json({ message: error.status ? error.message : "Alert set nahi ho paya." });
    }
});

// DELETE /api/alerts/:id: alert hatao.
router.delete("/:id", protect, async (req, res) => {
    // try: id galat ho sakti hai.
    try {
        // Sirf apna.
        await PriceAlert.deleteOne({ _id: req.params.id, user: req.user._id });
        // Jawab.
        res.json({ message: "Alert hata diya." });
    } catch (error) {
        // Error.
        res.status(400).json({ message: "Alert hata nahi paya." });
    }
});

// Export.
module.exports = router;
