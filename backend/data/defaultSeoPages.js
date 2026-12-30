// File: backend/data/defaultSeoPages.js
// Kaam: Website ke har page ka default meta title aur meta description ki list. Admin panel -> SEO Manager me se SEO wala inhe badal sakta hai.
// Kahan call hota hai: backend/routes/admin.js me require hota hai (SEO pages ko default values se bharne ke liye).
// Export: defaultSeoPages array (module.exports). Ise backend/routes/admin.js use karta hai.

// Har page ka default meta title aur meta description.
// Admin panel -> SEO Manager me se SEO wala inhe badal sakta hai.
// Har entry me: path (page ka URL), label (admin me dikhne wala naam), metaTitle (meta title), metaDescription (meta description)

// SEO pages ki list, har entry ek page hai
const defaultSeoPages = [
    // Page: Home (/)
    {
        // path = "/"
        path: "/",
        // label = "Home"
        label: "Home",
        // metaTitle = "RK World | Premium Travel Super App"
        metaTitle: "RK World | Premium Travel Super App",
        // metaDescription = "Discover destinations, plan trips wi...
        metaDescription:
            // value: "Discover destinations, plan trips wi...
            "Discover destinations, plan trips with AI, compare flights and hotels and organise every journey in one place.",
    // object ka end
    },
    // Page: Destinations (/destinations)
    {
        // path = "/destinations"
        path: "/destinations",
        // label = "Destinations"
        label: "Destinations",
        // metaTitle = "Destinations | RK World"
        metaTitle: "Destinations | RK World",
        // metaDescription = "Explore handpicked destinations acro...
        metaDescription:
            // value: "Explore handpicked destinations acro...
            "Explore handpicked destinations across the world with best travel seasons, highlights and trip ideas.",
    // object ka end
    },
    // Page: Live Search (/live-search)
    {
        // path = "/live-search"
        path: "/live-search",
        // label = "Live Search"
        label: "Live Search",
        // metaTitle = "Live Travel Search | RK World"
        metaTitle: "Live Travel Search | RK World",
        // metaDescription = "Search live flights, hotels, places,...
        metaDescription:
            // value: "Search live flights, hotels, places,...
            "Search live flights, hotels, places, directions and events from one search bar.",
    // object ka end
    },
    // Page: Membership (/membership)
    {
        // path = "/membership"
        path: "/membership",
        // label = "Membership"
        label: "Membership",
        // metaTitle = "Membership | RK World"
        metaTitle: "Membership | RK World",
        // metaDescription = "Join RK World membership for exclusi...
        metaDescription:
            // value: "Join RK World membership for exclusi...
            "Join RK World membership for exclusive travel benefits, offers and priority support.",
    // object ka end
    },
    // Page: About us (/about)
    {
        // path = "/about"
        path: "/about",
        // label = "About us"
        label: "About us",
        // metaTitle = "About RK World"
        metaTitle: "About RK World",
        // metaDescription = "Learn about RK World, our story, our...
        metaDescription:
            // value: "Learn about RK World, our story, our...
            "Learn about RK World, our story, our team and how we make travel planning simple.",
    // object ka end
    },
    // Page: Contact (/contact)
    {
        // path = "/contact"
        path: "/contact",
        // label = "Contact"
        label: "Contact",
        // metaTitle = "Contact RK World"
        metaTitle: "Contact RK World",
        // metaDescription = "Get in touch with the RK World team ...
        metaDescription:
            // value: "Get in touch with the RK World team ...
            "Get in touch with the RK World team for help with trips, bookings and support.",
    // object ka end
    },
    // Page: AI Assistant (/assistant)
    {
        // path = "/assistant"
        path: "/assistant",
        // label = "AI Assistant"
        label: "AI Assistant",
        // metaTitle = "AI Travel Assistant | RK World"
        metaTitle: "AI Travel Assistant | RK World",
        // metaDescription = "Ask our AI travel assistant for itin...
        metaDescription:
            // value: "Ask our AI travel assistant for itin...
            "Ask our AI travel assistant for itineraries, budgets, routes and local tips.",
    // object ka end
    },
    // Page: AI Trip Planner (/planner)
    {
        // path = "/planner"
        path: "/planner",
        // label = "AI Trip Planner"
        label: "AI Trip Planner",
        // metaTitle = "AI Trip Planner | RK World"
        metaTitle: "AI Trip Planner | RK World",
        // metaDescription = "Create a day-wise AI itinerary with ...
        metaDescription:
            // value: "Create a day-wise AI itinerary with ...
            "Create a day-wise AI itinerary with budget estimates for any destination.",
    // object ka end
    },
    // Page: Flights (/flights)
    {
        // path = "/flights"
        path: "/flights",
        // label = "Flights"
        label: "Flights",
        // metaTitle = "Flights | RK World"
        metaTitle: "Flights | RK World",
        // metaDescription = "Search flights, compare fares and re...
        metaDescription:
            // value: "Search flights, compare fares and re...
            "Search flights, compare fares and request your booking with RK World.",
    // object ka end
    },
    // Page: Hotels (/hotels)
    {
        // path = "/hotels"
        path: "/hotels",
        // label = "Hotels"
        label: "Hotels",
        // metaTitle = "Hotels | RK World"
        metaTitle: "Hotels | RK World",
        // metaDescription = "Find hotels and stays with ratings, ...
        metaDescription:
            // value: "Find hotels and stays with ratings, ...
            "Find hotels and stays with ratings, photos and guest reviews.",
    // object ka end
    },
    // Page: Bus (/bus)
    {
        // path = "/bus"
        path: "/bus",
        // label = "Bus"
        label: "Bus",
        // metaTitle = "Bus Tickets | RK World"
        metaTitle: "Bus Tickets | RK World",
        // metaDescription = "Request bus travel for your trip wit...
        metaDescription:
            // value: "Request bus travel for your trip wit...
            "Request bus travel for your trip with RK World.",
    // object ka end
    },
    // Page: Train (/train)
    {
        // path = "/train"
        path: "/train",
        // label = "Train"
        label: "Train",
        // metaTitle = "Train Tickets | RK World"
        metaTitle: "Train Tickets | RK World",
        // metaDescription = "Request train travel for your trip w...
        metaDescription:
            // value: "Request train travel for your trip w...
            "Request train travel for your trip with RK World.",
    // object ka end
    },
    // Page: Car Rental (/rental)
    {
        // path = "/rental"
        path: "/rental",
        // label = "Car Rental"
        label: "Car Rental",
        // metaTitle = "Car Rental | RK World"
        metaTitle: "Car Rental | RK World",
        // metaDescription = "Request a rental car or cab for your...
        metaDescription:
            // value: "Request a rental car or cab for your...
            "Request a rental car or cab for your journey.",
    // object ka end
    },
    // Page: Activities (/activities)
    {
        // path = "/activities"
        path: "/activities",
        // label = "Activities"
        label: "Activities",
        // metaTitle = "Things To Do | RK World"
        metaTitle: "Things To Do | RK World",
        // metaDescription = "Discover attractions, tours and acti...
        metaDescription:
            // value: "Discover attractions, tours and acti...
            "Discover attractions, tours and activities at your destination.",
    // object ka end
    },
    // Page: Packages (/packages)
    {
        // path = "/packages"
        path: "/packages",
        // label = "Packages"
        label: "Packages",
        // metaTitle = "Holiday Packages | RK World"
        metaTitle: "Holiday Packages | RK World",
        // metaDescription = "Browse curated holiday packages for ...
        metaDescription:
            // value: "Browse curated holiday packages for ...
            "Browse curated holiday packages for every budget and travel style.",
    // object ka end
    },
    // Page: Restaurants (/food)
    {
        // path = "/food"
        path: "/food",
        // label = "Restaurants"
        label: "Restaurants",
        // metaTitle = "Restaurants and Food | RK World"
        metaTitle: "Restaurants and Food | RK World",
        // metaDescription = "Find top rated restaurants and local...
        metaDescription:
            // value: "Find top rated restaurants and local...
            "Find top rated restaurants and local food around any city.",
    // object ka end
    },
    // Page: Maps (/maps)
    {
        // path = "/maps"
        path: "/maps",
        // label = "Maps"
        label: "Maps",
        // metaTitle = "Travel Maps | RK World"
        metaTitle: "Travel Maps | RK World",
        // metaDescription = "Explore maps, nearby places and rout...
        metaDescription:
            // value: "Explore maps, nearby places and rout...
            "Explore maps, nearby places and routes for your trip.",
    // object ka end
    },
    // Page: Nearby (/nearby)
    {
        // path = "/nearby"
        path: "/nearby",
        // label = "Nearby"
        label: "Nearby",
        // metaTitle = "Nearby Places | RK World"
        metaTitle: "Nearby Places | RK World",
        // metaDescription = "Discover places, food and attraction...
        metaDescription:
            // value: "Discover places, food and attraction...
            "Discover places, food and attractions near you.",
    // object ka end
    },
    // Page: Routes (/routes)
    {
        // path = "/routes"
        path: "/routes",
        // label = "Routes"
        label: "Routes",
        // metaTitle = "Route Planner | RK World"
        metaTitle: "Route Planner | RK World",
        // metaDescription = "Plan routes by car, transit or on fo...
        metaDescription:
            // value: "Plan routes by car, transit or on fo...
            "Plan routes by car, transit or on foot.",
    // object ka end
    },
    // Page: Weather (/weather)
    {
        // path = "/weather"
        path: "/weather",
        // label = "Weather"
        label: "Weather",
        // metaTitle = "Travel Weather | RK World"
        metaTitle: "Travel Weather | RK World",
        // metaDescription = "Check the weather forecast for your ...
        metaDescription:
            // value: "Check the weather forecast for your ...
            "Check the weather forecast for your destination before you travel.",
    // object ka end
    },
    // Page: Currency (/currency)
    {
        // path = "/currency"
        path: "/currency",
        // label = "Currency"
        label: "Currency",
        // metaTitle = "Currency Converter | RK World"
        metaTitle: "Currency Converter | RK World",
        // metaDescription = "Convert currencies quickly with live...
        metaDescription:
            // value: "Convert currencies quickly with live...
            "Convert currencies quickly with live exchange rates.",
    // object ka end
    },
    // Page: Translator (/translator)
    {
        // path = "/translator"
        path: "/translator",
        // label = "Translator"
        label: "Translator",
        // metaTitle = "Travel Translator | RK World"
        metaTitle: "Travel Translator | RK World",
        // metaDescription = "Translate text and speech while you ...
        metaDescription:
            // value: "Translate text and speech while you ...
            "Translate text and speech while you travel.",
    // object ka end
    },
    // Page: Budget (/budget)
    {
        // path = "/budget"
        path: "/budget",
        // label = "Budget"
        label: "Budget",
        // metaTitle = "Travel Budget Manager | RK World"
        metaTitle: "Travel Budget Manager | RK World",
        // metaDescription = "Track trip expenses and manage your ...
        metaDescription:
            // value: "Track trip expenses and manage your ...
            "Track trip expenses and manage your travel budget.",
    // object ka end
    },
    // Page: Visa (/visa)
    {
        // path = "/visa"
        path: "/visa",
        // label = "Visa"
        label: "Visa",
        // metaTitle = "Visa Information | RK World"
        metaTitle: "Visa Information | RK World",
        // metaDescription = "Check visa requirements and travel d...
        metaDescription:
            // value: "Check visa requirements and travel d...
            "Check visa requirements and travel documents for your trip.",
    // object ka end
    },
    // Page: Safety (/safety)
    {
        // path = "/safety"
        path: "/safety",
        // label = "Safety"
        label: "Safety",
        // metaTitle = "Travel Safety and SOS | RK World"
        metaTitle: "Travel Safety and SOS | RK World",
        // metaDescription = "Safety tips and SOS tools to travel ...
        metaDescription:
            // value: "Safety tips and SOS tools to travel ...
            "Safety tips and SOS tools to travel with confidence.",
    // object ka end
    },
    // Page: Photo AI (/photo-ai)
    {
        // path = "/photo-ai"
        path: "/photo-ai",
        // label = "Photo AI"
        label: "Photo AI",
        // metaTitle = "Landmark Recognition | RK World"
        metaTitle: "Landmark Recognition | RK World",
        // metaDescription = "Identify landmarks and places from y...
        metaDescription:
            // value: "Identify landmarks and places from y...
            "Identify landmarks and places from your travel photos using AI.",
    // object ka end
    },
    // Page: Camera AI (/camera-ai)
    {
        // path = "/camera-ai"
        path: "/camera-ai",
        // label = "Camera AI"
        label: "Camera AI",
        // metaTitle = "Camera AI | RK World"
        metaTitle: "Camera AI | RK World",
        // metaDescription = "Use your camera to recognise places ...
        metaDescription:
            // value: "Use your camera to recognise places ...
            "Use your camera to recognise places and get travel information.",
    // object ka end
    },
    // Page: Voice (/voice)
    {
        // path = "/voice"
        path: "/voice",
        // label = "Voice"
        label: "Voice",
        // metaTitle = "Voice Assistant | RK World"
        metaTitle: "Voice Assistant | RK World",
        // metaDescription = "Talk to your travel assistant using ...
        metaDescription:
            // value: "Talk to your travel assistant using ...
            "Talk to your travel assistant using voice.",
    // object ka end
    },
    // Page: Document Assistant (/rag)
    {
        // path = "/rag"
        path: "/rag",
        // label = "Document Assistant"
        label: "Document Assistant",
        // metaTitle = "PDF Document Assistant | RK World"
        metaTitle: "PDF Document Assistant | RK World",
        // metaDescription = "Upload a PDF and ask questions from ...
        metaDescription:
            // value: "Upload a PDF and ask questions from ...
            "Upload a PDF and ask questions from it using AI.",
    // object ka end
    },
    // Page: Journal (/journal)
    {
        // path = "/journal"
        path: "/journal",
        // label = "Journal"
        label: "Journal",
        // metaTitle = "Travel Journal | RK World"
        metaTitle: "Travel Journal | RK World",
        // metaDescription = "Write and save your travel memories."
        metaDescription: "Write and save your travel memories.",
    // object ka end
    },
    // Page: Group Travel (/groups)
    {
        // path = "/groups"
        path: "/groups",
        // label = "Group Travel"
        label: "Group Travel",
        // metaTitle = "Group Travel | RK World"
        metaTitle: "Group Travel | RK World",
        // metaDescription = "Plan trips together with friends and...
        metaDescription:
            // value: "Plan trips together with friends and...
            "Plan trips together with friends and family in group chat.",
    // object ka end
    },
    // Page: Reviews (/reviews)
    {
        // path = "/reviews"
        path: "/reviews",
        // label = "Reviews"
        label: "Reviews",
        // metaTitle = "Reviews | RK World"
        metaTitle: "Reviews | RK World",
        // metaDescription = "Read traveller reviews and ratings."
        metaDescription: "Read traveller reviews and ratings.",
    // object ka end
    },
    // Page: Blog (/blog)
    {
        // path = "/blog"
        path: "/blog",
        // label = "Blog"
        label: "Blog",
        // metaTitle = "Travel Blog | RK World"
        metaTitle: "Travel Blog | RK World",
        // metaDescription = "Travel stories, guides and tips from...
        metaDescription:
            // value: "Travel stories, guides and tips from...
            "Travel stories, guides and tips from RK World.",
    // object ka end
    },
    // Page: FAQs (/faqs)
    {
        // path = "/faqs"
        path: "/faqs",
        // label = "FAQs"
        label: "FAQs",
        // metaTitle = "FAQs | RK World"
        metaTitle: "FAQs | RK World",
        // metaDescription = "Answers to common questions about RK...
        metaDescription:
            // value: "Answers to common questions about RK...
            "Answers to common questions about RK World.",
    // object ka end
    },
    // Page: Pricing (/pricing)
    {
        // path = "/pricing"
        path: "/pricing",
        // label = "Pricing"
        label: "Pricing",
        // metaTitle = "Pricing | RK World"
        metaTitle: "Pricing | RK World",
        // metaDescription = "See RK World plans and pricing."
        metaDescription: "See RK World plans and pricing.",
    // object ka end
    },
    // Page: Services (/services)
    {
        // path = "/services"
        path: "/services",
        // label = "Services"
        label: "Services",
        // metaTitle = "Services | RK World"
        metaTitle: "Services | RK World",
        // metaDescription = "All RK World travel services in one ...
        metaDescription:
            // value: "All RK World travel services in one ...
            "All RK World travel services in one place.",
    // object ka end
    },
    // Page: Support (/support)
    {
        // path = "/support"
        path: "/support",
        // label = "Support"
        label: "Support",
        // metaTitle = "Support | RK World"
        metaTitle: "Support | RK World",
        // metaDescription = "Get help from RK World customer supp...
        metaDescription:
            // value: "Get help from RK World customer supp...
            "Get help from RK World customer support.",
    // object ka end
    },
    // Page: Customer Service (/customer-service)
    {
        // path = "/customer-service"
        path: "/customer-service",
        // label = "Customer Service"
        label: "Customer Service",
        // metaTitle = "Customer Service | RK World"
        metaTitle: "Customer Service | RK World",
        // metaDescription = "Contact RK World customer service."
        metaDescription: "Contact RK World customer service.",
    // object ka end
    },
    // Page: Careers (/careers)
    {
        // path = "/careers"
        path: "/careers",
        // label = "Careers"
        label: "Careers",
        // metaTitle = "Careers | RK World"
        metaTitle: "Careers | RK World",
        // metaDescription = "Join the RK World team."
        metaDescription: "Join the RK World team.",
    // object ka end
    },
    // Page: Terms (/terms)
    {
        // path = "/terms"
        path: "/terms",
        // label = "Terms"
        label: "Terms",
        // metaTitle = "Terms and Conditions | RK World"
        metaTitle: "Terms and Conditions | RK World",
        // metaDescription = "Read the RK World terms and conditio...
        metaDescription:
            // value: "Read the RK World terms and conditio...
            "Read the RK World terms and conditions.",
    // object ka end
    },
    // Page: Privacy (/privacy)
    {
        // path = "/privacy"
        path: "/privacy",
        // label = "Privacy"
        label: "Privacy",
        // metaTitle = "Privacy Policy | RK World"
        metaTitle: "Privacy Policy | RK World",
        // metaDescription = "Read how RK World protects your data."
        metaDescription:
            // value: "Read how RK World protects your data."
            "Read how RK World protects your data.",
    // object ka end
    },
    // Page: Cancellation Policy (/cancellation-policy)
    {
        // path = "/cancellation-policy"
        path: "/cancellation-policy",
        // label = "Cancellation Policy"
        label: "Cancellation Policy",
        // metaTitle = "Cancellation Policy | RK World"
        metaTitle: "Cancellation Policy | RK World",
        // metaDescription = "Read the RK World cancellation and r...
        metaDescription:
            // value: "Read the RK World cancellation and r...
            "Read the RK World cancellation and refund policy.",
    // object ka end
    },
    // Page: Sign in (/login)
    {
        // path = "/login"
        path: "/login",
        // label = "Sign in"
        label: "Sign in",
        // metaTitle = "Sign in | RK World"
        metaTitle: "Sign in | RK World",
        // metaDescription = "Sign in to your RK World account."
        metaDescription: "Sign in to your RK World account.",
    // object ka end
    },
    // Page: Join (/register)
    {
        // path = "/register"
        path: "/register",
        // label = "Join"
        label: "Join",
        // metaTitle = "Join RK World"
        metaTitle: "Join RK World",
        // metaDescription = "Create your free RK World account."
        metaDescription: "Create your free RK World account.",
    // object ka end
    },
    // Page: Forgot password (/forgot-password)
    {
        // path = "/forgot-password"
        path: "/forgot-password",
        // label = "Forgot password"
        label: "Forgot password",
        // metaTitle = "Forgot Password | RK World"
        metaTitle: "Forgot Password | RK World",
        // metaDescription = "Reset your RK World account password."
        metaDescription:
            // value: "Reset your RK World account password."
            "Reset your RK World account password.",
    // object ka end
    },
    // Page: Dashboard (/dashboard)
    {
        // path = "/dashboard"
        path: "/dashboard",
        // label = "Dashboard"
        label: "Dashboard",
        // metaTitle = "My Dashboard | RK World"
        metaTitle: "My Dashboard | RK World",
        // metaDescription = "Your trips, bookings and travel tool...
        metaDescription:
            // value: "Your trips, bookings and travel tool...
            "Your trips, bookings and travel tools in one place.",
    // object ka end
    },
    // Page: My Trips (/trips)
    {
        // path = "/trips"
        path: "/trips",
        // label = "My Trips"
        label: "My Trips",
        // metaTitle = "My Trips | RK World"
        metaTitle: "My Trips | RK World",
        // metaDescription = "View and manage your saved trips."
        metaDescription: "View and manage your saved trips.",
    // object ka end
    },
    // Page: My Bookings (/my-bookings)
    {
        // path = "/my-bookings"
        path: "/my-bookings",
        // label = "My Bookings"
        label: "My Bookings",
        // metaTitle = "My Bookings | RK World"
        metaTitle: "My Bookings | RK World",
        // metaDescription = "View and manage your booking requests."
        metaDescription:
            // value: "View and manage your booking requests."
            "View and manage your booking requests.",
    // object ka end
    },
    // Page: Wishlist (/wishlist)
    {
        // path = "/wishlist"
        path: "/wishlist",
        // label = "Wishlist"
        label: "Wishlist",
        // metaTitle = "Wishlist | RK World"
        metaTitle: "Wishlist | RK World",
        // metaDescription = "Your saved destinations and travel i...
        metaDescription:
            // value: "Your saved destinations and travel i...
            "Your saved destinations and travel ideas.",
    // object ka end
    },
    // Page: Profile (/profile)
    {
        // path = "/profile"
        path: "/profile",
        // label = "Profile"
        label: "Profile",
        // metaTitle = "My Profile | RK World"
        metaTitle: "My Profile | RK World",
        // metaDescription = "Manage your RK World profile and pre...
        metaDescription:
            // value: "Manage your RK World profile and pre...
            "Manage your RK World profile and preferences.",
    // object ka end
    },
    // Page: Payment (/payment)
    {
        // path = "/payment"
        path: "/payment",
        // label = "Payment"
        label: "Payment",
        // metaTitle = "Payment | RK World"
        metaTitle: "Payment | RK World",
        // metaDescription = "Secure payment for your RK World mem...
        metaDescription:
            // value: "Secure payment for your RK World mem...
            "Secure payment for your RK World membership or booking.",
    // object ka end
    },
    // Page: Notifications (/notifications)
    {
        // path = "/notifications"
        path: "/notifications",
        // label = "Notifications"
        label: "Notifications",
        // metaTitle = "Notifications | RK World"
        metaTitle: "Notifications | RK World",
        // metaDescription = "Your latest RK World notifications."
        metaDescription: "Your latest RK World notifications.",
    // object ka end
    },
    {
        path: "/offers",
        label: "Offers",
        metaTitle: "Offers | RK World",
        metaDescription: "Coupons and offers on RK World bookings.",
    },
    {
        path: "/packing",
        label: "Packing checklist",
        metaTitle: "Packing checklist | RK World",
        metaDescription: "Smart packing checklist for your trip.",
    },
    {
        path: "/account",
        label: "Account settings",
        metaTitle: "Account settings | RK World",
        metaDescription: "Manage your RK World account.",
    },
    {
        path: "/price-alerts",
        label: "Price alerts",
        metaTitle: "Price alerts | RK World",
        metaDescription: "Get alerts when fares drop.",
    },
// list (array) ka end
];

// Ye export hota hai, ab ise backend/routes/admin.js me require kiya jata hai
module.exports = defaultSeoPages;
