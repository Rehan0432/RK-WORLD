// File: backend/models/Staff.js
// Kaam: Admin ke staff members (support, content, finance) ka account rakhta hai.
// Kahan call hota hai: routes/admin.js aur middleware/adminAuth.js me require hota hai.
// Export: module.exports = mongoose.model("Staff", schema).

// mongoose: MongoDB model banane ke liye.
const mongoose = require("mongoose");

// Staff ka schema.
const schema = new mongoose.Schema(
    {
        // name: staff ka naam.
        name: { type: String, required: true, trim: true },
        // email: login email.
        email: { type: String, required: true, unique: true, lowercase: true, trim: true },
        // password: hash kiya hua password.
        password: { type: String, required: true },
        // role: support (users, bookings, messages, tickets), content (website, places, rates, seo),
        // finance (bookings, revenue, coupons, export).
        role: { type: String, enum: ["support", "content", "finance"], required: true },
        // phone: staff ka number.
        phone: { type: String, default: "" },
        // photo: profile photo ka link.
        photo: { type: String, default: "" },
        // active: band kar do to login nahi hoga.
        active: { type: Boolean, default: true },
        // lastLogin: aakhri login.
        lastLogin: { type: Date, default: null },
    },
    { timestamps: true },
);

// Model export.
module.exports = mongoose.model("Staff", schema);
