// File: frontend/data/navigation.js
// Kaam: Data file: page ka content/data yahan rakha hai, code isse padhta hai.
// Kahan call hoti hai: Kisi dusri file se import nahi hoti (ya Next.js / browser khud load karta hai).
// Export: named exports: navigation.

// import: Home, Compass, Map, Plane, Hotel, Car, Utensils, Ticket, CalendarDays, Sparkles, MessageCircle, Camera, Mic, Languages, CloudSun, Wallet, Coins, ShieldAlert, FileCheck, Users, BookHeart, WifiOff, Bell, Luggage, UserRound, Settings, Info, Mail, Globe2, Train, Bus, Heart, ClipboardList ko package "lucide-react" se laate hain
import {
    // Home (upar ke call / list ka hissa)
    Home,
    // Compass (upar ke call / list ka hissa)
    Compass,
    // Map (upar ke call / list ka hissa)
    Map,
    // Plane (upar ke call / list ka hissa)
    Plane,
    // Hotel (upar ke call / list ka hissa)
    Hotel,
    // Car (upar ke call / list ka hissa)
    Car,
    // Utensils (upar ke call / list ka hissa)
    Utensils,
    // Ticket (upar ke call / list ka hissa)
    Ticket,
    // CalendarDays (upar ke call / list ka hissa)
    CalendarDays,
    // Sparkles (upar ke call / list ka hissa)
    Sparkles,
    // MessageCircle (upar ke call / list ka hissa)
    MessageCircle,
    // Camera (upar ke call / list ka hissa)
    Camera,
    // Mic (upar ke call / list ka hissa)
    Mic,
    // Languages (upar ke call / list ka hissa)
    Languages,
    // CloudSun (upar ke call / list ka hissa)
    CloudSun,
    // Wallet (upar ke call / list ka hissa)
    Wallet,
    // Coins (upar ke call / list ka hissa)
    Coins,
    // ShieldAlert (upar ke call / list ka hissa)
    ShieldAlert,
    // FileCheck (upar ke call / list ka hissa)
    FileCheck,
    // Users (upar ke call / list ka hissa)
    Users,
    // BookHeart (upar ke call / list ka hissa)
    BookHeart,
    // WifiOff (upar ke call / list ka hissa)
    WifiOff,
    // Bell (upar ke call / list ka hissa)
    Bell,
    // Luggage (upar ke call / list ka hissa)
    Luggage,
    // UserRound (upar ke call / list ka hissa)
    UserRound,
    // Settings (upar ke call / list ka hissa)
    Settings,
    // Info (upar ke call / list ka hissa)
    Info,
    // Mail (upar ke call / list ka hissa)
    Mail,
    // Globe2 (upar ke call / list ka hissa)
    Globe2,
    // Train (upar ke call / list ka hissa)
    Train,
    // Bus (upar ke call / list ka hissa)
    Bus,
    // Heart (upar ke call / list ka hissa)
    Heart,
    // ClipboardList (upar ke call / list ka hissa)
    ClipboardList,
// ye bracket upar ke block / call ko band karta hai
} from "lucide-react";
// export: ye dusri files me import ho sakta hai
export const navigation = [
    // list ka item: { label: "DISCOVER", items: [ ["Home"...
    {
        // label = "DISCOVER"
        label: "DISCOVER",
        // items: list (array) shuru
        items: [
            // list ka item: ["Home", "/", Home]
            ["Home", "/", Home],
            // list ka item: [ "Destinations", "/destinations", Gl...
            [
                // list ka item: "Destinations"
                "Destinations",
                // list ka item: "/destinations"
                "/destinations",
                // list ka item: Globe2
                Globe2,
            // list (array) ka end
            ],
            // list ka item: [ "Tour packages", "/packages", Compa...
            [
                // list ka item: "Tour packages"
                "Tour packages",
                // list ka item: "/packages"
                "/packages",
                // list ka item: Compass
                Compass,
            // list (array) ka end
            ],
            // list ka item: [ "Places to visit", "/places", Map, ]
            [
                // list ka item: "Places to visit"
                "Places to visit",
                // list ka item: "/places"
                "/places",
                // list ka item: Map
                Map,
            // list (array) ka end
            ],
            // list ka item: [ "About RK World", "/about", Info, ]
            [
                // list ka item: "About RK World"
                "About RK World",
                // list ka item: "/about"
                "/about",
                // list ka item: Info
                Info,
            // list (array) ka end
            ],
            // list ka item: [ "Contact us", "/contact", Mail, ]
            [
                // list ka item: "Contact us"
                "Contact us",
                // list ka item: "/contact"
                "/contact",
                // list ka item: Mail
                Mail,
            // list (array) ka end
            ],
            // list ka item: [ "Travel blog", "/blog", BookHeart, ]
            [
                // list ka item: "Travel blog"
                "Travel blog",
                // list ka item: "/blog"
                "/blog",
                // list ka item: BookHeart
                BookHeart,
            // list (array) ka end
            ],
        // list (array) ka end
        ],
    // object ka end
    },
    // list ka item: { label: "PLAN YOUR JOURNEY", items: ...
    {
        // label = "PLAN YOUR JOURNEY"
        label: "PLAN YOUR JOURNEY",
        // items: list (array) shuru
        items: [
            // list ka item: [ "AI trip planner", "/planner", Spar...
            [
                // list ka item: "AI trip planner"
                "AI trip planner",
                // list ka item: "/planner"
                "/planner",
                // list ka item: Sparkles
                Sparkles,
            // list (array) ka end
            ],
            // list ka item: [ "Smart route planner", "/routes", M...
            [
                // list ka item: "Smart route planner"
                "Smart route planner",
                // list ka item: "/routes"
                "/routes",
                // list ka item: Map
                Map,
            // list (array) ka end
            ],
            // list ka item: [ "Activities & experiences", "/activ...
            [
                // list ka item: "Activities & experiences"
                "Activities & experiences",
                // list ka item: "/activities"
                "/activities",
                // list ka item: Ticket
                Ticket,
            // list (array) ka end
            ],
            // list ka item: [ "Nearby food", "/food", Utensils, ]
            [
                // list ka item: "Nearby food"
                "Nearby food",
                // list ka item: "/food"
                "/food",
                // list ka item: Utensils
                Utensils,
            // list (array) ka end
            ],
            // list ka item: [ "Nearby places", "/nearby", Map, ]
            [
                // list ka item: "Nearby places"
                "Nearby places",
                // list ka item: "/nearby"
                "/nearby",
                // list ka item: Map
                Map,
            // list (array) ka end
            ],
            // list ka item: [ "Weather", "/weather", CloudSun, ]
            [
                // list ka item: "Weather"
                "Weather",
                // list ka item: "/weather"
                "/weather",
                // list ka item: CloudSun
                CloudSun,
            // list (array) ka end
            ],
        // list (array) ka end
        ],
    // object ka end
    },
    // list ka item: { label: "BOOK ANYTHING", items: [ [ ...
    {
        // label = "BOOK ANYTHING"
        label: "BOOK ANYTHING",
        // items: list (array) shuru
        items: [
            // list ka item: [ "Flights", "/flights", Plane, ]
            [
                // list ka item: "Flights"
                "Flights",
                // list ka item: "/flights"
                "/flights",
                // list ka item: Plane
                Plane,
            // list (array) ka end
            ],
            // list ka item: [ "Hotels & stays", "/hotels", Hotel, ]
            [
                // list ka item: "Hotels & stays"
                "Hotels & stays",
                // list ka item: "/hotels"
                "/hotels",
                // list ka item: Hotel
                Hotel,
            // list (array) ka end
            ],
            // list ka item: [ "Bus tickets", "/bus", Bus, ]
            [
                // list ka item: "Bus tickets"
                "Bus tickets",
                // list ka item: "/bus"
                "/bus",
                // list ka item: Bus
                Bus,
            // list (array) ka end
            ],
            // list ka item: [ "Train tickets", "/train", Train, ]
            [
                // list ka item: "Train tickets"
                "Train tickets",
                // list ka item: "/train"
                "/train",
                // list ka item: Train
                Train,
            // list (array) ka end
            ],
            // list ka item: [ "Cab & car rental", "/rental", Car, ]
            [
                // list ka item: "Cab & car rental"
                "Cab & car rental",
                // list ka item: "/rental"
                "/rental",
                // list ka item: Car
                Car,
            // list (array) ka end
            ],
            // list ka item: [ "Bookings & checkout", "/booking", ...
            [
                // list ka item: "Bookings & checkout"
                "Bookings & checkout",
                // list ka item: "/booking"
                "/booking",
                // list ka item: ClipboardList
                ClipboardList,
            // list (array) ka end
            ],
            // list ka item: [ "My bookings", "/my-bookings", Lugg...
            [
                // list ka item: "My bookings"
                "My bookings",
                // list ka item: "/my-bookings"
                "/my-bookings",
                // list ka item: Luggage
                Luggage,
            // list (array) ka end
            ],
        // list (array) ka end
        ],
    // object ka end
    },
    // list ka item: { label: "AI TRAVEL STUDIO", items: [...
    {
        // label = "AI TRAVEL STUDIO"
        label: "AI TRAVEL STUDIO",
        // items: list (array) shuru
        items: [
            // list ka item: [ "AI travel assistant", "/assistant"...
            [
                // list ka item: "AI travel assistant"
                "AI travel assistant",
                // list ka item: "/assistant"
                "/assistant",
                // list ka item: MessageCircle
                MessageCircle,
            // list (array) ka end
            ],
            // list ka item: [ "Photo landmark AI", "/photo-ai", C...
            [
                // list ka item: "Photo landmark AI"
                "Photo landmark AI",
                // list ka item: "/photo-ai"
                "/photo-ai",
                // list ka item: Camera
                Camera,
            // list (array) ka end
            ],
            // list ka item: [ "Live camera & AR", "/camera-ai", C...
            [
                // list ka item: "Live camera & AR"
                "Live camera & AR",
                // list ka item: "/camera-ai"
                "/camera-ai",
                // list ka item: Camera
                Camera,
            // list (array) ka end
            ],
            // list ka item: [ "Voice assistant", "/voice", Mic, ]
            [
                // list ka item: "Voice assistant"
                "Voice assistant",
                // list ka item: "/voice"
                "/voice",
                // list ka item: Mic
                Mic,
            // list (array) ka end
            ],
            // list ka item: [ "Live translator", "/translator", L...
            [
                // list ka item: "Live translator"
                "Live translator",
                // list ka item: "/translator"
                "/translator",
                // list ka item: Languages
                Languages,
            // list (array) ka end
            ],
        // list (array) ka end
        ],
    // object ka end
    },
    // list ka item: { label: "TRAVEL TOOLS", items: [ [ "...
    {
        // label = "TRAVEL TOOLS"
        label: "TRAVEL TOOLS",
        // items: list (array) shuru
        items: [
            // list ka item: [ "Maps & GPS", "/maps", Map, ]
            [
                // list ka item: "Maps & GPS"
                "Maps & GPS",
                // list ka item: "/maps"
                "/maps",
                // list ka item: Map
                Map,
            // list (array) ka end
            ],
            // list ka item: [ "Budget manager", "/budget", Wallet, ]
            [
                // list ka item: "Budget manager"
                "Budget manager",
                // list ka item: "/budget"
                "/budget",
                // list ka item: Wallet
                Wallet,
            // list (array) ka end
            ],
            // list ka item: [ "Currency converter", "/currency", ...
            [
                // list ka item: "Currency converter"
                "Currency converter",
                // list ka item: "/currency"
                "/currency",
                // list ka item: Coins
                Coins,
            // list (array) ka end
            ],
            // list ka item: [ "Safety & SOS", "/safety", ShieldAl...
            [
                // list ka item: "Safety & SOS"
                "Safety & SOS",
                // list ka item: "/safety"
                "/safety",
                // list ka item: ShieldAlert
                ShieldAlert,
            // list (array) ka end
            ],
            // list ka item: [ "Visa & documents", "/visa", FileCh...
            [
                // list ka item: "Visa & documents"
                "Visa & documents",
                // list ka item: "/visa"
                "/visa",
                // list ka item: FileCheck
                FileCheck,
            // list (array) ka end
            ],
            // list ka item: [ "Group travel", "/groups", Users, ]
            [
                // list ka item: "Group travel"
                "Group travel",
                // list ka item: "/groups"
                "/groups",
                // list ka item: Users
                Users,
            // list (array) ka end
            ],
            // list ka item: [ "Journal & memories", "/journal", B...
            [
                // list ka item: "Journal & memories"
                "Journal & memories",
                // list ka item: "/journal"
                "/journal",
                // list ka item: BookHeart
                BookHeart,
            // list (array) ka end
            ],
            // list ka item: [ "Offline travel", "/offline", WifiO...
            [
                // list ka item: "Offline travel"
                "Offline travel",
                // list ka item: "/offline"
                "/offline",
                // list ka item: WifiOff
                WifiOff,
            // list (array) ka end
            ],
        // list (array) ka end
        ],
    // object ka end
    },
    // list ka item: { label: "MY RK World", items: [ [ "M...
    {
        // label = "MY RK World"
        label: "MY RK World",
        // items: list (array) shuru
        items: [
            // list ka item: [ "My profile", "/profile", UserRound, ]
            [
                // list ka item: "My profile"
                "My profile",
                // list ka item: "/profile"
                "/profile",
                // list ka item: UserRound
                UserRound,
            // list (array) ka end
            ],
            // list ka item: [ "My trips", "/trips", Luggage, ]
            [
                // list ka item: "My trips"
                "My trips",
                // list ka item: "/trips"
                "/trips",
                // list ka item: Luggage
                Luggage,
            // list (array) ka end
            ],
            // list ka item: [ "Wishlist", "/wishlist", Heart, ]
            [
                // list ka item: "Wishlist"
                "Wishlist",
                // list ka item: "/wishlist"
                "/wishlist",
                // list ka item: Heart
                Heart,
            // list (array) ka end
            ],
            // list ka item: [ "Notifications", "/notifications", ...
            [
                // list ka item: "Notifications"
                "Notifications",
                // list ka item: "/notifications"
                "/notifications",
                // list ka item: Bell
                Bell,
            // list (array) ka end
            ],
            // naye features ke links
            ["Offers & coupons", "/offers", Ticket],
            ["Price alerts", "/price-alerts", Bell],
            ["Packing checklist", "/packing", Luggage],
            // list ka item: [ "Premium membership", "/pricing", S...
            [
                // list ka item: "Premium membership"
                "Premium membership",
                // list ka item: "/pricing"
                "/pricing",
                // list ka item: Sparkles
                Sparkles,
            // list (array) ka end
            ],
            // list ka item: [ "Help & FAQs", "/faqs", Info, ]
            [
                // list ka item: "Help & FAQs"
                "Help & FAQs",
                // list ka item: "/faqs"
                "/faqs",
                // list ka item: Info
                Info,
            // list (array) ka end
            ],
        // list (array) ka end
        ],
    // object ka end
    },
// list (array) ka end
];
