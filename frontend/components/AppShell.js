"use client";
// File: frontend/components/AppShell.js
// Architectural shell: bespoke header, mega-menus, intro curtain, mobile drawer, and obsidian editorial footer.

import NavLink from "./NavLink";
import BrandLogo from "./BrandLogo";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
    Sparkles,
    Menu,
    X,
    UserRound,
    ChevronDown,
    ArrowUp,
    ArrowUpRight,
    Plane,
    Hotel,
    Bus,
    Train,
    Car,
    Ticket,
    Compass,
    MapPin,
    Utensils,
    Search,
    Map,
    Navigation,
    CloudSun,
    FileText,
    ShieldCheck,
    Crown,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useMedia } from "../context/MediaContext";
import { destinations } from "../data/destinations";
import RegionPicker from "./RegionPicker";
import LoginPopup from "./LoginPopup";
import NotificationBell from "./extras/NotificationBell";
import SosButton from "./extras/SosButton";
import { getBanner } from "../data/pageBanners";
import "./rk.css";
import "./luxury.css";
import "./documents.css";
import GsapMotion from "./motion/GsapMotion";
import SmoothScroll from "./motion/SmoothScroll";
import Cursor from "./motion/Cursor";

const travelGroups = [
    {
        title: "Book & Move",
        links: [
            ["Flights", "/flights", "Compare global routes & fares", Plane],
            ["Hotels & Stays", "/hotels", "Curated stays, ratings & reviews", Hotel],
            ["Bus", "/bus", "Intercity luxury coach requests", Bus],
            ["Train", "/train", "Scenic & express rail journeys", Train],
            ["Cab & Car Rental", "/rental", "Chauffeur & self-drive fleet", Car],
        ],
    },
    {
        title: "Experiences",
        links: [
            ["Activities", "/activities", "Private tours & things to do", Ticket],
            ["Tour Packages", "/packages", "Signature curated itineraries", Compass],
            ["Places to Visit", "/places", "Landmarks & hidden gems", MapPin],
            ["Food & Dining", "/food", "Fine dining & local flavours", Utensils],
        ],
    },
    {
        title: "Travel Intelligence",
        links: [
            ["Live Search", "/live-search", "Real-time flights, stays & events", Search],
            ["Maps & Directions", "/maps", "Interactive city & route explorer", Map],
            ["Nearby", "/nearby", "Discover around your location", Navigation],
            ["Weather", "/weather", "Live forecast for any destination", CloudSun],
            ["Document AI", "/rag", "Ask questions from your travel PDFs", FileText],
        ],
    },
];

const memberLinks = [
    ["RK World Circle", "/membership", "Exclusive member tiers & privileges"],
    ["Plans & Pricing", "/pricing", "Transparent monthly & annual access"],
    ["Join Circle", "/register", "Create your complimentary account"],
    ["Member Sign In", "/login", "Access trips, bookings & saved places"],
];

const memberPaths = ["/membership", "/pricing", "/register", "/login"];
const travelPaths = travelGroups.flatMap((group) => group.links.map((link) => link[1]));

export default function AppShell({ children }) {
    const media = useMedia();
    const socialLinks = Object.entries(media.social || {}).filter((item) => item[1]);
    const path = usePathname();
    const auth = useAuth();

    const [mobile, setMobile] = useState(false);
    const [travelOpen, setTravelOpen] = useState(false);
    const [memberOpen, setMemberOpen] = useState(false);
    const [mobileTravel, setMobileTravel] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [intro, setIntro] = useState(false);
    const [account, setAccount] = useState(false);
    const closeTimerRef = useRef(null);

    const isHome = path === "/";
    const transparent = isHome && !scrolled && !mobile && !travelOpen && !memberOpen;

    useEffect(() => {
        try {
            if (!sessionStorage.getItem("rkworld-intro-seen")) {
                setIntro(true);
                const timer = setTimeout(() => {
                    setIntro(false);
                    sessionStorage.setItem("rkworld-intro-seen", "1");
                }, 1750);
                return () => clearTimeout(timer);
            }
        } catch (error) {}
        return undefined;
    }, []);

    useEffect(() => {
        function onScroll() {
            setScrolled(window.scrollY > 36);
        }
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        setMobile(false);
        setTravelOpen(false);
        setMemberOpen(false);
        setMobileTravel(false);
        setAccount(false);
    }, [path]);

    useEffect(() => {
        function onKey(event) {
            if (event.key === "Escape") {
                setTravelOpen(false);
                setMemberOpen(false);
                setMobile(false);
                setAccount(false);
            }
        }
        function onDown(event) {
            if (!event.target.closest(".rk-dd")) {
                setTravelOpen(false);
                setMemberOpen(false);
            }
        }
        function onScroll() {
            setTravelOpen(false);
            setMemberOpen(false);
        }
        document.addEventListener("keydown", onKey);
        document.addEventListener("mousedown", onDown);
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => {
            clearTimeout(closeTimerRef.current);
            window.removeEventListener("scroll", onScroll);
            document.removeEventListener("keydown", onKey);
            document.removeEventListener("mousedown", onDown);
        };
    }, []);

    function openMenu(which) {
        clearTimeout(closeTimerRef.current);
        setTravelOpen(which === "travel");
        setMemberOpen(which === "member");
    }

    function closeMenuSoon() {
        clearTimeout(closeTimerRef.current);
        closeTimerRef.current = setTimeout(() => {
            setTravelOpen(false);
            setMemberOpen(false);
        }, 280);
    }

    async function signOut() {
        await auth.logout();
        setAccount(false);
    }

    const user = auth && auth.user;
    const travelActive = travelPaths.includes(path);
    const memberActive = memberPaths.includes(path);

    const primaryLinks = [
        ["Home", "/"],
        ["Destinations", "/destinations"],
    ];
    const secondaryLinks = [
        ["About", "/about"],
        ["Contact", "/contact"],
    ];

    return (
        <div
            className="app luxury-app rk-app"
            style={{
                "--rk-banner":
                    media.pageBanner || getBanner(path)
                        ? "url(" + (media.pageBanner || getBanner(path)) + ")"
                        : "none",
            }}
        >
            {intro && (
                <div className="flight-intro" aria-hidden="true">
                    <div className="intro-stars">✦ · ATELIER OF TRAVEL · ✦</div>
                    <div className="intro-crest-wrap">
                        <BrandLogo tone="light" size="lg" showTagline={false} showWordmark={false} />
                    </div>
                    <div className="intro-wordmark">
                        RK <b>World</b>
                    </div>
                    <small>CURATED JOURNEYS · INTELLIGENTLY PLANNED</small>
                    <div className="intro-line">
                        <i />
                    </div>
                </div>
            )}

            {/* Slim architectural utility strip */}
            <div className={"rk-top" + (transparent ? " on-hero" : "")}>
                <span className="rk-top-badge">
                    <span className="rk-top-dot" aria-hidden="true" />
                    Curated journeys across India &amp; beyond
                </span>
                <div className="rk-top-right">
                    <NavLink href="/verify" className="rk-top-link subtle">
                        <ShieldCheck size={12} /> Verify Ticket
                    </NavLink>
                    <NavLink href="/my-bookings" className="rk-top-link subtle">
                        My Bookings
                    </NavLink>
                    <NavLink href="/membership" className="rk-top-link">
                        <Crown size={12} /> RK World Circle
                    </NavLink>
                    <RegionPicker />
                </div>
            </div>

            {/* Redesigned architectural floating glass header */}
            <header
                className={
                    "rk-header" +
                    (transparent ? " on-hero" : "") +
                    (scrolled ? " scrolled" : "") +
                    (isHome ? " is-home" : "")
                }
            >
                <div className="rk-header-inner">
                    <button
                        className="rk-burger"
                        onClick={() => setMobile(!mobile)}
                        aria-label="Toggle navigation"
                        aria-expanded={mobile}
                    >
                        {mobile ? <X size={21} /> : <Menu size={21} />}
                    </button>

                    <NavLink
                        href="/"
                        className="rk-brand"
                        aria-label={((media && media.brandName) || "RK World") + " home"}
                    >
                        <BrandLogo tone={transparent ? "light" : "dark"} size="md" />
                    </NavLink>

                    <nav className="rk-nav center" aria-label="Primary">
                        {primaryLinks.map(([label, href]) => (
                            <NavLink
                                key={href}
                                href={href}
                                className={"rk-nav-item" + (path === href ? " active" : "")}
                            >
                                {label}
                            </NavLink>
                        ))}

                        <div
                            className="rk-travel rk-dd"
                            onMouseEnter={() => openMenu("travel")}
                            onMouseLeave={closeMenuSoon}
                        >
                            <button
                                type="button"
                                className={"rk-travel-btn" + (travelActive || travelOpen ? " active" : "")}
                                aria-haspopup="true"
                                aria-expanded={travelOpen}
                                onClick={() => {
                                    clearTimeout(closeTimerRef.current);
                                    setMemberOpen(false);
                                    setTravelOpen((prev) => !prev);
                                }}
                            >
                                Journeys{" "}
                                <ChevronDown size={13} className={travelOpen ? "flip" : ""} />
                            </button>
                            {travelOpen && (
                                <div
                                    className="rk-mega"
                                    role="menu"
                                    onMouseEnter={() => openMenu("travel")}
                                >
                                    <div className="rk-mega-grid">
                                        {travelGroups.map((group) => (
                                            <div key={group.title} className="rk-mega-col">
                                                <h4>{group.title}</h4>
                                                {group.links.map(([label, href, hint, Icon]) => (
                                                    <NavLink
                                                        key={href}
                                                        href={href}
                                                        role="menuitem"
                                                        className={path === href ? "active" : ""}
                                                    >
                                                        <span className="rk-mega-icon">
                                                            <Icon size={15} />
                                                        </span>
                                                        <span className="rk-mega-copy">
                                                            <b>{label}</b>
                                                            <small>{hint}</small>
                                                        </span>
                                                    </NavLink>
                                                ))}
                                            </div>
                                        ))}
                                    </div>
                                    <div className="rk-mega-foot">
                                        <div>
                                            <span>BESPOKE AI CONCIERGE</span>
                                            <p>Build a tailored day-by-day itinerary in seconds.</p>
                                        </div>
                                        <NavLink href="/planner" className="rk-mega-cta">
                                            Open Trip Planner <ArrowUpRight size={14} />
                                        </NavLink>
                                    </div>
                                </div>
                            )}
                        </div>

                        <div
                            className="rk-travel rk-dd"
                            onMouseEnter={() => openMenu("member")}
                            onMouseLeave={closeMenuSoon}
                        >
                            <button
                                type="button"
                                className={"rk-travel-btn" + (memberActive || memberOpen ? " active" : "")}
                                aria-haspopup="true"
                                aria-expanded={memberOpen}
                                onClick={() => {
                                    clearTimeout(closeTimerRef.current);
                                    setTravelOpen(false);
                                    setMemberOpen((prev) => !prev);
                                }}
                            >
                                Circle{" "}
                                <ChevronDown size={13} className={memberOpen ? "flip" : ""} />
                            </button>
                            {memberOpen && (
                                <div
                                    className="rk-mega rk-mega-small"
                                    role="menu"
                                    onMouseEnter={() => openMenu("member")}
                                >
                                    <div className="rk-mega-col">
                                        <h4>RK World Circle</h4>
                                        {memberLinks.map(([label, href, hint]) => (
                                            <NavLink
                                                key={href}
                                                href={href}
                                                role="menuitem"
                                                className={path === href ? "active" : ""}
                                            >
                                                <span className="rk-mega-copy">
                                                    <b>{label}</b>
                                                    <small>{hint}</small>
                                                </span>
                                            </NavLink>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        {secondaryLinks.map(([label, href]) => (
                            <NavLink
                                key={href}
                                href={href}
                                className={"rk-nav-item" + (path === href ? " active" : "")}
                            >
                                {label}
                            </NavLink>
                        ))}
                    </nav>

                    <div className="rk-header-actions">
                        <NavLink href="/assistant" className="rk-ai">
                            <Sparkles size={14} />
                            <span>AI Concierge</span>
                        </NavLink>

                        {user && <NotificationBell />}

                        {user ? (
                            <div className="rk-account">
                                <button
                                    type="button"
                                    className="rk-profile"
                                    onClick={() => setAccount(!account)}
                                    aria-expanded={account}
                                    aria-label="Account menu"
                                >
                                    {user.avatar ? (
                                        <img src={user.avatar} alt="" />
                                    ) : (
                                        <span>
                                            {String(user.name || "U")
                                                .charAt(0)
                                                .toUpperCase()}
                                        </span>
                                    )}
                                </button>
                                {account && (
                                    <div
                                        className="rk-pop-backdrop"
                                        onClick={() => setAccount(false)}
                                    />
                                )}
                                {account && (
                                    <div className="rk-pop rk-account-pop">
                                        <div className="rk-account-head">
                                            <b>{user.name}</b>
                                            <small>{user.email}</small>
                                        </div>
                                        <NavLink href="/profile">My profile</NavLink>
                                        <NavLink href="/trips">My trips</NavLink>
                                        <NavLink href="/my-bookings">My bookings</NavLink>
                                        <NavLink href="/wishlist">Wishlist</NavLink>
                                        <NavLink href="/account">Account settings</NavLink>
                                        <NavLink href="/support">Support</NavLink>
                                        <NavLink href="/notifications">Notifications</NavLink>
                                        <NavLink href="/price-alerts">Price alerts</NavLink>
                                        <NavLink href="/packing">Packing list</NavLink>
                                        <NavLink href="/membership">Membership</NavLink>
                                        <button type="button" onClick={signOut}>
                                            Sign out
                                        </button>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div className="rk-auth-pills">
                                <NavLink href="/login" className="rk-signin">
                                    Sign in
                                </NavLink>
                                <NavLink href="/register" className="rk-join">
                                    Join
                                </NavLink>
                            </div>
                        )}
                    </div>

                    <NavLink href="/assistant" className="rk-ai-mobile" aria-label="AI Concierge">
                        <Sparkles size={18} />
                    </NavLink>
                </div>

                {mobile && (
                    <div className="rk-mobile">
                        <div className="rk-mobile-region">
                            <RegionPicker />
                        </div>
                        {[...primaryLinks, ["Journeys", "#"], ...secondaryLinks].map(([label, href]) =>
                            label === "Journeys" ? (
                                <div key="travel" className="rk-mobile-travel">
                                    <button
                                        type="button"
                                        onClick={() => setMobileTravel(!mobileTravel)}
                                        aria-expanded={mobileTravel}
                                    >
                                        Journeys{" "}
                                        <ChevronDown size={15} className={mobileTravel ? "flip" : ""} />
                                    </button>
                                    {mobileTravel &&
                                        travelGroups.map((group) => (
                                            <div key={group.title}>
                                                <h4>{group.title}</h4>
                                                {group.links.map(([name, to]) => (
                                                    <NavLink key={to} href={to}>
                                                        {name}
                                                    </NavLink>
                                                ))}
                                            </div>
                                        ))}
                                </div>
                            ) : (
                                <NavLink
                                    key={href}
                                    href={href}
                                    className={path === href ? "active" : ""}
                                >
                                    {label}
                                </NavLink>
                            ),
                        )}
                        <NavLink href="/membership" className={path === "/membership" ? "active" : ""}>
                            RK World Circle
                        </NavLink>
                        <NavLink href="/my-bookings" className={path === "/my-bookings" ? "active" : ""}>
                            My Bookings
                        </NavLink>
                        <NavLink href="/assistant" className="rk-ai wide">
                            <Sparkles size={15} /> AI Concierge
                        </NavLink>
                        {user ? (
                            <>
                                <NavLink href="/profile" className="rk-mobile-profile">
                                    <UserRound size={16} /> My profile
                                </NavLink>
                                <button type="button" className="rk-mobile-out" onClick={signOut}>
                                    Sign out
                                </button>
                            </>
                        ) : (
                            <div className="rk-mobile-auth">
                                <NavLink href="/login" className="rk-signin">
                                    Sign in
                                </NavLink>
                                <NavLink href="/register" className="rk-join">
                                    Join Circle
                                </NavLink>
                            </div>
                        )}
                    </div>
                )}
            </header>

            <SmoothScroll />
            <Cursor />
            <LoginPopup />
            {user && <SosButton />}

            <main key={path} className={"lux-main rk-main" + (isHome ? " is-home" : "")}>
                <GsapMotion />
                {children}
            </main>

            {/* Brand-new Obsidian Editorial Footer */}
            <footer className="rk-footer">
                <div className="rk-footer-glow" aria-hidden="true" />

                <div className="rk-footer-top">
                    <div className="rk-footer-brand-wrap">
                        <NavLink href="/" className="rk-brand light">
                            <BrandLogo tone="light" size="lg" />
                        </NavLink>
                        <p>
                            Thoughtfully designed journeys, orchestrated with quiet precision.
                            Discover, book, and navigate every chapter of your travels in one
                            refined sanctuary.
                        </p>
                    </div>
                    <div className="rk-footer-actions">
                        <NavLink href="/planner" className="rk-join">
                            Plan a Journey <ArrowUpRight size={14} />
                        </NavLink>
                        <NavLink href="/register" className="rk-signin">
                            Join RK World Circle
                        </NavLink>
                        <NavLink href="/verify" className="rk-signin">
                            Verify Ticket
                        </NavLink>
                    </div>
                </div>

                <div className="rk-footer-inner">
                    <div className="rk-footer-col">
                        <h4>Destinations</h4>
                        {destinations.slice(0, 6).map((item) => (
                            <NavLink key={item.slug} href={"/destinations?open=" + item.slug}>
                                {item.name}
                            </NavLink>
                        ))}
                        <NavLink href="/destinations">All destinations</NavLink>
                    </div>

                    <div className="rk-footer-col">
                        <h4>Book &amp; Move</h4>
                        <NavLink href="/flights">Flights</NavLink>
                        <NavLink href="/hotels">Hotels &amp; Stays</NavLink>
                        <NavLink href="/bus">Bus</NavLink>
                        <NavLink href="/train">Train</NavLink>
                        <NavLink href="/rental">Cab &amp; Rental</NavLink>
                        <NavLink href="/live-search">Live Search</NavLink>
                    </div>

                    <div className="rk-footer-col">
                        <h4>Experiences &amp; AI</h4>
                        <NavLink href="/activities">Activities</NavLink>
                        <NavLink href="/packages">Tour Packages</NavLink>
                        <NavLink href="/places">Places to Visit</NavLink>
                        <NavLink href="/food">Food &amp; Dining</NavLink>
                        <NavLink href="/assistant">AI Concierge</NavLink>
                        <NavLink href="/rag">Document AI</NavLink>
                    </div>

                    <div className="rk-footer-col">
                        <h4>Circle &amp; Trips</h4>
                        <NavLink href="/membership">RK World Circle</NavLink>
                        <NavLink href="/pricing">Plans &amp; Pricing</NavLink>
                        <NavLink href="/my-bookings">My Bookings</NavLink>
                        <NavLink href="/wishlist">Wishlist</NavLink>
                        <NavLink href="/login">Sign In</NavLink>
                        <NavLink href="/register">Create Account</NavLink>
                    </div>

                    <div className="rk-footer-col">
                        <h4>Atelier &amp; Care</h4>
                        <NavLink href="/about">About RK World</NavLink>
                        <NavLink href="/contact">Contact Concierge</NavLink>
                        <NavLink href="/blog">Travel Journal</NavLink>
                        <NavLink href="/safety">Safety &amp; SOS</NavLink>
                        <NavLink href="/visa">Visa &amp; Docs</NavLink>
                        <NavLink href="/faqs">FAQs &amp; Support</NavLink>
                    </div>
                </div>

                {socialLinks.length > 0 && (
                    <div className="rk-footer-social">
                        <span>Follow the Atelier</span>
                        {socialLinks.map((item) => (
                            <a
                                key={item[0]}
                                href={item[1]}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                {item[0]}
                            </a>
                        ))}
                    </div>
                )}

                <div className="rk-footer-signature" aria-hidden="true">
                    <span>RK WORLD · CURATED JOURNEYS · INTELLIGENTLY PLANNED</span>
                </div>

                <div className="rk-footer-bottom">
                    <span>© 2026 RK World Atelier. All rights reserved.</span>
                    <span className="rk-footer-legal">
                        <NavLink href="/privacy">Privacy Policy</NavLink>
                        <NavLink href="/terms">Terms of Use</NavLink>
                        <NavLink href="/cancellation-policy">Cancellation Policy</NavLink>
                    </span>
                    <button
                        type="button"
                        className="rk-totop"
                        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                    >
                        <ArrowUp size={14} /> Back to top
                    </button>
                </div>
            </footer>
        </div>
    );
}
