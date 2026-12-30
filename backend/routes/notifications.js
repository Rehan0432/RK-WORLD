// File: backend/routes/notifications.js
// Kaam: Website ki bell notifications: list, padha hua mark karna, hatana.
// Kahan call hota hai: server.js me app.use("/api/notifications", ...).
// Export: module.exports = router.

// express router.
const express = require("express");
// Notification model aur login check.
const Notification = require("../models/Notification");
const { protect } = require("../middleware/auth");

// Router banao.
const router = express.Router();

// GET /api/notifications: latest 30 aur unread ginti.
router.get("/", protect, async (req, res) => {
    // try: database error aa sakta hai.
    try {
        // Latest 30.
        const items = await Notification.find({ user: req.user._id }).sort({ createdAt: -1 }).limit(30);
        // countDocuments: kitne unread hain.
        const unread = await Notification.countDocuments({ user: req.user._id, read: false });
        // Jawab.
        res.json({ items: items, unread: unread });
    } catch (error) {
        // Error.
        res.status(500).json({ message: "Notifications load nahi ho payin." });
    }
});

// POST /api/notifications/read-all: sab padhe hue mark.
router.post("/read-all", protect, async (req, res) => {
    // try: database error aa sakta hai.
    try {
        // updateMany: sab read=true.
        await Notification.updateMany({ user: req.user._id, read: false }, { $set: { read: true } });
        // Jawab.
        res.json({ message: "Sab padhe hue mark ho gaye." });
    } catch (error) {
        // Error.
        res.status(500).json({ message: "Mark nahi ho paya." });
    }
});

// POST /api/notifications/:id/read: ek notification padhi hui.
router.post("/:id/read", protect, async (req, res) => {
    // try: id galat ho sakti hai.
    try {
        // updateOne: sirf apni notification.
        await Notification.updateOne({ _id: req.params.id, user: req.user._id }, { $set: { read: true } });
        // Jawab.
        res.json({ message: "ok" });
    } catch (error) {
        // Error.
        res.status(400).json({ message: "Mark nahi ho paya." });
    }
});

// DELETE /api/notifications/:id: notification hatao.
router.delete("/:id", protect, async (req, res) => {
    // try: id galat ho sakti hai.
    try {
        // Sirf apni delete ho.
        await Notification.deleteOne({ _id: req.params.id, user: req.user._id });
        // Jawab.
        res.json({ message: "Hata di gayi." });
    } catch (error) {
        // Error.
        res.status(400).json({ message: "Hata nahi payi." });
    }
});

// Export.
module.exports = router;
