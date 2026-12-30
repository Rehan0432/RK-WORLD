// File: backend/models/Coupon.js
// Kaam: Admin ke banaye coupon / promo code MongoDB me rakhta hai.
// Kahan call hota hai: services/coupon.js, routes/admin.js aur routes/public.js me require hota hai.
// Export: module.exports = mongoose.model("Coupon", schema).

// mongoose: MongoDB model banane ke liye.
const mongoose = require("mongoose");

// Coupon ka schema (kaunsi field kya hai).
const schema = new mongoose.Schema(
    {
        // code: user ye likhega (hamesha capital letters me).
        code: { type: String, required: true, unique: true, uppercase: true, trim: true },
        // title: website par dikhane wala chhota naam.
        title: { type: String, default: "" },
        // description: coupon kya deta hai (website par dikhta hai).
        description: { type: String, default: "" },
        // type: percent (jaise 10%) ya flat (jaise Rs 500 off).
        type: { type: String, enum: ["percent", "flat"], default: "percent" },
        // value: percent ya flat ki value.
        value: { type: Number, required: true, min: 1 },
        // maxDiscount: percent coupon me kitna zyada discount mil sakta hai (0 = limit nahi).
        maxDiscount: { type: Number, default: 0 },
        // minAmount: kam se kam booking amount (0 = koi limit nahi).
        minAmount: { type: Number, default: 0 },
        // kinds: kin services par chalega (khaali = sab par).
        kinds: { type: [String], default: [] },
        // expiresAt: kab tak chalega.
        expiresAt: { type: Date, default: null },
        // usageLimit: total kitni baar use ho sakta hai (0 = unlimited).
        usageLimit: { type: Number, default: 0 },
        // perUserLimit: ek user kitni baar use kare.
        perUserLimit: { type: Number, default: 1 },
        // usedCount: ab tak kitni baar use hua.
        usedCount: { type: Number, default: 0 },
        // usedBy: kin users ne kitni baar use kiya (userId list).
        usedBy: { type: [String], default: [] },
        // active: admin band kar sakta hai.
        active: { type: Boolean, default: true },
        // showOnSite: website par dikhana hai ya nahi.
        showOnSite: { type: Boolean, default: true },
    },
    { timestamps: true },
);

// Model export.
module.exports = mongoose.model("Coupon", schema);
