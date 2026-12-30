// File: backend/models/ErrorLog.js
// Kaam: Server par jo errors aaye unka record rakhta hai (admin dekh sake).
// Kahan call hota hai: services/errorLog.js aur routes/admin.js me require hota hai.
// Export: module.exports = mongoose.model("ErrorLog", schema).

// mongoose: MongoDB model banane ke liye.
const mongoose = require("mongoose");

// Error log ka schema.
const schema = new mongoose.Schema(
    {
        // source: api (route error), crash (server crash) ya job (background kaam).
        source: { type: String, default: "api" },
        // status: HTTP status (jaise 500).
        status: { type: Number, default: 0 },
        // method, path: kaunsi request par error aaya.
        method: { type: String, default: "" },
        path: { type: String, default: "" },
        // message: error ka message.
        message: { type: String, default: "" },
        // stack: error ki detail (agar hai).
        stack: { type: String, default: "" },
        // user: kaunsa user tha (agar login tha).
        user: { type: String, default: "" },
    },
    { timestamps: true },
);

// 60 din baad purane logs apne aap hat jayenge.
schema.index({ createdAt: 1 }, { expireAfterSeconds: 60 * 24 * 3600 });

// Model export.
module.exports = mongoose.model("ErrorLog", schema);
