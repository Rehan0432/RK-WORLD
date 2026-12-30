// File: backend/models/PackingList.js
// Kaam: User ki packing checklist (saman ki list) rakhta hai.
// Kahan call hota hai: routes/packing.js me require hota hai.
// Export: module.exports = mongoose.model("PackingList", schema).

// mongoose: MongoDB model banane ke liye.
const mongoose = require("mongoose");

// Checklist ka schema.
const schema = new mongoose.Schema(
    {
        // user: kiski list hai.
        user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
        // title: list ka naam (jaise "Goa trip").
        title: { type: String, required: true },
        // items: saman ki list (text aur done).
        items: {
            type: [{ text: String, done: { type: Boolean, default: false }, group: { type: String, default: "" } }],
            default: [],
        },
    },
    { timestamps: true },
);

// Model export.
module.exports = mongoose.model("PackingList", schema);
