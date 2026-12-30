"use client";
// File: frontend/components/ChatInterface.js
// Kaam: React component ChatInterface: screen ka ek hissa dikhata hai.
// Kahan call hoti hai: frontend/components/FeaturePage.js
// Export: export default ChatInterface.

// import: useState ko package "react" se laate hain
import { useState } from "react";
// import: NavLink ko project ki file "./NavLink" se laate hain
import NavLink from "./NavLink";
// import: MarkdownText ko project ki file "./MarkdownText" se laate hain
import MarkdownText from "./MarkdownText";
// import: Send, Plus, Bot, UserRound, Sparkles, Plane, Hotel, Car, Utensils, MapPin, Camera, Mic, Languages, CloudSun, Wallet, Coins, ShieldAlert, FileCheck, Users, BookHeart, Ticket, Bus, Train, Compass, Navigation, ArrowUpRight, Paperclip ko package "lucide-react" se laate hain
import {
    // Send (upar ke call / list ka hissa)
    Send,
    // Plus (upar ke call / list ka hissa)
    Plus,
    // Bot (upar ke call / list ka hissa)
    Bot,
    // UserRound (upar ke call / list ka hissa)
    UserRound,
    // Sparkles (upar ke call / list ka hissa)
    Sparkles,
    // Plane (upar ke call / list ka hissa)
    Plane,
    // Hotel (upar ke call / list ka hissa)
    Hotel,
    // Car (upar ke call / list ka hissa)
    Car,
    // Utensils (upar ke call / list ka hissa)
    Utensils,
    // MapPin (upar ke call / list ka hissa)
    MapPin,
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
    // Ticket (upar ke call / list ka hissa)
    Ticket,
    // Bus (upar ke call / list ka hissa)
    Bus,
    // Train (upar ke call / list ka hissa)
    Train,
    // Compass (upar ke call / list ka hissa)
    Compass,
    // Navigation (upar ke call / list ka hissa)
    Navigation,
    // ArrowUpRight (upar ke call / list ka hissa)
    ArrowUpRight,
    // Paperclip (upar ke call / list ka hissa)
    Paperclip,
// ye bracket upar ke block / call ko band karta hai
} from "lucide-react";
// API naam ka variable banate hain: process.env.NEXT_PUBLIC_API_URL || "http://loca...
const API =
    // process (upar ke call / list ka hissa)
    process.env.NEXT_PUBLIC_API_URL ||
    // value: "http://localhost:5000"
    "http://localhost:5000";
// categories naam ki list (array) banate hain
const categories = [
    // list ka item: { title: "Plan my journey", desc: "Pe...
    {
        // title = "Plan my journey"
        title: "Plan my journey",
        // desc = "Personalised, day-wise itineraries a...
        desc: "Personalised, day-wise itineraries and trip ideas",
        // icon = Compass
        icon: Compass,
        // items: list (array) shuru
        items: [
            // list ka item: [ "AI Trip Planner", "/planner", "Pla...
            [
                // list ka item: "AI Trip Planner"
                "AI Trip Planner",
                // list ka item: "/planner"
                "/planner",
                // list ka item: "Plan a complete trip with budget, da...
                "Plan a complete trip with budget, dates and travel style.",
            // list (array) ka end
            ],
            // list ka item: [ "Destinations", "/destinations", "D...
            [
                // list ka item: "Destinations"
                "Destinations",
                // list ka item: "/destinations"
                "/destinations",
                // list ka item: "Discover destinations by season, bud...
                "Discover destinations by season, budget and interests.",
            // list (array) ka end
            ],
            // list ka item: [ "Multi-city routes", "/routes", "Co...
            [
                // list ka item: "Multi-city routes"
                "Multi-city routes",
                // list ka item: "/routes"
                "/routes",
                // list ka item: "Connect multiple cities and optimise...
                "Connect multiple cities and optimise your route.",
            // list (array) ka end
            ],
        // list (array) ka end
        ],
    // object ka end
    },
    // list ka item: { title: "Bookings & stays", desc: "C...
    {
        // title = "Bookings & stays"
        title: "Bookings & stays",
        // desc = "Compare travel options and organise ...
        desc: "Compare travel options and organise reservations",
        // icon = Plane
        icon: Plane,
        // items: list (array) shuru
        items: [
            // list ka item: [ "Flights", "/flights", "Flight sear...
            [
                // list ka item: "Flights"
                "Flights",
                // list ka item: "/flights"
                "/flights",
                // list ka item: "Flight search, baggage, seat prefere...
                "Flight search, baggage, seat preferences and fare options.",
            // list (array) ka end
            ],
            // list ka item: [ "Hotels & stays", "/hotels", "Sort ...
            [
                // list ka item: "Hotels & stays"
                "Hotels & stays",
                // list ka item: "/hotels"
                "/hotels",
                // list ka item: "Sort stays by price, rating, locatio...
                "Sort stays by price, rating, location and facilities.",
            // list (array) ka end
            ],
            // list ka item: [ "Bus tickets", "/bus", "Explore int...
            [
                // list ka item: "Bus tickets"
                "Bus tickets",
                // list ka item: "/bus"
                "/bus",
                // list ka item: "Explore intercity bus options."
                "Explore intercity bus options.",
            // list (array) ka end
            ],
            // list ka item: [ "Train tickets", "/train", "Plan ra...
            [
                // list ka item: "Train tickets"
                "Train tickets",
                // list ka item: "/train"
                "/train",
                // list ka item: "Plan rail journeys and check booking...
                "Plan rail journeys and check booking options.",
            // list (array) ka end
            ],
            // list ka item: [ "Cab & car rental", "/rental", "Cho...
            [
                // list ka item: "Cab & car rental"
                "Cab & car rental",
                // list ka item: "/rental"
                "/rental",
                // list ka item: "Choose a vehicle and rental preferen...
                "Choose a vehicle and rental preferences.",
            // list (array) ka end
            ],
            // list ka item: [ "Activities & tickets", "/activitie...
            [
                // list ka item: "Activities & tickets"
                "Activities & tickets",
                // list ka item: "/activities"
                "/activities",
                // list ka item: "Explore tours, attractions and exper...
                "Explore tours, attractions and experiences.",
            // list (array) ka end
            ],
        // list (array) ka end
        ],
    // object ka end
    },
    // list ka item: { title: "Explore around me", desc: "...
    {
        // title = "Explore around me"
        title: "Explore around me",
        // desc = "Find places, food and directions nea...
        desc: "Find places, food and directions near your location",
        // icon = MapPin
        icon: MapPin,
        // items: list (array) shuru
        items: [
            // list ka item: [ "Maps & GPS", "/maps", "Open the in...
            [
                // list ka item: "Maps & GPS"
                "Maps & GPS",
                // list ka item: "/maps"
                "/maps",
                // list ka item: "Open the interactive map, search pla...
                "Open the interactive map, search places and use your location.",
            // list (array) ka end
            ],
            // list ka item: [ "Nearby places", "/nearby", "Find a...
            [
                // list ka item: "Nearby places"
                "Nearby places",
                // list ka item: "/nearby"
                "/nearby",
                // list ka item: "Find attractions, cafes and essentia...
                "Find attractions, cafes and essentials nearby.",
            // list (array) ka end
            ],
            // list ka item: [ "Food near me", "/food", "Discover ...
            [
                // list ka item: "Food near me"
                "Food near me",
                // list ka item: "/food"
                "/food",
                // list ka item: "Discover restaurants and local cuisi...
                "Discover restaurants and local cuisine.",
            // list (array) ka end
            ],
            // list ka item: [ "Weather", "/weather", "Check desti...
            [
                // list ka item: "Weather"
                "Weather",
                // list ka item: "/weather"
                "/weather",
                // list ka item: "Check destination conditions and for...
                "Check destination conditions and forecasts.",
            // list (array) ka end
            ],
        // list (array) ka end
        ],
    // object ka end
    },
    // list ka item: { title: "AI camera & voice", desc: "...
    {
        // title = "AI camera & voice"
        title: "AI camera & voice",
        // desc = "Understand the world through images,...
        desc: "Understand the world through images, camera and speech",
        // icon = Camera
        icon: Camera,
        // items: list (array) shuru
        items: [
            // list ka item: [ "Photo landmark AI", "/photo-ai", "...
            [
                // list ka item: "Photo landmark AI"
                "Photo landmark AI",
                // list ka item: "/photo-ai"
                "/photo-ai",
                // list ka item: "Upload a photo to explore a landmark."
                "Upload a photo to explore a landmark.",
            // list (array) ka end
            ],
            // list ka item: [ "Live camera & AR", "/camera-ai", "...
            [
                // list ka item: "Live camera & AR"
                "Live camera & AR",
                // list ka item: "/camera-ai"
                "/camera-ai",
                // list ka item: "Use your camera for assisted explora...
                "Use your camera for assisted exploration.",
            // list (array) ka end
            ],
            // list ka item: [ "Voice assistant", "/voice", "Speak...
            [
                // list ka item: "Voice assistant"
                "Voice assistant",
                // list ka item: "/voice"
                "/voice",
                // list ka item: "Speak your travel questions."
                "Speak your travel questions.",
            // list (array) ka end
            ],
            // list ka item: [ "Live translator", "/translator", "...
            [
                // list ka item: "Live translator"
                "Live translator",
                // list ka item: "/translator"
                "/translator",
                // list ka item: "Translate phrases, signs and convers...
                "Translate phrases, signs and conversations.",
            // list (array) ka end
            ],
        // list (array) ka end
        ],
    // object ka end
    },
    // list ka item: { title: "Money & documents", desc: "...
    {
        // title = "Money & documents"
        title: "Money & documents",
        // desc = "Keep budgets, currency and travel do...
        desc: "Keep budgets, currency and travel documents together",
        // icon = Wallet
        icon: Wallet,
        // items: list (array) shuru
        items: [
            // list ka item: [ "Budget & expenses", "/budget", "Tr...
            [
                // list ka item: "Budget & expenses"
                "Budget & expenses",
                // list ka item: "/budget"
                "/budget",
                // list ka item: "Track trip costs and daily spending."
                "Track trip costs and daily spending.",
            // list (array) ka end
            ],
            // list ka item: [ "Currency converter", "/currency", ...
            [
                // list ka item: "Currency converter"
                "Currency converter",
                // list ka item: "/currency"
                "/currency",
                // list ka item: "Convert between travel currencies."
                "Convert between travel currencies.",
            // list (array) ka end
            ],
            // list ka item: [ "Visa & documents", "/visa", "Revie...
            [
                // list ka item: "Visa & documents"
                "Visa & documents",
                // list ka item: "/visa"
                "/visa",
                // list ka item: "Review document checklists and offic...
                "Review document checklists and official resources.",
            // list (array) ka end
            ],
            // list ka item: [ "My bookings & invoices", "/my-book...
            [
                // list ka item: "My bookings & invoices"
                "My bookings & invoices",
                // list ka item: "/my-bookings"
                "/my-bookings",
                // list ka item: "Review saved booking requests and su...
                "Review saved booking requests and summaries.",
            // list (array) ka end
            ],
        // list (array) ka end
        ],
    // object ka end
    },
    // list ka item: { title: "Safety & travel companions"...
    {
        // title = "Safety & travel companions"
        title: "Safety & travel companions",
        // desc = "Prepare for emergencies and shared t...
        desc: "Prepare for emergencies and shared trips",
        // icon = ShieldAlert
        icon: ShieldAlert,
        // items: list (array) shuru
        items: [
            // list ka item: [ "SOS & emergency", "/safety", "Save...
            [
                // list ka item: "SOS & emergency"
                "SOS & emergency",
                // list ka item: "/safety"
                "/safety",
                // list ka item: "Save emergency contacts and access e...
                "Save emergency contacts and access emergency actions.",
            // list (array) ka end
            ],
            // list ka item: [ "Group travel", "/groups", "Coordin...
            [
                // list ka item: "Group travel"
                "Group travel",
                // list ka item: "/groups"
                "/groups",
                // list ka item: "Coordinate a trip with companions."
                "Coordinate a trip with companions.",
            // list (array) ka end
            ],
            // list ka item: [ "Journal & memories", "/journal", "...
            [
                // list ka item: "Journal & memories"
                "Journal & memories",
                // list ka item: "/journal"
                "/journal",
                // list ka item: "Save notes and travel memories."
                "Save notes and travel memories.",
            // list (array) ka end
            ],
            // list ka item: [ "My trips & wishlist", "/trips", "R...
            [
                // list ka item: "My trips & wishlist"
                "My trips & wishlist",
                // list ka item: "/trips"
                "/trips",
                // list ka item: "Return to saved trips and places."
                "Return to saved trips and places.",
            // list (array) ka end
            ],
        // list (array) ka end
        ],
    // object ka end
    },
// list (array) ka end
];
// Kahan call hota hai: ChatInterface: dusri files me call hota hai -> frontend/components/FeaturePage.js; export hota hai aur frontend/components/FeaturePage.js me import / require hota hai
// export default: dusri files isse import kar sakti hain
export default function ChatInterface() {
    // useState: messages, setMessages (state value aur use badalne wala function)
    const [messages, setMessages] =
        // useState (upar ke call / list ka hissa)
        useState([]);
    // useState: input, setInput (state value aur use badalne wala function)
    const [input, setInput] =
        // useState (upar ke call / list ka hissa)
        useState("");
    // useState: busy, setBusy (state value aur use badalne wala function)
    const [busy, setBusy] =
        // useState (upar ke call / list ka hissa)
        useState(false);
    // useState: active, setActive (state value aur use badalne wala function)
    const [active, setActive] =
        // useState (upar ke call / list ka hissa)
        useState(null);
    // Function send(text): async/await use karta hai, isliye jawab aane tak ruk jata hai
    async function send(text) {
        // prompt naam ka variable banate hain: ( text || input ).trim()
        const prompt = (
            // text (upar ke call / list ka hissa)
            text || input
        // call ka end: .trim(...) ke arguments yahan khatam
        ).trim();
        // if: agar !prompt || busy to neeche ka kaam hota hai
        if (!prompt || busy) return;
        // next naam ki list (array) banate hain
        const next = [
            // spread (...): purane data ko yahan phailate hain
            ...messages,
            // list ka item: { role: "user", content: prompt, }
            {
                // role = "user"
                role: "user",
                // content = prompt
                content: prompt,
            // object ka end
            },
        // list (array) ka end
        ];
        // setMessages: Messages state ki value badalte hain (screen dobara banti hai)
        setMessages(next);
        // setInput: Input state ki value badalte hain (screen dobara banti hai)
        setInput("");
        // setBusy: Busy state ki value badalte hain (screen dobara banti hai)
        setBusy(true);
        // try: yahan error aa sakta hai, isliye try me chalate hain
        try {
            // fetch: server (API) ko request bhejte hain (async/await: jawab aane tak ruk kar response me rakhte hain)
            const response =
                // await fetch( API + "/api/ai/chat", { ... ki value yahan se aati hai
                await fetch(
                    // API (upar ke call / list ka hissa)
                    API +
                        // value: "/api/ai/chat"
                        "/api/ai/chat",
                    // argument: { method: "POST", headers: { "Content...
                    {
                        // method = "POST"
                        method: "POST",
                        // credentials: cookie bhejte hain taaki user ka naam assistant ko mile
                        credentials: "include",
                        // headers: andar ka object shuru
                        headers: {
                            // Content-Type = "application/json"
                            "Content-Type":
                                // value: "application/json"
                                "application/json",
                        // object ka end
                        },
                        // body = JSON.stringify( { messages: next.slic...
                        body: JSON.stringify(
                            // argument: { messages: next.slice( -12, ), }
                            {
                                // messages = next.slice( -12, )
                                messages:
                                    // next (upar ke call / list ka hissa)
                                    next.slice(
                                        // hisaab / jodne ka agla hissa
                                        -12,
                                    // call ka end: next.slice(...) ke arguments yahan khatam
                                    ),
                            // object ka end
                            },
                        // call ka end: JSON.stringify(...) ke arguments yahan khatam
                        ),
                    // object ka end
                    },
                // call ka end: fetch(...) ke arguments yahan khatam
                );
            // json: data ko JSON ki tarah bhejte / padhte hain (async/await: jawab aane tak ruk kar data me rakhte hain)
            const data =
                // await response.json() ki value yahan se aati hai
                await response.json();
            // setMessages: Messages state ki value badalte hain (screen dobara banti hai)
            setMessages([
                // spread (...): purane data ko yahan phailate hain
                ...next,
                // list ka item: { role: "assistant", content: data.an...
                {
                    // role = "assistant"
                    role: "assistant",
                    // content = data.answer || data.message || "I cou...
                    content:
                        // data (upar ke call / list ka hissa)
                        data.answer ||
                        // data (upar ke call / list ka hissa)
                        data.message ||
                        // value: "I couldn't complete that request."
                        "I couldn't complete that request.",
                // object ka end
                },
            // list (array) ka end
            ]);
        // catch: try me error aaye to yahan aata hai
        } catch (e) {
            // setMessages: Messages state ki value badalte hain (screen dobara banti hai)
            setMessages([
                // spread (...): purane data ko yahan phailate hain
                ...next,
                // list ka item: { role: "assistant", content: "I can’...
                {
                    // role = "assistant"
                    role: "assistant",
                    // content = "I can’t reach the AI service right n...
                    content:
                        // value: "I can’t reach the AI service right n...
                        "I can’t reach the AI service right now. Check that the backend is running and the AI provider key is configured. You can still open any travel tool from the categories above.",
                // object ka end
                },
            // list (array) ka end
            ]);
        // finally: error aaye ya na aaye, ye hamesha chalta hai
        } finally {
            // setBusy: Busy state ki value badalte hain (screen dobara banti hai)
            setBusy(false);
        // finally block ka end
        }
    // function ka end (yahan function band hota hai)
    }
    // Function choose(item): ye kaam karta hai
    function choose(item) {
        // setActive: Active state ki value badalte hain (screen dobara banti hai)
        setActive(item);
        // setMessages: Messages state ki value badalte hain (screen dobara banti hai)
        setMessages((m) => [
            // spread (...): purane data ko yahan phailate hain
            ...m,
            // list ka item: { role: "assistant", content: item[2]...
            {
                // role = "assistant"
                role: "assistant",
                // content = item[2] + " Tell me your destination,...
                content:
                    // item (upar ke call / list ka hissa)
                    item[2] +
                    // value: " Tell me your destination, dates and...
                    " Tell me your destination, dates and preferences, or open the dedicated workspace.",
            // object ka end
            },
        // list (array) ka end
        ]);
        // setInput: Input state ki value badalte hain (screen dobara banti hai)
        setInput(item[2] + " ");
    // function ka end (yahan function band hota hai)
    }
    // return: screen par ye UI (JSX) dikhate hain
    return (
        // <div> element: UI ka ek hissa, class "assistant-hub"
        <div className="assistant-hub">
            {/* <div> element: UI ka ek hissa, class "assistant-welcome" */}
            <div className="assistant-welcome">
                {/* <div> element: UI ka ek hissa, class "assistant-orb" */}
                <div className="assistant-orb">
                    {/* <Sparkles> (self-closing) element: UI ka ek hissa */}
                    <Sparkles
                        // props size = 28 dete hain
                        size={28}
                    // tag ka end: <Sparkles> ke props yahan khatam
                    />
                {/* </div>: ye element yahan band hota hai */}
                </div>
                {/* <span> element: UI ka ek hissa, class "eyebrow" */}
                <span className="eyebrow">
                    YOUR PERSONAL TRAVEL
                    CONCIERGE
                {/* </span>: ye element yahan band hota hai */}
                </span>
                {/* <h2> element: UI ka ek hissa */}
                <h2>
                    Where shall we
                    {/* <br> (self-closing) element: UI ka ek hissa */}
                    <br />
                    {/* <em> element: UI ka ek hissa */}
                    <em>take you?</em>
                {/* </h2>: ye element yahan band hota hai */}
                </h2>
                {/* <p> element: UI ka ek hissa */}
                <p>
                    Choose what you
                    need. I’ll guide you
                    through the right
                    questions and help
                    organise your
                    journey, all from
                    one place.
                {/* </p>: ye element yahan band hota hai */}
                </p>
                {/* <div> element: UI ka ek hissa, class "assistant-pills" */}
                <div className="assistant-pills">
                    {/* <span> element: UI ka ek hissa */}
                    <span>
                        ✦ Personalised
                        guidance
                    {/* </span>: ye element yahan band hota hai */}
                    </span>
                    {/* <span> element: UI ka ek hissa */}
                    <span>
                        ◈ One travel
                        workspace
                    {/* </span>: ye element yahan band hota hai */}
                    </span>
                    {/* <span> element: UI ka ek hissa */}
                    <span>
                        ⌁ 24/7 assistant
                    {/* </span>: ye element yahan band hota hai */}
                    </span>
                {/* </div>: ye element yahan band hota hai */}
                </div>
            {/* </div>: ye element yahan band hota hai */}
            </div>
            {/* <div> element: UI ka ek hissa, class "assistant-category-grid" */}
            <div className="assistant-category-grid">
                {/* .map: list ke har item ke liye ye UI banta hai */}
                {categories.map(
                    // argument: (c, i) => { const Icon = c.icon; retu...
                    (c, i) => {
                        // Icon naam ka variable banate hain: c.icon
                        const Icon =
                            // c (upar ke call / list ka hissa)
                            c.icon;
                        // return: screen par ye UI (JSX) dikhate hain
                        return (
                            // <section> element: UI ka ek hissa
                            <section
                                // className: is element par CSS class lagate hain (active?.[0] === c.title ? "assis...)
                                className={
                                    // active (upar ke call / list ka hissa)
                                    active?.[0] ===
                                    // c (upar ke call / list ka hissa)
                                    c.title
                                        // ternary: shart sach ho to ye value / UI
                                        ? "assistant-category selected"
                                        // ternary: shart galat ho to ye value / UI
                                        : "assistant-category"
                                // JSX ke andar wale JS expression ka end
                                }
                                // key: list ke har item ki alag pehchaan
                                key={
                                    // c (upar ke call / list ka hissa)
                                    c.title
                                // JSX ke andar wale JS expression ka end
                                }
                            // tag ka end: <section> ke props yahan khatam
                            >
                                {/* <div> element: UI ka ek hissa, class "assistant-category-head" */}
                                <div className="assistant-category-head">
                                    {/* <span> element: UI ka ek hissa, class "assistant-category-icon" */}
                                    <span className="assistant-category-icon">
                                        {/* <Icon> (self-closing) element: UI ka ek hissa */}
                                        <Icon
                                            // props size = 19 dete hain
                                            size={
                                                // value: 19
                                                19
                                            // JSX ke andar wale JS expression ka end
                                            }
                                        // tag ka end: <Icon> ke props yahan khatam
                                        />
                                    {/* </span>: ye element yahan band hota hai */}
                                    </span>
                                    {/* <div> element: UI ka ek hissa */}
                                    <div>
                                        {/* <h3> element: UI ka ek hissa */}
                                        <h3>
                                            {/* JSX me value dikhate hain: c.title */}
                                            {
                                                // c (upar ke call / list ka hissa)
                                                c.title
                                            // JSX ke andar wale JS expression ka end
                                            }
                                        {/* </h3>: ye element yahan band hota hai */}
                                        </h3>
                                        {/* <p> element: UI ka ek hissa */}
                                        <p>
                                            {/* JSX me value dikhate hain: c.desc */}
                                            {
                                                // c (upar ke call / list ka hissa)
                                                c.desc
                                            // JSX ke andar wale JS expression ka end
                                            }
                                        {/* </p>: ye element yahan band hota hai */}
                                        </p>
                                    {/* </div>: ye element yahan band hota hai */}
                                    </div>
                                {/* </div>: ye element yahan band hota hai */}
                                </div>
                                {/* <div> element: UI ka ek hissa, class "assistant-option-list" */}
                                <div className="assistant-option-list">
                                    {/* .map: list ke har item ke liye ye UI banta hai */}
                                    {c.items.map(
                                        // argument: ( item, ) => ( <div className="assist...
                                        (
                                            // parameter: item
                                            item,
                                        // function ka end
                                        ) => (
                                            // <div> element: UI ka ek hissa, class "assistant-option"
                                            <div
                                                // className: is element par CSS class lagate hain ("assistant-option")
                                                className="assistant-option"
                                                // key: list ke har item ki alag pehchaan
                                                key={
                                                    // item (upar ke call / list ka hissa)
                                                    item[0]
                                                // JSX ke andar wale JS expression ka end
                                                }
                                            // tag ka end: <div> ke props yahan khatam
                                            >
                                                {/* <button> element: UI ka ek hissa */}
                                                <button
                                                    // prop onClick: ye event hone par ye function chalta hai
                                                    onClick={() =>
                                                        // choose (upar ke call / list ka hissa)
                                                        choose(
                                                            // argument: item
                                                            item,
                                                        // call ka end: choose(...) ke arguments yahan khatam
                                                        )
                                                    // JSX ke andar wale JS expression ka end
                                                    }
                                                // tag ka end: <button> ke props yahan khatam
                                                >
                                                    {/* <span> element: UI ka ek hissa */}
                                                    <span>
                                                        {/* JSX me value dikhate hain: item[0] */}
                                                        {
                                                            // item (upar ke call / list ka hissa)
                                                            item[0]
                                                        // JSX ke andar wale JS expression ka end
                                                        }
                                                    {/* </span>: ye element yahan band hota hai */}
                                                    </span>
                                                    {/* <ArrowUpRight> (self-closing) element: UI ka ek hissa */}
                                                    <ArrowUpRight
                                                        // props size = 14 dete hain
                                                        size={
                                                            // value: 14
                                                            14
                                                        // JSX ke andar wale JS expression ka end
                                                        }
                                                    // tag ka end: <ArrowUpRight> ke props yahan khatam
                                                    />
                                                {/* </button>: ye element yahan band hota hai */}
                                                </button>
                                                {/* <NavLink> element: UI ka ek hissa */}
                                                <NavLink
                                                    // href: link ka address (item[1])
                                                    href={
                                                        // item (upar ke call / list ka hissa)
                                                        item[1]
                                                    // JSX ke andar wale JS expression ka end
                                                    }
                                                    // props aria-label = `Open ${item[0]}` dete hain
                                                    aria-label={`Open ${item[0]}`}
                                                // tag ka end: <NavLink> ke props yahan khatam
                                                >
                                                    Open
                                                    workspace
                                                {/* </NavLink>: ye element yahan band hota hai */}
                                                </NavLink>
                                            {/* </div>: ye element yahan band hota hai */}
                                            </div>
                                        // function ka end
                                        ),
                                    // call ka end: c.items.map(...) ke arguments yahan khatam
                                    )}
                                {/* </div>: ye element yahan band hota hai */}
                                </div>
                            {/* </section>: ye element yahan band hota hai */}
                            </section>
                        // return ke UI / value ka end
                        );
                    // function ka end (yahan function band hota hai)
                    },
                // call ka end: categories.map(...) ke arguments yahan khatam
                )}
            {/* </div>: ye element yahan band hota hai */}
            </div>
            {/* <section> element: UI ka ek hissa, class "assistant-chat-panel" */}
            <section className="assistant-chat-panel">
                {/* <div> element: UI ka ek hissa, class "chat-top" */}
                <div className="chat-top">
                    {/* <div> element: UI ka ek hissa, class "bot-icon" */}
                    <div className="bot-icon">
                        {/* <Bot> (self-closing) element: UI ka ek hissa */}
                        <Bot />
                    {/* </div>: ye element yahan band hota hai */}
                    </div>
                    {/* <div> element: UI ka ek hissa */}
                    <div>
                        {/* <b> element: UI ka ek hissa */}
                        <b>
                            Talk to RK
                            World
                        {/* </b>: ye element yahan band hota hai */}
                        </b>
                        {/* <small> element: UI ka ek hissa */}
                        <small>
                            {/* <span> (self-closing) element: UI ka ek hissa, class "status-dot" */}
                            <span className="status-dot" />{" "}
                            Ask anything
                            about your
                            journey
                        {/* </small>: ye element yahan band hota hai */}
                        </small>
                    {/* </div>: ye element yahan band hota hai */}
                    </div>
                    {/* <button> element: UI ka ek hissa, class "assistant-new-chat" */}
                    <button
                        // className: is element par CSS class lagate hain ("assistant-new-chat")
                        className="assistant-new-chat"
                        // prop onClick: ye event hone par ye function chalta hai
                        onClick={() => {
                            // setMessages: Messages state ki value badalte hain (screen dobara banti hai)
                            setMessages(
                                // argument: []
                                [],
                            // call ka end: setMessages(...) ke arguments yahan khatam
                            );
                            // setActive: Active state ki value badalte hain (screen dobara banti hai)
                            setActive(
                                // argument: null
                                null,
                            // call ka end: setActive(...) ke arguments yahan khatam
                            );
                            // setInput: Input state ki value badalte hain (screen dobara banti hai)
                            setInput(
                                // argument: ""
                                "",
                            // call ka end: setInput(...) ke arguments yahan khatam
                            );
                        // function ka end (yahan function band hota hai)
                        }}
                    // tag ka end: <button> ke props yahan khatam
                    >
                        {/* <Plus> (self-closing) element: UI ka ek hissa */}
                        <Plus
                            // props size = 14 dete hain
                            size={14}
                        // tag ka end: <Plus> ke props yahan khatam
                        />{" "}
                        New chat
                    {/* </button>: ye element yahan band hota hai */}
                    </button>
                {/* </div>: ye element yahan band hota hai */}
                </div>
                {/* <div> element: UI ka ek hissa, class "chat-messages" */}
                <div className="chat-messages">
                    {/* ternary: messages.length === 0 ke hisaab se alag UI dikhta hai */}
                    {messages.length ===
                    // value: 0
                    0 ? (
                        // <div> element: UI ka ek hissa, class "assistant-chat-empty"
                        <div className="assistant-chat-empty">
                            {/* <Sparkles> (self-closing) element: UI ka ek hissa */}
                            <Sparkles
                                // props size = 22 dete hain
                                size={
                                    // value: 22
                                    22
                                // JSX ke andar wale JS expression ka end
                                }
                            // tag ka end: <Sparkles> ke props yahan khatam
                            />
                            {/* <b> element: UI ka ek hissa */}
                            <b>
                                Your
                                travel
                                conversation
                                starts
                                here
                            {/* </b>: ye element yahan band hota hai */}
                            </b>
                            {/* <span> element: UI ka ek hissa */}
                            <span>
                                Try
                                “Plan a
                                4-day
                                Jaipur
                                trip
                                under
                                ₹15,000”
                                or
                                select a
                                service
                                above.
                            {/* </span>: ye element yahan band hota hai */}
                            </span>
                        {/* </div>: ye element yahan band hota hai */}
                        </div>
                    // JSX ke andar wale JS expression ka end
                    ) : (
                        // messages (upar ke call / list ka hissa)
                        messages.map(
                            // argument: (m, i) => ( <div className={ m.role =...
                            (m, i) => (
                                // <div> element: UI ka ek hissa
                                <div
                                    // className: is element par CSS class lagate hain (m.role === "user" ? "message use...)
                                    className={
                                        // m (upar ke call / list ka hissa)
                                        m.role ===
                                        // value: "user"
                                        "user"
                                            // ternary: shart sach ho to ye value / UI
                                            ? "message user-message"
                                            // ternary: shart galat ho to ye value / UI
                                            : "message ai-message"
                                    // JSX ke andar wale JS expression ka end
                                    }
                                    // key: list ke har item ki alag pehchaan
                                    key={
                                        // i (upar ke call / list ka hissa)
                                        i
                                    // JSX ke andar wale JS expression ka end
                                    }
                                // tag ka end: <div> ke props yahan khatam
                                >
                                    {/* <div> element: UI ka ek hissa, class "message-avatar" */}
                                    <div className="message-avatar">
                                        {/* ternary: m.role === "user" ke hisaab se alag UI dikhta hai */}
                                        {m.role ===
                                        // value: "user"
                                        "user" ? (
                                            // <UserRound> (self-closing) element: UI ka ek hissa
                                            <UserRound
                                                // props size = 16 dete hain
                                                size={
                                                    // value: 16
                                                    16
                                                // JSX ke andar wale JS expression ka end
                                                }
                                            // tag ka end: <UserRound> ke props yahan khatam
                                            />
                                        // JSX ke andar wale JS expression ka end
                                        ) : (
                                            // <Sparkles> (self-closing) element: UI ka ek hissa
                                            <Sparkles
                                                // props size = 16 dete hain
                                                size={
                                                    // value: 16
                                                    16
                                                // JSX ke andar wale JS expression ka end
                                                }
                                            // tag ka end: <Sparkles> ke props yahan khatam
                                            />
                                        // ye bracket upar ke block / call ko band karta hai
                                        )}
                                    {/* </div>: ye element yahan band hota hai */}
                                    </div>
                                    {/* <div> element: UI ka ek hissa, class "message-body" */}
                                    <div className="message-body">
                                        {/* <small> element: UI ka ek hissa */}
                                        <small>
                                            {/* ternary: m.role === "user" ke hisaab se alag UI dikhta hai */}
                                            {m.role ===
                                            // value: "user"
                                            "user"
                                                // ternary: shart sach ho to ye value / UI
                                                ? "YOU"
                                                // ternary: shart galat ho to ye value / UI
                                                : "RK World"}
                                        {/* </small>: ye element yahan band hota hai */}
                                        </small>
                                        {/* ternary: m.role === "user" ke hisaab se alag UI dikhta hai */}
                                        {m.role ===
                                        // value: "user"
                                        "user" ? (
                                            // <p> element: UI ka ek hissa
                                            <p>
                                                {/* JSX me value dikhate hain: m.content */}
                                                {
                                                    // m (upar ke call / list ka hissa)
                                                    m.content
                                                // JSX ke andar wale JS expression ka end
                                                }
                                            {/* </p>: ye element yahan band hota hai */}
                                            </p>
                                        // JSX ke andar wale JS expression ka end
                                        ) : (
                                            // <MarkdownText> (self-closing) element: UI ka ek hissa
                                            <MarkdownText
                                                // props text = m.content dete hain
                                                text={
                                                    // m (upar ke call / list ka hissa)
                                                    m.content
                                                // JSX ke andar wale JS expression ka end
                                                }
                                            // tag ka end: <MarkdownText> ke props yahan khatam
                                            />
                                        // ye bracket upar ke block / call ko band karta hai
                                        )}
                                    {/* </div>: ye element yahan band hota hai */}
                                    </div>
                                {/* </div>: ye element yahan band hota hai */}
                                </div>
                            // function ka end
                            ),
                        // call ka end: messages.map(...) ke arguments yahan khatam
                        )
                    // ye bracket upar ke block / call ko band karta hai
                    )}
                    {/* agar busy sach ho to hi aage ka UI dikhta hai */}
                    {busy && (
                        // <div> element: UI ka ek hissa, class "typing"
                        <div className="typing">
                            RK World is
                            thinking…
                        {/* </div>: ye element yahan band hota hai */}
                        </div>
                    // ye bracket upar ke block / call ko band karta hai
                    )}
                {/* </div>: ye element yahan band hota hai */}
                </div>
                {/* <div> element: UI ka ek hissa, class "chat-composer" */}
                <div className="chat-composer">
                    {/* <button> element: UI ka ek hissa, class "attach-btn" */}
                    <button
                        // className: is element par CSS class lagate hain ("attach-btn")
                        className="attach-btn"
                        // props title = "Image understanding depends on confi... dete hain
                        title="Image understanding depends on configured vision provider"
                    // tag ka end: <button> ke props yahan khatam
                    >
                        {/* <Paperclip> (self-closing) element: UI ka ek hissa */}
                        <Paperclip
                            // props size = 18 dete hain
                            size={18}
                        // tag ka end: <Paperclip> ke props yahan khatam
                        />
                    {/* </button>: ye element yahan band hota hai */}
                    </button>
                    {/* <textarea> (self-closing) element: UI ka ek hissa */}
                    <textarea
                        // value: input ki value (input)
                        value={input}
                        // prop onChange: ye event hone par ye function chalta hai
                        onChange={(e) =>
                            // setInput (upar ke call / list ka hissa)
                            setInput(
                                // e (upar ke call / list ka hissa)
                                e.target
                                    // chain: pichle result par .value call karte hain
                                    .value,
                            // call ka end: setInput(...) ke arguments yahan khatam
                            )
                        // JSX ke andar wale JS expression ka end
                        }
                        // prop onKeyDown: ye event hone par ye function chalta hai
                        onKeyDown={(
                            // parameter: e
                            e,
                        // function ka end
                        ) => {
                            // if: agar e.key === "Enter" && !e.shiftKey to neeche ka kaam hota hai
                            if (
                                // e (upar ke call / list ka hissa)
                                e.key ===
                                    // value: "Enter"
                                    "Enter" &&
                                // !e.shiftKey
                                !e.shiftKey
                            // if ka end
                            ) {
                                // e.preventDefault ko call karte hain
                                e.preventDefault();
                                // send ko call karte hain
                                send();
                            // if block ka end
                            }
                        // function ka end (yahan function band hota hai)
                        }}
                        // placeholder: input khali ho to ye text dikhta hai
                        placeholder="Tell me what kind of journey you have in mind…"
                        // props rows = "1" dete hain
                        rows="1"
                    // tag ka end: <textarea> ke props yahan khatam
                    />
                    {/* <button> element: UI ka ek hissa, class "send-btn" */}
                    <button
                        // className: is element par CSS class lagate hain ("send-btn")
                        className="send-btn"
                        // prop onClick: ye event hone par ye function chalta hai
                        onClick={() =>
                            // send (upar ke call / list ka hissa)
                            send()
                        // JSX ke andar wale JS expression ka end
                        }
                        // disabled: band hone ki shart (busy || !input.trim())
                        disabled={
                            // busy (upar ke call / list ka hissa)
                            busy ||
                            // !input.trim()
                            !input.trim()
                        // JSX ke andar wale JS expression ka end
                        }
                    // tag ka end: <button> ke props yahan khatam
                    >
                        {/* <Send> (self-closing) element: UI ka ek hissa */}
                        <Send
                            // props size = 17 dete hain
                            size={17}
                        // tag ka end: <Send> ke props yahan khatam
                        />
                    {/* </button>: ye element yahan band hota hai */}
                    </button>
                {/* </div>: ye element yahan band hota hai */}
                </div>
                {/* <div> element: UI ka ek hissa, class "composer-foot" */}
                <div className="composer-foot">
                    Confirm live prices,
                    availability and
                    travel rules with
                    the official
                    provider before
                    payment.
                {/* </div>: ye element yahan band hota hai */}
                </div>
            {/* </section>: ye element yahan band hota hai */}
            </section>
        {/* </div>: ye element yahan band hota hai */}
        </div>
    // return ke UI / value ka end
    );
// function ka end (yahan function band hota hai)
}
