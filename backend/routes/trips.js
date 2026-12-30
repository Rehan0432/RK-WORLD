// File: backend/routes/trips.js
// Kaam: Login kiye hue user ke trips dikhata hai (GET) aur naya trip save karta hai (POST).
// Kahan call hoti hai: server.js me app.use("/api/trips", require("./routes/trips")) se lagayi jati hai.
// Kya export karti hai: router (express Router) - ye server.js me /api/trips par use hota hai.

// express package se express aata hai, router banane ke liye
const express = require("express");

// models/Trip.js se Trip model aa raha hai, trips database me save/padhne ke liye
const Trip = require("../models/Trip");

// middleware/auth.js se protect aa raha hai, login check karne ke liye
const { protect } = require("../middleware/auth");

// router: is file ke saare routes yaha jodenge
const router = express.Router();

// GET /api/trips - user ke saare trips
// async/await: database ka jawab aane tak ruk kar kaam karta hai
router.get("/", protect, async (req, res) => {
    // try: yaha error aa sakta hai isliye try me rakha
    try {
        // is user ke trips lo, naye pehle (createdAt ulta)
        const trips = await Trip.find({
            // user = req.user._id
            user: req.user._id,
        // object ka end
        }).sort({
            // createdAt = -1
            createdAt: -1,
        // object ka end
        });

        // json: trips bhejo
        res.json({ trips });
    // catch: try me error aaye to yahan aata hai
    } catch (error) {
        // catch: koi error aaye to yaha aayega
        // 500 status ke saath json message bhejo
        res.status(500).json({
            // message = "Could not load trips."
            message: "Could not load trips.",
        // object ka end
        });
    // catch block ka end
    }
// function ka end (yahan function band hota hai)
});

// POST /api/trips - naya trip save karna
router.post("/", protect, async (req, res) => {
    // try: yaha error aa sakta hai isliye try me rakha
    try {
        // req.body: frontend se aaya trip ka saara data
        const {
            // title ko object se nikal kar variable banate hain
            title,
            // destination ko object se nikal kar variable banate hain
            destination,
            // origin ko object se nikal kar variable banate hain
            origin,
            // startDate ko object se nikal kar variable banate hain
            startDate,
            // endDate ko object se nikal kar variable banate hain
            endDate,
            // budget ko object se nikal kar variable banate hain
            budget,
            // currency ko object se nikal kar variable banate hain
            currency,
            // travelers ko object se nikal kar variable banate hain
            travelers,
            // itinerary ko object se nikal kar variable banate hain
            itinerary,
        // object ka end
        } = req.body;

        // if: agar destination nahi di gayi
        if (!destination) {
            // 400 status ke saath json message bhejo
            res.status(400).json({
                // message = "Destination is required."
                message: "Destination is required.",
            // object ka end
            });
            // function yahin rok do
            return;
        // if block ka end
        }

        // Model.create: database me naya trip banao (title na ho to destination use hoga)
        const trip = await Trip.create({
            // user = req.user._id
            user: req.user._id,
            // title = title || destination
            title: title || destination,
            // destination = destination
            destination,
            // origin = origin
            origin,
            // startDate = startDate
            startDate,
            // endDate = endDate
            endDate,
            // budget = budget
            budget,
            // currency = currency
            currency,
            // travelers = travelers
            travelers,
            // itinerary = itinerary
            itinerary,
        // object ka end
        });

        // 201 status (created) ke saath json me trip bhejo
        res.status(201).json({ trip });
    // catch: try me error aaye to yahan aata hai
    } catch (error) {
        // catch: koi error aaye to yaha aayega
        // 500 status ke saath json message bhejo
        res.status(500).json({
            // message = "Could not save trip."
            message: "Could not save trip.",
        // object ka end
        });
    // catch block ka end
    }
// function ka end (yahan function band hota hai)
});

// Ye export hoti hai, ab ise server.js me require kiya jata hai
module.exports = router;
