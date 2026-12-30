"use client";
// File: frontend/components/vx/DestinationModal.js
// Kaam: React component DestinationModal: screen ka ek hissa dikhata hai.
// Kahan call hoti hai: frontend/app/destinations/page.js
// Export: export default DestinationModal.

// import: useEffect, useState ko package "react" se laate hain
import {
    // useEffect (upar ke call / list ka hissa)
    useEffect,
    // useState (upar ke call / list ka hissa)
    useState,
// ye bracket upar ke block / call ko band karta hai
} from "react";
// import: NavLink ko project ki file "../NavLink" se laate hain
import NavLink from "../NavLink";
// import: X, Plane, Hotel, Sparkles, CalendarDays ko package "lucide-react" se laate hain
import {
    // X (upar ke call / list ka hissa)
    X,
    // Plane (upar ke call / list ka hissa)
    Plane,
    // Hotel (upar ke call / list ka hissa)
    Hotel,
    // Sparkles (upar ke call / list ka hissa)
    Sparkles,
    // CalendarDays (upar ke call / list ka hissa)
    CalendarDays,
// ye bracket upar ke block / call ko band karta hai
} from "lucide-react";
// import: DestinationImage ko project ki file "./DestinationImage" se laate hain
import DestinationImage from "./DestinationImage";
// import: Loading, ErrorNotice, Empty, useSerp ko project ki file "./ui" se laate hain
import {
    // Loading (upar ke call / list ka hissa)
    Loading,
    // ErrorNotice (upar ke call / list ka hissa)
    ErrorNotice,
    // Empty (upar ke call / list ka hissa)
    Empty,
    // useSerp (upar ke call / list ka hissa)
    useSerp,
// ye bracket upar ke block / call ko band karta hai
} from "./ui";
// import: PlaceCards, EventCards, ImageGrid, InfoCard ko project ki file "./Results" se laate hain
import {
    // PlaceCards (upar ke call / list ka hissa)
    PlaceCards,
    // EventCards (upar ke call / list ka hissa)
    EventCards,
    // ImageGrid (upar ke call / list ka hissa)
    ImageGrid,
    // InfoCard (upar ke call / list ka hissa)
    InfoCard,
// ye bracket upar ke block / call ko band karta hai
} from "./Results";

// tabs naam ki list (array) banate hain
const tabs = [
    // list ka item: ["overview", "Overview"]
    ["overview", "Overview"],
    // list ka item: ["photos", "Photos"]
    ["photos", "Photos"],
    // list ka item: ["todo", "Things to do"]
    ["todo", "Things to do"],
    // list ka item: ["eat", "Eat"]
    ["eat", "Eat"],
    // list ka item: ["stay", "Stay"]
    ["stay", "Stay"],
    // list ka item: ["events", "Events"]
    ["events", "Events"],
// list (array) ka end
];

// Kahan call hota hai: TabContent: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// Har tab pehli baar khulne par hi data laata hai (SerpApi credits bachte hain).
function TabContent({ dest, tab }) {
    // useSerp: custom hook se data/function milta hai
    const {
        // data ko object se nikal kar variable banate hain
        data,
        // loading ko object se nikal kar variable banate hain
        loading,
        // error ko object se nikal kar variable banate hain
        error,
        // run ko object se nikal kar variable banate hain
        run,
    // object ka end
    } = useSerp();
    // place naam ka variable banate hain: dest.name + ", " + dest.country
    const place =
        // dest (upar ke call / list ka hissa)
        dest.name + ", " + dest.country;

    // useEffect: component dikhne par (ya dependency badalne par) ye code chalta hai
    useEffect(() => {
        // if: agar tab === "overview" to neeche ka kaam hota hai
        if (tab === "overview")
            // run ko call karte hain
            run("info", {
                // q = dest.name + " " + dest.country + " tr...
                q:
                    // dest (upar ke call / list ka hissa)
                    dest.name +
                    // value: " "
                    " " +
                    // dest (upar ke call / list ka hissa)
                    dest.country +
                    // value: " travel"
                    " travel",
            // object ka end
            });
        // if: agar tab === "photos" to neeche ka kaam hota hai
        if (tab === "photos")
            // run ko call karte hain
            run("images", {
                // q = place + " travel"
                q: place + " travel",
                // limit = 12
                limit: 12,
            // object ka end
            });
        // if: agar tab === "todo" to neeche ka kaam hota hai
        if (tab === "todo")
            // run ko call karte hain
            run("places", {
                // kind = "attractions"
                kind: "attractions",
                // city = place
                city: place,
            // object ka end
            });
        // if: agar tab === "eat" to neeche ka kaam hota hai
        if (tab === "eat")
            // run ko call karte hain
            run("places", {
                // kind = "restaurants"
                kind: "restaurants",
                // city = place
                city: place,
            // object ka end
            });
        // if: agar tab === "stay" to neeche ka kaam hota hai
        if (tab === "stay")
            // run ko call karte hain
            run("places", {
                // kind = "hotels"
                kind: "hotels",
                // city = place
                city: place,
            // object ka end
            });
        // if: agar tab === "events" to neeche ka kaam hota hai
        if (tab === "events")
            // run ko call karte hain
            run("events", {
                // city = dest.name
                city: dest.name,
            // object ka end
            });
    // function ka end (yahan function band hota hai)
    }, [tab, dest.slug]);

    // if: agar loading to neeche ka kaam hota hai
    if (loading)
        // return: screen par ye UI (JSX) dikhate hain
        return (
            // <Loading> (self-closing) element: UI ka ek hissa
            <Loading text="Loading from Google…" />
        // return ke UI / value ka end
        );
    // if: agar error to neeche ka kaam hota hai
    if (error)
        // return: screen par ye UI (JSX) dikhate hain
        return (
            // <ErrorNotice> (self-closing) element: UI ka ek hissa
            <ErrorNotice
                // props error = error dete hain
                error={error}
            // tag ka end: <ErrorNotice> ke props yahan khatam
            />
        // return ke UI / value ka end
        );
    // if: agar !data to neeche ka kaam hota hai
    if (!data) return null;

    // if: agar tab === "overview" to neeche ka kaam hota hai
    if (tab === "overview") {
        // if: agar !data.knowledge && !data.results.length to neeche ka kaam hota hai
        if (
            // !data.knowledge &&
            !data.knowledge &&
            // !data.results.length
            !data.results.length
        // if ka end
        )
            // return: screen par ye UI (JSX) dikhate hain
            return <Empty />;
        // return: screen par ye UI (JSX) dikhate hain
        return <InfoCard data={data} />;
    // if block ka end
    }
    // if: agar tab === "photos" to neeche ka kaam hota hai
    if (tab === "photos")
        // return: data.images.length ? ( <ImageGrid images={data.... wapas bhejte hain
        return data.images.length ? (
            // <ImageGrid> (self-closing) element: UI ka ek hissa
            <ImageGrid
                // props images = data.images dete hain
                images={data.images}
            // tag ka end: <ImageGrid> ke props yahan khatam
            />
        // return ke UI / value ka end
        ) : (
            // <Empty> (self-closing) element: UI ka ek hissa
            <Empty />
        // ye bracket upar ke block / call ko band karta hai
        );
    // if: agar tab === "events" to neeche ka kaam hota hai
    if (tab === "events")
        // return: data.events.length ? ( <EventCards events={data... wapas bhejte hain
        return data.events.length ? (
            // <EventCards> (self-closing) element: UI ka ek hissa
            <EventCards
                // props events = data.events dete hain
                events={data.events}
            // tag ka end: <EventCards> ke props yahan khatam
            />
        // return ke UI / value ka end
        ) : (
            // <Empty> (self-closing) element: UI ka ek hissa
            <Empty text="No upcoming events found for this city." />
        // ye bracket upar ke block / call ko band karta hai
        );
    // return: data.places.length ? ( <PlaceCards places={data... wapas bhejte hain
    return data.places.length ? (
        // <PlaceCards> (self-closing) element: UI ka ek hissa
        <PlaceCards
            // props places = data.places dete hain
            places={data.places}
        // tag ka end: <PlaceCards> ke props yahan khatam
        />
    // return ke UI / value ka end
    ) : (
        // <Empty> (self-closing) element: UI ka ek hissa
        <Empty />
    // ye bracket upar ke block / call ko band karta hai
    );
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: DestinationModal: dusri files me call hota hai -> frontend/app/destinations/page.js; export hota hai aur frontend/app/destinations/page.js me import / require hota hai
// export default: dusri files isse import kar sakti hain
export default function DestinationModal({
    // dest ko object se nikal kar variable banate hain
    dest,
    // onClose ko object se nikal kar variable banate hain
    onClose,
// object ka end
}) {
    // useState: tab, setTab (state value aur use badalne wala function)
    const [tab, setTab] =
        // useState (upar ke call / list ka hissa)
        useState("overview");

    // useEffect: component dikhne par (ya dependency badalne par) ye code chalta hai
    useEffect(() => {
        // Function onKey(event): ye kaam karta hai
        function onKey(event) {
            // if: agar event.key === "Escape" to neeche ka kaam hota hai
            if (event.key === "Escape")
                // onClose ko call karte hain
                onClose();
        // function ka end (yahan function band hota hai)
        }
        // document.addEventListener ko call karte hain
        document.addEventListener(
            // argument: "keydown"
            "keydown",
            // argument: onKey
            onKey,
        // call ka end: document.addEventListener(...) ke arguments yahan khatam
        );
        // previous naam ka variable banate hain: document.body.style .overflow
        const previous =
            // document (upar ke call / list ka hissa)
            document.body.style
                // chain: pichle result par .overflow call karte hain
                .overflow;
        // document.body.style.overflow me nayi value rakhte hain
        document.body.style.overflow =
            // value: "hidden"
            "hidden";
        // return: () => { document.removeEventListener( "keydown"... wapas bhejte hain
        return () => {
            // document.removeEventListener ko call karte hain
            document.removeEventListener(
                // argument: "keydown"
                "keydown",
                // argument: onKey
                onKey,
            // call ka end: document.removeEventListener(...) ke arguments yahan khatam
            );
            // document.body.style.overflow me nayi value rakhte hain
            document.body.style.overflow =
                // previous (upar ke call / list ka hissa)
                previous;
        // function ka end (yahan function band hota hai)
        };
    // function ka end (yahan function band hota hai)
    }, []);

    // return: screen par ye UI (JSX) dikhate hain
    return (
        // <div> element: UI ka ek hissa, class "vx-modal-backdrop"
        <div
            // className: is element par CSS class lagate hain ("vx-modal-backdrop")
            className="vx-modal-backdrop"
            // prop onClick: ye event hone par ye function chalta hai
            onClick={onClose}
        // tag ka end: <div> ke props yahan khatam
        >
            {/* <div> element: UI ka ek hissa, class "vx-modal" */}
            <div
                // className: is element par CSS class lagate hain ("vx-modal")
                className="vx-modal"
                // props role = "dialog" dete hain
                role="dialog"
                // props aria-modal = "true" dete hain
                aria-modal="true"
                // props aria-label = dest.name dete hain
                aria-label={dest.name}
                // prop onClick: ye event hone par ye function chalta hai
                onClick={(event) =>
                    // event (upar ke call / list ka hissa)
                    event.stopPropagation()
                // JSX ke andar wale JS expression ka end
                }
            // tag ka end: <div> ke props yahan khatam
            >
                {/* <button> element: UI ka ek hissa, class "vx-modal-close" */}
                <button
                    // className: is element par CSS class lagate hain ("vx-modal-close")
                    className="vx-modal-close"
                    // prop onClick: ye event hone par ye function chalta hai
                    onClick={onClose}
                    // props aria-label = "Close" dete hain
                    aria-label="Close"
                // tag ka end: <button> ke props yahan khatam
                >
                    {/* <X> (self-closing) element: UI ka ek hissa */}
                    <X size={18} />
                {/* </button>: ye element yahan band hota hai */}
                </button>
                {/* <div> element: UI ka ek hissa, class "vx-modal-hero" */}
                <div className="vx-modal-hero">
                    {/* <DestinationImage> (self-closing) element: UI ka ek hissa, class "vx-modal-img" */}
                    <DestinationImage
                        // props dest = dest dete hain
                        dest={dest}
                        // className: is element par CSS class lagate hain ("vx-modal-img")
                        className="vx-modal-img"
                    // tag ka end: <DestinationImage> ke props yahan khatam
                    />
                    {/* <span> (self-closing) element: UI ka ek hissa, class "vx-dest-shade" */}
                    <span className="vx-dest-shade" />
                    {/* <div> element: UI ka ek hissa, class "vx-modal-title" */}
                    <div className="vx-modal-title">
                        {/* <small> element: UI ka ek hissa */}
                        <small>
                            {/* JSX me value dikhate hain: dest.country */}
                            {
                                // dest (upar ke call / list ka hissa)
                                dest.country
                            // JSX ke andar wale JS expression ka end
                            }{" "}
                            ·{" "}
                            {/* JSX me value dikhate hain: dest.region */}
                            {
                                // dest (upar ke call / list ka hissa)
                                dest.region
                            // JSX ke andar wale JS expression ka end
                            }
                        {/* </small>: ye element yahan band hota hai */}
                        </small>
                        {/* <h2> element: UI ka ek hissa */}
                        <h2>
                            {/* JSX me value dikhate hain: dest.name */}
                            {dest.name}
                        {/* </h2>: ye element yahan band hota hai */}
                        </h2>
                        {/* <p> element: UI ka ek hissa */}
                        <p>
                            {/* JSX me value dikhate hain: dest.blurb */}
                            {dest.blurb}
                        {/* </p>: ye element yahan band hota hai */}
                        </p>
                    {/* </div>: ye element yahan band hota hai */}
                    </div>
                {/* </div>: ye element yahan band hota hai */}
                </div>
                {/* <div> element: UI ka ek hissa, class "vx-modal-facts" */}
                <div className="vx-modal-facts">
                    {/* <div> element: UI ka ek hissa */}
                    <div>
                        {/* <CalendarDays> (self-closing) element: UI ka ek hissa */}
                        <CalendarDays
                            // props size = 15 dete hain
                            size={15}
                        // tag ka end: <CalendarDays> ke props yahan khatam
                        />
                        {/* <span> element: UI ka ek hissa */}
                        <span>
                            Best time
                        {/* </span>: ye element yahan band hota hai */}
                        </span>
                        {/* <b> element: UI ka ek hissa */}
                        <b>
                            {/* JSX me value dikhate hain: dest.bestTime */}
                            {
                                // dest (upar ke call / list ka hissa)
                                dest.bestTime
                            // JSX ke andar wale JS expression ka end
                            }
                        {/* </b>: ye element yahan band hota hai */}
                        </b>
                    {/* </div>: ye element yahan band hota hai */}
                    </div>
                    {/* <div> element: UI ka ek hissa */}
                    <div>
                        {/* <Sparkles> (self-closing) element: UI ka ek hissa */}
                        <Sparkles
                            // props size = 15 dete hain
                            size={15}
                        // tag ka end: <Sparkles> ke props yahan khatam
                        />
                        {/* <span> element: UI ka ek hissa */}
                        <span>
                            Ideal for
                        {/* </span>: ye element yahan band hota hai */}
                        </span>
                        {/* <b> element: UI ka ek hissa */}
                        <b>
                            {/* JSX me value dikhate hain: dest.categories.join( ", ", ) */}
                            {dest.categories.join(
                                // argument: ", "
                                ", ",
                            // call ka end: dest.categories.join(...) ke arguments yahan khatam
                            )}
                        {/* </b>: ye element yahan band hota hai */}
                        </b>
                    {/* </div>: ye element yahan band hota hai */}
                    </div>
                    {/* <div> element: UI ka ek hissa, class "vx-modal-cta" */}
                    <div className="vx-modal-cta">
                        {/* <NavLink> element: UI ka ek hissa, class "vx-btn gold small" */}
                        <NavLink
                            // href: link ka address ("/live-search?tab=flights&to=" +...)
                            href={
                                // value: "/live-search?tab=flights&to="
                                "/live-search?tab=flights&to=" +
                                // dest (upar ke call / list ka hissa)
                                dest.iata
                            // JSX ke andar wale JS expression ka end
                            }
                            // className: is element par CSS class lagate hain ("vx-btn gold small")
                            className="vx-btn gold small"
                        // tag ka end: <NavLink> ke props yahan khatam
                        >
                            {/* <Plane> (self-closing) element: UI ka ek hissa */}
                            <Plane
                                // props size = 14 dete hain
                                size={
                                    // value: 14
                                    14
                                // JSX ke andar wale JS expression ka end
                                }
                            // tag ka end: <Plane> ke props yahan khatam
                            />{" "}
                            Flights
                        {/* </NavLink>: ye element yahan band hota hai */}
                        </NavLink>
                        {/* <NavLink> element: UI ka ek hissa, class "vx-btn outline small" */}
                        <NavLink
                            // href: link ka address ("/live-search?tab=hotels&q=" + e...)
                            href={
                                // value: "/live-search?tab=hotels&q="
                                "/live-search?tab=hotels&q=" +
                                // encodeURIComponent (upar ke call / list ka hissa)
                                encodeURIComponent(
                                    // dest (upar ke call / list ka hissa)
                                    dest.name,
                                // call ka end: encodeURIComponent(...) ke arguments yahan khatam
                                )
                            // JSX ke andar wale JS expression ka end
                            }
                            // className: is element par CSS class lagate hain ("vx-btn outline small")
                            className="vx-btn outline small"
                        // tag ka end: <NavLink> ke props yahan khatam
                        >
                            {/* <Hotel> (self-closing) element: UI ka ek hissa */}
                            <Hotel
                                // props size = 14 dete hain
                                size={
                                    // value: 14
                                    14
                                // JSX ke andar wale JS expression ka end
                                }
                            // tag ka end: <Hotel> ke props yahan khatam
                            />{" "}
                            Hotels
                        {/* </NavLink>: ye element yahan band hota hai */}
                        </NavLink>
                        {/* <NavLink> element: UI ka ek hissa, class "vx-btn outline small" */}
                        <NavLink
                            // href: link ka address ("/destinations/" + dest.slug)
                            href={
                                // value: "/destinations/"
                                "/destinations/" +
                                // dest (upar ke call / list ka hissa)
                                dest.slug
                            // JSX ke andar wale JS expression ka end
                            }
                            // className: is element par CSS class lagate hain ("vx-btn outline small")
                            className="vx-btn outline small"
                        // tag ka end: <NavLink> ke props yahan khatam
                        >
                            Distance map
                            and nearby
                            places
                        {/* </NavLink>: ye element yahan band hota hai */}
                        </NavLink>
                        {/* <NavLink> element: UI ka ek hissa, class "vx-btn outline small" */}
                        <NavLink
                            // href: link ka address ("/planner")
                            href="/planner"
                            // className: is element par CSS class lagate hain ("vx-btn outline small")
                            className="vx-btn outline small"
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
                            Plan with AI
                        {/* </NavLink>: ye element yahan band hota hai */}
                        </NavLink>
                    {/* </div>: ye element yahan band hota hai */}
                    </div>
                {/* </div>: ye element yahan band hota hai */}
                </div>
                {/* <div> element: UI ka ek hissa, class "vx-modal-tabs" */}
                <div
                    // className: is element par CSS class lagate hain ("vx-modal-tabs")
                    className="vx-modal-tabs"
                    // props role = "tablist" dete hain
                    role="tablist"
                // tag ka end: <div> ke props yahan khatam
                >
                    {/* .map: list ke har item ke liye ye UI banta hai */}
                    {tabs.map(
                        // argument: ([ key, label, ]) => ( <button key={ ...
                        ([
                            // key (upar ke call / list ka hissa)
                            key,
                            // label (upar ke call / list ka hissa)
                            label,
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
                {/* <div> element: UI ka ek hissa, class "vx-modal-body" */}
                <div className="vx-modal-body">
                    {/* <TabContent> (self-closing) element: UI ka ek hissa */}
                    <TabContent
                        // props dest = dest dete hain
                        dest={dest}
                        // props tab = tab dete hain
                        tab={tab}
                        // key: list ke har item ki alag pehchaan
                        key={tab}
                    // tag ka end: <TabContent> ke props yahan khatam
                    />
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
