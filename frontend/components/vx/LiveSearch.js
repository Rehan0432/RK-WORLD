"use client";
// File: frontend/components/vx/LiveSearch.js
// Kaam: React component LiveSearch: screen ka ek hissa dikhata hai.
// Kahan call hoti hai: frontend/app/live-search/page.js
// Export: export default LiveSearch.

// import: AmbientScene ko project ki file "../motion/AmbientScene" se laate hain
import AmbientScene from "../motion/AmbientScene";
// import: ExpressiveText ko project ki file "../motion/ExpressiveText" se laate hain
import ExpressiveText from "../motion/ExpressiveText";

// import: useState ko package "react" se laate hain
import { useState } from "react";
// import: useSearchParams ko package "next/navigation" se laate hain
import { useSearchParams } from "next/navigation";
// import: Plane, Tag, Hotel, Utensils, Landmark, BedDouble, Navigation, ImageIcon, ScanSearch, Info, CalendarDays ko package "lucide-react" se laate hain
import {
    // Plane (upar ke call / list ka hissa)
    Plane,
    // Tag (upar ke call / list ka hissa)
    Tag,
    // Hotel (upar ke call / list ka hissa)
    Hotel,
    // Utensils (upar ke call / list ka hissa)
    Utensils,
    // Landmark (upar ke call / list ka hissa)
    Landmark,
    // BedDouble (upar ke call / list ka hissa)
    BedDouble,
    // Navigation (upar ke call / list ka hissa)
    Navigation,
    // Image (upar ke call / list ka hissa)
    Image as ImageIcon,
    // ScanSearch (upar ke call / list ka hissa)
    ScanSearch,
    // Info (upar ke call / list ka hissa)
    Info,
    // CalendarDays (upar ke call / list ka hissa)
    CalendarDays,
// ye bracket upar ke block / call ko band karta hai
} from "lucide-react";
// import: FlightsPanel ko project ki file "./panels/FlightsPanel" se laate hain
import FlightsPanel from "./panels/FlightsPanel";
// import: DealsPanel ko project ki file "./panels/DealsPanel" se laate hain
import DealsPanel from "./panels/DealsPanel";
// import: HotelsPanel ko project ki file "./panels/HotelsPanel" se laate hain
import HotelsPanel from "./panels/HotelsPanel";
// import: PlacesPanel ko project ki file "./panels/PlacesPanel" se laate hain
import PlacesPanel from "./panels/PlacesPanel";
// import: DirectionsPanel ko project ki file "./panels/DirectionsPanel" se laate hain
import DirectionsPanel from "./panels/DirectionsPanel";
// import: ImagesPanel ko project ki file "./panels/ImagesPanel" se laate hain
import ImagesPanel from "./panels/ImagesPanel";
// import: LensPanel ko project ki file "./panels/LensPanel" se laate hain
import LensPanel from "./panels/LensPanel";
// import: InfoPanel ko project ki file "./panels/InfoPanel" se laate hain
import InfoPanel from "./panels/InfoPanel";
// import: EventsPanel ko project ki file "./panels/EventsPanel" se laate hain
import EventsPanel from "./panels/EventsPanel";
// import: side effect ko project ki file "./vx.css" se laate hain
import "./vx.css";

// tabs naam ki list (array) banate hain
const tabs = [
    // list ka item: ["flights", "Flights", Plane]
    ["flights", "Flights", Plane],
    // list ka item: ["deals", "Flight deals", Tag]
    ["deals", "Flight deals", Tag],
    // list ka item: ["hotels", "Hotels", Hotel]
    ["hotels", "Hotels", Hotel],
    // list ka item: [ "restaurants", "Restaurants", Utens...
    [
        // list ka item: "restaurants"
        "restaurants",
        // list ka item: "Restaurants"
        "Restaurants",
        // list ka item: Utensils
        Utensils,
    // list (array) ka end
    ],
    // list ka item: [ "attractions", "Tourist places", La...
    [
        // list ka item: "attractions"
        "attractions",
        // list ka item: "Tourist places"
        "Tourist places",
        // list ka item: Landmark
        Landmark,
    // list (array) ka end
    ],
    // list ka item: [ "nearby", "Nearby hotels", BedDoubl...
    [
        // list ka item: "nearby"
        "nearby",
        // list ka item: "Nearby hotels"
        "Nearby hotels",
        // list ka item: BedDouble
        BedDouble,
    // list (array) ka end
    ],
    // list ka item: [ "directions", "Directions", Navigat...
    [
        // list ka item: "directions"
        "directions",
        // list ka item: "Directions"
        "Directions",
        // list ka item: Navigation
        Navigation,
    // list (array) ka end
    ],
    // list ka item: [ "images", "Destination images", Ima...
    [
        // list ka item: "images"
        "images",
        // list ka item: "Destination images"
        "Destination images",
        // list ka item: ImageIcon
        ImageIcon,
    // list (array) ka end
    ],
    // list ka item: [ "lens", "Landmark recognition", Sca...
    [
        // list ka item: "lens"
        "lens",
        // list ka item: "Landmark recognition"
        "Landmark recognition",
        // list ka item: ScanSearch
        ScanSearch,
    // list (array) ka end
    ],
    // list ka item: ["info", "Destination info", Info]
    ["info", "Destination info", Info],
    // list ka item: [ "events", "Events & activities", Ca...
    [
        // list ka item: "events"
        "events",
        // list ka item: "Events & activities"
        "Events & activities",
        // list ka item: CalendarDays
        CalendarDays,
    // list (array) ka end
    ],
// list (array) ka end
];

// Kahan call hota hai: LiveSearch: dusri files me call hota hai -> frontend/app/live-search/page.js; export hota hai aur frontend/app/live-search/page.js me import / require hota hai
// export default: dusri files isse import kar sakti hain
export default function LiveSearch() {
    // useSearchParams: custom hook se data/function milta hai
    const params = useSearchParams();
    // initial naam ka object (key: value ka data) banate hain
    const initial = {};
    // params.forEach ko call karte hain
    params.forEach((value, key) => {
        // initial[key] me nayi value rakhte hain
        initial[key] = value;
    // function ka end (yahan function band hota hai)
    });

    // start naam ka variable banate hain: tabs.some( (t) => t[0] === initial.tab, ) ? ini...
    const start = tabs.some(
        // argument: (t) => t[0] === initial.tab
        (t) => t[0] === initial.tab,
    // call ka end: tabs.some(...) ke arguments yahan khatam
    )
        // ternary: shart sach ho to ye value / UI
        ? initial.tab
        // ternary: shart galat ho to ye value / UI
        : "flights";
    // useState: tab, setTab (state value aur use badalne wala function)
    const [tab, setTab] =
        // useState (upar ke call / list ka hissa)
        useState(start);
    // URL params sirf us tab ke liye hain jo URL me diya gaya tha
    const forTab =
        // tab (upar ke call / list ka hissa)
        tab === initial.tab
            // ternary: shart sach ho to ye value / UI
            ? initial
            // ternary: shart galat ho to ye value / UI
            : {};

    // return: screen par ye UI (JSX) dikhate hain
    return (
        // <div> element: UI ka ek hissa, class "vx vx-live"
        <div className="vx vx-live">
            {/* <section> element: UI ka ek hissa, class "vx-page-hero compact" */}
            <section className="vx-page-hero compact" style={{ backgroundImage: "linear-gradient(135deg, rgba(23,48,31,0.78), rgba(36,64,47,0.85)), url(/videos/flight.jpg)", backgroundSize: "cover", backgroundPosition: "center" }}>
                {/* <AmbientScene> (self-closing) element: UI ka ek hissa */}
                <AmbientScene />
                {/* <div> element: UI ka ek hissa, class "vx-container" */}
                <div className="vx-container">
                    {/* <span> element: UI ka ek hissa, class "vx-eyebrow light" */}
                    <span className="vx-eyebrow light">
                        LIVE TRAVEL
                        SEARCH
                    {/* </span>: ye element yahan band hota hai */}
                    </span>
                    {/* <ExpressiveText> (self-closing) element: UI ka ek hissa */}
                    <ExpressiveText
                        // props as = "h1" dete hain
                        as="h1"
                        // props text = "Search the whole journey." dete hain
                        text="Search the whole journey."
                        // props size = 84 dete hain
                        size={84}
                    // tag ka end: <ExpressiveText> ke props yahan khatam
                    />
                    {/* <p> element: UI ka ek hissa */}
                    <p>
                        Flights, stays,
                        places,
                        directions and
                        local
                        information,
                        powered by live
                        Google travel
                        data.
                    {/* </p>: ye element yahan band hota hai */}
                    </p>
                {/* </div>: ye element yahan band hota hai */}
                </div>
            {/* </section>: ye element yahan band hota hai */}
            </section>
            {/* <div> element: UI ka ek hissa, class "vx-container" */}
            <div className="vx-container">
                {/* <div> element: UI ka ek hissa, class "vx-tabs" */}
                <div
                    // className: is element par CSS class lagate hain ("vx-tabs")
                    className="vx-tabs"
                    // props role = "tablist" dete hain
                    role="tablist"
                // tag ka end: <div> ke props yahan khatam
                >
                    {/* .map: list ke har item ke liye ye UI banta hai */}
                    {tabs.map(
                        // argument: ([ key, label, Icon, ]) => ( <button ...
                        ([
                            // key (upar ke call / list ka hissa)
                            key,
                            // label (upar ke call / list ka hissa)
                            label,
                            // Icon (upar ke call / list ka hissa)
                            Icon,
                        // list (array) ka end
                        ]) => (
                            // <button> element: UI ka ek hissa
                            <button
                                // key: list ke har item ki alag pehchaan
                                key={
                                    // key (upar ke call / list ka hissa)
                                    key
                                // JSX ke andar wale JS expression ka end
                                }
                                // props role = "tab" dete hain
                                role="tab"
                                // props aria-selected = tab === key dete hain
                                aria-selected={
                                    // tab (upar ke call / list ka hissa)
                                    tab ===
                                    // key (upar ke call / list ka hissa)
                                    key
                                // JSX ke andar wale JS expression ka end
                                }
                                // className: is element par CSS class lagate hain (tab === key ? "active" : "")
                                className={
                                    // tab (upar ke call / list ka hissa)
                                    tab ===
                                    // key (upar ke call / list ka hissa)
                                    key
                                        // ternary: shart sach ho to ye value / UI
                                        ? "active"
                                        // ternary: shart galat ho to ye value / UI
                                        : ""
                                // JSX ke andar wale JS expression ka end
                                }
                                // prop onClick: ye event hone par ye function chalta hai
                                onClick={() =>
                                    // setTab (upar ke call / list ka hissa)
                                    setTab(
                                        // argument: key
                                        key,
                                    // call ka end: setTab(...) ke arguments yahan khatam
                                    )
                                // JSX ke andar wale JS expression ka end
                                }
                            // tag ka end: <button> ke props yahan khatam
                            >
                                {/* <Icon> (self-closing) element: UI ka ek hissa */}
                                <Icon
                                    // props size = 15 dete hain
                                    size={
                                        // value: 15
                                        15
                                    // JSX ke andar wale JS expression ka end
                                    }
                                // tag ka end: <Icon> ke props yahan khatam
                                />
                                {/* JSX me value dikhate hain: label */}
                                {label}
                            {/* </button>: ye element yahan band hota hai */}
                            </button>
                        // function ka end
                        ),
                    // call ka end: tabs.map(...) ke arguments yahan khatam
                    )}
                {/* </div>: ye element yahan band hota hai */}
                </div>
                {/* <div> element: UI ka ek hissa, class "vx-panel" */}
                <div
                    // className: is element par CSS class lagate hain ("vx-panel")
                    className="vx-panel"
                    // key: list ke har item ki alag pehchaan
                    key={tab}
                // tag ka end: <div> ke props yahan khatam
                >
                    {/* ternary: tab === "flights" ke hisaab se alag UI dikhta hai */}
                    {tab ===
                    // value: "flights"
                    "flights" ? (
                        // <FlightsPanel> (self-closing) element: UI ka ek hissa
                        <FlightsPanel
                            // props initial = forTab dete hain
                            initial={
                                // forTab (upar ke call / list ka hissa)
                                forTab
                            // JSX ke andar wale JS expression ka end
                            }
                        // tag ka end: <FlightsPanel> ke props yahan khatam
                        />
                    // JSX ke andar wale JS expression ka end
                    ) : null}
                    {/* ternary: tab === "deals" ke hisaab se alag UI dikhta hai */}
                    {tab === "deals" ? (
                        // <DealsPanel> (self-closing) element: UI ka ek hissa
                        <DealsPanel />
                    // JSX ke andar wale JS expression ka end
                    ) : null}
                    {/* ternary: tab === "hotels" ke hisaab se alag UI dikhta hai */}
                    {tab ===
                    // value: "hotels"
                    "hotels" ? (
                        // <HotelsPanel> (self-closing) element: UI ka ek hissa
                        <HotelsPanel
                            // props initial = forTab dete hain
                            initial={
                                // forTab (upar ke call / list ka hissa)
                                forTab
                            // JSX ke andar wale JS expression ka end
                            }
                        // tag ka end: <HotelsPanel> ke props yahan khatam
                        />
                    // JSX ke andar wale JS expression ka end
                    ) : null}
                    {/* ternary: tab === "restaurants" ke hisaab se alag UI dikhta hai */}
                    {tab ===
                    // value: "restaurants"
                    "restaurants" ? (
                        // <PlacesPanel> (self-closing) element: UI ka ek hissa
                        <PlacesPanel
                            // props kind = "restaurants" dete hain
                            kind="restaurants"
                            // props label = "restaurants" dete hain
                            label="restaurants"
                            // props initial = forTab dete hain
                            initial={
                                // forTab (upar ke call / list ka hissa)
                                forTab
                            // JSX ke andar wale JS expression ka end
                            }
                        // tag ka end: <PlacesPanel> ke props yahan khatam
                        />
                    // JSX ke andar wale JS expression ka end
                    ) : null}
                    {/* ternary: tab === "attractions" ke hisaab se alag UI dikhta hai */}
                    {tab ===
                    // value: "attractions"
                    "attractions" ? (
                        // <PlacesPanel> (self-closing) element: UI ka ek hissa
                        <PlacesPanel
                            // props kind = "attractions" dete hain
                            kind="attractions"
                            // props label = "places" dete hain
                            label="places"
                            // props initial = forTab dete hain
                            initial={
                                // forTab (upar ke call / list ka hissa)
                                forTab
                            // JSX ke andar wale JS expression ka end
                            }
                        // tag ka end: <PlacesPanel> ke props yahan khatam
                        />
                    // JSX ke andar wale JS expression ka end
                    ) : null}
                    {/* ternary: tab === "nearby" ke hisaab se alag UI dikhta hai */}
                    {tab ===
                    // value: "nearby"
                    "nearby" ? (
                        // <PlacesPanel> (self-closing) element: UI ka ek hissa
                        <PlacesPanel
                            // props kind = "hotels" dete hain
                            kind="hotels"
                            // props label = "hotels" dete hain
                            label="hotels"
                            // props initial = forTab dete hain
                            initial={
                                // forTab (upar ke call / list ka hissa)
                                forTab
                            // JSX ke andar wale JS expression ka end
                            }
                        // tag ka end: <PlacesPanel> ke props yahan khatam
                        />
                    // JSX ke andar wale JS expression ka end
                    ) : null}
                    {/* ternary: tab === "directions" ke hisaab se alag UI dikhta hai */}
                    {tab ===
                    // value: "directions"
                    "directions" ? (
                        // <DirectionsPanel> (self-closing) element: UI ka ek hissa
                        <DirectionsPanel />
                    // JSX ke andar wale JS expression ka end
                    ) : null}
                    {/* ternary: tab === "images" ke hisaab se alag UI dikhta hai */}
                    {tab ===
                    // value: "images"
                    "images" ? (
                        // <ImagesPanel> (self-closing) element: UI ka ek hissa
                        <ImagesPanel
                            // props initial = forTab dete hain
                            initial={
                                // forTab (upar ke call / list ka hissa)
                                forTab
                            // JSX ke andar wale JS expression ka end
                            }
                        // tag ka end: <ImagesPanel> ke props yahan khatam
                        />
                    // JSX ke andar wale JS expression ka end
                    ) : null}
                    {/* ternary: tab === "lens" ke hisaab se alag UI dikhta hai */}
                    {tab === "lens" ? (
                        // <LensPanel> (self-closing) element: UI ka ek hissa
                        <LensPanel />
                    // JSX ke andar wale JS expression ka end
                    ) : null}
                    {/* ternary: tab === "info" ke hisaab se alag UI dikhta hai */}
                    {tab === "info" ? (
                        // <InfoPanel> (self-closing) element: UI ka ek hissa
                        <InfoPanel
                            // props initial = forTab dete hain
                            initial={
                                // forTab (upar ke call / list ka hissa)
                                forTab
                            // JSX ke andar wale JS expression ka end
                            }
                        // tag ka end: <InfoPanel> ke props yahan khatam
                        />
                    // JSX ke andar wale JS expression ka end
                    ) : null}
                    {/* ternary: tab === "events" ke hisaab se alag UI dikhta hai */}
                    {tab ===
                    // value: "events"
                    "events" ? (
                        // <EventsPanel> (self-closing) element: UI ka ek hissa
                        <EventsPanel
                            // props initial = forTab dete hain
                            initial={
                                // forTab (upar ke call / list ka hissa)
                                forTab
                            // JSX ke andar wale JS expression ka end
                            }
                        // tag ka end: <EventsPanel> ke props yahan khatam
                        />
                    // JSX ke andar wale JS expression ka end
                    ) : null}
                {/* </div>: ye element yahan band hota hai */}
                </div>
            {/* </div>: ye element yahan band hota hai */}
            </div>
        {/* </div>: ye element yahan band hota hai */}
        </div>
    // return ke UI / value ka end
    );
// function ka end (yahan function band hota hai)
}
