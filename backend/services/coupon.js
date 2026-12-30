// File: backend/services/coupon.js
// Kaam: Coupon code check karta hai aur discount nikalta hai.
// Kahan call hota hai: routes/bookings.js (booking start par) aur routes/public.js (coupon check) me.
// Export: checkCoupon, useCoupon, couponPublic (module.exports se).

// Coupon model.
const Coupon = require("../models/Coupon");

// couponError: galti ke saath status wala error banata hai.
function couponError(message) {
    // Error banao.
    const error = new Error(message);
    // 400 status taaki route sahi response bheje.
    error.status = 400;
    // error wapas do.
    return error;
}

// checkCoupon: code sahi hai ya nahi dekhta, discount (rupees me) wapas deta hai.
// kind = service (flight, bus ...), amount = booking ka amount (0 ho to sirf eligibility check).
async function checkCoupon(codeInput, kind, amount, userId) {
    // Code ko saaf karo (capital, space hatao).
    const code = String(codeInput || "").trim().toUpperCase();
    // Code khaali ho to error.
    if (!code) {
        throw couponError("Coupon code likho.");
    }
    // Database me coupon dhundo.
    const coupon = await Coupon.findOne({ code: code });
    // Nahi mila ya band hai to error.
    if (!coupon || !coupon.active) {
        throw couponError("Ye coupon valid nahi hai.");
    }
    // Expire ho gaya to error.
    if (coupon.expiresAt && new Date(coupon.expiresAt).getTime() < Date.now()) {
        throw couponError("Ye coupon expire ho chuka hai.");
    }
    // Kul use ki limit poori ho gayi to error.
    if (coupon.usageLimit > 0 && coupon.usedCount >= coupon.usageLimit) {
        throw couponError("Is coupon ki limit poori ho chuki hai.");
    }
    // Is user ne kitni baar use kiya gina.
    const times = (coupon.usedBy || []).filter((id) => id === String(userId)).length;
    // Per-user limit poori ho gayi to error.
    if (coupon.perUserLimit > 0 && times >= coupon.perUserLimit) {
        throw couponError("Aap ye coupon pehle hi use kar chuke ho.");
    }
    // Service match nahi karti to error.
    if (coupon.kinds.length > 0 && !coupon.kinds.includes(kind)) {
        throw couponError("Ye coupon " + kind + " booking par nahi chalta. Ye chalta hai: " + coupon.kinds.join(", ") + ".");
    }
    // Kam se kam amount se kam hai to error.
    if (amount > 0 && coupon.minAmount > 0 && amount < coupon.minAmount) {
        throw couponError("Is coupon ke liye kam se kam Rs " + coupon.minAmount + " ki booking chahiye.");
    }
    // Discount nikalo.
    let discount = coupon.type === "percent" ? Math.round((amount * coupon.value) / 100) : coupon.value;
    // Percent coupon par max limit lagao.
    if (coupon.type === "percent" && coupon.maxDiscount > 0 && discount > coupon.maxDiscount) {
        discount = coupon.maxDiscount;
    }
    // Discount amount se zyada na ho.
    if (amount > 0 && discount > amount - 1) {
        discount = Math.max(amount - 1, 0);
    }
    // Coupon aur discount wapas do.
    return { coupon: coupon, discount: discount };
}

// useCoupon: booking confirm hone par coupon ki ginti badhata hai.
async function useCoupon(code, userId) {
    // updateOne: usedCount +1 aur user ko list me jodo.
    await Coupon.updateOne({ code: String(code).toUpperCase() }, { $inc: { usedCount: 1 }, $push: { usedBy: String(userId) } });
}

// couponPublic: website par dikhane layak chhota data.
function couponPublic(c) {
    // Sirf zaroori fields bhejo.
    return {
        code: c.code,
        title: c.title,
        description: c.description,
        type: c.type,
        value: c.value,
        maxDiscount: c.maxDiscount,
        minAmount: c.minAmount,
        kinds: c.kinds,
        expiresAt: c.expiresAt,
    };
}

// Export.
module.exports = { checkCoupon, useCoupon, couponPublic };
