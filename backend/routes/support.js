// File: backend/routes/support.js
// Kaam: Support ticket: user ticket banata hai aur admin ke saath replies chalte hain.
// Kahan call hota hai: server.js me app.use("/api/support", ...).
// Export: module.exports = router.

// express, model, login check.
const express = require("express");
const mongoose = require("mongoose");
const crypto = require("crypto");
const SupportTicket = require("../models/SupportTicket");
const { protect } = require("../middleware/auth");

// Router.
const router = express.Router();

// refCode: RKT-XXXXXX jaisa ticket number.
function refCode() {
    // Akshar jo confuse na karein.
    const letters = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    // 6 akshar.
    let out = "";
    for (let i = 0; i < 6; i++) {
        out += letters[crypto.randomInt(0, letters.length)];
    }
    // Wapas do.
    return "RKT-" + out;
}

// loadOwn: apna ticket laata hai.
async function loadOwn(req, res) {
    // id sahi hai?
    if (!mongoose.isValidObjectId(req.params.id)) {
        res.status(400).json({ message: "Invalid ticket id." });
        return null;
    }
    // Ticket dhundo.
    const ticket = await SupportTicket.findById(req.params.id);
    // Nahi mila ya kisi aur ka hai.
    if (!ticket || String(ticket.user) !== String(req.user._id)) {
        res.status(404).json({ message: "Ticket nahi mila." });
        return null;
    }
    // Wapas do.
    return ticket;
}

// POST /api/support/tickets: naya ticket.
router.post("/tickets", protect, async (req, res) => {
    // try: database error aa sakta hai.
    try {
        // Subject aur message.
        const subject = String(req.body.subject || "").trim().slice(0, 120);
        const text = String(req.body.message || "").trim().slice(0, 3000);
        // Dono zaruri.
        if (!subject || !text) {
            res.status(400).json({ message: "Subject aur message dono likho." });
            return;
        }
        // Category sirf allowed me se.
        const allowed = ["booking", "payment", "refund", "account", "other"];
        const category = allowed.includes(req.body.category) ? req.body.category : "other";
        // Model.create: ticket.
        const ticket = await SupportTicket.create({
            user: req.user._id,
            ref: refCode(),
            subject: subject,
            category: category,
            bookingRef: String(req.body.bookingRef || "").trim().slice(0, 20),
            messages: [{ from: "user", name: req.user.name, text: text }],
        });
        // Jawab.
        res.status(201).json({ ticket: ticket, message: "Ticket ban gaya: " + ticket.ref });
    } catch (error) {
        // Error.
        res.status(500).json({ message: "Ticket nahi ban paya." });
    }
});

// GET /api/support/tickets: mere tickets.
router.get("/tickets", protect, async (req, res) => {
    // try: database error aa sakta hai.
    try {
        // Latest pehle.
        const items = await SupportTicket.find({ user: req.user._id }).sort({ updatedAt: -1 }).limit(100);
        // Jawab.
        res.json({ items: items });
    } catch (error) {
        // Error.
        res.status(500).json({ message: "Tickets load nahi ho paye." });
    }
});

// GET /api/support/tickets/:id: ek ticket baatcheet ke saath.
router.get("/tickets/:id", protect, async (req, res) => {
    // try: database error aa sakta hai.
    try {
        // Apna ticket.
        const ticket = await loadOwn(req, res);
        // Nahi mila.
        if (!ticket) {
            return;
        }
        // Jawab.
        res.json({ ticket: ticket });
    } catch (error) {
        // Error.
        res.status(500).json({ message: "Ticket load nahi ho paya." });
    }
});

// POST /api/support/tickets/:id/reply: user ka jawab.
router.post("/tickets/:id/reply", protect, async (req, res) => {
    // try: database error aa sakta hai.
    try {
        // Apna ticket.
        const ticket = await loadOwn(req, res);
        // Nahi mila.
        if (!ticket) {
            return;
        }
        // Band ticket par reply nahi.
        if (ticket.status === "closed") {
            res.status(400).json({ message: "Ye ticket band ho chuka hai. Naya ticket banao." });
            return;
        }
        // Message.
        const text = String(req.body.message || "").trim().slice(0, 3000);
        // Khaali nahi.
        if (!text) {
            res.status(400).json({ message: "Message likho." });
            return;
        }
        // Message jodo aur status open karo.
        ticket.messages.push({ from: "user", name: req.user.name, text: text });
        ticket.status = "open";
        // Save.
        await ticket.save();
        // Jawab.
        res.json({ ticket: ticket });
    } catch (error) {
        // Error.
        res.status(500).json({ message: "Reply nahi ja paya." });
    }
});

// POST /api/support/tickets/:id/close: user khud ticket band kare.
router.post("/tickets/:id/close", protect, async (req, res) => {
    // try: database error aa sakta hai.
    try {
        // Apna ticket.
        const ticket = await loadOwn(req, res);
        // Nahi mila.
        if (!ticket) {
            return;
        }
        // Band karo.
        ticket.status = "closed";
        await ticket.save();
        // Jawab.
        res.json({ ticket: ticket });
    } catch (error) {
        // Error.
        res.status(500).json({ message: "Ticket band nahi ho paya." });
    }
});

// Export.
module.exports = router;
