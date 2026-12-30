// File: backend/routes/expenses.js
// Kaam: Login kiye hue user ke kharche (expenses) dikhata hai (GET) aur naya kharcha save karta hai (POST).
// Kahan call hoti hai: server.js me app.use("/api/expenses", require("./routes/expenses")) se lagayi jati hai.
// Kya export karti hai: router (express Router) - ye server.js me /api/expenses par use hota hai.

// express package se express aata hai, router banane ke liye
const express = require("express");

// models/Expense.js se Expense model aa raha hai, kharche database me save/padhne ke liye
const Expense = require("../models/Expense");

// middleware/auth.js se protect aa raha hai, login check karne ke liye
const { protect } = require("../middleware/auth");

// router: is file ke saare routes yaha jodenge
const router = express.Router();

// GET /api/expenses - user ke saare kharche
// async/await: database ka jawab aane tak ruk kar kaam karta hai
router.get("/", protect, async (req, res) => {
    // try: yaha error aa sakta hai isliye try me rakha
    try {
        // is user ke kharche lo, naye pehle (spentAt ulta)
        const expenses = await Expense.find({
            // user = req.user._id
            user: req.user._id,
        // object ka end
        }).sort({
            // spentAt = -1
            spentAt: -1,
        // object ka end
        });

        // json: expenses bhejo
        res.json({ expenses });
    // catch: try me error aaye to yahan aata hai
    } catch (error) {
        // catch: koi error aaye to yaha aayega
        // 500 status ke saath json message bhejo
        res.status(500).json({
            // message = "Could not load expenses."
            message: "Could not load expenses.",
        // object ka end
        });
    // catch block ka end
    }
// function ka end (yahan function band hota hai)
});

// POST /api/expenses - naya kharcha save karna
router.post("/", protect, async (req, res) => {
    // try: yaha error aa sakta hai isliye try me rakha
    try {
        // req.body: frontend se aaya kharche ka data
        const { title, category, amount, currency, note } =
            // req (upar ke call / list ka hissa)
            req.body;

        // if: agar title nahi hai, amount nahi hai ya amount 0 se kam hai
        if (
            // !title ||
            !title ||
            // amount (upar ke call / list ka hissa)
            amount === undefined ||
            // Number (upar ke call / list ka hissa)
            Number(amount) < 0
        // if ka end
        ) {
            // 400 status ke saath json message bhejo
            res.status(400).json({
                // message = "A title and valid amount are required."
                message:
                    // value: "A title and valid amount are required."
                    "A title and valid amount are required.",
            // object ka end
            });
            // function yahin rok do
            return;
        // if block ka end
        }

        // Model.create: database me naya kharcha banao
        const expense = await Expense.create({
            // user = req.user._id
            user: req.user._id,
            // title = title
            title,
            // category = category
            category,
            // amount = Number(amount)
            amount: Number(amount),
            // currency = currency
            currency,
            // note = note
            note,
        // object ka end
        });

        // 201 status (created) ke saath json me expense bhejo
        res.status(201).json({ expense });
    // catch: try me error aaye to yahan aata hai
    } catch (error) {
        // catch: koi error aaye to yaha aayega
        // 500 status ke saath json message bhejo
        res.status(500).json({
            // message = "Could not save expense."
            message: "Could not save expense.",
        // object ka end
        });
    // catch block ka end
    }
// function ka end (yahan function band hota hai)
});

// Ye export hoti hai, ab ise server.js me require kiya jata hai
module.exports = router;
