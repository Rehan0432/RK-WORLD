// File: backend/routes/webhook.js
// Kaam: Razorpay webhook: user payment karke browser band kar de tab bhi booking confirm kar deta hai, aur refund ka status update karta hai.
// Kahan call hota hai: server.js me POST /api/payments/webhook par (express.json se PEHLE, kyunki raw body chahiye).
// Export: module.exports = handler function.

// crypto: signature check karne ke liye.
const crypto = require("crypto");
// Booking, User models.
const Booking = require("../models/Booking");
const User = require("../models/User");
// finalize: bookings.js ka function jo booking confirm karta hai.
const bookingsRoute = require("./bookings");
// notify: bell notification.
const { notify } = require("../services/notify");
// errorLog: galti save karne ke liye.
const { logError } = require("../services/errorLog");

// handler: webhook request sambhalta hai.
async function handler(req, res) {
    // try: database ya JSON me error aa sakta hai.
    try {
        // Secret .env se.
        const secret = String(process.env.RAZORPAY_WEBHOOK_SECRET || "").trim();
        // Secret nahi hai to webhook band.
        if (!secret) {
            res.status(503).json({ message: "RAZORPAY_WEBHOOK_SECRET backend/.env me set nahi hai." });
            return;
        }
        // Raw body (Buffer).
        const raw = Buffer.isBuffer(req.body) ? req.body : Buffer.from(JSON.stringify(req.body || {}));
        // Hum khud signature banate hain.
        const expected = crypto.createHmac("sha256", secret).update(raw).digest("hex");
        // Razorpay ka bheja hua signature.
        const given = String(req.headers["x-razorpay-signature"] || "");
        // Dono ko same length ke bytes banao.
        const a = Buffer.from(expected);
        const b = Buffer.from(given);
        // Match nahi hua to 400.
        if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
            res.status(400).json({ message: "Invalid signature." });
            return;
        }
        // Body ko JSON me badlo.
        const event = JSON.parse(raw.toString("utf8"));
        // Event ka naam.
        const name = String(event.event || "");
        // Payload ka chhota naam.
        const payload = event.payload || {};

        // Payment ho gayi (order.paid ya payment.captured).
        if (name === "order.paid" || name === "payment.captured") {
            // Payment ya order ka entity.
            const payment = payload.payment && payload.payment.entity ? payload.payment.entity : {};
            // Order ka entity.
            const order = payload.order && payload.order.entity ? payload.order.entity : {};
            // Order id kahin se bhi mile.
            const orderId = payment.order_id || order.id || "";
            // Payment id.
            const paymentId = payment.id || "";
            // Booking dhundo jiska order yahi hai.
            const booking = orderId ? await Booking.findOne({ "payment.orderId": orderId }) : null;
            // Booking mili aur abhi confirm nahi hui to confirm karo.
            if (booking && booking.status !== "confirmed" && booking.status !== "cancelled") {
                // User lao (email aur naam ke liye).
                const user = await User.findById(booking.user);
                // User hai to finalize.
                if (user) {
                    // finalize: seats, ticket, PNR, email sab.
                    await bookingsRoute.finalize(booking, user, { orderId: orderId, paymentId: paymentId, provider: "razorpay", demo: false, via: "webhook" });
                }
            }
        }

        // Refund ka status badla.
        if (name === "refund.processed" || name === "refund.failed") {
            // Refund entity.
            const refund = payload.refund && payload.refund.entity ? payload.refund.entity : {};
            // Booking dhundo jiska refundId yahi hai.
            const booking = refund.id ? await Booking.findOne({ "refund.refundId": refund.id }) : null;
            // Mili to status badlo.
            if (booking) {
                // Naya status.
                const status = name === "refund.processed" ? "refund_processed" : "refund_failed";
                // Refund object update.
                booking.refund = Object.assign({}, booking.refund, { status: status, processedAt: new Date() });
                // Mongoose ko batao.
                booking.markModified("refund");
                // Save.
                await booking.save();
                // User ko batao.
                await notify(booking.user, status === "refund_processed" ? "Refund processed" : "Refund failed", status === "refund_processed" ? "Aapka refund ho gaya hai." : "Refund fail hua, support se baat karo.", "/my-bookings", "refund");
            }
        }

        // Razorpay ko hamesha 200 do taaki wo baar-baar na bheje.
        res.json({ received: true });
    } catch (error) {
        // Error terminal aur error log me.
        console.log("Webhook failed: " + error.message);
        logError({ source: "webhook", status: 500, method: "POST", path: "/api/payments/webhook", message: error.message, stack: error.stack });
        // 500 do taaki Razorpay dobara bheje.
        res.status(500).json({ message: "Webhook failed." });
    }
}

// Export.
module.exports = handler;
