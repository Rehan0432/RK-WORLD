// File: backend/routes/offers.js
// Kaam: Website par coupons dikhana (admin ke banaye) aur coupon code check karna.
// Kahan call hota hai: server.js me app.use("/api/offers", ...).
// Export: module.exports = router.

// express, model, helpers.
const express = require("express");
const Coupon = require("../models/Coupon");
const { checkCoupon, couponPublic } = require("../services/coupon");
const { optionalUser } = require("../middleware/auth");

// Router.
const router = express.Router();

// GET /api/offers: active aur showOnSite coupons.
router.get("/", async (req, res) => {
    // try: database error aa sakta hai.
    try {
        // Active, expire nahi hue, aur limit baki.
        const list = await Coupon.find({ active: true, showOnSite: true, $or: [{ expiresAt: null }, { expiresAt: { $gt: new Date() } }] }).sort({ createdAt: -1 }).limit(50);
        // Limit poori hue coupons hatao.
        const live = list.filter((c) => !(c.usageLimit > 0 && c.usedCount >= c.usageLimit));
        // Jawab.
        res.json({ offers: live.map(couponPublic) });
    } catch (error) {
        // Error par khaali list.
        res.json({ offers: [] });
    }
});

// POST /api/offers/check: code sahi hai ya nahi (amount do to discount bhi batata hai).
router.post("/check", optionalUser, async (req, res) => {
    // try: coupon galat ho to error aayega.
    try {
        // service ko kind me badlo.
        const map = { flight: "flight", bus: "bus", train: "train", rental: "car", car: "car", hotel: "hotel" };
        const kind = map[String(req.body.service || "")] || "";
        // Check.
        const result = await checkCoupon(req.body.code, kind, Number(req.body.amount) || 0, req.user ? req.user._id : "");
        // Jawab.
        res.json({ valid: true, coupon: couponPublic(result.coupon), discount: result.discount });
    } catch (error) {
        // Galat coupon.
        res.status(error.status || 500).json({ valid: false, message: error.status ? error.message : "Coupon check nahi ho paya." });
    }
});

// Export.
module.exports = router;
