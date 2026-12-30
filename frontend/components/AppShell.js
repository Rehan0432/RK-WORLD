"use client";
// File: frontend/components/AppShell.js
// Kaam: React component AppShell: screen ka ek hissa dikhata hai.
// Kahan call hoti hai: frontend/app/layout.js
// Export: export default AppShell.

// import: NavLink ko project ki file "./NavLink" se laate hain
import NavLink from "./NavLink";
// import: usePathname ko package "next/navigation" se laate hain
import { usePathname } from "next/navigation";
// import: useEffect, useState ko package "react" se laate hain
import {
    // useEffect (upar ke call / list ka hissa)
    useEffect,
    // useState (upar ke call / list ka hissa)
    useState,
// ye bracket upar ke block / call ko band karta hai
} from "react";
// import: Plane, Sparkles, Menu, X, UserRound, ChevronDown, ArrowUp ko package "lucide-react" se laate hain
import {
    // Plane (upar ke call / list ka hissa)
    Plane,
    // Sparkles (upar ke call / list ka hissa)
    Sparkles,
    // Menu (upar ke call / list ka hissa)
    Menu,
    // X (upar ke call / list ka hissa)
    X,
    // UserRound (upar ke call / list ka hissa)
    UserRound,
    // ChevronDown (upar ke call / list ka hissa)
    ChevronDown,
    // ArrowUp (upar ke call / list ka hissa)
    ArrowUp,
// ye bracket upar ke block / call ko band karta hai
} from "lucide-react";
// import: useAuth ko project ki file "../context/AuthContext" se laate hain
import { useAuth } from "../context/AuthContext";
// import: useMedia ko project ki file "../context/MediaContext" se laate hain
import { useMedia } from "../context/MediaContext";
// import: destinations ko project ki file "../data/destinations" se laate hain
import { destinations } from "../data/destinations";
// import: RegionPicker ko project ki file "./RegionPicker" se laate hain
import RegionPicker from "./RegionPicker";
// import: LoginPopup ko project ki file "./LoginPopup" se laate hain
import LoginPopup from "./LoginPopup";
// import: naye features ka bell aur SOS button
import NotificationBell from "./extras/NotificationBell";
import SosButton from "./extras/SosButton";
// import: har page ke liye default hero photo
import { getBanner } from "../data/pageBanners";
// import: side effect ko project ki file "./rk.css" se laate hain
import "./rk.css";
// import: side effect ko project ki file "./luxury.css" se laate hain
import "./luxury.css";
// import: side effect ko project ki file "./documents.css" se laate hain
import "./documents.css";
// import: GsapMotion ko project ki file "./motion/GsapMotion" se laate hain
import GsapMotion from "./motion/GsapMotion";
// import: SmoothScroll ko project ki file "./motion/SmoothScroll" se laate hain
import SmoothScroll from "./motion/SmoothScroll";
// import: Cursor ko project ki file "./motion/Cursor" se laate hain
import Cursor from "./motion/Cursor";

// Travel dropdown ke groups
const travelGroups = [
    // list ka item: { title: "Book your journey", links: ...
    {
        // title = "Book your journey"
        title: "Book your journey",
        // links: list (array) shuru
        links: [
            // list ka item: [ "Flights", "/flights", "Compare rou...
            [
                // list ka item: "Flights"
                "Flights",
                // list ka item: "/flights"
                "/flights",
                // list ka item: "Compare routes and fares"
                "Compare routes and fares",
            // list (array) ka end
            ],
            // list ka item: [ "Hotels", "/hotels", "Stays, rating...
            [
                // list ka item: "Hotels"
                "Hotels",
                // list ka item: "/hotels"
                "/hotels",
                // list ka item: "Stays, ratings and reviews"
                "Stays, ratings and reviews",
            // list (array) ka end
            ],
            // list ka item: [ "Bus", "/bus", "Intercity bus reque...
            [
                // list ka item: "Bus"
                "Bus",
                // list ka item: "/bus"
                "/bus",
                // list ka item: "Intercity bus requests"
                "Intercity bus requests",
            // list (array) ka end
            ],
            // list ka item: [ "Train", "/train", "Rail journey re...
            [
                // list ka item: "Train"
                "Train",
                // list ka item: "/train"
                "/train",
                // list ka item: "Rail journey requests"
                "Rail journey requests",
            // list (array) ka end
            ],
            // list ka item: [ "Cab & car rental", "/rental", "Cha...
            [
                // list ka item: "Cab & car rental"
                "Cab & car rental",
                // list ka item: "/rental"
                "/rental",
                // list ka item: "Chauffeur and self-drive"
                "Chauffeur and self-drive",
            // list (array) ka end
            ],
        // list (array) ka end
        ],
    // object ka end
    },
    // list ka item: { title: "Experiences", links: [ [ "A...
    {
        // title = "Experiences"
        title: "Experiences",
        // links: list (array) shuru
        links: [
            // list ka item: [ "Activities", "/activities", "Thing...
            [
                // list ka item: "Activities"
                "Activities",
                // list ka item: "/activities"
                "/activities",
                // list ka item: "Things to do"
                "Things to do",
            // list (array) ka end
            ],
            // list ka item: [ "Tour packages", "/packages", "Cura...
            [
                // list ka item: "Tour packages"
                "Tour packages",
                // list ka item: "/packages"
                "/packages",
                // list ka item: "Curated itineraries"
                "Curated itineraries",
            // list (array) ka end
            ],
            // list ka item: [ "Places to visit", "/places", "Sigh...
            [
                // list ka item: "Places to visit"
                "Places to visit",
                // list ka item: "/places"
                "/places",
                // list ka item: "Sights and landmarks"
                "Sights and landmarks",
            // list (array) ka end
            ],
            // list ka item: [ "Food & dining", "/food", "Where to...
            [
                // list ka item: "Food & dining"
                "Food & dining",
                // list ka item: "/food"
                "/food",
                // list ka item: "Where to eat"
                "Where to eat",
            // list (array) ka end
            ],
        // list (array) ka end
        ],
    // object ka end
    },
    // list ka item: { title: "Smart travel tools", links:...
    {
        // title = "Smart travel tools"
        title: "Smart travel tools",
        // links: list (array) shuru
        links: [
            // list ka item: [ "Live search", "/live-search", "Fli...
            [
                // list ka item: "Live search"
                "Live search",
                // list ka item: "/live-search"
                "/live-search",
                // list ka item: "Flights, hotels, maps, events"
                "Flights, hotels, maps, events",
            // list (array) ka end
            ],
            // list ka item: [ "Maps & directions", "/maps", "Expl...
            [
                // list ka item: "Maps & directions"
                "Maps & directions",
                // list ka item: "/maps"
                "/maps",
                // list ka item: "Explore on the map"
                "Explore on the map",
            // list (array) ka end
            ],
            // list ka item: [ "Nearby", "/nearby", "Around you", ]
            [
                // list ka item: "Nearby"
                "Nearby",
                // list ka item: "/nearby"
                "/nearby",
                // list ka item: "Around you"
                "Around you",
            // list (array) ka end
            ],
            // list ka item: [ "Weather", "/weather", "Forecast fo...
            [
                // list ka item: "Weather"
                "Weather",
                // list ka item: "/weather"
                "/weather",
                // list ka item: "Forecast for any city"
                "Forecast for any city",
            // list (array) ka end
            ],
            // list ka item: [ "Document AI", "/rag", "Ask questio...
            [
                // list ka item: "Document AI"
                "Document AI",
                // list ka item: "/rag"
                "/rag",
                // list ka item: "Ask questions from your PDFs"
                "Ask questions from your PDFs",
            // list (array) ka end
            ],
        // list (array) ka end
        ],
    // object ka end
    },
// list (array) ka end
];

// memberLinks naam ki list (array) banate hain
const memberLinks = [
    // list ka item: [ "Membership overview", "/membership...
    [
        // list ka item: "Membership overview"
        "Membership overview",
        // list ka item: "/membership"
        "/membership",
        // list ka item: "Plans and benefits"
        "Plans and benefits",
    // list (array) ka end
    ],
    // list ka item: [ "Plans & pricing", "/pricing", "Pre...
    [
        // list ka item: "Plans & pricing"
        "Plans & pricing",
        // list ka item: "/pricing"
        "/pricing",
        // list ka item: "Premium monthly and yearly"
        "Premium monthly and yearly",
    // list (array) ka end
    ],
    // list ka item: [ "Join now", "/register", "Create yo...
    [
        // list ka item: "Join now"
        "Join now",
        // list ka item: "/register"
        "/register",
        // list ka item: "Create your free account"
        "Create your free account",
    // list (array) ka end
    ],
    // list ka item: [ "Sign in", "/login", "Access your t...
    [
        // list ka item: "Sign in"
        "Sign in",
        // list ka item: "/login"
        "/login",
        // list ka item: "Access your trips and bookings"
        "Access your trips and bookings",
    // list (array) ka end
    ],
// list (array) ka end
];
// memberPaths naam ki list (array) banate hain
const memberPaths = [
    // list ka item: "/membership"
    "/membership",
    // list ka item: "/pricing"
    "/pricing",
    // list ka item: "/register"
    "/register",
    // list ka item: "/login"
    "/login",
// list (array) ka end
];

// travelPaths naam ka variable banate hain: travelGroups.flatMap((group) => group.links.map...
const travelPaths =
    // travelGroups (upar ke call / list ka hissa)
    travelGroups.flatMap((group) =>
        // group (upar ke call / list ka hissa)
        group.links.map(
            // argument: (link) => link[1]
            (link) => link[1],
        // call ka end: group.links.map(...) ke arguments yahan khatam
        ),
    // call ka end: travelGroups.flatMap(...) ke arguments yahan khatam
    );

// Kahan call hota hai: AppShell: dusri files me call hota hai -> frontend/app/layout.js; export hota hai aur frontend/app/layout.js me import / require hota hai
// export default: dusri files isse import kar sakti hain
export default function AppShell({
    // children ko object se nikal kar variable banate hain
    children,
// object ka end
}) {
    // useMedia: custom hook se data/function milta hai
    const media = useMedia();
    // socialLinks naam ka variable banate hain: Object.entries( media.social || {}, ).filter((i...
    const socialLinks = Object.entries(
        // media (upar ke call / list ka hissa)
        media.social || {},
    // call ka end: Object.entries(...) ke arguments yahan khatam
    ).filter((item) => item[1]);
    // usePathname: custom hook se data/function milta hai
    const path = usePathname();
    // useAuth: custom hook se data/function milta hai
    const auth = useAuth();
    // useState: mobile, setMobile (state value aur use badalne wala function)
    const [mobile, setMobile] =
        // useState (upar ke call / list ka hissa)
        useState(false);
    // useState: travelOpen, setTravelOpen (state value aur use badalne wala function)
    const [travelOpen, setTravelOpen] =
        // useState (upar ke call / list ka hissa)
        useState(false);
    // useState: memberOpen, setMemberOpen (state value aur use badalne wala function)
    const [memberOpen, setMemberOpen] =
        // useState (upar ke call / list ka hissa)
        useState(false);
    // useState: mobileTravel, setMobileTravel (state value aur use badalne wala function)
    const [
        // mobileTravel (upar ke call / list ka hissa)
        mobileTravel,
        // setMobileTravel (upar ke call / list ka hissa)
        setMobileTravel,
    // list (array) ka end
    ] = useState(false);
    // useState: scrolled, setScrolled (state value aur use badalne wala function)
    const [scrolled, setScrolled] =
        // useState (upar ke call / list ka hissa)
        useState(false);
    // useState: intro, setIntro (state value aur use badalne wala function)
    const [intro, setIntro] =
        // useState (upar ke call / list ka hissa)
        useState(false);
    // useState: account, setAccount (state value aur use badalne wala function)
    const [account, setAccount] =
        // useState (upar ke call / list ka hissa)
        useState(false);
    // useState: closeTimer, setCloseTimer (state value aur use badalne wala function)
    const [closeTimer, setCloseTimer] =
        // useState (upar ke call / list ka hissa)
        useState(null);

    // isHome naam ka variable banate hain: path === "/"
    const isHome = path === "/";
    // transparent naam ka variable banate hain: isHome && !scrolled && !mobile && !travelOpen &...
    const transparent =
        // isHome (upar ke call / list ka hissa)
        isHome &&
        // !scrolled &&
        !scrolled &&
        // !mobile &&
        !mobile &&
        // !travelOpen &&
        !travelOpen &&
        // !memberOpen;
        !memberOpen;

    // useEffect: component dikhne par (ya dependency badalne par) ye code chalta hai
    useEffect(() => {
        // try: yahan error aa sakta hai, isliye try me chalate hain
        try {
            // if: agar !sessionStorage.getItem( "rkworld-intro-seen", ) to neeche ka kaam hota hai
            if (
                // !sessionStorage.getItem(
                !sessionStorage.getItem(
                    // argument: "rkworld-intro-seen"
                    "rkworld-intro-seen",
                // call ka end: sessionStorage.getItem(...) ke arguments yahan khatam
                )
            // if ka end
            ) {
                // setIntro: Intro state ki value badalte hain (screen dobara banti hai)
                setIntro(true);
                // timer naam ka variable banate hain: setTimeout(() => { setIntro(false); sessionStor...
                const timer =
                    // setTimeout (upar ke call / list ka hissa)
                    setTimeout(() => {
                        // setIntro: Intro state ki value badalte hain (screen dobara banti hai)
                        setIntro(false);
                        // sessionStorage.setItem ko call karte hain
                        sessionStorage.setItem(
                            // argument: "rkworld-intro-seen"
                            "rkworld-intro-seen",
                            // argument: "1"
                            "1",
                        // call ka end: sessionStorage.setItem(...) ke arguments yahan khatam
                        );
                    // function ka end (yahan function band hota hai)
                    }, 1900);
                // return: () => clearTimeout(timer) wapas bhejte hain
                return () =>
                    // clearTimeout (upar ke call / list ka hissa)
                    clearTimeout(timer);
            // if block ka end
            }
        // catch: try me error aaye to yahan aata hai
        } catch (error) {}
        // return: undefined wapas bhejte hain
        return undefined;
    // function ka end (yahan function band hota hai)
    }, []);

    // useEffect: component dikhne par (ya dependency badalne par) ye code chalta hai
    useEffect(() => {
        // Function onScroll(): ye kaam karta hai
        function onScroll() {
            // setScrolled: Scrolled state ki value badalte hain (screen dobara banti hai)
            setScrolled(
                // window (upar ke call / list ka hissa)
                window.scrollY > 40,
            // call ka end: setScrolled(...) ke arguments yahan khatam
            );
        // function ka end (yahan function band hota hai)
        }
        // onScroll ko call karte hain
        onScroll();
        // window.addEventListener ko call karte hain
        window.addEventListener(
            // argument: "scroll"
            "scroll",
            // argument: onScroll
            onScroll,
            // argument: { passive: true }
            { passive: true },
        // call ka end: window.addEventListener(...) ke arguments yahan khatam
        );
        // return: () => window.removeEventListener( "scroll", onS... wapas bhejte hain
        return () =>
            // window (upar ke call / list ka hissa)
            window.removeEventListener(
                // argument: "scroll"
                "scroll",
                // argument: onScroll
                onScroll,
            // call ka end: window.removeEventListener(...) ke arguments yahan khatam
            );
    // function ka end (yahan function band hota hai)
    }, []);

    // Page badalte hi menus band
    useEffect(() => {
        // setMobile: Mobile state ki value badalte hain (screen dobara banti hai)
        setMobile(false);
        // setTravelOpen: TravelOpen state ki value badalte hain (screen dobara banti hai)
        setTravelOpen(false);
        // setMemberOpen: MemberOpen state ki value badalte hain (screen dobara banti hai)
        setMemberOpen(false);
        // setMobileTravel: MobileTravel state ki value badalte hain (screen dobara banti hai)
        setMobileTravel(false);
        // setAccount: Account state ki value badalte hain (screen dobara banti hai)
        setAccount(false);
    // function ka end (yahan function band hota hai)
    }, [path]);

    // useEffect: component dikhne par (ya dependency badalne par) ye code chalta hai
    useEffect(() => {
        // Function onKey(event): ye kaam karta hai
        function onKey(event) {
            // if: agar event.key === "Escape" to neeche ka kaam hota hai
            if (
                // event (upar ke call / list ka hissa)
                event.key === "Escape"
            // if ka end
            ) {
                // setTravelOpen: TravelOpen state ki value badalte hain (screen dobara banti hai)
                setTravelOpen(false);
                // setMemberOpen: MemberOpen state ki value badalte hain (screen dobara banti hai)
                setMemberOpen(false);
                // setMobile: Mobile state ki value badalte hain (screen dobara banti hai)
                setMobile(false);
                // setAccount: Account state ki value badalte hain (screen dobara banti hai)
                setAccount(false);
            // if block ka end
            }
        // function ka end (yahan function band hota hai)
        }
        // Function onDown(event): ye kaam karta hai
        function onDown(event) {
            // if: agar !event.target.closest( ".rk-dd", ) to neeche ka kaam hota hai
            if (
                // !event.target.closest(
                !event.target.closest(
                    // argument: ".rk-dd"
                    ".rk-dd",
                // call ka end: event.target.closest(...) ke arguments yahan khatam
                )
            // if ka end
            ) {
                // setTravelOpen: TravelOpen state ki value badalte hain (screen dobara banti hai)
                setTravelOpen(false);
                // setMemberOpen: MemberOpen state ki value badalte hain (screen dobara banti hai)
                setMemberOpen(false);
            // if block ka end
            }
        // function ka end (yahan function band hota hai)
        }
        // Function onOver(event): mouse menu ke bahar jaye to dropdown band karta hai
        function onOver(event) {
            // if: mouse .rk-dd (menu) ke andar nahi hai to dono menu band
            if (event.target && event.target.closest && !event.target.closest(".rk-dd")) {
                // setTravelOpen: Travel menu band
                setTravelOpen(false);
                // setMemberOpen: Membership menu band
                setMemberOpen(false);
            // if ka end
            }
        // function ka end
        }
        // Function onScroll(): page scroll hote hi dropdown band karta hai
        function onScroll() {
            // setTravelOpen: Travel menu band
            setTravelOpen(false);
            // setMemberOpen: Membership menu band
            setMemberOpen(false);
        // function ka end
        }
        // document.addEventListener ko call karte hain
        document.addEventListener(
            // argument: "keydown"
            "keydown",
            // argument: onKey
            onKey,
        // call ka end: document.addEventListener(...) ke arguments yahan khatam
        );
        // document.addEventListener ko call karte hain
        document.addEventListener(
            // argument: "mousedown"
            "mousedown",
            // argument: onDown
            onDown,
        // call ka end: document.addEventListener(...) ke arguments yahan khatam
        );
        // mouseover: mouse menu se bahar jaye to menu band
        document.addEventListener("mouseover", onOver);
        // scroll: page scroll par menu band
        window.addEventListener("scroll", onScroll, { passive: true });
        // return: () => { document.removeEventListener( "keydown"... wapas bhejte hain
        return () => {
            // listeners hatate hain
            document.removeEventListener("mouseover", onOver);
            // scroll listener hatate hain
            window.removeEventListener("scroll", onScroll);
            // document.removeEventListener ko call karte hain
            document.removeEventListener(
                // argument: "keydown"
                "keydown",
                // argument: onKey
                onKey,
            // call ka end: document.removeEventListener(...) ke arguments yahan khatam
            );
            // document.removeEventListener ko call karte hain
            document.removeEventListener(
                // argument: "mousedown"
                "mousedown",
                // argument: onDown
                onDown,
            // call ka end: document.removeEventListener(...) ke arguments yahan khatam
            );
        // function ka end (yahan function band hota hai)
        };
    // function ka end (yahan function band hota hai)
    }, []);

    // Hover par menu khulta hai, cursor hatate hi thodi der me band ho jata hai. Click se bhi khulta/band hota hai.
    function openMenu(which) {
        // clearTimeout ko call karte hain
        clearTimeout(closeTimer);
        // setTravelOpen: TravelOpen state ki value badalte hain (screen dobara banti hai)
        setTravelOpen(
            // which (upar ke call / list ka hissa)
            which === "travel",
        // call ka end: setTravelOpen(...) ke arguments yahan khatam
        );
        // setMemberOpen: MemberOpen state ki value badalte hain (screen dobara banti hai)
        setMemberOpen(
            // which (upar ke call / list ka hissa)
            which === "member",
        // call ka end: setMemberOpen(...) ke arguments yahan khatam
        );
    // function ka end (yahan function band hota hai)
    }
    // Function closeMenuSoon(): ye kaam karta hai
    function closeMenuSoon() {
        // setCloseTimer: CloseTimer state ki value badalte hain (screen dobara banti hai)
        setCloseTimer(
            // setTimeout (upar ke call / list ka hissa)
            setTimeout(() => {
                // setTravelOpen: TravelOpen state ki value badalte hain (screen dobara banti hai)
                setTravelOpen(false);
                // setMemberOpen: MemberOpen state ki value badalte hain (screen dobara banti hai)
                setMemberOpen(false);
            // function ka end (yahan function band hota hai)
            }, 140),
        // call ka end: setCloseTimer(...) ke arguments yahan khatam
        );
    // function ka end (yahan function band hota hai)
    }
    // Function signOut(): async/await use karta hai, isliye jawab aane tak ruk jata hai
    async function signOut() {
        // async/await: auth.logout ka kaam khatam hone tak ruk jate hain
        await auth.logout();
        // setAccount: Account state ki value badalte hain (screen dobara banti hai)
        setAccount(false);
    // function ka end (yahan function band hota hai)
    }
    // user naam ka variable banate hain: auth && auth.user
    const user = auth && auth.user;

    // left naam ki list (array) banate hain
    const left = [
        // list ka item: ["Home", "/"]
        ["Home", "/"],
        // list ka item: [ "Destinations", "/destinations", ]
        [
            // list ka item: "Destinations"
            "Destinations",
            // list ka item: "/destinations"
            "/destinations",
        // list (array) ka end
        ],
    // list (array) ka end
    ];
    // right naam ki list (array) banate hain
    const right = [
        // list ka item: ["About us", "/about"]
        ["About us", "/about"],
        // list ka item: ["Contact", "/contact"]
        ["Contact", "/contact"],
    // list (array) ka end
    ];
    // travelActive naam ka variable banate hain: travelPaths.includes(path)
    const travelActive =
        // travelPaths (upar ke call / list ka hissa)
        travelPaths.includes(path);

    // brand naam ka variable banate hain: <NavLink href="/" className="rk-brand" aria-lab...
    const brand = (
        // <NavLink> element: UI ka ek hissa, class "rk-brand"
        <NavLink
            // href: link ka address ("/")
            href="/"
            // className: is element par CSS class lagate hain ("rk-brand")
            className="rk-brand"
            // props aria-label = media.brandName + " home" dete hain
            aria-label={
                // media (upar ke call / list ka hissa)
                media.brandName +
                // value: " home"
                " home"
            // JSX ke andar wale JS expression ka end
            }
        // tag ka end: <NavLink> ke props yahan khatam
        >
            {/* ternary: media.logo ke hisaab se alag UI dikhta hai */}
            {media.logo ? (
                // <img> (self-closing) element: UI ka ek hissa, class "rk-logo"
                <img
                    // className: is element par CSS class lagate hain ("rk-logo")
                    className="rk-logo"
                    // src: image / video ka path (media.logo)
                    src={media.logo}
                    // alt: image ka naam (screen reader ke liye)
                    alt={
                        // media (upar ke call / list ka hissa)
                        media.brandName +
                        // value: " logo"
                        " logo"
                    // JSX ke andar wale JS expression ka end
                    }
                // tag ka end: <img> ke props yahan khatam
                />
            // JSX ke andar wale JS expression ka end
            ) : null}
            {/* <span> element: UI ka ek hissa, class "rk-brand-name" */}
            <span className="rk-brand-name">
                RK World
            {/* </span>: ye element yahan band hota hai */}
            </span>
        {/* </NavLink>: ye element yahan band hota hai */}
        </NavLink>
    // ye bracket upar ke block / call ko band karta hai
    );

    // return: screen par ye UI (JSX) dikhate hain
    return (
        // <div> element: UI ka ek hissa, class "app luxury-app rk-app"
        <div
            // className: is element par CSS class lagate hain ("app luxury-app rk-app")
            className="app luxury-app rk-app"
            // style: seedha CSS style dete hain
            style={{
                // --rk-banner = media.pageBanner ? "url(" + media.pag...
                "--rk-banner":
                    // media (upar ke call / list ka hissa)
                    (media.pageBanner || getBanner(path))
                        // ternary: shart sach ho to ye value / UI
                        ? "url(" +
                          // admin ki photo, warna page ki default photo
                          (media.pageBanner || getBanner(path)) +
                          // value: ")"
                          ")"
                        // ternary: shart galat ho to ye value / UI
                        : "none",
            // object ka end
            }}
        // tag ka end: <div> ke props yahan khatam
        >
            {/* agar intro sach ho to hi aage ka UI dikhta hai */}
            {intro && (
                // <div> element: UI ka ek hissa, class "flight-intro"
                <div className="flight-intro">
                    {/* <div> element: UI ka ek hissa, class "intro-stars" */}
                    <div className="intro-stars">
                        ✦　·　✧　　·　✦
                    {/* </div>: ye element yahan band hota hai */}
                    </div>
                    {/* <div> element: UI ka ek hissa, class "intro-plane" */}
                    <div className="intro-plane">
                        {/* <Plane> (self-closing) element: UI ka ek hissa */}
                        <Plane
                            // props size = 76 dete hain
                            size={76}
                        // tag ka end: <Plane> ke props yahan khatam
                        />
                        {/* <span> (self-closing) element: UI ka ek hissa, class "plane-smoke" */}
                        <span className="plane-smoke" />
                        {/* <span> (self-closing) element: UI ka ek hissa, class "plane-smoke s2" */}
                        <span className="plane-smoke s2" />
                    {/* </div>: ye element yahan band hota hai */}
                    </div>
                    {/* <div> element: UI ka ek hissa, class "intro-wordmark" */}
                    <div className="intro-wordmark">
                        RK <b>World</b>
                    {/* </div>: ye element yahan band hota hai */}
                    </div>
                    {/* <small> element: UI ka ek hissa */}
                    <small>
                        THE ART OF
                        TRAVELLING WELL
                    {/* </small>: ye element yahan band hota hai */}
                    </small>
                    {/* <div> element: UI ka ek hissa, class "intro-line" */}
                    <div className="intro-line">
                        {/* <i> (self-closing) element: UI ka ek hissa */}
                        <i />
                    {/* </div>: ye element yahan band hota hai */}
                    </div>
                {/* </div>: ye element yahan band hota hai */}
                </div>
            // ye bracket upar ke block / call ko band karta hai
            )}

            {/* <div> element: UI ka ek hissa */}
            <div
                // className: is element par CSS class lagate hain ("rk-top" + (transparent ? " on-h...)
                className={
                    // value: "rk-top"
                    "rk-top" +
                    // (transparent
                    (transparent
                        // ternary: shart sach ho to ye value / UI
                        ? " on-hero"
                        // ternary: shart galat ho to ye value / UI
                        : "")
                // JSX ke andar wale JS expression ka end
                }
            // tag ka end: <div> ke props yahan khatam
            >
                {/* <span> element: UI ka ek hissa */}
                <span>
                    Curated journeys
                    across India and
                    beyond
                {/* </span>: ye element yahan band hota hai */}
                </span>
                {/* <NavLink> element: UI ka ek hissa, class "rk-top-link" */}
                <NavLink
                    // href: link ka address ("/membership")
                    href="/membership"
                    // className: is element par CSS class lagate hain ("rk-top-link")
                    className="rk-top-link"
                // tag ka end: <NavLink> ke props yahan khatam
                >
                    RK World Circle ·
                    Membership
                {/* </NavLink>: ye element yahan band hota hai */}
                </NavLink>
                {/* <RegionPicker> (self-closing) element: UI ka ek hissa */}
                <RegionPicker />
            {/* </div>: ye element yahan band hota hai */}
            </div>

            {/* <header> element: UI ka ek hissa */}
            <header
                // className: is element par CSS class lagate hain ("rk-header" + (transparent ? " o...)
                className={
                    // value: "rk-header"
                    "rk-header" +
                    // (transparent
                    (transparent
                        // ternary: shart sach ho to ye value / UI
                        ? " on-hero"
                        // ternary: shart galat ho to ye value / UI
                        : "") +
                    // (isHome
                    (isHome
                        // ternary: shart sach ho to ye value / UI
                        ? " is-home"
                        // ternary: shart galat ho to ye value / UI
                        : "")
                // JSX ke andar wale JS expression ka end
                }
            // tag ka end: <header> ke props yahan khatam
            >
                {/* <div> element: UI ka ek hissa, class "rk-header-inner" */}
                <div className="rk-header-inner">
                    {/* <button> element: UI ka ek hissa, class "rk-burger" */}
                    <button
                        // className: is element par CSS class lagate hain ("rk-burger")
                        className="rk-burger"
                        // prop onClick: ye event hone par ye function chalta hai
                        onClick={() =>
                            // setMobile (upar ke call / list ka hissa)
                            setMobile(
                                // argument: !mobile
                                !mobile,
                            // call ka end: setMobile(...) ke arguments yahan khatam
                            )
                        // JSX ke andar wale JS expression ka end
                        }
                        // props aria-label = "Toggle navigation" dete hain
                        aria-label="Toggle navigation"
                        // props aria-expanded = mobile dete hain
                        aria-expanded={
                            // mobile (upar ke call / list ka hissa)
                            mobile
                        // JSX ke andar wale JS expression ka end
                        }
                    // tag ka end: <button> ke props yahan khatam
                    >
                        {/* ternary: mobile ke hisaab se alag UI dikhta hai */}
                        {mobile ? (
                            // <X> (self-closing) element: UI ka ek hissa
                            <X
                                // props size = 22 dete hain
                                size={
                                    // value: 22
                                    22
                                // JSX ke andar wale JS expression ka end
                                }
                            // tag ka end: <X> ke props yahan khatam
                            />
                        // JSX ke andar wale JS expression ka end
                        ) : (
                            // <Menu> (self-closing) element: UI ka ek hissa
                            <Menu
                                // props size = 22 dete hain
                                size={
                                    // value: 22
                                    22
                                // JSX ke andar wale JS expression ka end
                                }
                            // tag ka end: <Menu> ke props yahan khatam
                            />
                        // ye bracket upar ke block / call ko band karta hai
                        )}
                    {/* </button>: ye element yahan band hota hai */}
                    </button>

                    {/* <nav> element: UI ka ek hissa, class "rk-nav left" */}
                    <nav
                        // className: is element par CSS class lagate hain ("rk-nav left")
                        className="rk-nav left"
                        // props aria-label = "Primary" dete hain
                        aria-label="Primary"
                    // tag ka end: <nav> ke props yahan khatam
                    >
                        {/* .map: list ke har item ke liye ye UI banta hai */}
                        {left.map(
                            // argument: ([ label, href, ]) => ( <NavLink key=...
                            ([
                                // label (upar ke call / list ka hissa)
                                label,
                                // href (upar ke call / list ka hissa)
                                href,
                            // list (array) ka end
                            ]) => (
                                // <NavLink> element: UI ka ek hissa
                                <NavLink
                                    // key: list ke har item ki alag pehchaan
                                    key={
                                        // href (upar ke call / list ka hissa)
                                        href
                                    // JSX ke andar wale JS expression ka end
                                    }
                                    // href: link ka address (href)
                                    href={
                                        // href (upar ke call / list ka hissa)
                                        href
                                    // JSX ke andar wale JS expression ka end
                                    }
                                    // className: is element par CSS class lagate hain (path === href ? "active" : "")
                                    className={
                                        // path (upar ke call / list ka hissa)
                                        path ===
                                        // href (upar ke call / list ka hissa)
                                        href
                                            // ternary: shart sach ho to ye value / UI
                                            ? "active"
                                            // ternary: shart galat ho to ye value / UI
                                            : ""
                                    // JSX ke andar wale JS expression ka end
                                    }
                                // tag ka end: <NavLink> ke props yahan khatam
                                >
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
                        // call ka end: left.map(...) ke arguments yahan khatam
                        )}
                        {/* <div> element: UI ka ek hissa, class "rk-travel rk-dd" */}
                        <div
                            // className: is element par CSS class lagate hain ("rk-travel rk-dd")
                            className="rk-travel rk-dd"
                            // prop onMouseEnter: ye event hone par ye function chalta hai
                            onMouseEnter={() =>
                                // openMenu (upar ke call / list ka hissa)
                                openMenu(
                                    // argument: "travel"
                                    "travel",
                                // call ka end: openMenu(...) ke arguments yahan khatam
                                )
                            // JSX ke andar wale JS expression ka end
                            }
                            // prop onMouseLeave: ye event hone par ye function chalta hai
                            onMouseLeave={
                                // closeMenuSoon (upar ke call / list ka hissa)
                                closeMenuSoon
                            // JSX ke andar wale JS expression ka end
                            }
                        // tag ka end: <div> ke props yahan khatam
                        >
                            {/* <button> element: UI ka ek hissa */}
                            <button
                                // className: is element par CSS class lagate hain ("rk-travel-btn" + (travelActive ...)
                                className={
                                    // value: "rk-travel-btn"
                                    "rk-travel-btn" +
                                    // (travelActive ||
                                    (travelActive ||
                                    // travelOpen (upar ke call / list ka hissa)
                                    travelOpen
                                        // ternary: shart sach ho to ye value / UI
                                        ? " active"
                                        // ternary: shart galat ho to ye value / UI
                                        : "")
                                // JSX ke andar wale JS expression ka end
                                }
                                // props aria-haspopup = "true" dete hain
                                aria-haspopup="true"
                                // props aria-expanded = travelOpen dete hain
                                aria-expanded={
                                    // travelOpen (upar ke call / list ka hissa)
                                    travelOpen
                                // JSX ke andar wale JS expression ka end
                                }
                                // prop onClick: ye event hone par ye function chalta hai
                                onClick={() =>
                                    // openMenu (upar ke call / list ka hissa)
                                    openMenu(
                                        // argument: "travel"
                                        "travel",
                                    // call ka end: openMenu(...) ke arguments yahan khatam
                                    )
                                // JSX ke andar wale JS expression ka end
                                }
                            // tag ka end: <button> ke props yahan khatam
                            >
                                Travel{" "}
                                {/* <ChevronDown> (self-closing) element: UI ka ek hissa */}
                                <ChevronDown
                                    // props size = 13 dete hain
                                    size={
                                        // value: 13
                                        13
                                    // JSX ke andar wale JS expression ka end
                                    }
                                    // className: is element par CSS class lagate hain (travelOpen ? "flip" : "")
                                    className={
                                        // travelOpen (upar ke call / list ka hissa)
                                        travelOpen
                                            // ternary: shart sach ho to ye value / UI
                                            ? "flip"
                                            // ternary: shart galat ho to ye value / UI
                                            : ""
                                    // JSX ke andar wale JS expression ka end
                                    }
                                // tag ka end: <ChevronDown> ke props yahan khatam
                                />
                            {/* </button>: ye element yahan band hota hai */}
                            </button>
                            {/* agar travelOpen sach ho to hi aage ka UI dikhta hai */}
                            {travelOpen && (
                                // <div> element: UI ka ek hissa, class "rk-mega"
                                <div
                                    // className: is element par CSS class lagate hain ("rk-mega")
                                    className="rk-mega"
                                    // props role = "menu" dete hain
                                    role="menu"
                                // tag ka end: <div> ke props yahan khatam
                                >
                                    {/* .map: list ke har item ke liye ye UI banta hai */}
                                    {travelGroups.map(
                                        // argument: ( group, ) => ( <div key={ group.titl...
                                        (
                                            // parameter: group
                                            group,
                                        // function ka end
                                        ) => (
                                            // <div> element: UI ka ek hissa, class "rk-mega-col"
                                            <div
                                                // key: list ke har item ki alag pehchaan
                                                key={
                                                    // group (upar ke call / list ka hissa)
                                                    group.title
                                                // JSX ke andar wale JS expression ka end
                                                }
                                                // className: is element par CSS class lagate hain ("rk-mega-col")
                                                className="rk-mega-col"
                                            // tag ka end: <div> ke props yahan khatam
                                            >
                                                {/* <h4> element: UI ka ek hissa */}
                                                <h4>
                                                    {/* JSX me value dikhate hain: group.title */}
                                                    {
                                                        // group (upar ke call / list ka hissa)
                                                        group.title
                                                    // JSX ke andar wale JS expression ka end
                                                    }
                                                {/* </h4>: ye element yahan band hota hai */}
                                                </h4>
                                                {/* .map: list ke har item ke liye ye UI banta hai */}
                                                {group.links.map(
                                                    // argument: ([ label, href, hint, ]) => ( <NavLin...
                                                    ([
                                                        // label (upar ke call / list ka hissa)
                                                        label,
                                                        // href (upar ke call / list ka hissa)
                                                        href,
                                                        // hint (upar ke call / list ka hissa)
                                                        hint,
                                                    // list (array) ka end
                                                    ]) => (
                                                        // <NavLink> element: UI ka ek hissa
                                                        <NavLink
                                                            // key: list ke har item ki alag pehchaan
                                                            key={
                                                                // href (upar ke call / list ka hissa)
                                                                href
                                                            // JSX ke andar wale JS expression ka end
                                                            }
                                                            // href: link ka address (href)
                                                            href={
                                                                // href (upar ke call / list ka hissa)
                                                                href
                                                            // JSX ke andar wale JS expression ka end
                                                            }
                                                            // props role = "menuitem" dete hain
                                                            role="menuitem"
                                                            // className: is element par CSS class lagate hain (path === href ? "active" : "")
                                                            className={
                                                                // path (upar ke call / list ka hissa)
                                                                path ===
                                                                // href (upar ke call / list ka hissa)
                                                                href
                                                                    // ternary: shart sach ho to ye value / UI
                                                                    ? "active"
                                                                    // ternary: shart galat ho to ye value / UI
                                                                    : ""
                                                            // JSX ke andar wale JS expression ka end
                                                            }
                                                        // tag ka end: <NavLink> ke props yahan khatam
                                                        >
                                                            {/* <b> element: UI ka ek hissa */}
                                                            <b>
                                                                {/* JSX me value dikhate hain: label */}
                                                                {
                                                                    // label (upar ke call / list ka hissa)
                                                                    label
                                                                // JSX ke andar wale JS expression ka end
                                                                }
                                                            {/* </b>: ye element yahan band hota hai */}
                                                            </b>
                                                            {/* <small> element: UI ka ek hissa */}
                                                            <small>
                                                                {/* JSX me value dikhate hain: hint */}
                                                                {
                                                                    // hint (upar ke call / list ka hissa)
                                                                    hint
                                                                // JSX ke andar wale JS expression ka end
                                                                }
                                                            {/* </small>: ye element yahan band hota hai */}
                                                            </small>
                                                        {/* </NavLink>: ye element yahan band hota hai */}
                                                        </NavLink>
                                                    // function ka end
                                                    ),
                                                // call ka end: group.links.map(...) ke arguments yahan khatam
                                                )}
                                            {/* </div>: ye element yahan band hota hai */}
                                            </div>
                                        // function ka end
                                        ),
                                    // call ka end: travelGroups.map(...) ke arguments yahan khatam
                                    )}
                                {/* </div>: ye element yahan band hota hai */}
                                </div>
                            // ye bracket upar ke block / call ko band karta hai
                            )}
                        {/* </div>: ye element yahan band hota hai */}
                        </div>
                        {/* <div> element: UI ka ek hissa, class "rk-travel rk-dd" */}
                        <div
                            // className: is element par CSS class lagate hain ("rk-travel rk-dd")
                            className="rk-travel rk-dd"
                            // prop onMouseEnter: ye event hone par ye function chalta hai
                            onMouseEnter={() =>
                                // openMenu (upar ke call / list ka hissa)
                                openMenu(
                                    // argument: "member"
                                    "member",
                                // call ka end: openMenu(...) ke arguments yahan khatam
                                )
                            // JSX ke andar wale JS expression ka end
                            }
                            // prop onMouseLeave: ye event hone par ye function chalta hai
                            onMouseLeave={
                                // closeMenuSoon (upar ke call / list ka hissa)
                                closeMenuSoon
                            // JSX ke andar wale JS expression ka end
                            }
                        // tag ka end: <div> ke props yahan khatam
                        >
                            {/* <button> element: UI ka ek hissa */}
                            <button
                                // className: is element par CSS class lagate hain ("rk-travel-btn" + (memberPaths.i...)
                                className={
                                    // value: "rk-travel-btn"
                                    "rk-travel-btn" +
                                    // (memberPaths.includes(
                                    (memberPaths.includes(
                                        // argument: path
                                        path,
                                    // call ka end: memberPaths.includes(...) ke arguments yahan khatam
                                    ) ||
                                    // memberOpen (upar ke call / list ka hissa)
                                    memberOpen
                                        // ternary: shart sach ho to ye value / UI
                                        ? " active"
                                        // ternary: shart galat ho to ye value / UI
                                        : "")
                                // JSX ke andar wale JS expression ka end
                                }
                                // props aria-haspopup = "true" dete hain
                                aria-haspopup="true"
                                // props aria-expanded = memberOpen dete hain
                                aria-expanded={
                                    // memberOpen (upar ke call / list ka hissa)
                                    memberOpen
                                // JSX ke andar wale JS expression ka end
                                }
                                // prop onClick: ye event hone par ye function chalta hai
                                onClick={() =>
                                    // openMenu (upar ke call / list ka hissa)
                                    openMenu(
                                        // argument: "member"
                                        "member",
                                    // call ka end: openMenu(...) ke arguments yahan khatam
                                    )
                                // JSX ke andar wale JS expression ka end
                                }
                            // tag ka end: <button> ke props yahan khatam
                            >
                                Membership{" "}
                                {/* <ChevronDown> (self-closing) element: UI ka ek hissa */}
                                <ChevronDown
                                    // props size = 13 dete hain
                                    size={
                                        // value: 13
                                        13
                                    // JSX ke andar wale JS expression ka end
                                    }
                                    // className: is element par CSS class lagate hain (memberOpen ? "flip" : "")
                                    className={
                                        // memberOpen (upar ke call / list ka hissa)
                                        memberOpen
                                            // ternary: shart sach ho to ye value / UI
                                            ? "flip"
                                            // ternary: shart galat ho to ye value / UI
                                            : ""
                                    // JSX ke andar wale JS expression ka end
                                    }
                                // tag ka end: <ChevronDown> ke props yahan khatam
                                />
                            {/* </button>: ye element yahan band hota hai */}
                            </button>
                            {/* agar memberOpen sach ho to hi aage ka UI dikhta hai */}
                            {memberOpen && (
                                // <div> element: UI ka ek hissa, class "rk-mega rk-mega-small"
                                <div
                                    // className: is element par CSS class lagate hain ("rk-mega rk-mega-small")
                                    className="rk-mega rk-mega-small"
                                    // props role = "menu" dete hain
                                    role="menu"
                                // tag ka end: <div> ke props yahan khatam
                                >
                                    {/* <div> element: UI ka ek hissa, class "rk-mega-col" */}
                                    <div className="rk-mega-col">
                                        {/* <h4> element: UI ka ek hissa */}
                                        <h4>
                                            RK
                                            World
                                            Circle
                                        {/* </h4>: ye element yahan band hota hai */}
                                        </h4>
                                        {/* .map: list ke har item ke liye ye UI banta hai */}
                                        {memberLinks.map(
                                            // argument: ([ label, href, hint, ]) => ( <NavLin...
                                            ([
                                                // label (upar ke call / list ka hissa)
                                                label,
                                                // href (upar ke call / list ka hissa)
                                                href,
                                                // hint (upar ke call / list ka hissa)
                                                hint,
                                            // list (array) ka end
                                            ]) => (
                                                // <NavLink> element: UI ka ek hissa
                                                <NavLink
                                                    // key: list ke har item ki alag pehchaan
                                                    key={
                                                        // href (upar ke call / list ka hissa)
                                                        href
                                                    // JSX ke andar wale JS expression ka end
                                                    }
                                                    // href: link ka address (href)
                                                    href={
                                                        // href (upar ke call / list ka hissa)
                                                        href
                                                    // JSX ke andar wale JS expression ka end
                                                    }
                                                    // props role = "menuitem" dete hain
                                                    role="menuitem"
                                                    // className: is element par CSS class lagate hain (path === href ? "active" : "")
                                                    className={
                                                        // path (upar ke call / list ka hissa)
                                                        path ===
                                                        // href (upar ke call / list ka hissa)
                                                        href
                                                            // ternary: shart sach ho to ye value / UI
                                                            ? "active"
                                                            // ternary: shart galat ho to ye value / UI
                                                            : ""
                                                    // JSX ke andar wale JS expression ka end
                                                    }
                                                // tag ka end: <NavLink> ke props yahan khatam
                                                >
                                                    {/* <b> element: UI ka ek hissa */}
                                                    <b>
                                                        {/* JSX me value dikhate hain: label */}
                                                        {
                                                            // label (upar ke call / list ka hissa)
                                                            label
                                                        // JSX ke andar wale JS expression ka end
                                                        }
                                                    {/* </b>: ye element yahan band hota hai */}
                                                    </b>
                                                    {/* <small> element: UI ka ek hissa */}
                                                    <small>
                                                        {/* JSX me value dikhate hain: hint */}
                                                        {
                                                            // hint (upar ke call / list ka hissa)
                                                            hint
                                                        // JSX ke andar wale JS expression ka end
                                                        }
                                                    {/* </small>: ye element yahan band hota hai */}
                                                    </small>
                                                {/* </NavLink>: ye element yahan band hota hai */}
                                                </NavLink>
                                            // function ka end
                                            ),
                                        // call ka end: memberLinks.map(...) ke arguments yahan khatam
                                        )}
                                    {/* </div>: ye element yahan band hota hai */}
                                    </div>
                                {/* </div>: ye element yahan band hota hai */}
                                </div>
                            // ye bracket upar ke block / call ko band karta hai
                            )}
                        {/* </div>: ye element yahan band hota hai */}
                        </div>
                    {/* </nav>: ye element yahan band hota hai */}
                    </nav>

                    {/* JSX me value dikhate hain: brand */}
                    {brand}

                    {/* <nav> element: UI ka ek hissa, class "rk-nav right" */}
                    <nav
                        // className: is element par CSS class lagate hain ("rk-nav right")
                        className="rk-nav right"
                        // props aria-label = "Secondary" dete hain
                        aria-label="Secondary"
                    // tag ka end: <nav> ke props yahan khatam
                    >
                        {/* .map: list ke har item ke liye ye UI banta hai */}
                        {right.map(
                            // argument: ([ label, href, ]) => ( <NavLink key=...
                            ([
                                // label (upar ke call / list ka hissa)
                                label,
                                // href (upar ke call / list ka hissa)
                                href,
                            // list (array) ka end
                            ]) => (
                                // <NavLink> element: UI ka ek hissa
                                <NavLink
                                    // key: list ke har item ki alag pehchaan
                                    key={
                                        // href (upar ke call / list ka hissa)
                                        href
                                    // JSX ke andar wale JS expression ka end
                                    }
                                    // href: link ka address (href)
                                    href={
                                        // href (upar ke call / list ka hissa)
                                        href
                                    // JSX ke andar wale JS expression ka end
                                    }
                                    // className: is element par CSS class lagate hain (path === href ? "active" : "")
                                    className={
                                        // path (upar ke call / list ka hissa)
                                        path ===
                                        // href (upar ke call / list ka hissa)
                                        href
                                            // ternary: shart sach ho to ye value / UI
                                            ? "active"
                                            // ternary: shart galat ho to ye value / UI
                                            : ""
                                    // JSX ke andar wale JS expression ka end
                                    }
                                // tag ka end: <NavLink> ke props yahan khatam
                                >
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
                        // call ka end: right.map(...) ke arguments yahan khatam
                        )}
                        {/* <NavLink> element: UI ka ek hissa, class "rk-ai" */}
                        <NavLink
                            // href: link ka address ("/assistant")
                            href="/assistant"
                            // className: is element par CSS class lagate hain ("rk-ai")
                            className="rk-ai"
                        // tag ka end: <NavLink> ke props yahan khatam
                        >
                            {/* <Sparkles> (self-closing) element: UI ka ek hissa */}
                            <Sparkles
                                // props size = 14 dete hain
                                size={
                                    // value: 14
                                    14
                                // JSX ke andar wale JS expression ka end
                                }
                            // tag ka end: <Sparkles> ke props yahan khatam
                            />{" "}
                            AI Assistant
                        {/* </NavLink>: ye element yahan band hota hai */}
                        </NavLink>
                        {/* notification bell (sirf login user ko dikhta hai) */}
                        {user && <NotificationBell />}
                        {/* ternary: user ke hisaab se alag UI dikhta hai */}
                        {user ? (
                            // <div> element: UI ka ek hissa, class "rk-account"
                            <div className="rk-account">
                                {/* <button> element: UI ka ek hissa, class "rk-profile" */}
                                <button
                                    // className: is element par CSS class lagate hain ("rk-profile")
                                    className="rk-profile"
                                    // prop onClick: ye event hone par ye function chalta hai
                                    onClick={() =>
                                        // setAccount (upar ke call / list ka hissa)
                                        setAccount(
                                            // argument: !account
                                            !account,
                                        // call ka end: setAccount(...) ke arguments yahan khatam
                                        )
                                    // JSX ke andar wale JS expression ka end
                                    }
                                    // props aria-expanded = account dete hain
                                    aria-expanded={
                                        // account (upar ke call / list ka hissa)
                                        account
                                    // JSX ke andar wale JS expression ka end
                                    }
                                    // props aria-label = "Account menu" dete hain
                                    aria-label="Account menu"
                                // tag ka end: <button> ke props yahan khatam
                                >
                                    {/* ternary: user.avatar ke hisaab se alag UI dikhta hai */}
                                    {user.avatar ? (
                                        // <img> (self-closing) element: UI ka ek hissa
                                        <img
                                            // src: image / video ka path (user.avatar)
                                            src={
                                                // user (upar ke call / list ka hissa)
                                                user.avatar
                                            // JSX ke andar wale JS expression ka end
                                            }
                                            // alt: image ka naam (screen reader ke liye)
                                            alt=""
                                        // tag ka end: <img> ke props yahan khatam
                                        />
                                    // JSX ke andar wale JS expression ka end
                                    ) : (
                                        // String (upar ke call / list ka hissa)
                                        String(
                                            // user (upar ke call / list ka hissa)
                                            user.name ||
                                                // value: "U"
                                                "U",
                                        // call ka end: String(...) ke arguments yahan khatam
                                        )
                                            // chain: pichle result par .charAt call karte hain
                                            .charAt(
                                                // argument: 0
                                                0,
                                            // call ka end: String().charAt(...) ke arguments yahan khatam
                                            )
                                            // chain: pichle result par .toUpperCase call karte hain
                                            .toUpperCase()
                                    // ye bracket upar ke block / call ko band karta hai
                                    )}
                                {/* </button>: ye element yahan band hota hai */}
                                </button>
                                {/* agar account sach ho to hi aage ka UI dikhta hai */}
                                {account && (
                                    // <div> (self-closing) element: UI ka ek hissa, class "rk-pop-backdrop"
                                    <div
                                        // className: is element par CSS class lagate hain ("rk-pop-backdrop")
                                        className="rk-pop-backdrop"
                                        // prop onClick: ye event hone par ye function chalta hai
                                        onClick={() =>
                                            // setAccount (upar ke call / list ka hissa)
                                            setAccount(
                                                // argument: false
                                                false,
                                            // call ka end: setAccount(...) ke arguments yahan khatam
                                            )
                                        // JSX ke andar wale JS expression ka end
                                        }
                                    // tag ka end: <div> ke props yahan khatam
                                    />
                                // ye bracket upar ke block / call ko band karta hai
                                )}
                                {/* agar account sach ho to hi aage ka UI dikhta hai */}
                                {account && (
                                    // <div> element: UI ka ek hissa, class "rk-pop rk-account-pop"
                                    <div className="rk-pop rk-account-pop">
                                        {/* <div> element: UI ka ek hissa, class "rk-account-head" */}
                                        <div className="rk-account-head">
                                            {/* <b> element: UI ka ek hissa */}
                                            <b>
                                                {/* JSX me value dikhate hain: user.name */}
                                                {
                                                    // user (upar ke call / list ka hissa)
                                                    user.name
                                                // JSX ke andar wale JS expression ka end
                                                }
                                            {/* </b>: ye element yahan band hota hai */}
                                            </b>
                                            {/* <small> element: UI ka ek hissa */}
                                            <small>
                                                {/* JSX me value dikhate hain: user.email */}
                                                {
                                                    // user (upar ke call / list ka hissa)
                                                    user.email
                                                // JSX ke andar wale JS expression ka end
                                                }
                                            {/* </small>: ye element yahan band hota hai */}
                                            </small>
                                        {/* </div>: ye element yahan band hota hai */}
                                        </div>
                                        {/* <NavLink> element: UI ka ek hissa */}
                                        <NavLink href="/profile">
                                            My
                                            profile
                                        {/* </NavLink>: ye element yahan band hota hai */}
                                        </NavLink>
                                        {/* <NavLink> element: UI ka ek hissa */}
                                        <NavLink href="/trips">
                                            My
                                            trips
                                        {/* </NavLink>: ye element yahan band hota hai */}
                                        </NavLink>
                                        {/* <NavLink> element: UI ka ek hissa */}
                                        <NavLink href="/my-bookings">
                                            My
                                            bookings
                                        {/* </NavLink>: ye element yahan band hota hai */}
                                        </NavLink>
                                        {/* <NavLink> element: UI ka ek hissa */}
                                        <NavLink href="/wishlist">
                                            Wishlist
                                        {/* </NavLink>: ye element yahan band hota hai */}
                                        </NavLink>
                                        <NavLink href="/account">Account settings</NavLink>
                                        <NavLink href="/support">Support</NavLink>
                                        <NavLink href="/notifications">Notifications</NavLink>
                                        <NavLink href="/price-alerts">Price alerts</NavLink>
                                        <NavLink href="/packing">Packing list</NavLink>
                                                                                {/* <NavLink> element: UI ka ek hissa */}
                                        <NavLink href="/membership">
                                            Membership
                                        {/* </NavLink>: ye element yahan band hota hai */}
                                        </NavLink>
                                        {/* <button> element: UI ka ek hissa */}
                                        <button
                                            // prop onClick: ye event hone par ye function chalta hai
                                            onClick={
                                                // signOut (upar ke call / list ka hissa)
                                                signOut
                                            // JSX ke andar wale JS expression ka end
                                            }
                                        // tag ka end: <button> ke props yahan khatam
                                        >
                                            Sign
                                            out
                                        {/* </button>: ye element yahan band hota hai */}
                                        </button>
                                    {/* </div>: ye element yahan band hota hai */}
                                    </div>
                                // ye bracket upar ke block / call ko band karta hai
                                )}
                            {/* </div>: ye element yahan band hota hai */}
                            </div>
                        // JSX ke andar wale JS expression ka end
                        ) : (
                            // <> fragment: bina extra tag ke bachchon ko group karta hai
                            <>
                                {/* <NavLink> element: UI ka ek hissa, class "rk-signin" */}
                                <NavLink
                                    // href: link ka address ("/login")
                                    href="/login"
                                    // className: is element par CSS class lagate hain ("rk-signin")
                                    className="rk-signin"
                                // tag ka end: <NavLink> ke props yahan khatam
                                >
                                    Sign
                                    in
                                {/* </NavLink>: ye element yahan band hota hai */}
                                </NavLink>
                                {/* <NavLink> element: UI ka ek hissa, class "rk-join" */}
                                <NavLink
                                    // href: link ka address ("/register")
                                    href="/register"
                                    // className: is element par CSS class lagate hain ("rk-join")
                                    className="rk-join"
                                // tag ka end: <NavLink> ke props yahan khatam
                                >
                                    Join
                                {/* </NavLink>: ye element yahan band hota hai */}
                                </NavLink>
                            {/* </>: ye element yahan band hota hai */}
                            </>
                        // ye bracket upar ke block / call ko band karta hai
                        )}
                    {/* </nav>: ye element yahan band hota hai */}
                    </nav>

                    {/* <NavLink> element: UI ka ek hissa, class "rk-ai-mobile" */}
                    <NavLink
                        // href: link ka address ("/assistant")
                        href="/assistant"
                        // className: is element par CSS class lagate hain ("rk-ai-mobile")
                        className="rk-ai-mobile"
                        // props aria-label = "AI Assistant" dete hain
                        aria-label="AI Assistant"
                    // tag ka end: <NavLink> ke props yahan khatam
                    >
                        {/* <Sparkles> (self-closing) element: UI ka ek hissa */}
                        <Sparkles
                            // props size = 18 dete hain
                            size={18}
                        // tag ka end: <Sparkles> ke props yahan khatam
                        />
                    {/* </NavLink>: ye element yahan band hota hai */}
                    </NavLink>
                {/* </div>: ye element yahan band hota hai */}
                </div>

                {/* agar mobile sach ho to hi aage ka UI dikhta hai */}
                {mobile && (
                    // <div> element: UI ka ek hissa, class "rk-mobile"
                    <div className="rk-mobile">
                        {/* .map: list ke har item ke liye ye UI banta hai */}
                        {[
                            // spread (...): purane data ko yahan phailate hain
                            ...left,
                            // list ka item: [ "Travel", "#", ]
                            [
                                // list ka item: "Travel"
                                "Travel",
                                // list ka item: "#"
                                "#",
                            // list (array) ka end
                            ],
                            // spread (...): purane data ko yahan phailate hain
                            ...right,
                        // list (array) ka end
                        ].map(
                            // argument: ([ label, href, ]) => label === "Trav...
                            ([
                                // label (upar ke call / list ka hissa)
                                label,
                                // href (upar ke call / list ka hissa)
                                href,
                            // list (array) ka end
                            ]) =>
                                // label (upar ke call / list ka hissa)
                                label ===
                                // value: "Travel"
                                "Travel" ? (
                                    // <div> element: UI ka ek hissa, class "rk-mobile-travel"
                                    <div
                                        // key: list ke har item ki alag pehchaan
                                        key="travel"
                                        // className: is element par CSS class lagate hain ("rk-mobile-travel")
                                        className="rk-mobile-travel"
                                    // tag ka end: <div> ke props yahan khatam
                                    >
                                        {/* <button> element: UI ka ek hissa */}
                                        <button
                                            // prop onClick: ye event hone par ye function chalta hai
                                            onClick={() =>
                                                // setMobileTravel (upar ke call / list ka hissa)
                                                setMobileTravel(
                                                    // argument: !mobileTravel
                                                    !mobileTravel,
                                                // call ka end: setMobileTravel(...) ke arguments yahan khatam
                                                )
                                            // JSX ke andar wale JS expression ka end
                                            }
                                            // props aria-expanded = mobileTravel dete hain
                                            aria-expanded={
                                                // mobileTravel (upar ke call / list ka hissa)
                                                mobileTravel
                                            // JSX ke andar wale JS expression ka end
                                            }
                                        // tag ka end: <button> ke props yahan khatam
                                        >
                                            Travel{" "}
                                            {/* <ChevronDown> (self-closing) element: UI ka ek hissa */}
                                            <ChevronDown
                                                // props size = 15 dete hain
                                                size={
                                                    // value: 15
                                                    15
                                                // JSX ke andar wale JS expression ka end
                                                }
                                                // className: is element par CSS class lagate hain (mobileTravel ? "flip" : "")
                                                className={
                                                    // mobileTravel (upar ke call / list ka hissa)
                                                    mobileTravel
                                                        // ternary: shart sach ho to ye value / UI
                                                        ? "flip"
                                                        // ternary: shart galat ho to ye value / UI
                                                        : ""
                                                // JSX ke andar wale JS expression ka end
                                                }
                                            // tag ka end: <ChevronDown> ke props yahan khatam
                                            />
                                        {/* </button>: ye element yahan band hota hai */}
                                        </button>
                                        {/* agar mobileTravel sach ho to hi aage ka UI dikhta hai */}
                                        {mobileTravel &&
                                            // travelGroups (upar ke call / list ka hissa)
                                            travelGroups.map(
                                                // argument: ( group, ) => ( <div key={ group.titl...
                                                (
                                                    // parameter: group
                                                    group,
                                                // function ka end
                                                ) => (
                                                    // <div> element: UI ka ek hissa
                                                    <div
                                                        // key: list ke har item ki alag pehchaan
                                                        key={
                                                            // group (upar ke call / list ka hissa)
                                                            group.title
                                                        // JSX ke andar wale JS expression ka end
                                                        }
                                                    // tag ka end: <div> ke props yahan khatam
                                                    >
                                                        {/* <h4> element: UI ka ek hissa */}
                                                        <h4>
                                                            {/* JSX me value dikhate hain: group.title */}
                                                            {
                                                                // group (upar ke call / list ka hissa)
                                                                group.title
                                                            // JSX ke andar wale JS expression ka end
                                                            }
                                                        {/* </h4>: ye element yahan band hota hai */}
                                                        </h4>
                                                        {/* .map: list ke har item ke liye ye UI banta hai */}
                                                        {group.links.map(
                                                            // argument: ([ name, to, ]) => ( <NavLink key={ t...
                                                            ([
                                                                // name (upar ke call / list ka hissa)
                                                                name,
                                                                // to (upar ke call / list ka hissa)
                                                                to,
                                                            // list (array) ka end
                                                            ]) => (
                                                                // <NavLink> element: UI ka ek hissa
                                                                <NavLink
                                                                    // key: list ke har item ki alag pehchaan
                                                                    key={
                                                                        // to (upar ke call / list ka hissa)
                                                                        to
                                                                    // JSX ke andar wale JS expression ka end
                                                                    }
                                                                    // href: link ka address (to)
                                                                    href={
                                                                        // to (upar ke call / list ka hissa)
                                                                        to
                                                                    // JSX ke andar wale JS expression ka end
                                                                    }
                                                                // tag ka end: <NavLink> ke props yahan khatam
                                                                >
                                                                    {/* JSX me value dikhate hain: name */}
                                                                    {
                                                                        // name (upar ke call / list ka hissa)
                                                                        name
                                                                    // JSX ke andar wale JS expression ka end
                                                                    }
                                                                {/* </NavLink>: ye element yahan band hota hai */}
                                                                </NavLink>
                                                            // function ka end
                                                            ),
                                                        // call ka end: group.links.map(...) ke arguments yahan khatam
                                                        )}
                                                    {/* </div>: ye element yahan band hota hai */}
                                                    </div>
                                                // function ka end
                                                ),
                                            // call ka end: travelGroups.map(...) ke arguments yahan khatam
                                            )}
                                    {/* </div>: ye element yahan band hota hai */}
                                    </div>
                                // function ka end
                                ) : (
                                    // <NavLink> element: UI ka ek hissa
                                    <NavLink
                                        // key: list ke har item ki alag pehchaan
                                        key={
                                            // href (upar ke call / list ka hissa)
                                            href
                                        // JSX ke andar wale JS expression ka end
                                        }
                                        // href: link ka address (href)
                                        href={
                                            // href (upar ke call / list ka hissa)
                                            href
                                        // JSX ke andar wale JS expression ka end
                                        }
                                        // className: is element par CSS class lagate hain (path === href ? "active" : "")
                                        className={
                                            // path (upar ke call / list ka hissa)
                                            path ===
                                            // href (upar ke call / list ka hissa)
                                            href
                                                // ternary: shart sach ho to ye value / UI
                                                ? "active"
                                                // ternary: shart galat ho to ye value / UI
                                                : ""
                                        // JSX ke andar wale JS expression ka end
                                        }
                                    // tag ka end: <NavLink> ke props yahan khatam
                                    >
                                        {/* JSX me value dikhate hain: label */}
                                        {
                                            // label (upar ke call / list ka hissa)
                                            label
                                        // JSX ke andar wale JS expression ka end
                                        }
                                    {/* </NavLink>: ye element yahan band hota hai */}
                                    </NavLink>
                                // ye bracket upar ke block / call ko band karta hai
                                ),
                        // call ka end: .map(...) ke arguments yahan khatam
                        )}
                        {/* <NavLink> element: UI ka ek hissa, class "rk-ai wide" */}
                        <NavLink
                            // href: link ka address ("/assistant")
                            href="/assistant"
                            // className: is element par CSS class lagate hain ("rk-ai wide")
                            className="rk-ai wide"
                        // tag ka end: <NavLink> ke props yahan khatam
                        >
                            {/* <Sparkles> (self-closing) element: UI ka ek hissa */}
                            <Sparkles
                                // props size = 15 dete hain
                                size={
                                    // value: 15
                                    15
                                // JSX ke andar wale JS expression ka end
                                }
                            // tag ka end: <Sparkles> ke props yahan khatam
                            />{" "}
                            AI Assistant
                        {/* </NavLink>: ye element yahan band hota hai */}
                        </NavLink>
                        {/* <NavLink> element: UI ka ek hissa */}
                        <NavLink href="/membership">
                            Membership
                        {/* </NavLink>: ye element yahan band hota hai */}
                        </NavLink>
                        {/* ternary: user ke hisaab se alag UI dikhta hai */}
                        {user ? (
                            // <> fragment: bina extra tag ke bachchon ko group karta hai
                            <>
                                {/* <NavLink> element: UI ka ek hissa, class "rk-mobile-profile" */}
                                <NavLink
                                    // href: link ka address ("/profile")
                                    href="/profile"
                                    // className: is element par CSS class lagate hain ("rk-mobile-profile")
                                    className="rk-mobile-profile"
                                // tag ka end: <NavLink> ke props yahan khatam
                                >
                                    {/* <UserRound> (self-closing) element: UI ka ek hissa */}
                                    <UserRound
                                        // props size = 16 dete hain
                                        size={
                                            // value: 16
                                            16
                                        // JSX ke andar wale JS expression ka end
                                        }
                                    // tag ka end: <UserRound> ke props yahan khatam
                                    />{" "}
                                    My
                                    profile
                                {/* </NavLink>: ye element yahan band hota hai */}
                                </NavLink>
                                {/* <button> element: UI ka ek hissa, class "rk-mobile-out" */}
                                <button
                                    // className: is element par CSS class lagate hain ("rk-mobile-out")
                                    className="rk-mobile-out"
                                    // prop onClick: ye event hone par ye function chalta hai
                                    onClick={
                                        // signOut (upar ke call / list ka hissa)
                                        signOut
                                    // JSX ke andar wale JS expression ka end
                                    }
                                // tag ka end: <button> ke props yahan khatam
                                >
                                    Sign
                                    out
                                {/* </button>: ye element yahan band hota hai */}
                                </button>
                            {/* </>: ye element yahan band hota hai */}
                            </>
                        // JSX ke andar wale JS expression ka end
                        ) : (
                            // <div> element: UI ka ek hissa, class "rk-mobile-auth"
                            <div className="rk-mobile-auth">
                                {/* <NavLink> element: UI ka ek hissa, class "rk-signin" */}
                                <NavLink
                                    // href: link ka address ("/login")
                                    href="/login"
                                    // className: is element par CSS class lagate hain ("rk-signin")
                                    className="rk-signin"
                                // tag ka end: <NavLink> ke props yahan khatam
                                >
                                    Sign
                                    in
                                {/* </NavLink>: ye element yahan band hota hai */}
                                </NavLink>
                                {/* <NavLink> element: UI ka ek hissa, class "rk-join" */}
                                <NavLink
                                    // href: link ka address ("/register")
                                    href="/register"
                                    // className: is element par CSS class lagate hain ("rk-join")
                                    className="rk-join"
                                // tag ka end: <NavLink> ke props yahan khatam
                                >
                                    Join
                                {/* </NavLink>: ye element yahan band hota hai */}
                                </NavLink>
                            {/* </div>: ye element yahan band hota hai */}
                            </div>
                        // ye bracket upar ke block / call ko band karta hai
                        )}
                    {/* </div>: ye element yahan band hota hai */}
                    </div>
                // ye bracket upar ke block / call ko band karta hai
                )}
            {/* </header>: ye element yahan band hota hai */}
            </header>

            {/* <SmoothScroll> (self-closing) element: UI ka ek hissa */}
            <SmoothScroll />
            {/* <Cursor> (self-closing) element: UI ka ek hissa */}
            <Cursor />
            {/* <LoginPopup> (self-closing) element: UI ka ek hissa */}
            <LoginPopup />
            {/* SOS button (login user ke liye) */}
            {user && <SosButton />}

            {/* <main> element: UI ka ek hissa */}
            <main
                // key: list ke har item ki alag pehchaan
                key={path}
                // className: is element par CSS class lagate hain ("lux-main rk-main" + (isHome ? "...)
                className={
                    // value: "lux-main rk-main"
                    "lux-main rk-main" +
                    // (isHome
                    (isHome
                        // ternary: shart sach ho to ye value / UI
                        ? " is-home"
                        // ternary: shart galat ho to ye value / UI
                        : "")
                // JSX ke andar wale JS expression ka end
                }
            // tag ka end: <main> ke props yahan khatam
            >
                {/* <GsapMotion> (self-closing) element: UI ka ek hissa */}
                <GsapMotion />
                {/* JSX me value dikhate hain: children */}
                {children}
            {/* </main>: ye element yahan band hota hai */}
            </main>

            {/* <footer> element: UI ka ek hissa, class "rk-footer" */}
            <footer className="rk-footer">
                {/* <div> element: UI ka ek hissa, class "rk-footer-top" */}
                <div className="rk-footer-top">
                    {/* <NavLink> element: UI ka ek hissa, class "rk-brand light" */}
                    <NavLink
                        // href: link ka address ("/")
                        href="/"
                        // className: is element par CSS class lagate hain ("rk-brand light")
                        className="rk-brand light"
                    // tag ka end: <NavLink> ke props yahan khatam
                    >
                        {/* ternary: media.logo ke hisaab se alag UI dikhta hai */}
                        {media.logo ? (
                            // <img> (self-closing) element: UI ka ek hissa, class "rk-logo"
                            <img
                                // className: is element par CSS class lagate hain ("rk-logo")
                                className="rk-logo"
                                // src: image / video ka path (media.logo)
                                src={
                                    // media (upar ke call / list ka hissa)
                                    media.logo
                                // JSX ke andar wale JS expression ka end
                                }
                                // alt: image ka naam (screen reader ke liye)
                                alt={
                                    // media (upar ke call / list ka hissa)
                                    media.brandName +
                                    // value: " logo"
                                    " logo"
                                // JSX ke andar wale JS expression ka end
                                }
                            // tag ka end: <img> ke props yahan khatam
                            />
                        // JSX ke andar wale JS expression ka end
                        ) : null}
                        {/* <span> element: UI ka ek hissa, class "rk-brand-name" */}
                        <span className="rk-brand-name">
                            RK World
                        {/* </span>: ye element yahan band hota hai */}
                        </span>
                    {/* </NavLink>: ye element yahan band hota hai */}
                    </NavLink>
                    {/* <p> element: UI ka ek hissa */}
                    <p>
                        Thoughtfully
                        designed
                        journeys, made
                        simpler.
                        Discover, plan
                        and organise
                        every trip in
                        one refined
                        place.
                    {/* </p>: ye element yahan band hota hai */}
                    </p>
                    {/* <div> element: UI ka ek hissa, class "rk-footer-actions" */}
                    <div className="rk-footer-actions">
                        {/* <NavLink> element: UI ka ek hissa, class "rk-join" */}
                        <NavLink
                            // href: link ka address ("/register")
                            href="/register"
                            // className: is element par CSS class lagate hain ("rk-join")
                            className="rk-join"
                        // tag ka end: <NavLink> ke props yahan khatam
                        >
                            Join RK
                            World Circle
                        {/* </NavLink>: ye element yahan band hota hai */}
                        </NavLink>
                        {/* <NavLink> element: UI ka ek hissa, class "rk-signin" */}
                        <NavLink
                            // href: link ka address ("/login")
                            href="/login"
                            // className: is element par CSS class lagate hain ("rk-signin")
                            className="rk-signin"
                        // tag ka end: <NavLink> ke props yahan khatam
                        >
                            Sign in
                        {/* </NavLink>: ye element yahan band hota hai */}
                        </NavLink>
                    {/* </div>: ye element yahan band hota hai */}
                    </div>
                {/* </div>: ye element yahan band hota hai */}
                </div>
                {/* <div> element: UI ka ek hissa, class "rk-footer-inner" */}
                <div className="rk-footer-inner">
                    {/* <div> element: UI ka ek hissa, class "rk-footer-col" */}
                    <div className="rk-footer-col">
                        {/* <h4> element: UI ka ek hissa */}
                        <h4>
                            Destinations
                        {/* </h4>: ye element yahan band hota hai */}
                        </h4>
                        {/* .map: list ke har item ke liye ye UI banta hai */}
                        {destinations
                            // .slice: list ke items par kaam karta hai
                            .slice(0, 6)
                            // .map: list ke items par kaam karta hai
                            .map(
                                // argument: ( item, ) => ( <NavLink key={ item.sl...
                                (
                                    // parameter: item
                                    item,
                                // function ka end
                                ) => (
                                    // <NavLink> element: UI ka ek hissa
                                    <NavLink
                                        // key: list ke har item ki alag pehchaan
                                        key={
                                            // item (upar ke call / list ka hissa)
                                            item.slug
                                        // JSX ke andar wale JS expression ka end
                                        }
                                        // href: link ka address ("/destinations?open=" + item.slug)
                                        href={
                                            // value: "/destinations?open="
                                            "/destinations?open=" +
                                            // item (upar ke call / list ka hissa)
                                            item.slug
                                        // JSX ke andar wale JS expression ka end
                                        }
                                    // tag ka end: <NavLink> ke props yahan khatam
                                    >
                                        {/* JSX me value dikhate hain: item.name */}
                                        {
                                            // item (upar ke call / list ka hissa)
                                            item.name
                                        // JSX ke andar wale JS expression ka end
                                        }
                                    {/* </NavLink>: ye element yahan band hota hai */}
                                    </NavLink>
                                // function ka end
                                ),
                            // call ka end: destinations.slice().map(...) ke arguments yahan khatam
                            )}
                        {/* <NavLink> element: UI ka ek hissa */}
                        <NavLink href="/destinations">
                            All
                            destinations
                        {/* </NavLink>: ye element yahan band hota hai */}
                        </NavLink>
                    {/* </div>: ye element yahan band hota hai */}
                    </div>
                    {/* <div> element: UI ka ek hissa, class "rk-footer-col" */}
                    <div className="rk-footer-col">
                        {/* <h4> element: UI ka ek hissa */}
                        <h4>Travel</h4>
                        {/* <NavLink> element: UI ka ek hissa */}
                        <NavLink href="/flights">
                            Flights
                        {/* </NavLink>: ye element yahan band hota hai */}
                        </NavLink>
                        {/* <NavLink> element: UI ka ek hissa */}
                        <NavLink href="/hotels">
                            Hotels
                        {/* </NavLink>: ye element yahan band hota hai */}
                        </NavLink>
                        {/* <NavLink> element: UI ka ek hissa */}
                        <NavLink href="/bus">
                            Bus
                        {/* </NavLink>: ye element yahan band hota hai */}
                        </NavLink>
                        {/* <NavLink> element: UI ka ek hissa */}
                        <NavLink href="/train">
                            Train
                        {/* </NavLink>: ye element yahan band hota hai */}
                        </NavLink>
                        {/* <NavLink> element: UI ka ek hissa */}
                        <NavLink href="/rental">
                            Cab &amp;
                            rental
                        {/* </NavLink>: ye element yahan band hota hai */}
                        </NavLink>
                        {/* <NavLink> element: UI ka ek hissa */}
                        <NavLink href="/live-search">
                            Live search
                        {/* </NavLink>: ye element yahan band hota hai */}
                        </NavLink>
                    {/* </div>: ye element yahan band hota hai */}
                    </div>
                    {/* <div> element: UI ka ek hissa, class "rk-footer-col" */}
                    <div className="rk-footer-col">
                        {/* <h4> element: UI ka ek hissa */}
                        <h4>
                            Experiences
                        {/* </h4>: ye element yahan band hota hai */}
                        </h4>
                        {/* <NavLink> element: UI ka ek hissa */}
                        <NavLink href="/activities">
                            Activities
                        {/* </NavLink>: ye element yahan band hota hai */}
                        </NavLink>
                        {/* <NavLink> element: UI ka ek hissa */}
                        <NavLink href="/packages">
                            Tour
                            packages
                        {/* </NavLink>: ye element yahan band hota hai */}
                        </NavLink>
                        {/* <NavLink> element: UI ka ek hissa */}
                        <NavLink href="/places">
                            Places to
                            visit
                        {/* </NavLink>: ye element yahan band hota hai */}
                        </NavLink>
                        {/* <NavLink> element: UI ka ek hissa */}
                        <NavLink href="/food">
                            Food &amp;
                            dining
                        {/* </NavLink>: ye element yahan band hota hai */}
                        </NavLink>
                        {/* <NavLink> element: UI ka ek hissa */}
                        <NavLink href="/assistant">
                            AI Assistant
                        {/* </NavLink>: ye element yahan band hota hai */}
                        </NavLink>
                        {/* <NavLink> element: UI ka ek hissa */}
                        <NavLink href="/rag">
                            Document AI
                        {/* </NavLink>: ye element yahan band hota hai */}
                        </NavLink>
                    {/* </div>: ye element yahan band hota hai */}
                    </div>
                    {/* <div> element: UI ka ek hissa, class "rk-footer-col" */}
                    <div className="rk-footer-col">
                        {/* <h4> element: UI ka ek hissa */}
                        <h4>
                            Membership
                        {/* </h4>: ye element yahan band hota hai */}
                        </h4>
                        {/* <NavLink> element: UI ka ek hissa */}
                        <NavLink href="/membership">
                            RK World
                            Circle
                        {/* </NavLink>: ye element yahan band hota hai */}
                        </NavLink>
                        {/* <NavLink> element: UI ka ek hissa */}
                        <NavLink href="/pricing">
                            Pricing
                        {/* </NavLink>: ye element yahan band hota hai */}
                        </NavLink>
                        {/* <NavLink> element: UI ka ek hissa */}
                        <NavLink href="/register">
                            Join
                        {/* </NavLink>: ye element yahan band hota hai */}
                        </NavLink>
                        {/* <NavLink> element: UI ka ek hissa */}
                        <NavLink href="/login">
                            Sign in
                        {/* </NavLink>: ye element yahan band hota hai */}
                        </NavLink>
                        {/* <NavLink> element: UI ka ek hissa */}
                        <NavLink href="/my-bookings">
                            My bookings
                        {/* </NavLink>: ye element yahan band hota hai */}
                        </NavLink>
                        {/* <NavLink> element: UI ka ek hissa */}
                        <NavLink href="/wishlist">
                            Wishlist
                        {/* </NavLink>: ye element yahan band hota hai */}
                        </NavLink>
                    {/* </div>: ye element yahan band hota hai */}
                    </div>
                    {/* <div> element: UI ka ek hissa, class "rk-footer-col" */}
                    <div className="rk-footer-col">
                        {/* <h4> element: UI ka ek hissa */}
                        <h4>Company</h4>
                        {/* <NavLink> element: UI ka ek hissa */}
                        <NavLink href="/about">
                            About us
                        {/* </NavLink>: ye element yahan band hota hai */}
                        </NavLink>
                        {/* <NavLink> element: UI ka ek hissa */}
                        <NavLink href="/contact">
                            Contact
                        {/* </NavLink>: ye element yahan band hota hai */}
                        </NavLink>
                        {/* <NavLink> element: UI ka ek hissa */}
                        <NavLink href="/blog">
                            Journal
                        {/* </NavLink>: ye element yahan band hota hai */}
                        </NavLink>
                        {/* <NavLink> element: UI ka ek hissa */}
                        <NavLink href="/careers">
                            Careers
                        {/* </NavLink>: ye element yahan band hota hai */}
                        </NavLink>
                        {/* <NavLink> element: UI ka ek hissa */}
                        <NavLink href="/reviews">
                            Reviews
                        {/* </NavLink>: ye element yahan band hota hai */}
                        </NavLink>
                    {/* </div>: ye element yahan band hota hai */}
                    </div>
                    {/* <div> element: UI ka ek hissa, class "rk-footer-col" */}
                    <div className="rk-footer-col">
                        {/* <h4> element: UI ka ek hissa */}
                        <h4>Support</h4>
                        {/* <NavLink> element: UI ka ek hissa */}
                        <NavLink href="/faqs">
                            FAQs
                        {/* </NavLink>: ye element yahan band hota hai */}
                        </NavLink>
                        {/* <NavLink> element: UI ka ek hissa */}
                        <NavLink href="/support">
                            Help centre
                        {/* </NavLink>: ye element yahan band hota hai */}
                        </NavLink>
                        {/* <NavLink> element: UI ka ek hissa */}
                        <NavLink href="/customer-service">
                            Customer
                            service
                        {/* </NavLink>: ye element yahan band hota hai */}
                        </NavLink>
                        {/* <NavLink> element: UI ka ek hissa */}
                        <NavLink href="/safety">
                            Safety &amp;
                            SOS
                        {/* </NavLink>: ye element yahan band hota hai */}
                        </NavLink>
                        {/* <NavLink> element: UI ka ek hissa */}
                        <NavLink href="/visa">
                            Visa guide
                        {/* </NavLink>: ye element yahan band hota hai */}
                        </NavLink>
                    {/* </div>: ye element yahan band hota hai */}
                    </div>
                {/* </div>: ye element yahan band hota hai */}
                </div>
                {/* ternary: socialLinks.length > 0 ke hisaab se alag UI dikhta hai */}
                {socialLinks.length >
                // value: 0
                0 ? (
                    // <div> element: UI ka ek hissa, class "rk-footer-social"
                    <div className="rk-footer-social">
                        {/* <span> element: UI ka ek hissa */}
                        <span>
                            Follow us
                        {/* </span>: ye element yahan band hota hai */}
                        </span>
                        {/* .map: list ke har item ke liye ye UI banta hai */}
                        {socialLinks.map(
                            // argument: (item) => ( <a key={ item[0] } href={...
                            (item) => (
                                // <a> element: UI ka ek hissa
                                <a
                                    // key: list ke har item ki alag pehchaan
                                    key={
                                        // item (upar ke call / list ka hissa)
                                        item[0]
                                    // JSX ke andar wale JS expression ka end
                                    }
                                    // href: link ka address (item[1])
                                    href={
                                        // item (upar ke call / list ka hissa)
                                        item[1]
                                    // JSX ke andar wale JS expression ka end
                                    }
                                    // props target = "_blank" dete hain
                                    target="_blank"
                                    // props rel = "noopener noreferrer" dete hain
                                    rel="noopener noreferrer"
                                // tag ka end: <a> ke props yahan khatam
                                >
                                    {/* JSX me value dikhate hain: item[0] */}
                                    {
                                        // item (upar ke call / list ka hissa)
                                        item[0]
                                    // JSX ke andar wale JS expression ka end
                                    }
                                {/* </a>: ye element yahan band hota hai */}
                                </a>
                            // function ka end
                            ),
                        // call ka end: socialLinks.map(...) ke arguments yahan khatam
                        )}
                    {/* </div>: ye element yahan band hota hai */}
                    </div>
                // JSX ke andar wale JS expression ka end
                ) : null}
                {/* <div> element: UI ka ek hissa, class "rk-footer-bottom" */}
                <div className="rk-footer-bottom">
                    {/* <span> element: UI ka ek hissa */}
                    <span>
                        © 2026 RK World.
                        All rights
                        reserved.
                    {/* </span>: ye element yahan band hota hai */}
                    </span>
                    {/* <span> element: UI ka ek hissa, class "rk-footer-legal" */}
                    <span className="rk-footer-legal">
                        {/* <NavLink> element: UI ka ek hissa */}
                        <NavLink href="/privacy">
                            Privacy
                            policy
                        {/* </NavLink>: ye element yahan band hota hai */}
                        </NavLink>
                        {/* <NavLink> element: UI ka ek hissa */}
                        <NavLink href="/terms">
                            Terms of use
                        {/* </NavLink>: ye element yahan band hota hai */}
                        </NavLink>
                        {/* <NavLink> element: UI ka ek hissa */}
                        <NavLink href="/cancellation-policy">
                            Cancellation
                            policy
                        {/* </NavLink>: ye element yahan band hota hai */}
                        </NavLink>
                    {/* </span>: ye element yahan band hota hai */}
                    </span>
                    {/* <button> element: UI ka ek hissa, class "rk-totop" */}
                    <button
                        // className: is element par CSS class lagate hain ("rk-totop")
                        className="rk-totop"
                        // prop onClick: ye event hone par ye function chalta hai
                        onClick={() =>
                            // window (upar ke call / list ka hissa)
                            window.scrollTo(
                                // argument: { top: 0, behavior: "smooth", }
                                {
                                    // top = 0
                                    top: 0,
                                    // behavior = "smooth"
                                    behavior:
                                        // value: "smooth"
                                        "smooth",
                                // object ka end
                                },
                            // call ka end: window.scrollTo(...) ke arguments yahan khatam
                            )
                        // JSX ke andar wale JS expression ka end
                        }
                    // tag ka end: <button> ke props yahan khatam
                    >
                        {/* <ArrowUp> (self-closing) element: UI ka ek hissa */}
                        <ArrowUp
                            // props size = 14 dete hain
                            size={14}
                        // tag ka end: <ArrowUp> ke props yahan khatam
                        />{" "}
                        Back to top
                    {/* </button>: ye element yahan band hota hai */}
                    </button>
                {/* </div>: ye element yahan band hota hai */}
                </div>
            {/* </footer>: ye element yahan band hota hai */}
            </footer>
        {/* </div>: ye element yahan band hota hai */}
        </div>
    // return ke UI / value ka end
    );
// function ka end (yahan function band hota hai)
}
