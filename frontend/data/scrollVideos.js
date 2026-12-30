// File: frontend/data/scrollVideos.js
// Kaam: Data file: page ka content/data yahan rakha hai, code isse padhta hai.
// Kahan call hoti hai: frontend/components/FeaturePage.js
// Export: named exports: scrollVideos.

// Bus, car aur flight page ki scroll video ke chapters.
// Video ka link data/media.js (ya admin panel > Website content) se badalta hai.
export const scrollVideos = {
    // bus: andar ka object shuru
    bus: {
        // key = "busVideo"
        key: "busVideo",
        // intro = "Comfortable coaches for family trips...
        intro: "Comfortable coaches for family trips, groups and long roads. Tell us the route and the date.",
        // chapters: list (array) shuru
        chapters: [
            // list ka item: { title: "Step inside", text: "Soft l...
            {
                // title = "Step inside"
                title: "Step inside",
                // text = "Soft lighting, wide aisles and a cal...
                text: "Soft lighting, wide aisles and a calm cabin made for a long journey.",
            // object ka end
            },
            // list ka item: { title: "Sit back", text: "Comfortab...
            {
                // title = "Sit back"
                title: "Sit back",
                // text = "Comfortable seating for every hour o...
                text: "Comfortable seating for every hour on the road. Pick your seats and your baggage.",
            // object ka end
            },
            // list ka item: { title: "Travel together", text: "A ...
            {
                // title = "Travel together"
                title: "Travel together",
                // text = "A small family or a full wedding gro...
                text: "A small family or a full wedding group. Send a request and we match the right coach.",
            // object ka end
            },
        // list (array) ka end
        ],
    // object ka end
    },
    // rental: andar ka object shuru
    rental: {
        // key = "carVideo"
        key: "carVideo",
        // intro = "Chauffeur-driven luxury cars and sel...
        intro: "Chauffeur-driven luxury cars and self-drive options for airports, weddings and city trips.",
        // chapters: list (array) shuru
        chapters: [
            // list ka item: { title: "Arrive in style", text: "A ...
            {
                // title = "Arrive in style"
                title: "Arrive in style",
                // text = "A polished car at your door, on time...
                text: "A polished car at your door, on time, for the airport or the wedding.",
            // object ka end
            },
            // list ka item: { title: "Every detail", text: "Clean...
            {
                // title = "Every detail"
                title: "Every detail",
                // text = "Clean interiors and a quiet ride. Ch...
                text: "Clean interiors and a quiet ride. Choose Mini, Sedan or SUV by your group size.",
            // object ka end
            },
            // list ka item: { title: "Your route", text: "Enter p...
            {
                // title = "Your route"
                title: "Your route",
                // text = "Enter pickup and drop, and see the d...
                text: "Enter pickup and drop, and see the distance with a price for each car type.",
            // object ka end
            },
        // list (array) ka end
        ],
    // object ka end
    },
    // flights: andar ka object shuru
    flights: {
        // key = "flightVideo"
        key: "flightVideo",
        // light = true
        light: true,
        // intro = "Search routes and fares, then add ba...
        intro: "Search routes and fares, then add baggage, seats and your travel documents.",
        // chapters: list (array) shuru
        chapters: [
            // list ka item: { title: "Take off", text: "One-way, ...
            {
                // title = "Take off"
                title: "Take off",
                // text = "One-way, round trip or multi-city. S...
                text: "One-way, round trip or multi-city. Start with where you want to go.",
            // object ka end
            },
            // list ka item: { title: "Window seat", text: "Choose...
            {
                // title = "Window seat"
                title: "Window seat",
                // text = "Choose your seat, extra baggage and ...
                text: "Choose your seat, extra baggage and cabin class in one place.",
            // object ka end
            },
        // list (array) ka end
        ],
    // object ka end
    },
// object ka end
};
