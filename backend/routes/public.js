// File: backend/routes/public.js
// Kaam: Bina login ke dikhne wali public API: page ka SEO (meta title/description), website ki media settings aur published places.
// Kahan call hoti hai: server.js me app.use("/api/public", require("./routes/public")) se lagayi jati hai.
// Kya export karti hai: router (express Router) - ye server.js me /api/public par use hota hai.

// express package se express aata hai, router banane ke liye
const express = require("express");

// models/SeoPage.js se SeoPage model aa raha hai, page ka meta title aur meta description padhne ke liye
const SeoPage = require("../models/SeoPage");

// models/Place.js se Place model aa raha hai, admin ke jode hue places padhne ke liye
const Place = require("../models/Place");

// services/media.js se getMedia aa raha hai, website ki photos/videos/brand settings padhne ke liye
const { getMedia } = require("../services/media");

// router: is file ke saare routes yaha jodenge
const router = express.Router();

// Website har page ke liye yahan se meta title aur meta description leti hai.
// GET /api/public/seo?path=/about
// async/await: database ka jawab aane tak ruk kar kaam karta hai
router.get("/seo", async (req, res) => {
    // try: yaha error aa sakta hai isliye try me rakha
    try {
        // query se page ka path lo, na ho to "/"
        const path = String(req.query.path || "/");

        // path wala SeoPage dhundho, sirf metaTitle aur metaDescription lo
        const page = await SeoPage.findOne({
            // path = path
            path: path,
        // object ka end
        }).select("metaTitle metaDescription");

        // if: agar is path ka page nahi mila
        if (!page) {
            // json: found false bhejo
            res.json({ found: false });
            // function yahin rok do
            return;
        // if block ka end
        }

        // json: meta title aur meta description bhejo
        res.json({
            // found = true
            found: true,
            // metaTitle = page.metaTitle
            metaTitle: page.metaTitle,
            // metaDescription = page.metaDescription
            metaDescription: page.metaDescription,
        // object ka end
        });
    // catch: try me error aaye to yahan aata hai
    } catch (error) {
        // catch: koi error aaye to yaha aayega
        // 500 status ke saath json bhejo
        res.status(500).json({ found: false });
    // catch block ka end
    }
// function ka end (yahan function band hota hai)
});

// Website ki photos / videos / brand (admin panel -> Images & Videos)
router.get("/media", async (req, res) => {
    // try: yaha error aa sakta hai isliye try me rakha
    try {
        // media settings database se lao
        const media = await getMedia();

        // json: media bhejo
        res.json({ media: media });
    // catch: try me error aaye to yahan aata hai
    } catch (error) {
        // catch: koi error aaye to yaha aayega
        // json: khaali media bhejo
        res.json({ media: {} });
    // catch block ka end
    }
// function ka end (yahan function band hota hai)
});

// Admin ne jo places jode hain (sirf published)
router.get("/places", async (req, res) => {
    // try: yaha error aa sakta hai isliye try me rakha
    try {
        // published places lo, naye pehle, maximum 200
        const places = await Place.find({ published: true })
            // .sort: list ke items par kaam karta hai
            .sort({ createdAt: -1 })
            // chain: pichle result par .limit call karte hain
            .limit(200);

        // json: places bhejo
        res.json({ places: places });
    // catch: try me error aaye to yahan aata hai
    } catch (error) {
        // catch: koi error aaye to yaha aayega
        // 500 status ke saath khaali places bhejo
        res.status(500).json({ places: [] });
    // catch block ka end
    }
// function ka end (yahan function band hota hai)
});

// GET /api/public/places/:slug - ek place ki detail
router.get("/places/:slug", async (req, res) => {
    // try: yaha error aa sakta hai isliye try me rakha
    try {
        // params: URL se slug lo aur published place dhundho
        const place = await Place.findOne({
            // slug = req.params.slug
            slug: req.params.slug,
            // published = true
            published: true,
        // object ka end
        });

        // if: agar place nahi mila
        if (!place) {
            // 404 status ke saath json message bhejo
            res.status(404).json({
                // message = "Place not found."
                message: "Place not found.",
            // object ka end
            });
            // function yahin rok do
            return;
        // if block ka end
        }

        // json: place bhejo
        res.json({ place: place });
    // catch: try me error aaye to yahan aata hai
    } catch (error) {
        // catch: koi error aaye to yaha aayega
        // 500 status ke saath json message bhejo
        res.status(500).json({
            // message = "Could not load the place."
            message: "Could not load the place.",
        // object ka end
        });
    // catch block ka end
    }
// function ka end (yahan function band hota hai)
});

// Ye export hoti hai, ab ise server.js me require kiya jata hai
// GET /api/public/reviews: website par dikhane ke liye reviews aur average rating.
router.get("/reviews", async (req, res) => {
    // try: database error aa sakta hai.
    try {
        // Review model yahin laate hain.
        const Review = require("../models/Review");
        // Visible reviews, naye pehle.
        const items = await Review.find({ visible: true }).sort({ createdAt: -1 }).limit(60);
        // Average rating nikalo.
        const total = items.reduce((sum, r) => sum + r.rating, 0);
        // Jawab (user id nahi bhejte).
        res.json({
            average: items.length ? Math.round((total / items.length) * 10) / 10 : 0,
            count: items.length,
            items: items.map((r) => ({ id: r._id, name: r.name, kind: r.kind, place: r.place, rating: r.rating, text: r.text, createdAt: r.createdAt })),
        });
    } catch (error) {
        // Error par khaali.
        res.json({ average: 0, count: 0, items: [] });
    }
});

module.exports = router;
