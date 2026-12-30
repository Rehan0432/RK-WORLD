// File: backend/routes/reviews.js
// Kaam: Booking ke baad user se review aur rating leta hai.
// Kahan call hota hai: server.js me app.use("/api/reviews", ...).
// Export: module.exports = router.

// express, models, login check.
const express = require("express");
const mongoose = require("mongoose");
const Review = require("../models/Review");
const Booking = require("../models/Booking");
const { protect } = require("../middleware/auth");
const { routeText } = require("../services/ticket");

// Router.
const router = express.Router();

// POST /api/reviews: ek booking ka ek review (rating 1-5 aur text).
router.post("/", protect, async (req, res) => {
    // try: database error aa sakta hai.
    try {
        // Booking id sahi hai ya nahi.
        if (!mongoose.isValidObjectId(req.body.bookingId)) {
            res.status(400).json({ message: "Booking chuno." });
            return;
        }
        // Apni booking lao.
        const booking = await Booking.findOne({ _id: req.body.bookingId, user: req.user._id });
        // Nahi mili ya confirm nahi hui.
        if (!booking || booking.status !== "confirmed") {
            res.status(400).json({ message: "Review sirf apni confirmed booking par de sakte ho." });
            return;
        }
        // Rating 1 se 5.
        const rating = Math.round(Number(req.body.rating));
        // Galat rating.
        if (!(rating >= 1 && rating <= 5)) {
            res.status(400).json({ message: "1 se 5 star rating do." });
            return;
        }
        // Pehle se review hai to rok do.
        if (await Review.findOne({ booking: booking._id })) {
            res.status(409).json({ message: "Is booking ka review pehle de chuke ho." });
            return;
        }
        // Model.create: review save.
        const review = await Review.create({
            user: req.user._id,
            booking: booking._id,
            name: req.user.name,
            kind: booking.kind,
            place: routeText(booking),
            rating: rating,
            text: String(req.body.text || "").trim().slice(0, 600),
        });
        // Booking par reviewed mark.
        await Booking.updateOne({ _id: booking._id }, { $set: { reviewed: true } });
        // Jawab.
        res.status(201).json({ review: review, message: "Review dene ka shukriya!" });
    } catch (error) {
        // Error.
        res.status(500).json({ message: "Review save nahi ho paya." });
    }
});

// GET /api/reviews/mine: mere diye hue reviews.
router.get("/mine", protect, async (req, res) => {
    // try: database error aa sakta hai.
    try {
        // Apne reviews.
        const items = await Review.find({ user: req.user._id }).sort({ createdAt: -1 }).limit(50);
        // Jawab.
        res.json({ items: items });
    } catch (error) {
        // Error.
        res.status(500).json({ message: "Reviews load nahi ho paye." });
    }
});

// Export.
module.exports = router;
