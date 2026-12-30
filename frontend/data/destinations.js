// File: frontend/data/destinations.js
// Kaam: Data file: page ka content/data yahan rakha hai, code isse padhta hai.
// Kahan call hoti hai: frontend/app/destinations/[slug]/page.js, frontend/app/destinations/page.js, frontend/app/page.js, frontend/components/AppShell.js
// Export: named exports: destinationCategories, destinations.

// Curated destination list. Images pehle fallback (img) se, warna SerpApi Google Images se aati hain.
// "bestTime" general travel guidance hai, trip se pehle official source se confirm karein.

// export: ye dusri files me import ho sakta hai
export const destinationCategories = [
    // list ka item: "All"
    "All",
    // list ka item: "Beaches"
    "Beaches",
    // list ka item: "Mountains"
    "Mountains",
    // list ka item: "Culture"
    "Culture",
    // list ka item: "City"
    "City",
    // list ka item: "Islands"
    "Islands",
    // list ka item: "Wellness"
    "Wellness",
// list (array) ka end
];

// export: ye dusri files me import ho sakta hai
export const destinations = [
    // list ka item: { slug: "kyoto", name: "Kyoto", count...
    {
        // slug = "kyoto"
        slug: "kyoto",
        // name = "Kyoto"
        name: "Kyoto",
        // country = "Japan"
        country: "Japan",
        // region = "Asia"
        region: "Asia",
        // iata = "KIX"
        iata: "KIX",
        // categories: list (array) shuru
        categories: ["Culture", "City"],
        // bestTime = "Mar–May, Oct–Nov"
        bestTime: "Mar–May, Oct–Nov",
        // blurb = "Temples, tea houses and lantern-lit ...
        blurb: "Temples, tea houses and lantern-lit lanes in Japan's old capital.",
        // img = "https://images.unsplash.com/photo-14...
        img: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=1000",
        // tone: list (array) shuru
        tone: ["#3a2a2e", "#a56a62"],
    // object ka end
    },
    // list ka item: { slug: "amalfi-coast", name: "Amalfi...
    {
        // slug = "amalfi-coast"
        slug: "amalfi-coast",
        // name = "Amalfi Coast"
        name: "Amalfi Coast",
        // country = "Italy"
        country: "Italy",
        // region = "Europe"
        region: "Europe",
        // iata = "NAP"
        iata: "NAP",
        // categories: list (array) shuru
        categories: [
            // list ka item: "Beaches"
            "Beaches",
            // list ka item: "Culture"
            "Culture",
        // list (array) ka end
        ],
        // bestTime = "Apr–Oct"
        bestTime: "Apr–Oct",
        // blurb = "Cliffside villages, lemon groves and...
        blurb: "Cliffside villages, lemon groves and slow Mediterranean afternoons.",
        // img = "https://images.unsplash.com/photo-15...
        img: "https://images.unsplash.com/photo-1533105079780-92b9be482077?w=1000",
        // tone: list (array) shuru
        tone: ["#1f3b4d", "#c8a15a"],
    // object ka end
    },
    // list ka item: { slug: "bali", name: "Bali", country...
    {
        // slug = "bali"
        slug: "bali",
        // name = "Bali"
        name: "Bali",
        // country = "Indonesia"
        country: "Indonesia",
        // region = "Asia"
        region: "Asia",
        // iata = "DPS"
        iata: "DPS",
        // categories: list (array) shuru
        categories: [
            // list ka item: "Islands"
            "Islands",
            // list ka item: "Wellness"
            "Wellness",
            // list ka item: "Beaches"
            "Beaches",
        // list (array) ka end
        ],
        // bestTime = "Apr–Oct (dry season)"
        bestTime:
            // value: "Apr–Oct (dry season)"
            "Apr–Oct (dry season)",
        // blurb = "Rice terraces, surf beaches and some...
        blurb: "Rice terraces, surf beaches and some of Asia's best wellness retreats.",
        // img = "https://images.unsplash.com/photo-15...
        img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1000",
        // tone: list (array) shuru
        tone: ["#1f3a2c", "#7aa05c"],
    // object ka end
    },
    // list ka item: { slug: "swiss-alps", name: "Swiss Al...
    {
        // slug = "swiss-alps"
        slug: "swiss-alps",
        // name = "Swiss Alps"
        name: "Swiss Alps",
        // country = "Switzerland"
        country: "Switzerland",
        // region = "Europe"
        region: "Europe",
        // iata = "ZRH"
        iata: "ZRH",
        // categories: list (array) shuru
        categories: ["Mountains"],
        // bestTime = "Jun–Sep hiking, Dec–Mar skiing"
        bestTime:
            // value: "Jun–Sep hiking, Dec–Mar skiing"
            "Jun–Sep hiking, Dec–Mar skiing",
        // blurb = "Scenic rail, alpine lakes and snow-c...
        blurb: "Scenic rail, alpine lakes and snow-capped peaks.",
        // img = "https://images.unsplash.com/photo-15...
        img: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=1000",
        // tone: list (array) shuru
        tone: ["#20343f", "#8fb3c7"],
    // object ka end
    },
    // list ka item: { slug: "jaipur", name: "Jaipur", cou...
    {
        // slug = "jaipur"
        slug: "jaipur",
        // name = "Jaipur"
        name: "Jaipur",
        // country = "India"
        country: "India",
        // region = "India"
        region: "India",
        // iata = "JAI"
        iata: "JAI",
        // categories: list (array) shuru
        categories: ["Culture", "City"],
        // bestTime = "Oct–Mar"
        bestTime: "Oct–Mar",
        // blurb = "Forts, palaces and bazaars in the Pi...
        blurb: "Forts, palaces and bazaars in the Pink City of Rajasthan.",
        // tone: list (array) shuru
        tone: ["#5a2c2a", "#d98a6c"],
    // object ka end
    },
    // list ka item: { slug: "goa", name: "Goa", country: ...
    {
        // slug = "goa"
        slug: "goa",
        // name = "Goa"
        name: "Goa",
        // country = "India"
        country: "India",
        // region = "India"
        region: "India",
        // iata = "GOI"
        iata: "GOI",
        // categories: list (array) shuru
        categories: ["Beaches"],
        // bestTime = "Nov–Feb"
        bestTime: "Nov–Feb",
        // blurb = "Sunset beaches, Portuguese-era old t...
        blurb: "Sunset beaches, Portuguese-era old town and relaxed seafood shacks.",
        // tone: list (array) shuru
        tone: ["#17414f", "#e0b25c"],
    // object ka end
    },
    // list ka item: { slug: "leh-ladakh", name: "Leh Lada...
    {
        // slug = "leh-ladakh"
        slug: "leh-ladakh",
        // name = "Leh Ladakh"
        name: "Leh Ladakh",
        // country = "India"
        country: "India",
        // region = "India"
        region: "India",
        // iata = "IXL"
        iata: "IXL",
        // categories: list (array) shuru
        categories: ["Mountains"],
        // bestTime = "Jun–Sep"
        bestTime: "Jun–Sep",
        // blurb = "High-altitude passes, monasteries an...
        blurb: "High-altitude passes, monasteries and some of India's wildest road trips.",
        // tone: list (array) shuru
        tone: ["#2a3038", "#b99b6b"],
    // object ka end
    },
    // list ka item: { slug: "kerala", name: "Kerala", cou...
    {
        // slug = "kerala"
        slug: "kerala",
        // name = "Kerala"
        name: "Kerala",
        // country = "India"
        country: "India",
        // region = "India"
        region: "India",
        // iata = "COK"
        iata: "COK",
        // categories: list (array) shuru
        categories: [
            // list ka item: "Wellness"
            "Wellness",
            // list ka item: "Beaches"
            "Beaches",
        // list (array) ka end
        ],
        // bestTime = "Oct–Mar"
        bestTime: "Oct–Mar",
        // blurb = "Backwater houseboats, spice hills an...
        blurb: "Backwater houseboats, spice hills and Ayurvedic retreats.",
        // tone: list (array) shuru
        tone: ["#1c3b2f", "#6fa07a"],
    // object ka end
    },
    // list ka item: { slug: "dubai", name: "Dubai", count...
    {
        // slug = "dubai"
        slug: "dubai",
        // name = "Dubai"
        name: "Dubai",
        // country = "United Arab Emirates"
        country: "United Arab Emirates",
        // region = "Middle East"
        region: "Middle East",
        // iata = "DXB"
        iata: "DXB",
        // categories: list (array) shuru
        categories: ["City"],
        // bestTime = "Nov–Mar"
        bestTime: "Nov–Mar",
        // blurb = "Record-breaking skyline, desert esca...
        blurb: "Record-breaking skyline, desert escapes and world-class shopping.",
        // tone: list (array) shuru
        tone: ["#2b2a33", "#d6a95a"],
    // object ka end
    },
    // list ka item: { slug: "paris", name: "Paris", count...
    {
        // slug = "paris"
        slug: "paris",
        // name = "Paris"
        name: "Paris",
        // country = "France"
        country: "France",
        // region = "Europe"
        region: "Europe",
        // iata = "CDG"
        iata: "CDG",
        // categories: list (array) shuru
        categories: ["City", "Culture"],
        // bestTime = "Apr–Jun, Sep–Oct"
        bestTime: "Apr–Jun, Sep–Oct",
        // blurb = "Museums, cafés and riverside walks i...
        blurb: "Museums, cafés and riverside walks in the city of light.",
        // tone: list (array) shuru
        tone: ["#2c3550", "#c9a4a0"],
    // object ka end
    },
    // list ka item: { slug: "singapore", name: "Singapore...
    {
        // slug = "singapore"
        slug: "singapore",
        // name = "Singapore"
        name: "Singapore",
        // country = "Singapore"
        country: "Singapore",
        // region = "Asia"
        region: "Asia",
        // iata = "SIN"
        iata: "SIN",
        // categories: list (array) shuru
        categories: ["City", "Islands"],
        // bestTime = "Feb–Apr"
        bestTime: "Feb–Apr",
        // blurb = "Gardens, hawker food and a spotless,...
        blurb: "Gardens, hawker food and a spotless, easy-to-navigate city-state.",
        // tone: list (array) shuru
        tone: ["#17392f", "#8bbf9a"],
    // object ka end
    },
    // list ka item: { slug: "maldives", name: "Maldives",...
    {
        // slug = "maldives"
        slug: "maldives",
        // name = "Maldives"
        name: "Maldives",
        // country = "Maldives"
        country: "Maldives",
        // region = "Asia"
        region: "Asia",
        // iata = "MLE"
        iata: "MLE",
        // categories: list (array) shuru
        categories: [
            // list ka item: "Islands"
            "Islands",
            // list ka item: "Beaches"
            "Beaches",
            // list ka item: "Wellness"
            "Wellness",
        // list (array) ka end
        ],
        // bestTime = "Nov–Apr"
        bestTime: "Nov–Apr",
        // blurb = "Overwater villas, lagoons and some o...
        blurb: "Overwater villas, lagoons and some of the clearest water on earth.",
        // tone: list (array) shuru
        tone: ["#0f4a56", "#79c5c0"],
    // object ka end
    },
    // list ka item: { slug: "santorini", name: "Santorini...
    {
        // slug = "santorini"
        slug: "santorini",
        // name = "Santorini"
        name: "Santorini",
        // country = "Greece"
        country: "Greece",
        // region = "Europe"
        region: "Europe",
        // iata = "JTR"
        iata: "JTR",
        // categories: list (array) shuru
        categories: [
            // list ka item: "Islands"
            "Islands",
            // list ka item: "Beaches"
            "Beaches",
        // list (array) ka end
        ],
        // bestTime = "Apr–Oct"
        bestTime: "Apr–Oct",
        // blurb = "Whitewashed cliff towns and caldera ...
        blurb: "Whitewashed cliff towns and caldera sunsets in the Aegean.",
        // tone: list (array) shuru
        tone: ["#1f3f66", "#e3c9a0"],
    // object ka end
    },
// list (array) ka end
];
