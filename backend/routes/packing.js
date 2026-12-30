// File: backend/routes/packing.js
// Kaam: Packing checklist: trip ke hisaab se saman ki list banana, tick karna, save karna.
// Kahan call hota hai: server.js me app.use("/api/packing", ...).
// Export: module.exports = router.

// express, model, login.
const express = require("express");
const mongoose = require("mongoose");
const PackingList = require("../models/PackingList");
const { protect } = require("../middleware/auth");

// Router.
const router = express.Router();

// build: trip ki detail se saman ki list banata hai.
// Kahan call hota hai: isi file ke POST /generate me.
function build(options) {
    // Items ki list.
    const items = [];
    // add: ek item jodta hai.
    function add(group, text) {
        items.push({ group: group, text: text, done: false });
    }
    // Zaruri cheezein.
    ["Government photo ID", "Printed or digital ticket", "Wallet, cash and cards", "Phone and charger", "Power bank", "Medicines and first aid"].forEach((t) => add("Essentials", t));
    // Videsh yatra.
    if (options.international) {
        ["Passport (6+ months validity)", "Visa and travel insurance", "Foreign currency / forex card", "Universal travel adapter"].forEach((t) => add("International", t));
    }
    // Kapde din ke hisaab se.
    const days = Math.min(Math.max(Number(options.days) || 3, 1), 30);
    // Kitne set kapde.
    const sets = Math.min(days, 7);
    add("Clothes", sets + " sets of daily clothes");
    add("Clothes", sets + " pairs of innerwear and socks");
    add("Clothes", "Comfortable walking shoes");
    // Mausam ke hisaab se.
    if (options.climate === "cold") {
        ["Heavy jacket", "Thermals", "Woollen cap and gloves", "Moisturiser and lip balm"].forEach((t) => add("Weather", t));
    } else if (options.climate === "hot") {
        ["Sunscreen", "Sunglasses and cap", "Light cotton clothes", "Reusable water bottle"].forEach((t) => add("Weather", t));
    } else if (options.climate === "rain") {
        ["Raincoat or umbrella", "Quick-dry clothes", "Waterproof bag cover", "Extra pair of footwear"].forEach((t) => add("Weather", t));
    } else {
        add("Weather", "Light jacket");
        add("Weather", "Umbrella");
    }
    // Trip ke type ke hisaab se.
    if (options.type === "beach") {
        ["Swimwear", "Flip-flops", "Beach towel", "Waterproof phone pouch"].forEach((t) => add("Trip extras", t));
    } else if (options.type === "trek") {
        ["Trekking shoes", "Backpack with rain cover", "Torch / headlamp", "Energy snacks", "Trekking poles"].forEach((t) => add("Trip extras", t));
    } else if (options.type === "business") {
        ["Formal clothes", "Laptop and charger", "Business cards", "Notebook and pen"].forEach((t) => add("Trip extras", t));
    } else {
        ["Day backpack", "Camera", "Offline maps downloaded"].forEach((t) => add("Trip extras", t));
    }
    // Toiletries.
    ["Toothbrush and paste", "Soap / shampoo", "Deodorant", "Hand sanitiser"].forEach((t) => add("Toiletries", t));
    // List wapas do.
    return items;
}

// GET /api/packing: meri lists.
router.get("/", protect, async (req, res) => {
    // try: database error aa sakta hai.
    try {
        // Lists.
        const items = await PackingList.find({ user: req.user._id }).sort({ updatedAt: -1 }).limit(30);
        // Jawab.
        res.json({ items: items });
    } catch (error) {
        // Error.
        res.status(500).json({ message: "Lists load nahi ho payin." });
    }
});

// POST /api/packing/generate: nayi list automatic banao.
router.post("/generate", protect, async (req, res) => {
    // try: database error aa sakta hai.
    try {
        // Title.
        const title = String(req.body.title || "").trim().slice(0, 60) || "My trip";
        // countDocuments: max 30 lists.
        if ((await PackingList.countDocuments({ user: req.user._id })) >= 30) {
            res.status(400).json({ message: "Zyada lists ho gayi, purani hatao." });
            return;
        }
        // Model.create: list save.
        const list = await PackingList.create({
            user: req.user._id,
            title: title,
            items: build({ days: req.body.days, climate: req.body.climate, type: req.body.type, international: Boolean(req.body.international) }),
        });
        // Jawab.
        res.status(201).json({ list: list });
    } catch (error) {
        // Error.
        res.status(500).json({ message: "List nahi ban payi." });
    }
});

// PUT /api/packing/:id: list ke items (tick / naye item) save.
router.put("/:id", protect, async (req, res) => {
    // try: database error aa sakta hai.
    try {
        // id check.
        if (!mongoose.isValidObjectId(req.params.id)) {
            res.status(400).json({ message: "Invalid id." });
            return;
        }
        // Items ko saaf karo (max 120).
        const items = (Array.isArray(req.body.items) ? req.body.items : []).slice(0, 120).map((i) => ({
            text: String((i && i.text) || "").trim().slice(0, 100),
            done: Boolean(i && i.done),
            group: String((i && i.group) || "").slice(0, 30),
        })).filter((i) => i.text);
        // findOneAndUpdate: sirf apni list.
        const list = await PackingList.findOneAndUpdate({ _id: req.params.id, user: req.user._id }, { $set: { items: items, title: String(req.body.title || "").trim().slice(0, 60) || "My trip" } }, { new: true });
        // Nahi mili.
        if (!list) {
            res.status(404).json({ message: "List nahi mili." });
            return;
        }
        // Jawab.
        res.json({ list: list });
    } catch (error) {
        // Error.
        res.status(500).json({ message: "List save nahi ho payi." });
    }
});

// DELETE /api/packing/:id: list hatao.
router.delete("/:id", protect, async (req, res) => {
    // try: id galat ho sakti hai.
    try {
        // Sirf apni.
        await PackingList.deleteOne({ _id: req.params.id, user: req.user._id });
        // Jawab.
        res.json({ message: "List hata di." });
    } catch (error) {
        // Error.
        res.status(400).json({ message: "List hata nahi payi." });
    }
});

// Export.
module.exports = router;
