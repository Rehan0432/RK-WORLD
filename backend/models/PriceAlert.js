// File: backend/models/PriceAlert.js
// Kaam: User ka "daam girne par batao" alert rakhta hai.
// Kahan call hota hai: routes/alerts.js aur services/jobs.js me require hota hai.
// Export: module.exports = mongoose.model("PriceAlert", schema).

// mongoose: MongoDB model banane ke liye.
const mongoose = require("mongoose");

// Alert ka schema.
const schema = new mongoose.Schema(
    {
        // user: kiska alert hai.
        user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
        // from, to: kaunse route par nazar rakhni hai.
        from: { type: String, required: true },
        to: { type: String, required: true },
        // date: travel date (YYYY-MM-DD).
        date: { type: String, default: "" },
        // classType: economy, business ...
        classType: { type: String, default: "economy" },
        // targetPrice: is daam ya isse kam hone par email aayegi.
        targetPrice: { type: Number, required: true },
        // lastPrice: aakhri check ka daam.
        lastPrice: { type: Number, default: 0 },
        // active: chalu hai ya band.
        active: { type: Boolean, default: true },
        // notifiedAt: kab batate hue email gayi.
        notifiedAt: { type: Date, default: null },
    },
    { timestamps: true },
);

// Model export.
module.exports = mongoose.model("PriceAlert", schema);
