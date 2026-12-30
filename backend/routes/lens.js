// File: backend/routes/lens.js
// Kaam: Google Lens jaisa photo scanner. User ki photo AI (vision) se pehchanta hai,
//       phir SerpApi se us jagah ki jaankari, aas-paas ke attractions, restaurants aur hotels laata hai.
// Kahan call hoti hai: backend/server.js me app.use("/api/lens", require("./routes/lens")) se mount hoti hai.
// Kya export karti hai: module.exports = router (express Router). server.js isse "/api/lens" path par use karta hai.

// express: yahan se express library aa rahi hai, router banane ke kaam aati hai
const express = require("express");

// ../services/vision se askVision function aa raha hai, ye photo AI model ko bhejkar jawab laata hai
const { askVision } = require("../services/vision");

// ../services/serpApi se serp (Google search call) aur isConfigured (key set hai ya nahi) aa rahe hain
const { serp, isConfigured } = require("../services/serpApi");

// Naya express router banaya, saare routes isi par lagenge
const router = express.Router();

// AI ko diya jane wala prompt: sirf ek JSON object me jawab maanga hai
const PROMPT =
    // Pehla hissa: AI ka role aur sirf JSON me reply karne ka rule
    "You are a travel photo expert, similar to Google Lens. Look at the photo and reply ONLY with one JSON object, no extra text. " +
    // Keys ki list shuru
    "Keys: " +
    // name key
    '"name" (best guess name of the landmark, place, dish or object, with city and country if you can tell), ' +
    // category key
    '"category" (landmark, monument, temple, nature, food, sign, hotel, street, other), ' +
    // confidence key
    '"confidence" (high, medium or low), ' +
    // summary key
    '"summary" (2 to 3 simple sentences about what it is), ' +
    // history key
    '"history" (short history or background, empty text if unknown), ' +
    // highlights key
    '"highlights" (array of 3 to 5 short facts), ' +
    // visitorTips key
    '"visitorTips" (array of 3 short tips for visitors, such as best time, ticket, dress code), ' +
    // signText key
    '"signText" (any readable text in the photo, empty text if none), ' +
    // searchQuery key
    '"searchQuery" (a short Google search text for this place). ' +
    // Agar pakka nahi ho to kya karna hai
    "If you are not sure, say so in summary and give confidence low. Do not invent exact GPS location.";

// Kahan call hota hai: readJson: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// Reply me se JSON nikalta hai
function readJson(text) {
    // try: JSON.parse fail ho sakta hai isliye try me rakha
    try {
        // Pehle "{" ki position dhundo
        const start = text.indexOf("{");

        // Aakhri "}" ki position dhundo
        const end = text.lastIndexOf("}");

        // Agar dono me se koi nahi mila to (if)
        if (start === -1 || end === -1) {
            // Kuch nahi mila, null wapas do
            return null;
        // if block ka end
        }

        // "{" se "}" tak ka text kaat kar JSON me badlo aur wapas do
        return JSON.parse(text.slice(start, end + 1));
    // catch: try me error aaye to yahan aata hai
    } catch (error) {
        // catch: JSON galat ho to yaha aayega
        // Error par null wapas do
        return null;
    // catch block ka end
    }
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: listOf: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// Value agar array hai to usko string list banata hai (max 6 items)
function listOf(value) {
    // Agar value array hai to (if)
    if (Array.isArray(value)) {
        // Har item ko string banao aur pehle 6 hi rakho
        return value.map((item) => String(item)).slice(0, 6);
    // if block ka end
    }

    // Array nahi hai to khaali list do
    return [];
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: mapPlaces: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// SerpApi ke maps result ko chhoti simple list me badalta hai
function mapPlaces(data) {
    // local_results lo, na ho to khaali list
    let results = data.local_results || [];

    // Agar local_results khaali hai aur place_results hai to (if)
    if (results.length === 0 && data.place_results) {
        // place_results ko list me daal kar use karo
        results = [data.place_results];
    // if block ka end
    }

    // Pehle 8 results lo aur har ek ka simple object banao
    return results.slice(0, 8).map((place) => {
        // Ek place ka object wapas do
        return {
            // Naam
            title: place.title,

            // Rating
            rating: place.rating,

            // Reviews ki ginti
            reviews: place.reviews,

            // Pata
            address: place.address,

            // Type
            type: place.type,

            // Chhoti photo
            thumbnail: place.thumbnail,

            // Latitude (agar gps hai to)
            lat:
                // place (upar ke call / list ka hissa)
                place.gps_coordinates &&
                // place (upar ke call / list ka hissa)
                place.gps_coordinates.latitude,

            // Longitude (agar gps hai to)
            lng:
                // place (upar ke call / list ka hissa)
                place.gps_coordinates &&
                // place (upar ke call / list ka hissa)
                place.gps_coordinates.longitude,
        // object ka end
        };
    // function ka end (yahan function band hota hai)
    });
// function ka end (yahan function band hota hai)
}

// POST /api/lens/scan   body: { image: "data:image/jpeg;base64,..." }
router.post("/scan", async (req, res) => {
    // try: yaha error aa sakta hai (AI ya network) isliye try me rakha
    try {
        // req.body se image (base64 data) lo
        const image = req.body.image;

        // Agar image nahi hai ya data:image/ se shuru nahi hoti to (if)
        if (
            // !image ||
            !image ||
            // !String(image).startsWith("data:image/")
            !String(image).startsWith("data:image/")
        // if ka end
        ) {
            // 400 status ke saath json message bhejo
            res.status(400).json({
                // message = "Upload or capture a valid photo."
                message: "Upload or capture a valid photo.",
            // object ka end
            });

            // Function yahin rok do
            return;
        // if block ka end
        }

        // Agar GROQ_API_KEY .env me nahi hai to (if)
        if (!process.env.GROQ_API_KEY) {
            // 503 status ke saath json message bhejo
            res.status(503).json({
                // message = "Add GROQ_API_KEY in backend/.env to ...
                message:
                    // value: "Add GROQ_API_KEY in backend/.env to ...
                    "Add GROQ_API_KEY in backend/.env to identify photos.",
            // object ka end
            });

            // Function yahin rok do
            return;
        // if block ka end
        }

        // 1. AI photo ko pehchanta hai (async/await: jawab aane tak wait)
        const vision = await askVision(image, PROMPT);

        // AI ke jawab text me se JSON nikalo
        const parsed = readJson(vision.answer);

        // Pehchaan ka final object banao, har field me default value ke saath
        const identity = {
            // Naam, na mile to "Unknown place"
            name: (parsed && parsed.name) || "Unknown place",

            // Category, na mile to "other"
            category: (parsed && parsed.category) || "other",

            // Confidence, na mile to "low"
            confidence: (parsed && parsed.confidence) || "low",

            // Summary, na mile to AI ka poora jawab
            summary:
                // (parsed && parsed.summary) || vision.answer,
                (parsed && parsed.summary) || vision.answer,

            // History, na mile to khaali text
            history: (parsed && parsed.history) || "",

            // Highlights ki list
            highlights: parsed ? listOf(parsed.highlights) : [],

            // Visitor tips ki list
            visitorTips: parsed
                // ternary: shart sach ho to ye value / UI
                ? listOf(parsed.visitorTips)
                // ternary: shart galat ho to ye value / UI
                : [],

            // Photo me likha text
            signText: (parsed && parsed.signText) || "",

            // Search text: searchQuery ya name ya khaali
            searchQuery:
                // (parsed &&
                (parsed &&
                    // (parsed.searchQuery || parsed.name)) ||
                    (parsed.searchQuery || parsed.name)) ||
                // value: ""
                "",
        // object ka end
        };

        // 2. Google (SerpApi) se aas-paas ki jaankari
        const extra = {
            // SerpApi ki key set hai ya nahi
            configured: isConfigured(),

            // Knowledge graph ki jaankari (shuru me khaali)
            knowledge: null,

            // Web search results (shuru me khaali)
            webResults: [],

            // Aas-paas ke attractions (shuru me khaali)
            attractions: [],

            // Aas-paas ke restaurants (shuru me khaali)
            restaurants: [],

            // Aas-paas ke hotels (shuru me khaali)
            hotels: [],
        // object ka end
        };

        // known: tabhi true jab naam pata ho aur confidence low na ho
        const known =
            // identity (upar ke call / list ka hissa)
            identity.name !== "Unknown place" &&
            // identity (upar ke call / list ka hissa)
            identity.confidence !== "low";

        // Search ke liye text: searchQuery ya naam
        const searchText =
            // identity (upar ke call / list ka hissa)
            identity.searchQuery || identity.name;

        // Agar SerpApi configured hai, search text hai aur category "other" nahi hai to (if)
        if (
            // extra (upar ke call / list ka hissa)
            extra.configured &&
            // searchText (upar ke call / list ka hissa)
            searchText &&
            // identity (upar ke call / list ka hissa)
            identity.category !== "other"
        // if ka end
        ) {
            // try: Google info call fail ho sakti hai isliye try me rakha
            try {
                // Google search se jaankari lao (24 ghante cache)
                const info = await serp(
                    // argument: "google"
                    "google",
                    // argument: { q: searchText, hl: "en", gl: "in" }
                    { q: searchText, hl: "en", gl: "in" },
                    // value: 24
                    24 * 3600,
                // call ka end: serp(...) ke arguments yahan khatam
                );

                // Knowledge graph lo, na ho to null
                const graph = info.knowledge_graph || null;

                // Agar knowledge graph mila to (if)
                if (graph) {
                    // Knowledge ki chhoti details save karo
                    extra.knowledge = {
                        // Title
                        title: graph.title,

                        // Type
                        type: graph.type,

                        // Description
                        description: graph.description,

                        // Website
                        website: graph.website,

                        // Pehli 3 header images ke link
                        images: (graph.header_images || [])
                            // .slice: list ke items par kaam karta hai
                            .slice(0, 3)
                            // .map: list ke items par kaam karta hai
                            .map((item) => item.image),
                    // object ka end
                    };
                // if block ka end
                }

                // Pehle 4 organic results lo aur simple object banao
                extra.webResults = (info.organic_results || [])
                    // .slice: list ke items par kaam karta hai
                    .slice(0, 4)
                    // .map: list ke items par kaam karta hai
                    .map((item) => {
                        // Title, link aur snippet wapas do
                        return {
                            // title = item.title
                            title: item.title,
                            // link = item.link
                            link: item.link,
                            // snippet = item.snippet
                            snippet: item.snippet,
                        // object ka end
                        };
                    // function ka end (yahan function band hota hai)
                    });
            // catch: try me error aaye to yahan aata hai
            } catch (error) {
                // catch: Google info fail ho to log karke aage badho
                // Console me error likho
                console.log(
                    // value: "Lens info failed: "
                    "Lens info failed: " + error.message,
                // call ka end: console.log(...) ke arguments yahan khatam
                );
            // catch block ka end
            }

            // try: attractions ki call fail ho sakti hai isliye try me rakha
            try {
                // Google Maps se aas-paas ke tourist attractions lao (6 ghante cache)
                const places = await serp(
                    // argument: "google_maps"
                    "google_maps",
                    // argument: { type: "search", q: "tourist attract...
                    {
                        // type = "search"
                        type: "search",
                        // q = "tourist attractions near " + searchText
                        q:
                            // value: "tourist attractions near "
                            "tourist attractions near " +
                            // searchText (upar ke call / list ka hissa)
                            searchText,
                        // hl = "en"
                        hl: "en",
                        // gl = "in"
                        gl: "in",
                    // object ka end
                    },
                    // value: 6
                    6 * 3600,
                // call ka end: serp(...) ke arguments yahan khatam
                );

                // Result ko simple list me badal kar save karo
                extra.attractions = mapPlaces(places);
            // catch: try me error aaye to yahan aata hai
            } catch (error) {
                // catch: attractions fail ho to log karke aage badho
                // Console me error likho
                console.log(
                    // value: "Lens attractions failed: "
                    "Lens attractions failed: " + error.message,
                // call ka end: console.log(...) ke arguments yahan khatam
                );
            // catch block ka end
            }

            // try: restaurants ki call fail ho sakti hai isliye try me rakha
            try {
                // Google Maps se aas-paas ke restaurants lao (6 ghante cache)
                const food = await serp(
                    // argument: "google_maps"
                    "google_maps",
                    // argument: { type: "search", q: "restaurants nea...
                    {
                        // type = "search"
                        type: "search",
                        // q = "restaurants near " + searchText
                        q: "restaurants near " + searchText,
                        // hl = "en"
                        hl: "en",
                        // gl = "in"
                        gl: "in",
                    // object ka end
                    },
                    // value: 6
                    6 * 3600,
                // call ka end: serp(...) ke arguments yahan khatam
                );

                // Result ko simple list me badal kar save karo
                extra.restaurants = mapPlaces(food);
            // catch: try me error aaye to yahan aata hai
            } catch (error) {
                // catch: restaurants fail ho to log karke aage badho
                // Console me error likho
                console.log(
                    // value: "Lens restaurants failed: "
                    "Lens restaurants failed: " + error.message,
                // call ka end: console.log(...) ke arguments yahan khatam
                );
            // catch block ka end
            }

            // try: hotels ki call fail ho sakti hai isliye try me rakha
            try {
                // Google Maps se aas-paas ke hotels lao (6 ghante cache)
                const stays = await serp(
                    // argument: "google_maps"
                    "google_maps",
                    // argument: { type: "search", q: "hotels near " +...
                    {
                        // type = "search"
                        type: "search",
                        // q = "hotels near " + searchText
                        q: "hotels near " + searchText,
                        // hl = "en"
                        hl: "en",
                        // gl = "in"
                        gl: "in",
                    // object ka end
                    },
                    // value: 6
                    6 * 3600,
                // call ka end: serp(...) ke arguments yahan khatam
                );

                // Result ko simple list me badal kar save karo
                extra.hotels = mapPlaces(stays);
            // catch: try me error aaye to yahan aata hai
            } catch (error) {
                // catch: hotels fail ho to log karke aage badho
                // Console me error likho
                console.log(
                    // value: "Lens hotels failed: "
                    "Lens hotels failed: " + error.message,
                // call ka end: console.log(...) ke arguments yahan khatam
                );
            // catch block ka end
            }
        // if block ka end
        }

        // Final jawab json me bhejo
        res.json({
            // AI ki pehchaan
            identity: identity,

            // Google se mili extra jaankari
            extra: extra,

            // Pehchaan pakki hai ya nahi
            known: known,

            // Kaun sa AI model use hua
            model: vision.model,
        // object ka end
        });
    // catch: try me error aaye to yahan aata hai
    } catch (error) {
        // catch: try me error aaye to yaha pakda jata hai
        // Error ka status (na ho to 502) ke saath json message bhejo
        res.status(error.status || 502).json({
            // Error message, na ho to default message
            message:
                // error (upar ke call / list ka hissa)
                error.message ||
                // value: "Photo analysis is temporarily unavai...
                "Photo analysis is temporarily unavailable.",
        // object ka end
        });
    // catch block ka end
    }
// function ka end (yahan function band hota hai)
});

// Ye export hoti hai, ab ise server.js me require kiya jata hai
module.exports = router;
