"use client";
// File: frontend/app/page.js
// RK World Flagship Home Page: Editorial Luxury Travel Super App.

import { useState } from "react";
import NavLink from "../components/NavLink";
import {
    Pause,
    Play,
    Volume2,
    VolumeX,
    ArrowUpRight,
    Plane,
    Hotel,
    Utensils,
    Ticket,
    Train,
    Sparkles,
    Map,
    Camera,
    ShieldCheck,
    Wallet,
    Languages,
    Compass,
    Search,
    CalendarCheck,
    FileText,
    Navigation,
} from "lucide-react";
import ExpressiveText from "../components/motion/ExpressiveText";
import HomeMotion from "../components/motion/HomeMotion";
import HomeSearch from "../components/vx/HomeSearch";
import DealsStrip from "../components/vx/DealsStrip";
import DestinationImage from "../components/vx/DestinationImage";
import { destinations } from "../data/destinations";
import { useMedia } from "../context/MediaContext";
import "../components/vx/vx.css";

const featured = destinations.filter((d) =>
    ["kyoto", "amalfi-coast", "bali", "swiss-alps", "jaipur", "maldives"].includes(d.slug),
);

const services = [
    ["Flights", "Live fares, airlines and durations", "/live-search?tab=flights", Plane],
    ["Hotels & stays", "Ratings, photos and guest reviews", "/live-search?tab=hotels", Hotel],
    ["Restaurants nearby", "Top-rated food around any city", "/live-search?tab=restaurants", Utensils],
    ["Things to do", "Attractions, events and activities", "/live-search?tab=attractions", Ticket],
    ["Directions", "Routes by car, transit or on foot", "/live-search?tab=directions", Map],
    ["Bus, train & cabs", "Request ground travel for your trip", "/bus", Train],
];

const steps = [
    [Search, "Search & Compare", "Compare live flights, boutique stays and curated destinations from one unified search dock."],
    [Sparkles, "Compose with AI", "Transform preferences into a structured day-by-day itinerary, route map and realistic budget."],
    [CalendarCheck, "Travel Effortlessly", "Keep tickets, PNR records, travel documents and 24/7 SOS tools together in one sanctuary."],
];

const tools = [
    [Camera, "Landmark recognition", "/live-search?tab=lens", "Identify monuments from photos"],
    [Languages, "Live translator", "/translator", "Seamless local conversations"],
    [ShieldCheck, "Safety & SOS", "/safety", "Emergency contacts & alerts"],
    [Wallet, "Budget manager", "/budget", "Track trip spend & FX"],
    [FileText, "Document AI", "/rag", "Chat with itineraries & PDFs"],
    [Navigation, "Smart routes", "/routes", "Multi-stop city navigation"],
];

const pillars = [
    ["150+", "Curated global destinations"],
    ["24/7", "AI concierge & trip studio"],
    ["Instant", "PNR & ticket PDF dispatch"],
    ["Circle", "Private member privileges"],
];

export default function Home() {
    const media = useMedia();
    const gallery =
        media.featuredSlugs && media.featuredSlugs.length > 0
            ? media.featuredSlugs
                  .map((slug) => destinations.find((d) => d.slug === slug))
                  .filter(Boolean)
            : featured;

    const experienceList =
        media.experiences && media.experiences.length > 0
            ? media.experiences.map((item, i) => [
                  item.title,
                  item.text,
                  item.href,
                  (services[i] || services[0])[3],
              ])
            : services;

    const slides =
        media.heroImages && media.heroImages.length ? media.heroImages : [media.heroImage];
    const [playing, setPlaying] = useState(true);
    const [muted, setMuted] = useState(true);

    function togglePlay() {
        const video = document.getElementById("rk-hero-video");
        if (video) {
            if (video.paused) video.play();
            else video.pause();
        }
        setPlaying(!playing);
    }

    function toggleMute() {
        const video = document.getElementById("rk-hero-video");
        if (video) video.muted = !muted;
        setMuted(!muted);
    }

    const statement = (
        media.statement ||
        "We design journeys the way a great hotel hosts its guests, with quiet attention to every detail. From the first search to the last goodbye, RK World keeps your travel effortless, personal and beautifully planned."
    ).split(" ");

    return (
        <div className="vx vx-home pm-home">
            <HomeMotion />

            {/* 1. CINEMATIC HERO */}
            <section className="vx-hero pm-hero">
                {media.heroVideo ? (
                    <video
                        id="rk-hero-video"
                        className="vx-hero-bg"
                        src={media.heroVideo}
                        poster={media.heroImage}
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="auto"
                    />
                ) : (
                    <div className="vx-hero-slides pm-kenburns">
                        {slides.map((src, i) => (
                            <img
                                key={src}
                                className="vx-slide pm-slide"
                                style={{ animationDelay: i * 7 + "s" }}
                                src={src}
                                alt=""
                            />
                        ))}
                    </div>
                )}

                <div className="vx-hero-shade" />

                <div className="vx-hero-controls">
                    <button
                        type="button"
                        onClick={togglePlay}
                        aria-label={playing ? "Pause hero" : "Play hero"}
                    >
                        {playing ? <Pause size={15} /> : <Play size={15} />}
                    </button>
                    {media.heroVideo ? (
                        <button
                            type="button"
                            onClick={toggleMute}
                            aria-label={muted ? "Unmute video" : "Mute video"}
                        >
                            {muted ? <VolumeX size={15} /> : <Volume2 size={15} />}
                        </button>
                    ) : null}
                </div>

                <div className="vx-container vx-hero-inner pm-hero-inner">
                    <span className="vx-hero-eyebrow">
                        {media.heroEyebrow || "ATELIER OF TRAVEL · INTELLIGENTLY PLANNED"}
                    </span>
                    <ExpressiveText
                        as="h1"
                        lines={[
                            media.heroLine1 || "Travel beyond",
                            media.heroLine2 || "the ordinary",
                        ]}
                        size={132}
                        tone="light"
                    />
                    <p>
                        {media.heroSubtext ||
                            "Search live flights and boutique stays, discover curated experiences, and let AI orchestrate every chapter of your journey."}
                    </p>
                    <div className="vx-hero-actions">
                        <NavLink href="/planner" className="vx-btn gold">
                            Plan my journey <ArrowUpRight size={16} />
                        </NavLink>
                        <NavLink href="/destinations" className="vx-btn ghost">
                            Explore destinations
                        </NavLink>
                    </div>
                    <span className="pm-scroll-cue">
                        <i />
                        DISCOVER
                    </span>
                </div>
            </section>

            {/* FLOATING SEARCH DOCK + TRUST PILLARS */}
            <div className="vx-container vx-search-wrap">
                <HomeSearch />
                <ul className="vx-trust">
                    {pillars.map(([stat, desc]) => (
                        <li key={stat}>
                            <b>{stat}</b>
                            <span>{desc}</span>
                        </li>
                    ))}
                </ul>
            </div>

            {/* 2. EDITORIAL STATEMENT */}
            <section className="pm-statement">
                <div className="vx-container">
                    <span className="vx-eyebrow">THE RK WORLD PHILOSOPHY</span>
                    <p>
                        {statement.map((word, i) => (
                            <span className="pm-word" key={i}>
                                {word}{" "}
                            </span>
                        ))}
                    </p>
                </div>
            </section>

            {/* 3. DESTINATIONS: PINNED HORIZONTAL GALLERY */}
            <section className="pm-hscroll">
                <div className="pm-hscroll-head">
                    <div>
                        <span className="vx-eyebrow light">HANDPICKED COLLECTION</span>
                        <h2>
                            Places worth <em>the journey.</em>
                        </h2>
                    </div>
                    <NavLink href="/destinations" className="vx-link light">
                        View all destinations <ArrowUpRight size={15} />
                    </NavLink>
                </div>
                <div className="pm-track">
                    {gallery.map((dest, i) => (
                        <NavLink
                            key={dest.slug}
                            href={"/destinations?open=" + dest.slug}
                            className="pm-card"
                        >
                            <div className="pm-card-frame">
                                <DestinationImage dest={dest} className="pm-card-img" />
                                <div className="pm-card-overlay">
                                    <span className="pm-card-tag">
                                        {dest.categories && dest.categories[0]
                                            ? dest.categories[0]
                                            : dest.region}
                                    </span>
                                    <span className="pm-card-go">
                                        <ArrowUpRight size={16} />
                                    </span>
                                </div>
                            </div>
                            <span className="pm-card-num">0{i + 1}</span>
                            <h3>{dest.name}</h3>
                            <small>
                                {dest.country} · Best {dest.bestTime.split(",")[0]}
                            </small>
                        </NavLink>
                    ))}
                </div>
            </section>

            {/* 4. ATMOSPHERIC VIDEO BAND */}
            <section className="pm-band">
                <div className="pm-band-media">
                    {media.bandVideo ? (
                        <video
                            src={media.bandVideo}
                            poster={media.bandImage}
                            autoPlay
                            muted
                            loop
                            playsInline
                            preload="auto"
                        />
                    ) : (
                        <img className="pm-parallax" src={media.bandImage} alt="" />
                    )}
                    <div className="pm-band-shade" />
                </div>
                <div className="pm-band-text">
                    <ExpressiveText
                        as="h2"
                        lines={[
                            media.bandLine1 || "Stay. Savour.",
                            media.bandLine2 || "Explore.",
                        ]}
                        size={120}
                        tone="light"
                    />
                </div>
            </section>

            {/* 5. SIGNATURE EXPERIENCES */}
            <section className="vx-section pm-exps">
                <div className="vx-container">
                    <div className="vx-section-head">
                        <div>
                            <span className="vx-eyebrow">EVERYTHING FOR THE JOURNEY</span>
                            <h2>
                                Signature <em>experiences.</em>
                            </h2>
                        </div>
                        <NavLink href="/services" className="vx-link">
                            All services <ArrowUpRight size={15} />
                        </NavLink>
                    </div>
                    <div className="pm-exp-list">
                        {experienceList.map(([title, text, href, Icon], i) => (
                            <NavLink href={href} key={title} className="pm-exp">
                                <span className="pm-exp-no">0{i + 1}</span>
                                <span className="pm-exp-title">{title}</span>
                                <span className="pm-exp-text">{text}</span>
                                <span className="pm-exp-icon">
                                    <Icon size={20} />
                                </span>
                                <ArrowUpRight size={22} className="pm-exp-arrow" />
                            </NavLink>
                        ))}
                    </div>
                </div>
            </section>

            {/* LIVE DEALS STRIP (renders when live deals API is active) */}
            <DealsStrip from="DEL" />

            {/* 6. HOW IT WORKS */}
            <section className="vx-section vx-section-alt">
                <div className="vx-container">
                    <div className="vx-section-head center">
                        <div>
                            <span className="vx-eyebrow">THE PROCESS</span>
                            <h2>
                                From idea to itinerary <em>in minutes.</em>
                            </h2>
                        </div>
                    </div>
                    <div className="vx-steps">
                        {steps.map(([Icon, title, text], i) => (
                            <div className="vx-step" key={title}>
                                <span className="vx-step-num">0{i + 1}</span>
                                <span className="vx-step-icon">
                                    <Icon size={22} />
                                </span>
                                <h3>{title}</h3>
                                <p>{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 7. AI TRAVEL INTELLIGENCE STUDIO */}
            <section className="vx-container">
                <div className="vx-ai-band">
                    <div>
                        <span className="vx-eyebrow light">PERSONAL TRAVEL INTELLIGENCE</span>
                        <h2>
                            A smarter way
                            <br />
                            <em>to see the world.</em>
                        </h2>
                        <p>
                            Tell RK World what inspires you. Receive day-wise itineraries,
                            smart route suggestions, realistic budget estimates and local
                            nuance shaped around your travel style.
                        </p>
                        <NavLink href="/assistant" className="vx-btn gold">
                            Meet your AI concierge <ArrowUpRight size={16} />
                        </NavLink>
                    </div>
                    <div className="vx-tools">
                        {tools.map(([Icon, label, href, hint]) => (
                            <NavLink href={href} key={label} className="vx-tool-card">
                                <span className="vx-tool-icon">
                                    <Icon size={18} />
                                </span>
                                <span className="vx-tool-copy">
                                    <b>{label}</b>
                                    <small>{hint}</small>
                                </span>
                                <ArrowUpRight size={15} className="vx-tool-arrow" />
                            </NavLink>
                        ))}
                    </div>
                </div>
            </section>

            {/* 8. FINAL STORY CTA */}
            <section className="pm-story">
                {media.storyVideo ? (
                    <video
                        src={media.storyVideo}
                        poster={media.storyImage}
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="auto"
                    />
                ) : (
                    <img className="pm-parallax" src={media.storyImage} alt="" />
                )}
                <div className="pm-band-shade" />
                <div className="pm-story-inner">
                    <span className="vx-eyebrow light">
                        {media.storyEyebrow || "THE JOURNEY STARTS WITH A YES"}
                    </span>
                    <ExpressiveText
                        as="h2"
                        lines={[
                            media.storyLine1 || "Your story",
                            media.storyLine2 || "awaits.",
                        ]}
                        size={130}
                        tone="light"
                    />
                    <NavLink href="/planner" className="vx-btn gold">
                        Plan my journey <Compass size={16} />
                    </NavLink>
                </div>
            </section>
        </div>
    );
}
