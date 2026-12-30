"use client";
// File: frontend/app/page.js
// Kaam: Next.js page: browser me / URL kholne par ye page dikhta hai.
// Kahan call hoti hai: Next.js App Router isse / URL par khud load karta hai (koi file isse import nahi karti).
// Export: export default Home.

// import: useState ko package "react" se laate hain
import { useState } from "react";
// import: NavLink ko project ki file "../components/NavLink" se laate hain
import NavLink from "../components/NavLink";
// import: motion ko package "framer-motion" se laate hain
import { motion } from "framer-motion";
// import: Pause, Play, Volume2, VolumeX, ArrowUpRight, Plane, Hotel, Utensils, Ticket, Train, Sparkles, Map, Camera, ShieldCheck, Wallet, Languages, Compass, Search, CalendarCheck ko package "lucide-react" se laate hain
import {
    // Pause (upar ke call / list ka hissa)
    Pause,
    // Play (upar ke call / list ka hissa)
    Play,
    // Volume2 (upar ke call / list ka hissa)
    Volume2,
    // VolumeX (upar ke call / list ka hissa)
    VolumeX,
    // ArrowUpRight (upar ke call / list ka hissa)
    ArrowUpRight,
    // Plane (upar ke call / list ka hissa)
    Plane,
    // Hotel (upar ke call / list ka hissa)
    Hotel,
    // Utensils (upar ke call / list ka hissa)
    Utensils,
    // Ticket (upar ke call / list ka hissa)
    Ticket,
    // Train (upar ke call / list ka hissa)
    Train,
    // Sparkles (upar ke call / list ka hissa)
    Sparkles,
    // Map (upar ke call / list ka hissa)
    Map,
    // Camera (upar ke call / list ka hissa)
    Camera,
    // ShieldCheck (upar ke call / list ka hissa)
    ShieldCheck,
    // Wallet (upar ke call / list ka hissa)
    Wallet,
    // Languages (upar ke call / list ka hissa)
    Languages,
    // Compass (upar ke call / list ka hissa)
    Compass,
    // Search (upar ke call / list ka hissa)
    Search,
    // CalendarCheck (upar ke call / list ka hissa)
    CalendarCheck,
// ye bracket upar ke block / call ko band karta hai
} from "lucide-react";
// import: ExpressiveText ko project ki file "../components/motion/ExpressiveText" se laate hain
import ExpressiveText from "../components/motion/ExpressiveText";
// import: HomeMotion ko project ki file "../components/motion/HomeMotion" se laate hain
import HomeMotion from "../components/motion/HomeMotion";
// import: HomeSearch ko project ki file "../components/vx/HomeSearch" se laate hain
import HomeSearch from "../components/vx/HomeSearch";
// import: DealsStrip ko project ki file "../components/vx/DealsStrip" se laate hain
import DealsStrip from "../components/vx/DealsStrip";
// import: DestinationImage ko project ki file "../components/vx/DestinationImage" se laate hain
import DestinationImage from "../components/vx/DestinationImage";
// import: destinations ko project ki file "../data/destinations" se laate hain
import { destinations } from "../data/destinations";
// import: useMedia ko project ki file "../context/MediaContext" se laate hain
import { useMedia } from "../context/MediaContext";
// import: side effect ko project ki file "../components/vx/vx.css" se laate hain
import "../components/vx/vx.css";

// featured naam ka variable banate hain: destinations.filter( (d) => [ "kyoto", "amalfi-...
const featured = destinations.filter(
    // argument: (d) => [ "kyoto", "amalfi-coast", "ba...
    (d) =>
        // [
        [
            // list ka item: "kyoto"
            "kyoto",
            // list ka item: "amalfi-coast"
            "amalfi-coast",
            // list ka item: "bali"
            "bali",
            // list ka item: "swiss-alps"
            "swiss-alps",
            // list ka item: "jaipur"
            "jaipur",
            // list ka item: "maldives"
            "maldives",
        // list (array) ka end
        ].includes(d.slug),
// call ka end: destinations.filter(...) ke arguments yahan khatam
);

// services naam ki list (array) banate hain
const services = [
    // list ka item: [ "Flights", "Live fares, airlines an...
    [
        // list ka item: "Flights"
        "Flights",
        // list ka item: "Live fares, airlines and durations"
        "Live fares, airlines and durations",
        // list ka item: "/live-search?tab=flights"
        "/live-search?tab=flights",
        // list ka item: Plane
        Plane,
    // list (array) ka end
    ],
    // list ka item: [ "Hotels & stays", "Ratings, photos ...
    [
        // list ka item: "Hotels & stays"
        "Hotels & stays",
        // list ka item: "Ratings, photos and guest reviews"
        "Ratings, photos and guest reviews",
        // list ka item: "/live-search?tab=hotels"
        "/live-search?tab=hotels",
        // list ka item: Hotel
        Hotel,
    // list (array) ka end
    ],
    // list ka item: [ "Restaurants nearby", "Top-rated fo...
    [
        // list ka item: "Restaurants nearby"
        "Restaurants nearby",
        // list ka item: "Top-rated food around any city"
        "Top-rated food around any city",
        // list ka item: "/live-search?tab=restaurants"
        "/live-search?tab=restaurants",
        // list ka item: Utensils
        Utensils,
    // list (array) ka end
    ],
    // list ka item: [ "Things to do", "Attractions, event...
    [
        // list ka item: "Things to do"
        "Things to do",
        // list ka item: "Attractions, events and activities"
        "Attractions, events and activities",
        // list ka item: "/live-search?tab=attractions"
        "/live-search?tab=attractions",
        // list ka item: Ticket
        Ticket,
    // list (array) ka end
    ],
    // list ka item: [ "Directions", "Routes by car, trans...
    [
        // list ka item: "Directions"
        "Directions",
        // list ka item: "Routes by car, transit or on foot"
        "Routes by car, transit or on foot",
        // list ka item: "/live-search?tab=directions"
        "/live-search?tab=directions",
        // list ka item: Map
        Map,
    // list (array) ka end
    ],
    // list ka item: [ "Bus, train & cabs", "Request groun...
    [
        // list ka item: "Bus, train & cabs"
        "Bus, train & cabs",
        // list ka item: "Request ground travel for your trip"
        "Request ground travel for your trip",
        // list ka item: "/bus"
        "/bus",
        // list ka item: Train
        Train,
    // list (array) ka end
    ],
// list (array) ka end
];

// steps naam ki list (array) banate hain
const steps = [
    // list ka item: [ Search, "Search", "Compare flights,...
    [
        // list ka item: Search
        Search,
        // list ka item: "Search"
        "Search",
        // list ka item: "Compare flights, hotels and places f...
        "Compare flights, hotels and places from one search bar.",
    // list (array) ka end
    ],
    // list ka item: [ Sparkles, "Plan with AI", "Turn you...
    [
        // list ka item: Sparkles
        Sparkles,
        // list ka item: "Plan with AI"
        "Plan with AI",
        // list ka item: "Turn your picks into a day-wise itin...
        "Turn your picks into a day-wise itinerary and budget.",
    // list (array) ka end
    ],
    // list ka item: [ CalendarCheck, "Travel with confide...
    [
        // list ka item: CalendarCheck
        CalendarCheck,
        // list ka item: "Travel with confidence"
        "Travel with confidence",
        // list ka item: "Keep bookings, documents and safety ...
        "Keep bookings, documents and safety tools in one place.",
    // list (array) ka end
    ],
// list (array) ka end
];

// tools naam ki list (array) banate hain
const tools = [
    // list ka item: [ Camera, "Landmark recognition", "/l...
    [
        // list ka item: Camera
        Camera,
        // list ka item: "Landmark recognition"
        "Landmark recognition",
        // list ka item: "/live-search?tab=lens"
        "/live-search?tab=lens",
    // list (array) ka end
    ],
    // list ka item: [ Languages, "Live translator", "/tra...
    [
        // list ka item: Languages
        Languages,
        // list ka item: "Live translator"
        "Live translator",
        // list ka item: "/translator"
        "/translator",
    // list (array) ka end
    ],
    // list ka item: [ ShieldCheck, "Safety & SOS", "/safe...
    [
        // list ka item: ShieldCheck
        ShieldCheck,
        // list ka item: "Safety & SOS"
        "Safety & SOS",
        // list ka item: "/safety"
        "/safety",
    // list (array) ka end
    ],
    // list ka item: [ Wallet, "Budget manager", "/budget", ]
    [
        // list ka item: Wallet
        Wallet,
        // list ka item: "Budget manager"
        "Budget manager",
        // list ka item: "/budget"
        "/budget",
    // list (array) ka end
    ],
// list (array) ka end
];

// Kahan call hota hai: Home: sirf isi file ke andar call hota hai; export hota hai
// export default: dusri files isse import kar sakti hain
export default function Home() {
    // useMedia: custom hook se data/function milta hai
    const media = useMedia();
    // gallery naam ka variable banate hain: media.featuredSlugs && media.featuredSlugs.leng...
    const gallery =
        // media (upar ke call / list ka hissa)
        media.featuredSlugs &&
        // media (upar ke call / list ka hissa)
        media.featuredSlugs.length > 0
            // ternary: shart sach ho to ye value / UI
            ? media.featuredSlugs
                  // .map: list ke items par kaam karta hai
                  .map((slug) =>
                      // destinations (upar ke call / list ka hissa)
                      destinations.find(
                          // argument: (d) => d.slug === slug
                          (d) =>
                              // d (upar ke call / list ka hissa)
                              d.slug ===
                              // slug (upar ke call / list ka hissa)
                              slug,
                      // call ka end: destinations.find(...) ke arguments yahan khatam
                      ),
                  // call ka end: media.featuredSlugs.map(...) ke arguments yahan khatam
                  )
                  // .filter: list ke items par kaam karta hai
                  .filter(Boolean)
            // ternary: shart galat ho to ye value / UI
            : featured;
    // experienceList naam ka variable banate hain: media.experiences && media.experiences.length >...
    const experienceList =
        // media (upar ke call / list ka hissa)
        media.experiences &&
        // media (upar ke call / list ka hissa)
        media.experiences.length > 0
            // ternary: shart sach ho to ye value / UI
            ? media.experiences.map(
                  // argument: (item, i) => [ item.title, item.text,...
                  (item, i) => [
                      // item (upar ke call / list ka hissa)
                      item.title,
                      // item (upar ke call / list ka hissa)
                      item.text,
                      // item (upar ke call / list ka hissa)
                      item.href,
                      // list ka item: (services[i] || services[0])[3]
                      (services[i] ||
                          // services (upar ke call / list ka hissa)
                          services[0])[3],
                  // list (array) ka end
                  ],
              // call ka end: media.experiences.map(...) ke arguments yahan khatam
              )
            // ternary: shart galat ho to ye value / UI
            : services;
    // slides naam ka variable banate hain: media.heroImages && media.heroImages.length ? m...
    const slides =
        // media (upar ke call / list ka hissa)
        media.heroImages &&
        // media (upar ke call / list ka hissa)
        media.heroImages.length
            // ternary: shart sach ho to ye value / UI
            ? media.heroImages
            // ternary: shart galat ho to ye value / UI
            : [media.heroImage];
    // useState: playing, setPlaying (state value aur use badalne wala function)
    const [playing, setPlaying] =
        // useState (upar ke call / list ka hissa)
        useState(true);
    // useState: muted, setMuted (state value aur use badalne wala function)
    const [muted, setMuted] =
        // useState (upar ke call / list ka hissa)
        useState(true);

    // Function togglePlay(): ye kaam karta hai
    function togglePlay() {
        // video naam ka variable banate hain: document.getElementById( "rk-hero-video", )
        const video =
            // document (upar ke call / list ka hissa)
            document.getElementById(
                // argument: "rk-hero-video"
                "rk-hero-video",
            // call ka end: document.getElementById(...) ke arguments yahan khatam
            );
        // if: agar video to neeche ka kaam hota hai
        if (video) {
            // if: agar video.paused to neeche ka kaam hota hai
            if (video.paused)
                // video.play ko call karte hain
                video.play();
            // else video.pause();
            else video.pause();
        // if block ka end
        }
        // setPlaying: Playing state ki value badalte hain (screen dobara banti hai)
        setPlaying(!playing);
    // function ka end (yahan function band hota hai)
    }

    // Function toggleMute(): ye kaam karta hai
    function toggleMute() {
        // video naam ka variable banate hain: document.getElementById( "rk-hero-video", )
        const video =
            // document (upar ke call / list ka hissa)
            document.getElementById(
                // argument: "rk-hero-video"
                "rk-hero-video",
            // call ka end: document.getElementById(...) ke arguments yahan khatam
            );
        // if: agar video to neeche ka kaam hota hai
        if (video) video.muted = !muted;
        // setMuted: Muted state ki value badalte hain (screen dobara banti hai)
        setMuted(!muted);
    // function ka end (yahan function band hota hai)
    }

    // statement naam ka variable banate hain: ( media.statement || "We design journeys the wa...
    const statement = (
        // media (upar ke call / list ka hissa)
        media.statement ||
        // value: "We design journeys the way a great h...
        "We design journeys the way a great hotel hosts its guests, with quiet attention to every detail. From the first search to the last goodbye, RK World keeps your travel effortless, personal and beautifully planned."
    // call ka end: .split(...) ke arguments yahan khatam
    ).split(" ");

    // return: screen par ye UI (JSX) dikhate hain
    return (
        // <div> element: UI ka ek hissa, class "vx vx-home pm-home"
        <div className="vx vx-home pm-home">
            {/* <HomeMotion> (self-closing) element: UI ka ek hissa */}
            <HomeMotion />

            {/* 1. HERO: video + 3D text */}
            <section className="vx-hero pm-hero">
                {/* ternary: media.heroVideo ke hisaab se alag UI dikhta hai */}
                {media.heroVideo ? (
                    // <video> (self-closing) element: UI ka ek hissa, class "vx-hero-bg"
                    <video
                        // id: element ki alag pehchaan
                        id="rk-hero-video"
                        // className: is element par CSS class lagate hain ("vx-hero-bg")
                        className="vx-hero-bg"
                        // src: image / video ka path (media.heroVideo)
                        src={
                            // media (upar ke call / list ka hissa)
                            media.heroVideo
                        // JSX ke andar wale JS expression ka end
                        }
                        // props poster = media.heroImage dete hain
                        poster={
                            // media (upar ke call / list ka hissa)
                            media.heroImage
                        // JSX ke andar wale JS expression ka end
                        }
                        // props autoPlay = true dete hain
                        autoPlay
                        // props muted = true dete hain
                        muted
                        // props loop = true dete hain
                        loop
                        // props playsInline = true dete hain
                        playsInline
                        // props preload = "auto" dete hain
                        preload="auto"
                    // tag ka end: <video> ke props yahan khatam
                    />
                // JSX ke andar wale JS expression ka end
                ) : (
                    // <div> element: UI ka ek hissa, class "vx-hero-slides pm-kenburns"
                    <div className="vx-hero-slides pm-kenburns">
                        {/* .map: list ke har item ke liye ye UI banta hai */}
                        {slides.map(
                            // argument: ( src, i, ) => ( <img key={ src } cla...
                            (
                                // parameter: src
                                src,
                                // parameter: i
                                i,
                            // function ka end
                            ) => (
                                // <img> (self-closing) element: UI ka ek hissa, class "vx-slide pm-slide"
                                <img
                                    // key: list ke har item ki alag pehchaan
                                    key={
                                        // src (upar ke call / list ka hissa)
                                        src
                                    // JSX ke andar wale JS expression ka end
                                    }
                                    // className: is element par CSS class lagate hain ("vx-slide pm-slide")
                                    className="vx-slide pm-slide"
                                    // style: seedha CSS style dete hain
                                    style={{
                                        // animationDelay = i * 7 + "s"
                                        animationDelay:
                                            // i (upar ke call / list ka hissa)
                                            i *
                                                // value: 7
                                                7 +
                                            // value: "s"
                                            "s",
                                    // object ka end
                                    }}
                                    // src: image / video ka path (src)
                                    src={
                                        // src (upar ke call / list ka hissa)
                                        src
                                    // JSX ke andar wale JS expression ka end
                                    }
                                    // alt: image ka naam (screen reader ke liye)
                                    alt=""
                                // tag ka end: <img> ke props yahan khatam
                                />
                            // function ka end
                            ),
                        // call ka end: slides.map(...) ke arguments yahan khatam
                        )}
                    {/* </div>: ye element yahan band hota hai */}
                    </div>
                // ye bracket upar ke block / call ko band karta hai
                )}
                {/* <div> (self-closing) element: UI ka ek hissa, class "vx-hero-shade" */}
                <div className="vx-hero-shade" />
                {/* <div> element: UI ka ek hissa, class "vx-hero-controls" */}
                <div className="vx-hero-controls">
                    {/* <button> element: UI ka ek hissa */}
                    <button
                        // prop onClick: ye event hone par ye function chalta hai
                        onClick={
                            // togglePlay (upar ke call / list ka hissa)
                            togglePlay
                        // JSX ke andar wale JS expression ka end
                        }
                        // props aria-label = playing ? "Pause hero" : "Play hero" dete hain
                        aria-label={
                            // playing (upar ke call / list ka hissa)
                            playing
                                // ternary: shart sach ho to ye value / UI
                                ? "Pause hero"
                                // ternary: shart galat ho to ye value / UI
                                : "Play hero"
                        // JSX ke andar wale JS expression ka end
                        }
                    // tag ka end: <button> ke props yahan khatam
                    >
                        {/* ternary: playing ke hisaab se alag UI dikhta hai */}
                        {playing ? (
                            // <Pause> (self-closing) element: UI ka ek hissa
                            <Pause
                                // props size = 15 dete hain
                                size={
                                    // value: 15
                                    15
                                // JSX ke andar wale JS expression ka end
                                }
                            // tag ka end: <Pause> ke props yahan khatam
                            />
                        // JSX ke andar wale JS expression ka end
                        ) : (
                            // <Play> (self-closing) element: UI ka ek hissa
                            <Play
                                // props size = 15 dete hain
                                size={
                                    // value: 15
                                    15
                                // JSX ke andar wale JS expression ka end
                                }
                            // tag ka end: <Play> ke props yahan khatam
                            />
                        // ye bracket upar ke block / call ko band karta hai
                        )}
                    {/* </button>: ye element yahan band hota hai */}
                    </button>
                    {/* ternary: media.heroVideo ke hisaab se alag UI dikhta hai */}
                    {media.heroVideo ? (
                        // <button> element: UI ka ek hissa
                        <button
                            // prop onClick: ye event hone par ye function chalta hai
                            onClick={
                                // toggleMute (upar ke call / list ka hissa)
                                toggleMute
                            // JSX ke andar wale JS expression ka end
                            }
                            // props aria-label = muted ? "Unmute video" : "Mute video" dete hain
                            aria-label={
                                // muted (upar ke call / list ka hissa)
                                muted
                                    // ternary: shart sach ho to ye value / UI
                                    ? "Unmute video"
                                    // ternary: shart galat ho to ye value / UI
                                    : "Mute video"
                            // JSX ke andar wale JS expression ka end
                            }
                        // tag ka end: <button> ke props yahan khatam
                        >
                            {/* ternary: muted ke hisaab se alag UI dikhta hai */}
                            {muted ? (
                                // <VolumeX> (self-closing) element: UI ka ek hissa
                                <VolumeX
                                    // props size = 15 dete hain
                                    size={
                                        // value: 15
                                        15
                                    // JSX ke andar wale JS expression ka end
                                    }
                                // tag ka end: <VolumeX> ke props yahan khatam
                                />
                            // JSX ke andar wale JS expression ka end
                            ) : (
                                // <Volume2> (self-closing) element: UI ka ek hissa
                                <Volume2
                                    // props size = 15 dete hain
                                    size={
                                        // value: 15
                                        15
                                    // JSX ke andar wale JS expression ka end
                                    }
                                // tag ka end: <Volume2> ke props yahan khatam
                                />
                            // ye bracket upar ke block / call ko band karta hai
                            )}
                        {/* </button>: ye element yahan band hota hai */}
                        </button>
                    // JSX ke andar wale JS expression ka end
                    ) : null}
                {/* </div>: ye element yahan band hota hai */}
                </div>
                {/* <div> element: UI ka ek hissa, class "vx-container vx-hero-inner ..." */}
                <div className="vx-container vx-hero-inner pm-hero-inner">
                    {/* <span> element: UI ka ek hissa, class "vx-hero-eyebrow" */}
                    <span className="vx-hero-eyebrow">
                        {/* media.heroEyebrow khali ho to dusri value (default) dikhate hain */}
                        {media.heroEyebrow ||
                            // value: "CURATED JOURNEYS · INTELLIGENTLY PLA...
                            "CURATED JOURNEYS · INTELLIGENTLY PLANNED"}
                    {/* </span>: ye element yahan band hota hai */}
                    </span>
                    {/* <ExpressiveText> (self-closing) element: UI ka ek hissa */}
                    <ExpressiveText
                        // props as = "h1" dete hain
                        as="h1"
                        // props lines = [ media.heroLine1 || "Travel beyond",... dete hain
                        lines={[
                            // media (upar ke call / list ka hissa)
                            media.heroLine1 ||
                                // value: "Travel beyond"
                                "Travel beyond",
                            // media (upar ke call / list ka hissa)
                            media.heroLine2 ||
                                // value: "the ordinary"
                                "the ordinary",
                        // list (array) ka end
                        ]}
                        // props size = 132 dete hain
                        size={132}
                        // props tone = "light" dete hain
                        tone="light"
                    // tag ka end: <ExpressiveText> ke props yahan khatam
                    />
                    {/* <p> element: UI ka ek hissa */}
                    <p>
                        {/* media.heroSubtext khali ho to dusri value (default) dikhate hain */}
                        {media.heroSubtext ||
                            // value: "Search flights and stays, discover w...
                            "Search flights and stays, discover what to do, and let AI shape the whole journey. One refined place for every step of your trip."}
                    {/* </p>: ye element yahan band hota hai */}
                    </p>
                    {/* <div> element: UI ka ek hissa, class "vx-hero-actions" */}
                    <div className="vx-hero-actions">
                        {/* <NavLink> element: UI ka ek hissa, class "vx-btn gold" */}
                        <NavLink
                            // href: link ka address ("/planner")
                            href="/planner"
                            // className: is element par CSS class lagate hain ("vx-btn gold")
                            className="vx-btn gold"
                        // tag ka end: <NavLink> ke props yahan khatam
                        >
                            Plan my trip{" "}
                            {/* <ArrowUpRight> (self-closing) element: UI ka ek hissa */}
                            <ArrowUpRight
                                // props size = 16 dete hain
                                size={
                                    // value: 16
                                    16
                                // JSX ke andar wale JS expression ka end
                                }
                            // tag ka end: <ArrowUpRight> ke props yahan khatam
                            />
                        {/* </NavLink>: ye element yahan band hota hai */}
                        </NavLink>
                        {/* <NavLink> element: UI ka ek hissa, class "vx-btn ghost" */}
                        <NavLink
                            // href: link ka address ("/destinations")
                            href="/destinations"
                            // className: is element par CSS class lagate hain ("vx-btn ghost")
                            className="vx-btn ghost"
                        // tag ka end: <NavLink> ke props yahan khatam
                        >
                            Explore
                            destinations
                        {/* </NavLink>: ye element yahan band hota hai */}
                        </NavLink>
                    {/* </div>: ye element yahan band hota hai */}
                    </div>
                    {/* <span> element: UI ka ek hissa, class "pm-scroll-cue" */}
                    <span className="pm-scroll-cue">
                        {/* <i> (self-closing) element: UI ka ek hissa */}
                        <i />
                        SCROLL
                    {/* </span>: ye element yahan band hota hai */}
                    </span>
                {/* </div>: ye element yahan band hota hai */}
                </div>
            {/* </section>: ye element yahan band hota hai */}
            </section>

            {/* <div> element: UI ka ek hissa, class "vx-container vx-search-wrap" */}
            <div className="vx-container vx-search-wrap">
                {/* <HomeSearch> (self-closing) element: UI ka ek hissa */}
                <HomeSearch />
            {/* </div>: ye element yahan band hota hai */}
            </div>

            {/* 2. STATEMENT: scroll karte hi shabd jaagte hain */}
            <section className="pm-statement">
                {/* <div> element: UI ka ek hissa, class "vx-container" */}
                <div className="vx-container">
                    {/* <span> element: UI ka ek hissa, class "vx-eyebrow" */}
                    <span className="vx-eyebrow">
                        THE RK WORLD
                        PROMISE
                    {/* </span>: ye element yahan band hota hai */}
                    </span>
                    {/* <p> element: UI ka ek hissa */}
                    <p>
                        {/* .map: list ke har item ke liye ye UI banta hai */}
                        {statement.map(
                            // argument: ( word, i, ) => ( <span className="pm...
                            (
                                // parameter: word
                                word,
                                // parameter: i
                                i,
                            // function ka end
                            ) => (
                                // <span> element: UI ka ek hissa, class "pm-word"
                                <span
                                    // className: is element par CSS class lagate hain ("pm-word")
                                    className="pm-word"
                                    // key: list ke har item ki alag pehchaan
                                    key={
                                        // i (upar ke call / list ka hissa)
                                        i
                                    // JSX ke andar wale JS expression ka end
                                    }
                                // tag ka end: <span> ke props yahan khatam
                                >
                                    {/* JSX me value dikhate hain: word */}
                                    {
                                        // word (upar ke call / list ka hissa)
                                        word
                                    // JSX ke andar wale JS expression ka end
                                    }{" "}
                                {/* </span>: ye element yahan band hota hai */}
                                </span>
                            // function ka end
                            ),
                        // call ka end: statement.map(...) ke arguments yahan khatam
                        )}
                    {/* </p>: ye element yahan band hota hai */}
                    </p>
                {/* </div>: ye element yahan band hota hai */}
                </div>
            {/* </section>: ye element yahan band hota hai */}
            </section>

            {/* 3. DESTINATIONS: pinned horizontal gallery */}
            <section className="pm-hscroll">
                {/* <div> element: UI ka ek hissa, class "pm-hscroll-head" */}
                <div className="pm-hscroll-head">
                    {/* <span> element: UI ka ek hissa, class "vx-eyebrow" */}
                    <span className="vx-eyebrow">
                        HANDPICKED
                        DESTINATIONS
                    {/* </span>: ye element yahan band hota hai */}
                    </span>
                    {/* <h2> element: UI ka ek hissa */}
                    <h2>
                        Places worth{" "}
                        {/* <em> element: UI ka ek hissa */}
                        <em>
                            the journey.
                        {/* </em>: ye element yahan band hota hai */}
                        </em>
                    {/* </h2>: ye element yahan band hota hai */}
                    </h2>
                    {/* <NavLink> element: UI ka ek hissa, class "vx-link" */}
                    <NavLink
                        // href: link ka address ("/destinations")
                        href="/destinations"
                        // className: is element par CSS class lagate hain ("vx-link")
                        className="vx-link"
                    // tag ka end: <NavLink> ke props yahan khatam
                    >
                        View all
                        destinations{" "}
                        {/* <ArrowUpRight> (self-closing) element: UI ka ek hissa */}
                        <ArrowUpRight
                            // props size = 15 dete hain
                            size={15}
                        // tag ka end: <ArrowUpRight> ke props yahan khatam
                        />
                    {/* </NavLink>: ye element yahan band hota hai */}
                    </NavLink>
                {/* </div>: ye element yahan band hota hai */}
                </div>
                {/* <div> element: UI ka ek hissa, class "pm-track" */}
                <div className="pm-track">
                    {/* .map: list ke har item ke liye ye UI banta hai */}
                    {gallery.map(
                        // argument: (dest, i) => ( <NavLink key={ dest.sl...
                        (dest, i) => (
                            // <NavLink> element: UI ka ek hissa, class "pm-card"
                            <NavLink
                                // key: list ke har item ki alag pehchaan
                                key={
                                    // dest (upar ke call / list ka hissa)
                                    dest.slug
                                // JSX ke andar wale JS expression ka end
                                }
                                // href: link ka address ("/destinations?open=" + dest.slug)
                                href={
                                    // value: "/destinations?open="
                                    "/destinations?open=" +
                                    // dest (upar ke call / list ka hissa)
                                    dest.slug
                                // JSX ke andar wale JS expression ka end
                                }
                                // className: is element par CSS class lagate hain ("pm-card")
                                className="pm-card"
                            // tag ka end: <NavLink> ke props yahan khatam
                            >
                                {/* <div> element: UI ka ek hissa, class "pm-card-frame" */}
                                <div className="pm-card-frame">
                                    {/* <DestinationImage> (self-closing) element: UI ka ek hissa, class "pm-card-img" */}
                                    <DestinationImage
                                        // props dest = dest dete hain
                                        dest={
                                            // dest (upar ke call / list ka hissa)
                                            dest
                                        // JSX ke andar wale JS expression ka end
                                        }
                                        // className: is element par CSS class lagate hain ("pm-card-img")
                                        className="pm-card-img"
                                    // tag ka end: <DestinationImage> ke props yahan khatam
                                    />
                                {/* </div>: ye element yahan band hota hai */}
                                </div>
                                {/* <span> element: UI ka ek hissa, class "pm-card-num" */}
                                <span className="pm-card-num">
                                    0
                                    {/* JSX me value dikhate hain: i + 1 */}
                                    {i +
                                        // value: 1
                                        1}
                                {/* </span>: ye element yahan band hota hai */}
                                </span>
                                {/* <h3> element: UI ka ek hissa */}
                                <h3>
                                    {/* JSX me value dikhate hain: dest.name */}
                                    {
                                        // dest (upar ke call / list ka hissa)
                                        dest.name
                                    // JSX ke andar wale JS expression ka end
                                    }
                                {/* </h3>: ye element yahan band hota hai */}
                                </h3>
                                {/* <small> element: UI ka ek hissa */}
                                <small>
                                    {/* JSX me value dikhate hain: dest.country */}
                                    {
                                        // dest (upar ke call / list ka hissa)
                                        dest.country
                                    // JSX ke andar wale JS expression ka end
                                    }{" "}
                                    ·
                                    Best{" "}
                                    {/* JSX me value dikhate hain: dest.bestTime.split( ",", )[0] */}
                                    {
                                        // dest (upar ke call / list ka hissa)
                                        dest.bestTime.split(
                                            // argument: ","
                                            ",",
                                        // call ka end: dest.bestTime.split(...) ke arguments yahan khatam
                                        )[0]
                                    // JSX ke andar wale JS expression ka end
                                    }
                                {/* </small>: ye element yahan band hota hai */}
                                </small>
                            {/* </NavLink>: ye element yahan band hota hai */}
                            </NavLink>
                        // function ka end
                        ),
                    // call ka end: gallery.map(...) ke arguments yahan khatam
                    )}
                {/* </div>: ye element yahan band hota hai */}
                </div>
            {/* </section>: ye element yahan band hota hai */}
            </section>

            {/* 4. VIDEO BAND */}
            <section className="pm-band">
                {/* <div> element: UI ka ek hissa, class "pm-band-media" */}
                <div className="pm-band-media">
                    {/* ternary: media.bandVideo ke hisaab se alag UI dikhta hai */}
                    {media.bandVideo ? (
                        // <video> (self-closing) element: UI ka ek hissa
                        <video
                            // src: image / video ka path (media.bandVideo)
                            src={
                                // media (upar ke call / list ka hissa)
                                media.bandVideo
                            // JSX ke andar wale JS expression ka end
                            }
                            // props poster = media.bandImage dete hain
                            poster={
                                // media (upar ke call / list ka hissa)
                                media.bandImage
                            // JSX ke andar wale JS expression ka end
                            }
                            // props autoPlay = true dete hain
                            autoPlay
                            // props muted = true dete hain
                            muted
                            // props loop = true dete hain
                            loop
                            // props playsInline = true dete hain
                            playsInline
                            // props preload = "auto" dete hain
                            preload="auto"
                        // tag ka end: <video> ke props yahan khatam
                        />
                    // JSX ke andar wale JS expression ka end
                    ) : (
                        // <img> (self-closing) element: UI ka ek hissa, class "pm-parallax"
                        <img
                            // className: is element par CSS class lagate hain ("pm-parallax")
                            className="pm-parallax"
                            // src: image / video ka path (media.bandImage)
                            src={
                                // media (upar ke call / list ka hissa)
                                media.bandImage
                            // JSX ke andar wale JS expression ka end
                            }
                            // alt: image ka naam (screen reader ke liye)
                            alt=""
                        // tag ka end: <img> ke props yahan khatam
                        />
                    // ye bracket upar ke block / call ko band karta hai
                    )}
                    {/* <div> (self-closing) element: UI ka ek hissa, class "pm-band-shade" */}
                    <div className="pm-band-shade" />
                {/* </div>: ye element yahan band hota hai */}
                </div>
                {/* <div> element: UI ka ek hissa, class "pm-band-text" */}
                <div className="pm-band-text">
                    {/* <ExpressiveText> (self-closing) element: UI ka ek hissa */}
                    <ExpressiveText
                        // props as = "h2" dete hain
                        as="h2"
                        // props lines = [ media.bandLine1 || "Stay. Savour.",... dete hain
                        lines={[
                            // media (upar ke call / list ka hissa)
                            media.bandLine1 ||
                                // value: "Stay. Savour."
                                "Stay. Savour.",
                            // media (upar ke call / list ka hissa)
                            media.bandLine2 ||
                                // value: "Explore."
                                "Explore.",
                        // list (array) ka end
                        ]}
                        // props size = 120 dete hain
                        size={120}
                        // props tone = "light" dete hain
                        tone="light"
                    // tag ka end: <ExpressiveText> ke props yahan khatam
                    />
                {/* </div>: ye element yahan band hota hai */}
                </div>
            {/* </section>: ye element yahan band hota hai */}
            </section>

            {/* 5. SIGNATURE EXPERIENCES */}
            <section className="vx-section pm-exps">
                {/* <div> element: UI ka ek hissa, class "vx-container" */}
                <div className="vx-container">
                    {/* <div> element: UI ka ek hissa, class "vx-section-head" */}
                    <div className="vx-section-head">
                        {/* <div> element: UI ka ek hissa */}
                        <div>
                            {/* <span> element: UI ka ek hissa, class "vx-eyebrow" */}
                            <span className="vx-eyebrow">
                                EVERYTHING
                                FOR THE
                                JOURNEY
                            {/* </span>: ye element yahan band hota hai */}
                            </span>
                            {/* <h2> element: UI ka ek hissa */}
                            <h2>
                                Signature{" "}
                                {/* <em> element: UI ka ek hissa */}
                                <em>
                                    experiences.
                                {/* </em>: ye element yahan band hota hai */}
                                </em>
                            {/* </h2>: ye element yahan band hota hai */}
                            </h2>
                        {/* </div>: ye element yahan band hota hai */}
                        </div>
                        {/* <NavLink> element: UI ka ek hissa, class "vx-link" */}
                        <NavLink
                            // href: link ka address ("/services")
                            href="/services"
                            // className: is element par CSS class lagate hain ("vx-link")
                            className="vx-link"
                        // tag ka end: <NavLink> ke props yahan khatam
                        >
                            All services{" "}
                            {/* <ArrowUpRight> (self-closing) element: UI ka ek hissa */}
                            <ArrowUpRight
                                // props size = 15 dete hain
                                size={
                                    // value: 15
                                    15
                                // JSX ke andar wale JS expression ka end
                                }
                            // tag ka end: <ArrowUpRight> ke props yahan khatam
                            />
                        {/* </NavLink>: ye element yahan band hota hai */}
                        </NavLink>
                    {/* </div>: ye element yahan band hota hai */}
                    </div>
                    {/* <div> element: UI ka ek hissa, class "pm-exp-list" */}
                    <div className="pm-exp-list">
                        {/* .map: list ke har item ke liye ye UI banta hai */}
                        {experienceList.map(
                            // argument: ( [ title, text, href, Icon, ], i, ) ...
                            (
                                // parameter: [ title, text, href, Icon, ]
                                [
                                    // title (upar ke call / list ka hissa)
                                    title,
                                    // text (upar ke call / list ka hissa)
                                    text,
                                    // href (upar ke call / list ka hissa)
                                    href,
                                    // Icon (upar ke call / list ka hissa)
                                    Icon,
                                // list (array) ka end
                                ],
                                // parameter: i
                                i,
                            // function ka end
                            ) => (
                                // <NavLink> element: UI ka ek hissa, class "pm-exp"
                                <NavLink
                                    // href: link ka address (href)
                                    href={
                                        // href (upar ke call / list ka hissa)
                                        href
                                    // JSX ke andar wale JS expression ka end
                                    }
                                    // key: list ke har item ki alag pehchaan
                                    key={
                                        // title (upar ke call / list ka hissa)
                                        title
                                    // JSX ke andar wale JS expression ka end
                                    }
                                    // className: is element par CSS class lagate hain ("pm-exp")
                                    className="pm-exp"
                                // tag ka end: <NavLink> ke props yahan khatam
                                >
                                    {/* <span> element: UI ka ek hissa, class "pm-exp-no" */}
                                    <span className="pm-exp-no">
                                        0
                                        {/* JSX me value dikhate hain: i + 1 */}
                                        {i +
                                            // value: 1
                                            1}
                                    {/* </span>: ye element yahan band hota hai */}
                                    </span>
                                    {/* <span> element: UI ka ek hissa, class "pm-exp-title" */}
                                    <span className="pm-exp-title">
                                        {/* JSX me value dikhate hain: title */}
                                        {
                                            // title (upar ke call / list ka hissa)
                                            title
                                        // JSX ke andar wale JS expression ka end
                                        }
                                    {/* </span>: ye element yahan band hota hai */}
                                    </span>
                                    {/* <span> element: UI ka ek hissa, class "pm-exp-text" */}
                                    <span className="pm-exp-text">
                                        {/* JSX me value dikhate hain: text */}
                                        {
                                            // text (upar ke call / list ka hissa)
                                            text
                                        // JSX ke andar wale JS expression ka end
                                        }
                                    {/* </span>: ye element yahan band hota hai */}
                                    </span>
                                    {/* <span> element: UI ka ek hissa, class "pm-exp-icon" */}
                                    <span className="pm-exp-icon">
                                        {/* <Icon> (self-closing) element: UI ka ek hissa */}
                                        <Icon
                                            // props size = 20 dete hain
                                            size={
                                                // value: 20
                                                20
                                            // JSX ke andar wale JS expression ka end
                                            }
                                        // tag ka end: <Icon> ke props yahan khatam
                                        />
                                    {/* </span>: ye element yahan band hota hai */}
                                    </span>
                                    {/* <ArrowUpRight> (self-closing) element: UI ka ek hissa, class "pm-exp-arrow" */}
                                    <ArrowUpRight
                                        // props size = 22 dete hain
                                        size={
                                            // value: 22
                                            22
                                        // JSX ke andar wale JS expression ka end
                                        }
                                        // className: is element par CSS class lagate hain ("pm-exp-arrow")
                                        className="pm-exp-arrow"
                                    // tag ka end: <ArrowUpRight> ke props yahan khatam
                                    />
                                {/* </NavLink>: ye element yahan band hota hai */}
                                </NavLink>
                            // function ka end
                            ),
                        // call ka end: experienceList.map(...) ke arguments yahan khatam
                        )}
                    {/* </div>: ye element yahan band hota hai */}
                    </div>
                {/* </div>: ye element yahan band hota hai */}
                </div>
            {/* </section>: ye element yahan band hota hai */}
            </section>

            {/* <DealsStrip> (self-closing) element: UI ka ek hissa */}
            <DealsStrip from="DEL" />

            {/* 6. HOW IT WORKS */}
            <section className="vx-section vx-section-alt">
                {/* <div> element: UI ka ek hissa, class "vx-container" */}
                <div className="vx-container">
                    {/* <div> element: UI ka ek hissa, class "vx-section-head center" */}
                    <div className="vx-section-head center">
                        {/* <div> element: UI ka ek hissa */}
                        <div>
                            {/* <span> element: UI ka ek hissa, class "vx-eyebrow" */}
                            <span className="vx-eyebrow">
                                HOW IT
                                WORKS
                            {/* </span>: ye element yahan band hota hai */}
                            </span>
                            {/* <h2> element: UI ka ek hissa */}
                            <h2>
                                From
                                idea to
                                itinerary{" "}
                                {/* <em> element: UI ka ek hissa */}
                                <em>
                                    in
                                    minutes.
                                {/* </em>: ye element yahan band hota hai */}
                                </em>
                            {/* </h2>: ye element yahan band hota hai */}
                            </h2>
                        {/* </div>: ye element yahan band hota hai */}
                        </div>
                    {/* </div>: ye element yahan band hota hai */}
                    </div>
                    {/* <div> element: UI ka ek hissa, class "vx-steps" */}
                    <div className="vx-steps">
                        {/* .map: list ke har item ke liye ye UI banta hai */}
                        {steps.map(
                            // argument: ( [ Icon, title, text, ], i, ) => ( <...
                            (
                                // parameter: [ Icon, title, text, ]
                                [
                                    // Icon (upar ke call / list ka hissa)
                                    Icon,
                                    // title (upar ke call / list ka hissa)
                                    title,
                                    // text (upar ke call / list ka hissa)
                                    text,
                                // list (array) ka end
                                ],
                                // parameter: i
                                i,
                            // function ka end
                            ) => (
                                // <div> element: UI ka ek hissa, class "vx-step"
                                <div
                                    // className: is element par CSS class lagate hain ("vx-step")
                                    className="vx-step"
                                    // key: list ke har item ki alag pehchaan
                                    key={
                                        // title (upar ke call / list ka hissa)
                                        title
                                    // JSX ke andar wale JS expression ka end
                                    }
                                // tag ka end: <div> ke props yahan khatam
                                >
                                    {/* <span> element: UI ka ek hissa, class "vx-step-num" */}
                                    <span className="vx-step-num">
                                        0
                                        {/* JSX me value dikhate hain: i + 1 */}
                                        {i +
                                            // value: 1
                                            1}
                                    {/* </span>: ye element yahan band hota hai */}
                                    </span>
                                    {/* <span> element: UI ka ek hissa, class "vx-step-icon" */}
                                    <span className="vx-step-icon">
                                        {/* <Icon> (self-closing) element: UI ka ek hissa */}
                                        <Icon
                                            // props size = 22 dete hain
                                            size={
                                                // value: 22
                                                22
                                            // JSX ke andar wale JS expression ka end
                                            }
                                        // tag ka end: <Icon> ke props yahan khatam
                                        />
                                    {/* </span>: ye element yahan band hota hai */}
                                    </span>
                                    {/* <h3> element: UI ka ek hissa */}
                                    <h3>
                                        {/* JSX me value dikhate hain: title */}
                                        {
                                            // title (upar ke call / list ka hissa)
                                            title
                                        // JSX ke andar wale JS expression ka end
                                        }
                                    {/* </h3>: ye element yahan band hota hai */}
                                    </h3>
                                    {/* <p> element: UI ka ek hissa */}
                                    <p>
                                        {/* JSX me value dikhate hain: text */}
                                        {
                                            // text (upar ke call / list ka hissa)
                                            text
                                        // JSX ke andar wale JS expression ka end
                                        }
                                    {/* </p>: ye element yahan band hota hai */}
                                    </p>
                                {/* </div>: ye element yahan band hota hai */}
                                </div>
                            // function ka end
                            ),
                        // call ka end: steps.map(...) ke arguments yahan khatam
                        )}
                    {/* </div>: ye element yahan band hota hai */}
                    </div>
                {/* </div>: ye element yahan band hota hai */}
                </div>
            {/* </section>: ye element yahan band hota hai */}
            </section>

            {/* 7. AI BAND */}
            <section className="vx-container">
                {/* <div> element: UI ka ek hissa, class "vx-ai-band" */}
                <div className="vx-ai-band">
                    {/* <div> element: UI ka ek hissa */}
                    <div>
                        {/* <span> element: UI ka ek hissa, class "vx-eyebrow light" */}
                        <span className="vx-eyebrow light">
                            YOUR
                            PERSONAL
                            TRAVEL
                            INTELLIGENCE
                        {/* </span>: ye element yahan band hota hai */}
                        </span>
                        {/* <h2> element: UI ka ek hissa */}
                        <h2>
                            A smarter
                            way
                            {/* <br> (self-closing) element: UI ka ek hissa */}
                            <br />
                            {/* <em> element: UI ka ek hissa */}
                            <em>
                                to see
                                the
                                world.
                            {/* </em>: ye element yahan band hota hai */}
                            </em>
                        {/* </h2>: ye element yahan band hota hai */}
                        </h2>
                        {/* <p> element: UI ka ek hissa */}
                        <p>
                            Tell RK
                            World what
                            you love.
                            Get day-wise
                            itineraries,
                            route ideas,
                            budget
                            estimates
                            and local
                            tips, shaped
                            around your
                            travel
                            style. AI
                            suggestions
                            are drafts,
                            so always
                            confirm
                            prices and
                            rules with
                            official
                            providers.
                        {/* </p>: ye element yahan band hota hai */}
                        </p>
                        {/* <NavLink> element: UI ka ek hissa, class "vx-btn gold" */}
                        <NavLink
                            // href: link ka address ("/assistant")
                            href="/assistant"
                            // className: is element par CSS class lagate hain ("vx-btn gold")
                            className="vx-btn gold"
                        // tag ka end: <NavLink> ke props yahan khatam
                        >
                            Meet your AI
                            companion{" "}
                            {/* <ArrowUpRight> (self-closing) element: UI ka ek hissa */}
                            <ArrowUpRight
                                // props size = 16 dete hain
                                size={
                                    // value: 16
                                    16
                                // JSX ke andar wale JS expression ka end
                                }
                            // tag ka end: <ArrowUpRight> ke props yahan khatam
                            />
                        {/* </NavLink>: ye element yahan band hota hai */}
                        </NavLink>
                    {/* </div>: ye element yahan band hota hai */}
                    </div>
                    {/* <div> element: UI ka ek hissa, class "vx-tools" */}
                    <div className="vx-tools">
                        {/* .map: list ke har item ke liye ye UI banta hai */}
                        {tools.map(
                            // argument: ([ Icon, label, href, ]) => ( <NavLin...
                            ([
                                // Icon (upar ke call / list ka hissa)
                                Icon,
                                // label (upar ke call / list ka hissa)
                                label,
                                // href (upar ke call / list ka hissa)
                                href,
                            // list (array) ka end
                            ]) => (
                                // <NavLink> element: UI ka ek hissa
                                <NavLink
                                    // href: link ka address (href)
                                    href={
                                        // href (upar ke call / list ka hissa)
                                        href
                                    // JSX ke andar wale JS expression ka end
                                    }
                                    // key: list ke har item ki alag pehchaan
                                    key={
                                        // label (upar ke call / list ka hissa)
                                        label
                                    // JSX ke andar wale JS expression ka end
                                    }
                                // tag ka end: <NavLink> ke props yahan khatam
                                >
                                    {/* <Icon> (self-closing) element: UI ka ek hissa */}
                                    <Icon
                                        // props size = 18 dete hain
                                        size={
                                            // value: 18
                                            18
                                        // JSX ke andar wale JS expression ka end
                                        }
                                    // tag ka end: <Icon> ke props yahan khatam
                                    />
                                    {/* JSX me value dikhate hain: label */}
                                    {
                                        // label (upar ke call / list ka hissa)
                                        label
                                    // JSX ke andar wale JS expression ka end
                                    }
                                {/* </NavLink>: ye element yahan band hota hai */}
                                </NavLink>
                            // function ka end
                            ),
                        // call ka end: tools.map(...) ke arguments yahan khatam
                        )}
                    {/* </div>: ye element yahan band hota hai */}
                    </div>
                {/* </div>: ye element yahan band hota hai */}
                </div>
            {/* </section>: ye element yahan band hota hai */}
            </section>

            {/* 8. FINAL CTA */}
            <section className="pm-story">
                {/* ternary: media.storyVideo ke hisaab se alag UI dikhta hai */}
                {media.storyVideo ? (
                    // <video> (self-closing) element: UI ka ek hissa
                    <video
                        // src: image / video ka path (media.storyVideo)
                        src={
                            // media (upar ke call / list ka hissa)
                            media.storyVideo
                        // JSX ke andar wale JS expression ka end
                        }
                        // props poster = media.storyImage dete hain
                        poster={
                            // media (upar ke call / list ka hissa)
                            media.storyImage
                        // JSX ke andar wale JS expression ka end
                        }
                        // props autoPlay = true dete hain
                        autoPlay
                        // props muted = true dete hain
                        muted
                        // props loop = true dete hain
                        loop
                        // props playsInline = true dete hain
                        playsInline
                        // props preload = "auto" dete hain
                        preload="auto"
                    // tag ka end: <video> ke props yahan khatam
                    />
                // JSX ke andar wale JS expression ka end
                ) : (
                    // <img> (self-closing) element: UI ka ek hissa, class "pm-parallax"
                    <img
                        // className: is element par CSS class lagate hain ("pm-parallax")
                        className="pm-parallax"
                        // src: image / video ka path (media.storyImage)
                        src={
                            // media (upar ke call / list ka hissa)
                            media.storyImage
                        // JSX ke andar wale JS expression ka end
                        }
                        // alt: image ka naam (screen reader ke liye)
                        alt=""
                    // tag ka end: <img> ke props yahan khatam
                    />
                // ye bracket upar ke block / call ko band karta hai
                )}
                {/* <div> (self-closing) element: UI ka ek hissa, class "pm-band-shade" */}
                <div className="pm-band-shade" />
                {/* <div> element: UI ka ek hissa, class "pm-story-inner" */}
                <div className="pm-story-inner">
                    {/* <span> element: UI ka ek hissa, class "vx-eyebrow light" */}
                    <span className="vx-eyebrow light">
                        {/* media.storyEyebrow khali ho to dusri value (default) dikhate hain */}
                        {media.storyEyebrow ||
                            // value: "THE JOURNEY STARTS WITH A YES"
                            "THE JOURNEY STARTS WITH A YES"}
                    {/* </span>: ye element yahan band hota hai */}
                    </span>
                    {/* <ExpressiveText> (self-closing) element: UI ka ek hissa */}
                    <ExpressiveText
                        // props as = "h2" dete hain
                        as="h2"
                        // props lines = [ media.storyLine1 || "Your story", m... dete hain
                        lines={[
                            // media (upar ke call / list ka hissa)
                            media.storyLine1 ||
                                // value: "Your story"
                                "Your story",
                            // media (upar ke call / list ka hissa)
                            media.storyLine2 ||
                                // value: "awaits."
                                "awaits.",
                        // list (array) ka end
                        ]}
                        // props size = 130 dete hain
                        size={130}
                        // props tone = "light" dete hain
                        tone="light"
                    // tag ka end: <ExpressiveText> ke props yahan khatam
                    />
                    {/* <NavLink> element: UI ka ek hissa, class "vx-btn gold" */}
                    <NavLink
                        // href: link ka address ("/planner")
                        href="/planner"
                        // className: is element par CSS class lagate hain ("vx-btn gold")
                        className="vx-btn gold"
                    // tag ka end: <NavLink> ke props yahan khatam
                    >
                        Plan my journey{" "}
                        {/* <Compass> (self-closing) element: UI ka ek hissa */}
                        <Compass
                            // props size = 16 dete hain
                            size={16}
                        // tag ka end: <Compass> ke props yahan khatam
                        />
                    {/* </NavLink>: ye element yahan band hota hai */}
                    </NavLink>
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
