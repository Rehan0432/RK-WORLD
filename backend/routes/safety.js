// File: backend/routes/safety.js
// Kaam: Emergency contacts save karna aur SOS button (contacts ko email + admin ko high-priority ticket).
// Kahan call hota hai: server.js me app.use("/api/safety", ...).
// Export: module.exports = router.

// express, models, helpers.
const express = require("express");
const crypto = require("crypto");
const User = require("../models/User");
const SupportTicket = require("../models/SupportTicket");
const { protect } = require("../middleware/auth");
const { rateLimit } = require("../middleware/rateLimit");
const { notify, sendBrandedMail, safeHtml } = require("../services/notify");

// Router.
const router = express.Router();

// GET /api/safety/contacts: mere emergency contacts.
router.get("/contacts", protect, (req, res) => {
    // Jawab.
    res.json({ contacts: req.user.emergencyContacts || [] });
});

// PUT /api/safety/contacts: contacts ki poori list save (max 5).
router.put("/contacts", protect, async (req, res) => {
    // try: database error aa sakta hai.
    try {
        // List ko saaf karo.
        const list = (Array.isArray(req.body.contacts) ? req.body.contacts : [])
            .slice(0, 5)
            .map((c) => ({
                name: String((c && c.name) || "").trim().slice(0, 60),
                phone: String((c && c.phone) || "").trim().slice(0, 20),
                email: String((c && c.email) || "").trim().toLowerCase().slice(0, 100),
                relation: String((c && c.relation) || "").trim().slice(0, 30),
            }))
            .filter((c) => c.name && (c.phone || c.email));
        // Email diya hai to format check.
        const badEmail = list.find((c) => c.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c.email));
        // Galat email.
        if (badEmail) {
            res.status(400).json({ message: badEmail.name + " ka email sahi nahi hai." });
            return;
        }
        // updateOne: save.
        await User.updateOne({ _id: req.user._id }, { $set: { emergencyContacts: list } });
        // Jawab.
        res.json({ contacts: list, message: "Emergency contacts save ho gaye." });
    } catch (error) {
        // Error.
        res.status(500).json({ message: "Contacts save nahi ho paye." });
    }
});

// POST /api/safety/sos: SOS (ghante me max 5 baar).
router.post("/sos", protect, rateLimit({ name: "sos", windowMs: 60 * 60 * 1000, max: 5, message: "SOS bahut baar dabaya gaya. Seedha 112 par call karo." }), async (req, res) => {
    // try: email ya database error aa sakta hai.
    try {
        // Location aur note.
        const lat = Number(req.body.lat);
        const lng = Number(req.body.lng);
        const note = String(req.body.note || "").trim().slice(0, 300);
        // Location hai to Google Maps link.
        const hasLoc = Number.isFinite(lat) && Number.isFinite(lng);
        const map = hasLoc ? "https://www.google.com/maps?q=" + lat.toFixed(6) + "," + lng.toFixed(6) : "";
        // Message ka text.
        const text = "SOS from " + req.user.name + " (" + req.user.email + (req.user.phone ? ", " + (req.user.countryCode || "") + req.user.phone : "") + ")." + (map ? " Location: " + map : " Location not shared.") + (note ? " Note: " + note : "");
        // Admin ke liye high priority ticket.
        await SupportTicket.create({
            user: req.user._id,
            ref: "SOS-" + crypto.randomBytes(3).toString("hex").toUpperCase(),
            subject: "SOS alert from " + req.user.name,
            category: "sos",
            priority: "high",
            messages: [{ from: "user", name: req.user.name, text: text }],
        });
        // Contacts ko email.
        let sent = 0;
        // Har contact jisme email ho.
        for (const c of req.user.emergencyContacts || []) {
            // Email nahi to chhodo.
            if (!c.email) {
                continue;
            }
            // Branded email bhejo.
            const ok = await sendBrandedMail(c.email, "URGENT: " + req.user.name + " needs help", "Emergency alert from " + safeHtml(req.user.name), [
                "Hello " + safeHtml(c.name) + ", <b>" + safeHtml(req.user.name) + "</b> pressed the SOS button on RK World and may need help.",
                map ? 'Last shared location: <a href="' + safeHtml(map) + '">' + safeHtml(map) + "</a>" : "Location was not shared.",
                note ? "Message: " + safeHtml(note) : "Please try to call them right away.",
                req.user.phone ? "Phone: " + safeHtml((req.user.countryCode || "") + req.user.phone) : "",
            ].filter(Boolean), map ? { text: "Open location", url: map } : null);
            // Gin lo.
            if (ok) {
                sent++;
            }
        }
        // Support ko bhi batao.
        if (process.env.SUPPORT_EMAIL) {
            await sendBrandedMail(process.env.SUPPORT_EMAIL, "SOS alert: " + req.user.name, "SOS alert", [safeHtml(text)], null);
        }
        // User ko bell notification.
        await notify(req.user._id, "SOS sent", "Aapka SOS support team ko bhej diya gaya hai. Zaroorat ho to 112 par call karo.", "/safety", "system");
        // Jawab.
        res.json({ message: "SOS bhej diya gaya. Support team ko alert mil gaya." + (sent ? " " + sent + " contact ko email gayi." : " Emergency contact me email nahi thi, isliye contacts ko email nahi gayi."), contactsEmailed: sent });
    } catch (error) {
        // Error terminal me.
        console.log("SOS failed: " + error.message);
        // Error jawab.
        res.status(500).json({ message: "SOS nahi ja paya. Turant 112 par call karo." });
    }
});

// Export.
module.exports = router;
