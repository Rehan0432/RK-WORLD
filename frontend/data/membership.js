// File: frontend/data/membership.js
// Kaam: Data file: page ka content/data yahan rakha hai, code isse padhta hai.
// Kahan call hoti hai: frontend/app/login/page.js, frontend/app/register/page.js, frontend/components/MembershipPage.js
// Export: named exports: tiers, benefits, perks, faqs.

// RK World Circle (membership) ka content. Yahan se text, tiers aur benefits badal sakte ho.
// Prices backend/routes/payments.js ke plans se match hone chahiye (monthly ₹199, yearly ₹1,999).
// Premium ke benefits aap jo sach me dena chahte ho wahi likhna.

// export: ye dusri files me import ho sakta hai
export const tiers = [
    // list ka item: { name: "Explorer", price: "Free", no...
    {
        // name = "Explorer"
        name: "Explorer",
        // price = "Free"
        price: "Free",
        // note = "Always free"
        note: "Always free",
        // features: list (array) shuru
        features: [
            // list ka item: "Saved trips and wishlist"
            "Saved trips and wishlist",
            // list ka item: "AI travel assistant and planner"
            "AI travel assistant and planner",
            // list ka item: "Booking requests and history"
            "Booking requests and history",
            // list ka item: "Visa and document checklist"
            "Visa and document checklist",
        // list (array) ka end
        ],
        // cta = "Create free account"
        cta: "Create free account",
        // href = "/register"
        href: "/register",
    // object ka end
    },
    // list ka item: { name: "Premium Monthly", price: "₹1...
    {
        // name = "Premium Monthly"
        name: "Premium Monthly",
        // price = "₹199"
        price: "₹199",
        // note = "30-day access"
        note: "30-day access",
        // features: list (array) shuru
        features: [
            // list ka item: "Everything in Explorer"
            "Everything in Explorer",
            // list ka item: "Premium AI planning"
            "Premium AI planning",
            // list ka item: "Advanced itinerary tools"
            "Advanced itinerary tools",
            // list ka item: "Priority support options"
            "Priority support options",
        // list (array) ka end
        ],
        // cta = "Choose monthly"
        cta: "Choose monthly",
        // plan = "monthly"
        plan: "monthly",
    // object ka end
    },
    // list ka item: { name: "Premium Yearly", price: "₹1,...
    {
        // name = "Premium Yearly"
        name: "Premium Yearly",
        // price = "₹1,999"
        price: "₹1,999",
        // note = "365-day access · best value"
        note: "365-day access · best value",
        // highlight = true
        highlight: true,
        // features: list (array) shuru
        features: [
            // list ka item: "Everything in Premium Monthly"
            "Everything in Premium Monthly",
            // list ka item: "Full year of access"
            "Full year of access",
            // list ka item: "Early access to new tools"
            "Early access to new tools",
            // list ka item: "Priority support options"
            "Priority support options",
        // list (array) ka end
        ],
        // cta = "Choose yearly"
        cta: "Choose yearly",
        // plan = "yearly"
        plan: "yearly",
    // object ka end
    },
// list (array) ka end
];

// export: ye dusri files me import ho sakta hai
export const benefits = [
    // list ka item: [ "Sparkles", "Premium AI planning", ...
    [
        // list ka item: "Sparkles"
        "Sparkles",
        // list ka item: "Premium AI planning"
        "Premium AI planning",
        // list ka item: "Day-wise itineraries, budgets and ro...
        "Day-wise itineraries, budgets and route ideas shaped around how you like to travel.",
    // list (array) ka end
    ],
    // list ka item: [ "Compass", "Curated destinations", ...
    [
        // list ka item: "Compass"
        "Compass",
        // list ka item: "Curated destinations"
        "Curated destinations",
        // list ka item: "Hand-picked places with live photos,...
        "Hand-picked places with live photos, things to do, restaurants and stays.",
    // list (array) ka end
    ],
    // list ka item: [ "Bookmark", "Everything saved", "Tr...
    [
        // list ka item: "Bookmark"
        "Bookmark",
        // list ka item: "Everything saved"
        "Everything saved",
        // list ka item: "Trips, wishlists, journals and docum...
        "Trips, wishlists, journals and documents kept together on every device you sign in on.",
    // list (array) ka end
    ],
    // list ka item: [ "Headphones", "Priority support", "...
    [
        // list ka item: "Headphones"
        "Headphones",
        // list ka item: "Priority support"
        "Priority support",
        // list ka item: "A faster route to the RK World team ...
        "A faster route to the RK World team for planning and booking-request questions.",
    // list (array) ka end
    ],
    // list ka item: [ "ShieldCheck", "Travel safety tools...
    [
        // list ka item: "ShieldCheck"
        "ShieldCheck",
        // list ka item: "Travel safety tools"
        "Travel safety tools",
        // list ka item: "Emergency contacts, SOS shortcuts an...
        "Emergency contacts, SOS shortcuts and an offline essentials checklist.",
    // list (array) ka end
    ],
    // list ka item: [ "Gift", "Early access", "Be first t...
    [
        // list ka item: "Gift"
        "Gift",
        // list ka item: "Early access"
        "Early access",
        // list ka item: "Be first to try new tools as they ar...
        "Be first to try new tools as they are added to the platform.",
    // list (array) ka end
    ],
// list (array) ka end
];

// export: ye dusri files me import ho sakta hai
export const perks = [
    // list ka item: "Personalised AI trip planning"
    "Personalised AI trip planning",
    // list ka item: "Saved trips, wishlist and journal"
    "Saved trips, wishlist and journal",
    // list ka item: "Priority support options"
    "Priority support options",
    // list ka item: "Early access to new tools"
    "Early access to new tools",
// list (array) ka end
];

// export: ye dusri files me import ho sakta hai
export const faqs = [
    // list ka item: [ "Is the Explorer plan really free?"...
    [
        // list ka item: "Is the Explorer plan really free?"
        "Is the Explorer plan really free?",
        // list ka item: "Yes. Creating an account and using t...
        "Yes. Creating an account and using the core planning tools costs nothing.",
    // list (array) ka end
    ],
    // list ka item: [ "How does Premium payment work?", "...
    [
        // list ka item: "How does Premium payment work?"
        "How does Premium payment work?",
        // list ka item: "Checkout is handled securely by Razo...
        "Checkout is handled securely by Razorpay. You must be signed in, and the payment keys must be configured by the site owner.",
    // list (array) ka end
    ],
    // list ka item: [ "Can I cancel?", "Premium is sold a...
    [
        // list ka item: "Can I cancel?"
        "Can I cancel?",
        // list ka item: "Premium is sold as a fixed 30-day or...
        "Premium is sold as a fixed 30-day or 365-day pass, so there is no auto-renewal to cancel.",
    // list (array) ka end
    ],
    // list ka item: [ "Do bookings come with membership?"...
    [
        // list ka item: "Do bookings come with membership?"
        "Do bookings come with membership?",
        // list ka item: "No. Booking pages create requests on...
        "No. Booking pages create requests only. Fares and availability are confirmed with the travel provider.",
    // list (array) ka end
    ],
// list (array) ka end
];
