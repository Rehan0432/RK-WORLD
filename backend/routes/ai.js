// File: backend/routes/ai.js
// Kaam: AI wali API: travel chat, itinerary plan, translation aur photo (vision) analysis.
// Kahan call hoti hai: server.js me app.use("/api/ai", require("./routes/ai")) se lagayi jati hai.
// Kya export karti hai: router (express Router) - ye server.js me /api/ai par use hota hai.

// express package se express aata hai, router banane ke liye
const express = require("express");

// services/vision.js se askVision aa raha hai, photo ko AI se samajhne ke liye
const { askVision } = require("../services/vision");

// services/aiProvider.js se askAI aa raha hai, AI ko text messages bhejne ke liye
const { askAI } = require("../services/aiProvider");
// optionalUser: login ho to user ka naam milta hai.
const { optionalUser } = require("../middleware/auth");

// personLine: assistant ko batata hai ki saamne kaun user hai (naam, email).
// Kahan call hota hai: isi file ke /chat route me.
function personLine(req) {
    // Login hai to naam batao.
    if (req.user) {
        // Pehla naam.
        const first = String(req.user.name || "").trim().split(/\s+/)[0];
        // Line wapas do.
        return "The signed-in user is " + req.user.name + " (first name: " + first + ", email: " + req.user.email + "). Greet them by their first name. If they ask who they are, what their name is, or 'who am I', answer with this name and email. Never say you do not know their name. ";
    }
    // Login nahi hai.
    return "The user is not signed in, so you do not know their name. If they ask who they are, say you can only know it after they sign in. ";
}

// router: is file ke saare routes yaha jodenge
const router = express.Router();

// POST /api/ai/chat - travel assistant se baat
// async/await: AI ka jawab aane tak ruk kar kaam karta hai
router.post("/chat", optionalUser, async (req, res) => {
    // try: yaha error aa sakta hai isliye try me rakha
    try {
        // req.body: frontend se aayi messages ki list
        const messages = req.body.messages;

        // if: agar messages list nahi hai ya khaali hai
        if (!Array.isArray(messages) || messages.length === 0) {
            // 400 status ke saath json message bhejo
            res.status(400).json({
                // message = "Send a conversation message."
                message: "Send a conversation message.",
            // object ka end
            });
            // function yahin rok do
            return;
        // if block ka end
        }

        // safe: aakhri 12 messages lo aur har message saaf karo
        const safe = messages
            // aakhri 12 messages
            .slice(-12)
            // role assistant ya user rakho, content max 6000 characters
            .map((item) => ({
                // role = item.role === "assistant" ? "assistan...
                role:
                    // item (upar ke call / list ka hissa)
                    item.role === "assistant"
                        // ternary: shart sach ho to ye value / UI
                        ? "assistant"
                        // ternary: shart galat ho to ye value / UI
                        : "user",
                // content = String(item.content || "").slice( 0, ...
                content: String(item.content || "").slice(
                    // argument: 0
                    0,
                    // argument: 6000
                    6000,
                // call ka end: String().slice(...) ke arguments yahan khatam
                ),
            // object ka end
            }));

        // AI se jawab maango, system prompt ke saath
        const result = await askAI(
            // argument: safe
            safe,
            // argument: "You are RK World, a careful global t...
            personLine(req) +
            "You are RK World, a careful global travel assistant. Be practical, ask for missing details, distinguish estimates from verified facts, never invent live flights, hotel availability, GPS, weather, visa rules or emergency numbers. For safety, recommend official sources.",
        // call ka end: askAI(...) ke arguments yahan khatam
        );

        // json: AI ka result bhejo
        res.json(result);
    // catch: try me error aaye to yahan aata hai
    } catch (error) {
        // catch: koi error aaye to yaha aayega
        // error ka status (na ho to 500) ke saath json message bhejo
        res.status(error.status || 500).json({
            // message = "The AI assistant is temporarily unav...
            message:
                // value: "The AI assistant is temporarily unav...
                "The AI assistant is temporarily unavailable.",
        // object ka end
        });
    // catch block ka end
    }
// function ka end (yahan function band hota hai)
});

// POST /api/ai/plan - trip ka itinerary banana
router.post("/plan", async (req, res) => {
    // try: yaha error aa sakta hai isliye try me rakha
    try {
        // req.body: frontend se aaya trip ka form
        const f = req.body;

        // if: agar destination, origin, dates ya budget me se kuch bhi nahi hai
        if (
            // !f.destination ||
            !f.destination ||
            // !f.origin ||
            !f.origin ||
            // !f.dates ||
            !f.dates ||
            // !f.budget
            !f.budget
        // if ka end
        ) {
            // 400 status ke saath json message bhejo
            res.status(400).json({
                // message = "Origin, destination, dates and budge...
                message:
                    // value: "Origin, destination, dates and budge...
                    "Origin, destination, dates and budget are required.",
            // object ka end
            });
            // function yahin rok do
            return;
        // if block ka end
        }

        // prompt: AI ko kya banana hai ye likhte hain
        const prompt =
            // value: "Create a realistic draft itinerary f...
            "Create a realistic draft itinerary from " +
            // JSON (upar ke call / list ka hissa)
            JSON.stringify(f) +
            // value: ". Include day-by-day schedule, estim...
            ". Include day-by-day schedule, estimated expense categories, transport considerations, accommodation style, food ideas, packing checklist and assumptions. Do not claim live availability, exact prices, current rules or verified routes. Label costs as estimates and ask the user to verify.";

        // AI se itinerary maango
        const result = await askAI(
            // argument: [{ role: "user", content: prompt }]
            [{ role: "user", content: prompt }],
            // argument: "You are a meticulous travel planner....
            "You are a meticulous travel planner. Produce a clear, useful itinerary. Avoid fabricating provider data, schedules, route times or official entry requirements.",
        // call ka end: askAI(...) ke arguments yahan khatam
        );

        // json: itinerary aur AI configured hai ya nahi bhejo
        res.json({
            // itinerary = result.answer
            itinerary: result.answer,
            // aiConfigured = result.configured
            aiConfigured: result.configured,
        // object ka end
        });
    // catch: try me error aaye to yahan aata hai
    } catch (error) {
        // catch: koi error aaye to yaha aayega
        // error ka status (na ho to 500) ke saath json message bhejo
        res.status(error.status || 500).json({
            // message = "Could not generate the itinerary."
            message: "Could not generate the itinerary.",
        // object ka end
        });
    // catch block ka end
    }
// function ka end (yahan function band hota hai)
});

// POST /api/ai/translate - text ka translation
router.post("/translate", async (req, res) => {
    // try: yaha error aa sakta hai isliye try me rakha
    try {
        // req.body: text, source language aur target language
        const { text, source, target } = req.body;

        // if: agar text ya target language nahi hai
        if (!text || !target) {
            // 400 status ke saath json message bhejo
            res.status(400).json({
                // message = "Text and target language are required."
                message:
                    // value: "Text and target language are required."
                    "Text and target language are required.",
            // object ka end
            });
            // function yahin rok do
            return;
        // if block ka end
        }

        // AI se translation maango
        const result = await askAI(
            // argument: [ { role: "user", content: "Translate...
            [
                // list ka item: { role: "user", content: "Translate t...
                {
                    // role = "user"
                    role: "user",
                    // content = "Translate this text from " + (source...
                    content:
                        // value: "Translate this text from "
                        "Translate this text from " +
                        // (source || "auto-detected language") +
                        (source || "auto-detected language") +
                        // value: " to "
                        " to " +
                        // target (upar ke call / list ka hissa)
                        target +
                        // value: ". Return translation first, then a s...
                        ". Return translation first, then a short pronunciation hint if useful. Text: " +
                        // String (upar ke call / list ka hissa)
                        String(text).slice(0, 4000),
                // object ka end
                },
            // list (array) ka end
            ],
            // argument: "You are a precise multilingual trave...
            "You are a precise multilingual travel translator. Preserve meaning, names and tone. Mention ambiguity instead of guessing.",
        // call ka end: askAI(...) ke arguments yahan khatam
        );

        // json: translation aur AI configured hai ya nahi bhejo
        res.json({
            // translation = result.answer
            translation: result.answer,
            // aiConfigured = result.configured
            aiConfigured: result.configured,
        // object ka end
        });
    // catch: try me error aaye to yahan aata hai
    } catch (error) {
        // catch: koi error aaye to yaha aayega
        // error ka status (na ho to 500) ke saath json message bhejo
        res.status(error.status || 500).json({
            // message = "Translation unavailable."
            message: "Translation unavailable.",
        // object ka end
        });
    // catch block ka end
    }
// function ka end (yahan function band hota hai)
});

// POST /api/ai/vision - photo ko AI se samajhna
router.post("/vision", async (req, res) => {
    // try: yaha error aa sakta hai isliye try me rakha
    try {
        // req.body: image (data url) aur prompt
        const { image, prompt } = req.body;

        // if: agar image nahi hai ya data:image/ se shuru nahi hoti
        if (
            // !image ||
            !image ||
            // !String(image).startsWith("data:image/")
            !String(image).startsWith("data:image/")
        // if ka end
        ) {
            // 400 status ke saath json message bhejo
            res.status(400).json({
                // message = "Upload a valid image."
                message: "Upload a valid image.",
            // object ka end
            });
            // function yahin rok do
            return;
        // if block ka end
        }

        // if: agar .env me GROQ_API_KEY nahi hai
        if (!process.env.GROQ_API_KEY) {
            // 503 status ke saath json message bhejo
            res.status(503).json({
                // message = "Add GROQ_API_KEY in backend/.env to ...
                message:
                    // value: "Add GROQ_API_KEY in backend/.env to ...
                    "Add GROQ_API_KEY in backend/.env to enable photo analysis.",
            // object ka end
            });
            // function yahin rok do
            return;
        // if block ka end
        }

        // text: user ka prompt, na ho to default prompt
        const text = String(
            // prompt (upar ke call / list ka hissa)
            prompt ||
                // value: "Describe this travel photo. Identify...
                "Describe this travel photo. Identify possible landmark, visible text, food or context. State uncertainty and do not claim exact location without evidence.",
        // call ka end: String(...) ke arguments yahan khatam
        );

        // AI se photo ka description maango
        const result = await askVision(image, text);

        // json: answer aur model ka naam bhejo
        res.json({
            // answer = result.answer || "No description retu...
            answer: result.answer || "No description returned.",
            // model = result.model
            model: result.model,
        // object ka end
        });
    // catch: try me error aaye to yahan aata hai
    } catch (error) {
        // catch: koi error aaye to yaha aayega
        // error ka status (na ho to 502) ke saath json message bhejo
        res.status(error.status || 502).json({
            // message = error.message || "Image analysis is t...
            message:
                // error (upar ke call / list ka hissa)
                error.message ||
                // value: "Image analysis is temporarily unavai...
                "Image analysis is temporarily unavailable.",
        // object ka end
        });
    // catch block ka end
    }
// function ka end (yahan function band hota hai)
});

// Ye export hoti hai, ab ise server.js me require kiya jata hai
module.exports = router;
