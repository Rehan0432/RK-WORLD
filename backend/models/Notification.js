// File: backend/models/Notification.js
// Kaam: User ke andar-website notifications (bell) MongoDB me rakhta hai.
// Kahan call hota hai: services/notify.js aur routes/notifications.js me require hota hai.
// Export: module.exports = mongoose.model("Notification", schema).

// mongoose: MongoDB model banane ke liye.
const mongoose = require("mongoose");

// Notification ka schema.
const schema = new mongoose.Schema(
    {
        // user: kis user ko dikhana hai.
        user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
        // title: chhota heading.
        title: { type: String, default: "" },
        // body: poora message.
        body: { type: String, default: "" },
        // link: click karne par kahan jaana hai.
        link: { type: String, default: "" },
        // kind: booking, refund, reminder, price, support, system.
        kind: { type: String, default: "system" },
        // read: padh liya ya nahi.
        read: { type: Boolean, default: false },
    },
    { timestamps: true },
);

// Model export.
module.exports = mongoose.model("Notification", schema);
