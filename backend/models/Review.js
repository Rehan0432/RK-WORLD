// File: backend/models/Review.js
// Kaam: Booking ke baad user ka review aur rating rakhta hai.
// Kahan call hota hai: routes/reviews.js, routes/public.js aur routes/admin.js me require hota hai.
// Export: module.exports = mongoose.model("Review", schema).

// mongoose: MongoDB model banane ke liye.
const mongoose = require("mongoose");

// Review ka schema.
const schema = new mongoose.Schema(
    {
        // user: kisne review diya.
        user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
        // booking: kis booking ka review hai (ek booking ka ek hi review).
        booking: { type: mongoose.Schema.Types.ObjectId, ref: "Booking", required: true, unique: true },
        // name: review me dikhne wala naam.
        name: { type: String, default: "" },
        // kind: flight, hotel, bus ...
        kind: { type: String, default: "" },
        // place: route ya hotel ka naam.
        place: { type: String, default: "" },
        // rating: 1 se 5 star.
        rating: { type: Number, min: 1, max: 5, required: true },
        // text: user ne kya likha.
        text: { type: String, default: "" },
        // visible: admin chhupa sakta hai.
        visible: { type: Boolean, default: true },
    },
    { timestamps: true },
);

// Model export.
module.exports = mongoose.model("Review", schema);
