// File: backend/routes/adminExtra.js
// Kaam: Admin ke naye kaam: profile, staff roles, user ka poora detail, booking status/refund, coupons, support tickets,
//       reviews, kamai ke charts, CSV/Excel export, error log.
// Kahan call hota hai: server.js me app.use("/api/admin", areaGuard, require("./routes/adminExtra")).
// Export: module.exports = router.

// express, bcrypt, mongoose.
const express = require("express");
const bcrypt = require("bcryptjs");
const mongoose = require("mongoose");

// Models.
const User = require("../models/User");
const Booking = require("../models/Booking");
const Staff = require("../models/Staff");
const Coupon = require("../models/Coupon");
const SupportTicket = require("../models/SupportTicket");
const Review = require("../models/Review");
const ErrorLog = require("../models/ErrorLog");
const ActivityLog = require("../models/ActivityLog");
const Setting = require("../models/Setting");
const Trip = require("../models/Trip");
const Expense = require("../models/Expense");
const Journal = require("../models/Journal");
const TravelDocument = require("../models/TravelDocument");
const PriceAlert = require("../models/PriceAlert");

// Helpers.
const { adminAuth } = require("../middleware/adminAuth");
const razorpay = require("../services/razorpay");
const { notify, sendBrandedMail, safeHtml } = require("../services/notify");
const { routeText } = require("../services/ticket");

// Router.
const router = express.Router();

// log: admin ne kya kiya uska record (fail ho to chup).
async function log(req, action, detail) {
    // try: database error aa sakta hai.
    try {
        // Model.create: record.
        await ActivityLog.create({ adminEmail: req.admin.email, action: action, detail: detail });
    } catch (error) {
        // Chup raho.
    }
}

// validId: id sahi hai ya nahi, galat ho to 400 bhej deta hai.
function validId(req, res) {
    // Check.
    if (!mongoose.isValidObjectId(req.params.id)) {
        res.status(400).json({ message: "Invalid id." });
        return false;
    }
    // Sahi.
    return true;
}

// onlyRoles: sirf chune hue roles ko jaane do (owner hamesha).
function onlyRoles(req, res, roles) {
    // Owner ya allowed role.
    if (req.admin.role === "owner" || roles.includes(req.admin.role)) {
        return true;
    }
    // Nahi.
    res.status(403).json({ message: "Ye kaam sirf " + roles.join(" / ") + " ya owner kar sakta hai." });
    return false;
}

// ---------------------------------------------------------------- PROFILE

// profileOf: admin ki profile (owner Setting me, staff Staff collection me).
async function profileOf(admin) {
    // Staff ho to Staff se.
    if (admin.role !== "owner") {
        // Staff dhundo.
        const staff = await Staff.findById(admin.staffId);
        // Wapas do.
        return staff ? { name: staff.name, email: staff.email, role: staff.role, phone: staff.phone, photo: staff.photo, lastLogin: staff.lastLogin, createdAt: staff.createdAt } : null;
    }
    // Owner: Setting se.
    const row = await Setting.findOne({ key: "adminProfile" });
    // Value ya khaali.
    const v = (row && row.value) || {};
    // Wapas do.
    return { name: v.name || "Owner", email: admin.email, role: "owner", phone: v.phone || "", photo: v.photo || "", lastLogin: null, createdAt: null };
}

// GET /api/admin/profile.
router.get("/profile", adminAuth, async (req, res) => {
    // try: database error aa sakta hai.
    try {
        // Profile.
        const profile = await profileOf(req.admin);
        // Nahi mili.
        if (!profile) {
            res.status(404).json({ message: "Profile nahi mili." });
            return;
        }
        // Jawab.
        res.json({ profile: profile });
    } catch (error) {
        // Error.
        res.status(500).json({ message: "Profile load nahi ho payi." });
    }
});

// PUT /api/admin/profile: naam, phone, photo badalna.
router.put("/profile", adminAuth, async (req, res) => {
    // try: database error aa sakta hai.
    try {
        // Naya data.
        const name = String(req.body.name || "").trim().slice(0, 60);
        const phone = String(req.body.phone || "").trim().slice(0, 20);
        const photo = String(req.body.photo || "").slice(0, 400000);
        // Naam zaruri.
        if (!name) {
            res.status(400).json({ message: "Naam likho." });
            return;
        }
        // Photo ya to /uploads/ ka link ya chhoti image ho.
        if (photo && !photo.startsWith("/uploads/") && !photo.startsWith("data:image/")) {
            res.status(400).json({ message: "Photo sahi nahi hai." });
            return;
        }
        // Staff ho to Staff me save.
        if (req.admin.role !== "owner") {
            await Staff.updateOne({ _id: req.admin.staffId }, { $set: { name: name, phone: phone, photo: photo } });
        } else {
            // Owner: Setting me save (upsert).
            await Setting.updateOne({ key: "adminProfile" }, { $set: { value: { name: name, phone: phone, photo: photo } } }, { upsert: true });
        }
        // Jawab.
        res.json({ profile: await profileOf(req.admin), message: "Profile save ho gayi." });
    } catch (error) {
        // Error.
        res.status(500).json({ message: "Profile save nahi ho payi." });
    }
});

// PUT /api/admin/profile/password: staff apna password badle (owner ka password .env me hai).
router.put("/profile/password", adminAuth, async (req, res) => {
    // try: bcrypt ya database error.
    try {
        // Owner ke liye .env hi sach hai.
        if (req.admin.role === "owner") {
            res.status(400).json({ message: "Owner ka password backend/.env me ADMIN_PASSWORD se badalta hai." });
            return;
        }
        // Passwords.
        const current = String(req.body.currentPassword || "");
        const next = String(req.body.newPassword || "");
        // Length check.
        if (next.length < 8) {
            res.status(400).json({ message: "Naya password kam se kam 8 characters ka ho." });
            return;
        }
        // Staff lao.
        const staff = await Staff.findById(req.admin.staffId);
        // Purana password check.
        if (!staff || !(await bcrypt.compare(current, staff.password))) {
            res.status(401).json({ message: "Purana password galat hai." });
            return;
        }
        // Naya hash save.
        await Staff.updateOne({ _id: staff._id }, { $set: { password: await bcrypt.hash(next, 12) } });
        // Jawab.
        res.json({ message: "Password badal diya gaya." });
    } catch (error) {
        // Error.
        res.status(500).json({ message: "Password badla nahi ja saka." });
    }
});

// GET /api/admin/counts: sidebar ke badges (open tickets).
router.get("/counts", adminAuth, async (req, res) => {
    // try: database error aa sakta hai.
    try {
        // countDocuments: open tickets aur SOS.
        const open = await SupportTicket.countDocuments({ status: "open" });
        const sos = await SupportTicket.countDocuments({ status: "open", category: "sos" });
        // Jawab.
        res.json({ openTickets: open, sos: sos });
    } catch (error) {
        // Error par 0.
        res.json({ openTickets: 0, sos: 0 });
    }
});

// ---------------------------------------------------------------- STAFF (sirf owner: areaGuard baaki roles ko rokta hai)

// GET /api/admin/staff.
router.get("/staff", adminAuth, async (req, res) => {
    // try: database error aa sakta hai.
    try {
        // Sab staff, password ke bina.
        const items = await Staff.find().select("-password").sort({ createdAt: -1 });
        // Jawab.
        res.json({ items: items });
    } catch (error) {
        // Error.
        res.status(500).json({ message: "Staff load nahi ho paya." });
    }
});

// POST /api/admin/staff: naya staff.
router.post("/staff", adminAuth, async (req, res) => {
    // try: database error aa sakta hai.
    try {
        // Data.
        const name = String(req.body.name || "").trim().slice(0, 60);
        const email = String(req.body.email || "").trim().toLowerCase();
        const password = String(req.body.password || "");
        const role = String(req.body.role || "");
        // Check.
        if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            res.status(400).json({ message: "Naam aur sahi email do." });
            return;
        }
        // Role sahi?
        if (!["support", "content", "finance"].includes(role)) {
            res.status(400).json({ message: "Role support, content ya finance me se chuno." });
            return;
        }
        // Password length.
        if (password.length < 8) {
            res.status(400).json({ message: "Password kam se kam 8 characters ka ho." });
            return;
        }
        // Email pehle se?
        if (await Staff.findOne({ email: email })) {
            res.status(409).json({ message: "Is email ka staff pehle se hai." });
            return;
        }
        // Model.create: staff.
        const staff = await Staff.create({ name: name, email: email, role: role, phone: String(req.body.phone || "").slice(0, 20), password: await bcrypt.hash(password, 12) });
        // Log.
        await log(req, "Staff created", email + " (" + role + ")");
        // Jawab (password nahi).
        res.status(201).json({ staff: { _id: staff._id, name: staff.name, email: staff.email, role: staff.role, active: staff.active }, message: "Staff ban gaya." });
    } catch (error) {
        // Error.
        res.status(500).json({ message: "Staff nahi ban paya." });
    }
});

// PUT /api/admin/staff/:id: role, active, naam, naya password.
router.put("/staff/:id", adminAuth, async (req, res) => {
    // try: database error aa sakta hai.
    try {
        // id check.
        if (!validId(req, res)) {
            return;
        }
        // Jo badalna hai.
        const set = {};
        // Naam.
        if (req.body.name !== undefined) {
            set.name = String(req.body.name).trim().slice(0, 60);
        }
        // Role.
        if (req.body.role !== undefined) {
            // Allowed?
            if (!["support", "content", "finance"].includes(req.body.role)) {
                res.status(400).json({ message: "Role galat hai." });
                return;
            }
            set.role = req.body.role;
        }
        // Active / band.
        if (req.body.active !== undefined) {
            set.active = Boolean(req.body.active);
        }
        // Naya password (optional).
        if (req.body.password) {
            // Length.
            if (String(req.body.password).length < 8) {
                res.status(400).json({ message: "Password kam se kam 8 characters ka ho." });
                return;
            }
            set.password = await bcrypt.hash(String(req.body.password), 12);
        }
        // updateOne: save (phir password ke bina wapas padho).
        await Staff.updateOne({ _id: req.params.id }, { $set: set });
        const staff = await Staff.findById(req.params.id).select("-password");
        // Nahi mila.
        if (!staff) {
            res.status(404).json({ message: "Staff nahi mila." });
            return;
        }
        // Log aur jawab.
        await log(req, "Staff updated", staff.email);
        res.json({ staff: staff, message: "Staff update ho gaya." });
    } catch (error) {
        // Error terminal me bhi dikhao.
        console.log("Staff update failed: " + error.message);
        res.status(500).json({ message: "Staff update nahi ho paya." });
    }
});

// DELETE /api/admin/staff/:id.
router.delete("/staff/:id", adminAuth, async (req, res) => {
    // try: database error aa sakta hai.
    try {
        // id check.
        if (!validId(req, res)) {
            return;
        }
        // Delete.
        const staff = await Staff.findOneAndDelete({ _id: req.params.id });
        // Log.
        if (staff) {
            await log(req, "Staff deleted", staff.email);
        }
        // Jawab.
        res.json({ message: "Staff hata diya." });
    } catch (error) {
        // Error.
        res.status(500).json({ message: "Staff hata nahi paya." });
    }
});

// ---------------------------------------------------------------- USER KA POORA DETAIL

// GET /api/admin/users/:id/full: ek user ki sab jaankari ek jagah.
router.get("/users/:id/full", adminAuth, async (req, res) => {
    // try: database error aa sakta hai.
    try {
        // id check.
        if (!validId(req, res)) {
            return;
        }
        // User lao (password ke bina).
        const user = await User.findById(req.params.id).select("-password");
        // Nahi mila.
        if (!user) {
            res.status(404).json({ message: "User nahi mila." });
            return;
        }
        // Sab ek saath lao.
        const id = user._id;
        const [trips, bookings, expenses, journals, docs, tickets, reviews, alerts] = await Promise.all([
            Trip.find({ user: id }).sort({ createdAt: -1 }).limit(50),
            Booking.find({ user: id }).sort({ createdAt: -1 }).limit(100),
            Expense.find({ user: id }).sort({ spentAt: -1 }).limit(100),
            Journal.countDocuments({ user: id }),
            TravelDocument.find({ user: id }).select("type holderName lastChars numberLength country expiryDate issueDate"),
            SupportTicket.find({ user: id }).sort({ updatedAt: -1 }).limit(30).select("ref subject status category priority updatedAt"),
            Review.find({ user: id }).sort({ createdAt: -1 }).limit(30),
            PriceAlert.find({ user: id }).sort({ createdAt: -1 }).limit(20),
        ]);
        // Kharch ka total.
        const spent = expenses.reduce((sum, e) => sum + (Number(e.amount) || 0), 0);
        // Booking ka total (confirmed).
        const paid = bookings.filter((b) => b.status === "confirmed").reduce((sum, b) => sum + (b.total || 0), 0);
        // Jawab.
        res.json({
            user: user,
            summary: { trips: trips.length, bookings: bookings.length, confirmed: bookings.filter((b) => b.status === "confirmed").length, paid: paid, expenses: expenses.length, spent: spent, journals: journals, tickets: tickets.length },
            trips: trips,
            bookings: bookings.map((b) => ({ _id: b._id, kind: b.kind, status: b.status, route: routeText(b), travelDate: b.travelDate, total: b.total, pnr: b.pnr, ticketNo: b.ticketNo, seats: b.seats, coupon: b.coupon, refund: b.refund, createdAt: b.createdAt })),
            expenses: expenses,
            documents: docs.map((d) => ({ _id: d._id, type: d.type, holderName: d.holderName, masked: "XXXX" + (d.lastChars || ""), country: d.country, issueDate: d.issueDate, expiryDate: d.expiryDate })),
            tickets: tickets,
            reviews: reviews,
            alerts: alerts,
            emergencyContacts: user.emergencyContacts || [],
        });
    } catch (error) {
        // Error terminal me.
        console.log("User full failed: " + error.message);
        res.status(500).json({ message: "User ki jaankari load nahi ho payi." });
    }
});

// ---------------------------------------------------------------- BOOKING STATUS / REFUND

// GET /api/admin/bookings/:id: ek booking poori detail ke saath.
router.get("/bookings/:id", adminAuth, async (req, res) => {
    // try: database error aa sakta hai.
    try {
        // id check.
        if (!validId(req, res)) {
            return;
        }
        // Booking user ke saath.
        const booking = await Booking.findById(req.params.id).populate("user", "name email phone countryCode");
        // Nahi mili.
        if (!booking) {
            res.status(404).json({ message: "Booking nahi mili." });
            return;
        }
        // Jawab.
        res.json({ booking: booking, route: routeText(booking) });
    } catch (error) {
        // Error.
        res.status(500).json({ message: "Booking load nahi ho payi." });
    }
});

// PUT /api/admin/bookings/:id/status: status badalna.
router.put("/bookings/:id/status", adminAuth, async (req, res) => {
    // try: database error aa sakta hai.
    try {
        // id check.
        if (!validId(req, res)) {
            return;
        }
        // Naya status sirf in me se.
        const next = String(req.body.status || "");
        if (!["confirmed", "cancelled", "failed"].includes(next)) {
            res.status(400).json({ message: "Status confirmed, cancelled ya failed hi ho sakta hai." });
            return;
        }
        // Booking lao.
        const booking = await Booking.findById(req.params.id);
        // Nahi mili.
        if (!booking) {
            res.status(404).json({ message: "Booking nahi mili." });
            return;
        }
        // Paid hi na hui booking ko confirm nahi kar sakte (ticket/PNR nahi hota).
        if (next === "confirmed" && !booking.pnr) {
            res.status(400).json({ message: "Is booking ka payment hua hi nahi, isliye confirm nahi ho sakti." });
            return;
        }
        // Purana status yaad rakho.
        const old = booking.status;
        // Status badlo.
        booking.status = next;
        // Cancel ho to time likho.
        if (next === "cancelled" && !booking.cancelledAt) {
            booking.cancelledAt = new Date();
        }
        // History.
        booking.history = (booking.history || []).concat([{ at: new Date(), event: "status_" + next, note: "Admin (" + req.admin.email + ") ne " + old + " se " + next + " kiya. " + String(req.body.note || "").slice(0, 200) }]);
        booking.markModified("history");
        // Save.
        await booking.save();
        // User ko batao.
        await notify(booking.user, "Booking " + next, "Aapki booking " + (booking.pnr || "") + " ka status " + next + " kar diya gaya hai.", "/my-bookings", "booking");
        // Log aur jawab.
        await log(req, "Booking status", String(booking._id) + ": " + old + " -> " + next);
        res.json({ booking: booking, message: "Status " + next + " kar diya." });
    } catch (error) {
        // Error.
        res.status(500).json({ message: "Status badla nahi ja saka." });
    }
});

// POST /api/admin/bookings/:id/refund: refund dena (finance / owner).
router.post("/bookings/:id/refund", adminAuth, async (req, res) => {
    // try: Razorpay ya database error.
    try {
        // Role check.
        if (!onlyRoles(req, res, ["finance"])) {
            return;
        }
        // id check.
        if (!validId(req, res)) {
            return;
        }
        // Booking lao.
        const booking = await Booking.findById(req.params.id);
        // Nahi mili.
        if (!booking) {
            res.status(404).json({ message: "Booking nahi mili." });
            return;
        }
        // Paid honi chahiye.
        const payment = booking.payment || {};
        if (payment.status !== "paid") {
            res.status(400).json({ message: "Is booking ka payment paid nahi hai, refund nahi ho sakta." });
            return;
        }
        // Pehle se refund ho chuka ya chal raha ho to rok do.
        const prev = booking.refund || {};
        if (["refund_started", "refund_processed", "demo_refund"].includes(prev.status)) {
            res.status(400).json({ message: "Is booking ka refund pehle hi ho chuka hai." });
            return;
        }
        // Amount (poora ya kam).
        const amount = req.body.amount ? Math.round(Number(req.body.amount)) : booking.total;
        // Amount check.
        if (!(amount > 0) || amount > booking.total) {
            res.status(400).json({ message: "Refund amount 1 se " + booking.total + " ke beech ho." });
            return;
        }
        // Refund object.
        let refund = { status: "demo_refund", amount: amount, requestedAt: new Date(), by: req.admin.email, reason: String(req.body.reason || "").slice(0, 200), note: "Demo booking, koi asli paisa wapas nahi gaya." };
        // Razorpay payment ho to asli refund.
        if (payment.provider === "razorpay" && payment.paymentId) {
            // try: Razorpay error aa sakta hai.
            try {
                // refundPayment.
                const done = await razorpay.refundPayment(payment.paymentId, amount);
                // Refund shuru.
                refund = { status: "refund_started", refundId: done.id, amount: amount, requestedAt: new Date(), by: req.admin.email, reason: refund.reason, note: "Refund shuru ho gaya, 5-7 din me account me aayega." };
            } catch (error) {
                // Razorpay ne mana kiya to admin ko batao.
                res.status(502).json({ message: "Razorpay refund fail: " + error.message });
                return;
            }
        }
        // Booking me likho.
        booking.refund = refund;
        booking.markModified("refund");
        // Cancel nahi thi to cancel karo.
        if (booking.status !== "cancelled") {
            booking.status = "cancelled";
            booking.cancelledAt = new Date();
        }
        // History.
        booking.history = (booking.history || []).concat([{ at: new Date(), event: "refund", note: "Rs " + amount + " refund (" + refund.status + ") by " + req.admin.email }]);
        booking.markModified("history");
        // Save.
        await booking.save();
        // User ko bell + email.
        await notify(booking.user, "Refund started", "Aapke Rs " + amount + " ka refund shuru ho gaya hai.", "/my-bookings", "refund");
        const user = await User.findById(booking.user);
        if (user) {
            await sendBrandedMail(user.email, "Your refund has started | " + (booking.pnr || ""), "Refund started", ["Hello " + safeHtml(user.name) + ", a refund of <b>Rs " + amount + "</b> for your booking <b>" + safeHtml(booking.pnr || "") + "</b> has been started. " + safeHtml(refund.note)]);
        }
        // Log aur jawab.
        await log(req, "Refund", String(booking._id) + " Rs " + amount);
        res.json({ booking: booking, message: "Refund shuru ho gaya. " + refund.note });
    } catch (error) {
        // Error.
        console.log("Admin refund failed: " + error.message);
        res.status(500).json({ message: "Refund nahi ho paya." });
    }
});

// ---------------------------------------------------------------- COUPONS

// couponFrom: request body se coupon ka data saaf karke banata hai (galti ho to message deta hai).
function couponFrom(body) {
    // Data.
    const data = {
        code: String(body.code || "").trim().toUpperCase().replace(/[^A-Z0-9_-]/g, "").slice(0, 20),
        title: String(body.title || "").trim().slice(0, 80),
        description: String(body.description || "").trim().slice(0, 300),
        type: body.type === "flat" ? "flat" : "percent",
        value: Math.round(Number(body.value)),
        maxDiscount: Math.max(Math.round(Number(body.maxDiscount) || 0), 0),
        minAmount: Math.max(Math.round(Number(body.minAmount) || 0), 0),
        kinds: (Array.isArray(body.kinds) ? body.kinds : []).filter((k) => ["flight", "hotel", "bus", "train", "car"].includes(k)),
        expiresAt: body.expiresAt ? new Date(body.expiresAt) : null,
        usageLimit: Math.max(Math.round(Number(body.usageLimit) || 0), 0),
        perUserLimit: Math.max(Math.round(Number(body.perUserLimit === undefined ? 1 : body.perUserLimit) || 0), 0),
        active: body.active === undefined ? true : Boolean(body.active),
        showOnSite: body.showOnSite === undefined ? true : Boolean(body.showOnSite),
    };
    // Check.
    if (data.code.length < 3) {
        return { error: "Coupon code kam se kam 3 akshar ka ho (A-Z, 0-9)." };
    }
    if (!(data.value >= 1)) {
        return { error: "Value 1 ya usse zyada ho." };
    }
    if (data.type === "percent" && data.value > 90) {
        return { error: "Percent coupon 90% se zyada nahi ho sakta." };
    }
    if (data.expiresAt && isNaN(data.expiresAt.getTime())) {
        return { error: "Expiry date galat hai." };
    }
    // Sahi.
    return { data: data };
}

// GET /api/admin/coupons.
router.get("/coupons", adminAuth, async (req, res) => {
    // try: database error aa sakta hai.
    try {
        // Sab coupons.
        const items = await Coupon.find().sort({ createdAt: -1 }).select("-usedBy");
        // Jawab.
        res.json({ items: items });
    } catch (error) {
        // Error.
        res.status(500).json({ message: "Coupons load nahi ho paye." });
    }
});

// POST /api/admin/coupons.
router.post("/coupons", adminAuth, async (req, res) => {
    // try: database error aa sakta hai.
    try {
        // Data check.
        const made = couponFrom(req.body);
        if (made.error) {
            res.status(400).json({ message: made.error });
            return;
        }
        // Code pehle se?
        if (await Coupon.findOne({ code: made.data.code })) {
            res.status(409).json({ message: "Ye coupon code pehle se hai." });
            return;
        }
        // Model.create: coupon.
        const coupon = await Coupon.create(made.data);
        // Log aur jawab.
        await log(req, "Coupon created", coupon.code);
        res.status(201).json({ coupon: coupon, message: "Coupon ban gaya, website par dikhne lagega." });
    } catch (error) {
        // Error.
        res.status(500).json({ message: "Coupon nahi ban paya." });
    }
});

// PUT /api/admin/coupons/:id.
router.put("/coupons/:id", adminAuth, async (req, res) => {
    // try: database error aa sakta hai.
    try {
        // id check.
        if (!validId(req, res)) {
            return;
        }
        // Data check.
        const made = couponFrom(req.body);
        if (made.error) {
            res.status(400).json({ message: made.error });
            return;
        }
        // Dusre coupon ka code to nahi.
        const clash = await Coupon.findOne({ code: made.data.code, _id: { $ne: req.params.id } });
        if (clash) {
            res.status(409).json({ message: "Ye coupon code pehle se hai." });
            return;
        }
        // findOneAndUpdate.
        const coupon = await Coupon.findOneAndUpdate({ _id: req.params.id }, { $set: made.data }, { new: true });
        // Nahi mila.
        if (!coupon) {
            res.status(404).json({ message: "Coupon nahi mila." });
            return;
        }
        // Log aur jawab.
        await log(req, "Coupon updated", coupon.code);
        res.json({ coupon: coupon, message: "Coupon update ho gaya." });
    } catch (error) {
        // Error.
        res.status(500).json({ message: "Coupon update nahi ho paya." });
    }
});

// DELETE /api/admin/coupons/:id.
router.delete("/coupons/:id", adminAuth, async (req, res) => {
    // try: database error aa sakta hai.
    try {
        // id check.
        if (!validId(req, res)) {
            return;
        }
        // Delete.
        const coupon = await Coupon.findOneAndDelete({ _id: req.params.id });
        // Log.
        if (coupon) {
            await log(req, "Coupon deleted", coupon.code);
        }
        // Jawab.
        res.json({ message: "Coupon hata diya." });
    } catch (error) {
        // Error.
        res.status(500).json({ message: "Coupon hata nahi paya." });
    }
});

// ---------------------------------------------------------------- SUPPORT TICKETS

// GET /api/admin/tickets?status=open&category=sos
router.get("/tickets", adminAuth, async (req, res) => {
    // try: database error aa sakta hai.
    try {
        // Filter.
        const filter = {};
        if (["open", "answered", "closed"].includes(req.query.status)) {
            filter.status = req.query.status;
        }
        if (req.query.category) {
            filter.category = String(req.query.category);
        }
        // Tickets: high priority aur naye pehle.
        const items = await SupportTicket.find(filter).populate("user", "name email").sort({ priority: 1, updatedAt: -1 }).limit(200).select("-messages");
        // Jawab.
        res.json({ items: items });
    } catch (error) {
        // Error.
        res.status(500).json({ message: "Tickets load nahi ho paye." });
    }
});

// GET /api/admin/tickets/:id: baatcheet ke saath.
router.get("/tickets/:id", adminAuth, async (req, res) => {
    // try: database error aa sakta hai.
    try {
        // id check.
        if (!validId(req, res)) {
            return;
        }
        // Ticket.
        const ticket = await SupportTicket.findById(req.params.id).populate("user", "name email phone countryCode");
        // Nahi mila.
        if (!ticket) {
            res.status(404).json({ message: "Ticket nahi mila." });
            return;
        }
        // Jawab.
        res.json({ ticket: ticket });
    } catch (error) {
        // Error.
        res.status(500).json({ message: "Ticket load nahi ho paya." });
    }
});

// POST /api/admin/tickets/:id/reply: admin ka jawab (close=true se band bhi).
router.post("/tickets/:id/reply", adminAuth, async (req, res) => {
    // try: database ya email error.
    try {
        // id check.
        if (!validId(req, res)) {
            return;
        }
        // Message.
        const text = String(req.body.message || "").trim().slice(0, 3000);
        if (!text) {
            res.status(400).json({ message: "Jawab likho." });
            return;
        }
        // Ticket.
        const ticket = await SupportTicket.findById(req.params.id);
        if (!ticket) {
            res.status(404).json({ message: "Ticket nahi mila." });
            return;
        }
        // Naam: staff ka naam ya "RK World Support".
        const who = (req.admin.name || "RK World Support");
        // Message jodo.
        ticket.messages.push({ from: "admin", name: who, text: text });
        // Status.
        ticket.status = req.body.close ? "closed" : "answered";
        // Save.
        await ticket.save();
        // User ko bell + email.
        await notify(ticket.user, "Support reply: " + ticket.ref, text.slice(0, 120), "/support", "support");
        const user = await User.findById(ticket.user);
        if (user) {
            await sendBrandedMail(user.email, "Reply on your ticket " + ticket.ref, "We replied to your ticket", ["Hello " + safeHtml(user.name) + ", our team replied to <b>" + safeHtml(ticket.subject) + "</b> (" + safeHtml(ticket.ref) + "):", "<i>" + safeHtml(text) + "</i>", "You can answer from the Support page on RK World."]);
        }
        // Log aur jawab.
        await log(req, "Ticket reply", ticket.ref);
        res.json({ ticket: ticket });
    } catch (error) {
        // Error.
        res.status(500).json({ message: "Jawab nahi ja paya." });
    }
});

// PUT /api/admin/tickets/:id/status: open / closed.
router.put("/tickets/:id/status", adminAuth, async (req, res) => {
    // try: database error aa sakta hai.
    try {
        // id check.
        if (!validId(req, res)) {
            return;
        }
        // Status check.
        if (!["open", "answered", "closed"].includes(req.body.status)) {
            res.status(400).json({ message: "Status galat hai." });
            return;
        }
        // findOneAndUpdate.
        const ticket = await SupportTicket.findOneAndUpdate({ _id: req.params.id }, { $set: { status: req.body.status } }, { new: true });
        // Jawab.
        res.json({ ticket: ticket });
    } catch (error) {
        // Error.
        res.status(500).json({ message: "Status badla nahi ja saka." });
    }
});

// ---------------------------------------------------------------- REVIEWS

// GET /api/admin/reviews.
router.get("/reviews", adminAuth, async (req, res) => {
    // try: database error aa sakta hai.
    try {
        // Sab reviews.
        const items = await Review.find().sort({ createdAt: -1 }).limit(200);
        // Jawab.
        res.json({ items: items });
    } catch (error) {
        // Error.
        res.status(500).json({ message: "Reviews load nahi ho paye." });
    }
});

// PUT /api/admin/reviews/:id: chhupana / dikhana.
router.put("/reviews/:id", adminAuth, async (req, res) => {
    // try: database error aa sakta hai.
    try {
        // id check.
        if (!validId(req, res)) {
            return;
        }
        // updateOne.
        await Review.updateOne({ _id: req.params.id }, { $set: { visible: Boolean(req.body.visible) } });
        // Jawab.
        res.json({ message: "Review update ho gaya." });
    } catch (error) {
        // Error.
        res.status(500).json({ message: "Review update nahi ho paya." });
    }
});

// DELETE /api/admin/reviews/:id.
router.delete("/reviews/:id", adminAuth, async (req, res) => {
    // try: database error aa sakta hai.
    try {
        // id check.
        if (!validId(req, res)) {
            return;
        }
        // Booking par reviewed hatao taaki wo dobara de sake.
        const review = await Review.findOneAndDelete({ _id: req.params.id });
        if (review) {
            await Booking.updateOne({ _id: review.booking }, { $set: { reviewed: false } });
        }
        // Jawab.
        res.json({ message: "Review hata diya." });
    } catch (error) {
        // Error.
        res.status(500).json({ message: "Review hata nahi paya." });
    }
});

// ---------------------------------------------------------------- REVENUE CHARTS

// dayKey: date ko India time me YYYY-MM-DD banata hai.
function dayKey(date) {
    // IST = UTC + 5:30.
    return new Date(new Date(date).getTime() + 5.5 * 3600 * 1000).toISOString().slice(0, 10);
}

// weekKey: us hafte ka Monday (YYYY-MM-DD).
function weekKey(date) {
    // IST din.
    const d = new Date(dayKey(date) + "T00:00:00Z");
    // Monday tak peeche.
    const back = (d.getUTCDay() + 6) % 7;
    d.setUTCDate(d.getUTCDate() - back);
    // Wapas.
    return d.toISOString().slice(0, 10);
}

// GET /api/admin/revenue?range=day|week|month
router.get("/revenue", adminAuth, async (req, res) => {
    // try: database error aa sakta hai.
    try {
        // Range.
        const range = ["day", "week", "month"].includes(req.query.range) ? req.query.range : "day";
        // Kitne bucket: 30 din, 12 hafte, 12 mahine.
        const count = range === "day" ? 30 : 12;
        // Buckets ki list (purane se naye).
        const keys = [];
        // Aaj IST.
        const today = new Date(dayKey(new Date()) + "T00:00:00Z");
        // Har bucket ka key banao.
        for (let i = count - 1; i >= 0; i--) {
            // Naya date.
            const d = new Date(today);
            if (range === "day") {
                d.setUTCDate(d.getUTCDate() - i);
                keys.push(d.toISOString().slice(0, 10));
            } else if (range === "week") {
                d.setUTCDate(d.getUTCDate() - i * 7);
                keys.push(weekKey(d));
            } else {
                d.setUTCDate(1);
                d.setUTCMonth(d.getUTCMonth() - i);
                keys.push(d.toISOString().slice(0, 7));
            }
        }
        // Kis date se data chahiye.
        const since = new Date(keys[0].length === 7 ? keys[0] + "-01T00:00:00Z" : keys[0] + "T00:00:00Z");
        // Paid bookings (confirmed ya cancelled jinka payment hua).
        const list = await Booking.find({ "payment.status": "paid", createdAt: { $gte: new Date(since.getTime() - 86400000) } }).select("total status kind payment refund createdAt");
        // Buckets taiyaar.
        const map = {};
        keys.forEach((k) => (map[k] = { label: k, revenue: 0, refunds: 0, bookings: 0 }));
        // Har booking ko bucket me daalo.
        list.forEach((b) => {
            // Payment ki date ya booking ki date.
            const when = (b.payment && b.payment.paidAt) || b.createdAt;
            // Bucket ka key.
            const key = range === "day" ? dayKey(when) : range === "week" ? weekKey(when) : dayKey(when).slice(0, 7);
            // Bucket nahi to chhodo.
            if (!map[key]) {
                return;
            }
            // Ginti aur kamai.
            map[key].bookings++;
            map[key].revenue += b.total || 0;
            // Refund ho gaya ho to alag.
            if (b.refund && b.refund.amount && ["refund_started", "refund_processed", "demo_refund"].includes(b.refund.status)) {
                map[key].refunds += b.refund.amount;
            }
        });
        // Kul total.
        const series = keys.map((k) => map[k]);
        const totals = series.reduce((t, x) => ({ revenue: t.revenue + x.revenue, refunds: t.refunds + x.refunds, bookings: t.bookings + x.bookings }), { revenue: 0, refunds: 0, bookings: 0 });
        // Service-wise hissa.
        const byKind = {};
        list.forEach((b) => {
            byKind[b.kind] = (byKind[b.kind] || 0) + (b.total || 0);
        });
        // Jawab.
        res.json({ range: range, series: series, totals: Object.assign(totals, { net: totals.revenue - totals.refunds }), byKind: byKind });
    } catch (error) {
        // Error.
        console.log("Revenue failed: " + error.message);
        res.status(500).json({ message: "Charts load nahi ho paye." });
    }
});

// ---------------------------------------------------------------- EXPORT (CSV / Excel)

// cell: ek value ko CSV ke liye safe banata hai (quotes, comma, aur Excel formula injection se bachav).
function cell(value) {
    // Text.
    let text = value === undefined || value === null ? "" : value instanceof Date ? value.toISOString() : String(value);
    // = + - @ se shuru ho to formula na bane.
    if (/^[=+\-@]/.test(text)) {
        text = "'" + text;
    }
    // Quotes ke saath.
    return '"' + text.replace(/"/g, '""') + '"';
}

// sendTable: rows ko CSV ya Excel (xls) file ke roop me bhejta hai.
function sendTable(req, res, name, columns, rows) {
    // Format.
    const xls = req.query.format === "xls";
    // Header row aur data rows.
    const head = columns.map((c) => c[0]);
    const body = rows.map((r) => columns.map((c) => c[1](r)));
    // Aaj ki date.
    const stamp = new Date().toISOString().slice(0, 10);
    // Excel: HTML table jo Excel seedha khol leta hai.
    if (xls) {
        // HTML table.
        const html = "<html><head><meta charset=\"utf-8\"></head><body><table border=\"1\"><tr>" + head.map((h) => "<th>" + safeHtml(h) + "</th>").join("") + "</tr>" + body.map((r) => "<tr>" + r.map((v) => "<td>" + safeHtml(v instanceof Date ? v.toISOString() : v) + "</td>").join("") + "</tr>").join("") + "</table></body></html>";
        // Headers.
        res.setHeader("Content-Type", "application/vnd.ms-excel; charset=utf-8");
        res.setHeader("Content-Disposition", 'attachment; filename="' + name + "-" + stamp + '.xls"');
        // .end: file bhejo.
        res.end(html);
        return;
    }
    // CSV: BOM taaki Excel me Hindi/naam sahi dikhe.
    const csv = "\ufeff" + [head.map(cell).join(",")].concat(body.map((r) => r.map(cell).join(","))).join("\r\n");
    // Headers.
    res.setHeader("Content-Type", "text/csv; charset=utf-8");
    res.setHeader("Content-Disposition", 'attachment; filename="' + name + "-" + stamp + '.csv"');
    // .end: file bhejo.
    res.end(csv);
}

// GET /api/admin/export/bookings (?format=xls ho to Excel).
router.get("/export/bookings", adminAuth, async (req, res) => {
    // try: database error aa sakta hai.
    try {
        // Bookings, user ke saath (max 5000).
        const list = await Booking.find().populate("user", "name email phone").sort({ createdAt: -1 }).limit(5000);
        // File bhejo.
        sendTable(req, res, "rk-world-bookings", [
            ["Created", (b) => b.createdAt], ["PNR", (b) => b.pnr], ["Ticket no", (b) => b.ticketNo], ["Type", (b) => b.kind], ["Route", (b) => routeText(b)],
            ["Travel date", (b) => b.travelDate], ["Status", (b) => b.status], ["Customer", (b) => (b.user && b.user.name) || b.name], ["Email", (b) => (b.user && b.user.email) || b.email],
            ["Phone", (b) => (b.user && b.user.phone) || ""], ["Passengers", (b) => (b.passengers || []).length], ["Seats", (b) => (b.seats || []).join(" ")],
            ["Total (INR)", (b) => b.total], ["Coupon", (b) => (b.coupon && b.coupon.code) || ""], ["Discount", (b) => (b.coupon && b.coupon.discount) || ""],
            ["Payment", (b) => (b.payment && b.payment.status) || ""], ["Payment id", (b) => (b.payment && b.payment.paymentId) || ""], ["Refund", (b) => (b.refund && b.refund.status) || ""], ["Refund amount", (b) => (b.refund && b.refund.amount) || ""],
        ], list);
    } catch (error) {
        // Error.
        res.status(500).json({ message: "Export nahi ho paya." });
    }
});

// GET /api/admin/export/users.
router.get("/export/users", adminAuth, async (req, res) => {
    // try: database error aa sakta hai.
    try {
        // Users (password ke bina, max 5000).
        const list = await User.find().select("-password -avatar").sort({ createdAt: -1 }).limit(5000);
        // File bhejo.
        sendTable(req, res, "rk-world-users", [
            ["Joined", (u) => u.createdAt], ["Name", (u) => u.name], ["Email", (u) => u.email], ["Country code", (u) => u.countryCode], ["Phone", (u) => u.phone],
            ["Role", (u) => u.role], ["Status", (u) => u.status], ["Plan", (u) => (u.subscription && u.subscription.plan) || "free"], ["Last login", (u) => u.lastLogin],
        ], list);
    } catch (error) {
        // Error.
        res.status(500).json({ message: "Export nahi ho paya." });
    }
});

// ---------------------------------------------------------------- ERROR LOG (sirf owner: areaGuard baaki roles ko rokta hai)

// GET /api/admin/errors?page=1&source=
router.get("/errors", adminAuth, async (req, res) => {
    // try: database error aa sakta hai.
    try {
        // Page.
        const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
        const limit = 30;
        // Filter.
        const filter = req.query.source ? { source: String(req.query.source) } : {};
        // countDocuments + find.
        const total = await ErrorLog.countDocuments(filter);
        const items = await ErrorLog.find(filter).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit);
        // Jawab.
        res.json({ items: items, total: total, page: page, pages: Math.ceil(total / limit) });
    } catch (error) {
        // Error.
        res.status(500).json({ message: "Error log load nahi ho paya." });
    }
});

// DELETE /api/admin/errors: sab saaf.
router.delete("/errors", adminAuth, async (req, res) => {
    // try: database error aa sakta hai.
    try {
        // Sab hatao.
        await ErrorLog.deleteMany({});
        // Log aur jawab.
        await log(req, "Error log cleared", "all");
        res.json({ message: "Error log saaf ho gaya." });
    } catch (error) {
        // Error.
        res.status(500).json({ message: "Saaf nahi ho paya." });
    }
});

// Export.
module.exports = router;
