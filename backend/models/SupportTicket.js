// File: backend/models/SupportTicket.js
// Kaam: Support ticket aur user-admin ke beech ki baatcheet (replies) rakhta hai.
// Kahan call hota hai: routes/support.js, routes/safety.js aur routes/admin.js me require hota hai.
// Export: module.exports = mongoose.model("SupportTicket", schema).

// mongoose: MongoDB model banane ke liye.
const mongoose = require("mongoose");

// Ticket ka schema.
const schema = new mongoose.Schema(
    {
        // user: ticket kisne banaya.
        user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
        // ref: RKT-XXXXXX jaisa ticket number.
        ref: { type: String, default: "" },
        // subject: ticket ka vishay.
        subject: { type: String, required: true },
        // category: booking, payment, refund, account, sos, other.
        category: { type: String, default: "other" },
        // priority: normal ya high (SOS high hota hai).
        priority: { type: String, enum: ["normal", "high"], default: "normal" },
        // bookingRef: agar kisi booking se related hai.
        bookingRef: { type: String, default: "" },
        // status: open (naya), answered (admin ne jawab diya), closed.
        status: { type: String, enum: ["open", "answered", "closed"], default: "open" },
        // messages: baatcheet ki list.
        messages: {
            type: [
                {
                    from: { type: String, enum: ["user", "admin"] },
                    name: String,
                    text: String,
                    at: { type: Date, default: Date.now },
                },
            ],
            default: [],
        },
    },
    { timestamps: true },
);

// Model export.
module.exports = mongoose.model("SupportTicket", schema);
