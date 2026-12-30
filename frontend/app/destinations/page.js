"use client";
// File: frontend/app/destinations/page.js
// Kaam: Next.js page: browser me /destinations URL kholne par ye page dikhta hai.
// Kahan call hoti hai: Next.js App Router isse /destinations URL par khud load karta hai (koi file isse import nahi karti).
// Export: export default DestinationsPage.

// import: useEffect, useMemo, useState ko package "react" se laate hain
import {
    // useEffect (upar ke call / list ka hissa)
    useEffect,
    // useMemo (upar ke call / list ka hissa)
    useMemo,
    // useState (upar ke call / list ka hissa)
    useState,
// ye bracket upar ke block / call ko band karta hai
} from "react";
// import: AmbientScene ko project ki file "../../components/motion/AmbientScene" se laate hain
import AmbientScene from "../../components/motion/AmbientScene";
// import: ExpressiveText ko project ki file "../../components/motion/ExpressiveText" se laate hain
import ExpressiveText from "../../components/motion/ExpressiveText";

// import: Search, MapPin, CalendarDays ko package "lucide-react" se laate hain
import {
    // Search (upar ke call / list ka hissa)
    Search,
    // MapPin (upar ke call / list ka hissa)
    MapPin,
    // CalendarDays (upar ke call / list ka hissa)
    CalendarDays,
// ye bracket upar ke block / call ko band karta hai
} from "lucide-react";
// import: DestinationImage ko project ki file "../../components/vx/DestinationImage" se laate hain
import DestinationImage from "../../components/vx/DestinationImage";
// import: DestinationModal ko project ki file "../../components/vx/DestinationModal" se laate hain
import DestinationModal from "../../components/vx/DestinationModal";
// import: baseDestinations, destinationCategories ko project ki file "../../data/destinations" se laate hain
import {
    // destinations (upar ke call / list ka hissa)
    destinations as baseDestinations,
    // destinationCategories (upar ke call / list ka hissa)
    destinationCategories,
// ye bracket upar ke block / call ko band karta hai
} from "../../data/destinations";
// import: fetchAdminPlaces ko project ki file "../../lib/places" se laate hain
import { fetchAdminPlaces } from "../../lib/places";
// import: side effect ko project ki file "../../components/vx/vx.css" se laate hain
import "../../components/vx/vx.css";

// regions naam ki list (array) banate hain
const regions = [
    // list ka item: "All regions"
    "All regions",
    // list ka item: "India"
    "India",
    // list ka item: "Asia"
    "Asia",
    // list ka item: "Europe"
    "Europe",
    // list ka item: "Middle East"
    "Middle East",
// list (array) ka end
];

// Kahan call hota hai: DestinationsPage: sirf isi file ke andar call hota hai; export hota hai
// export default: dusri files isse import kar sakti hain
export default function DestinationsPage() {
    // useState: query, setQuery (state value aur use badalne wala function)
    const [query, setQuery] =
        // useState (upar ke call / list ka hissa)
        useState("");
    // useState: category, setCategory (state value aur use badalne wala function)
    const [category, setCategory] =
        // useState (upar ke call / list ka hissa)
        useState("All");
    // useState: region, setRegion (state value aur use badalne wala function)
    const [region, setRegion] =
        // useState (upar ke call / list ka hissa)
        useState("All regions");
    // useState: open, setOpen (state value aur use badalne wala function)
    const [open, setOpen] =
        // useState (upar ke call / list ka hissa)
        useState(null);
    // useState: extra, setExtra (state value aur use badalne wala function)
    const [extra, setExtra] = useState(
        // argument: []
        [],
    // call ka end: useState(...) ke arguments yahan khatam
    );
    // useMemo: custom hook se data/function milta hai
    const destinations = useMemo(() => {
        // known naam ka variable banate hain: baseDestinations.map( (d) => d.slug, )
        const known =
            // baseDestinations (upar ke call / list ka hissa)
            baseDestinations.map(
                // argument: (d) => d.slug
                (d) => d.slug,
            // call ka end: baseDestinations.map(...) ke arguments yahan khatam
            );
        // return: baseDestinations.concat( extra.filter( (d) => !... wapas bhejte hain
        return baseDestinations.concat(
            // extra (upar ke call / list ka hissa)
            extra.filter(
                // argument: (d) => !known.includes( d.slug, )
                (d) =>
                    // !known.includes(
                    !known.includes(
                        // d (upar ke call / list ka hissa)
                        d.slug,
                    // call ka end: known.includes(...) ke arguments yahan khatam
                    ),
            // call ka end: extra.filter(...) ke arguments yahan khatam
            ),
        // call ka end: baseDestinations.concat(...) ke arguments yahan khatam
        );
    // function ka end (yahan function band hota hai)
    }, [extra]);

    // Admin panel se jode gaye naye places
    useEffect(() => {
        // .then: promise ka jawab aane par ye kaam chalta hai
        fetchAdminPlaces().then(
            // argument: setExtra
            setExtra,
        // call ka end: fetchAdminPlaces().then(...) ke arguments yahan khatam
        );
    // function ka end (yahan function band hota hai)
    }, []);

    // /destinations?open=kyoto se seedha modal khulta hai (Home page se link)
    useEffect(() => {
        // try: yahan error aa sakta hai, isliye try me chalate hain
        try {
            // slug naam ka variable banate hain: new URLSearchParams( window.location .search, )...
            const slug =
                // new URLSearchParams(
                new URLSearchParams(
                    // window (upar ke call / list ka hissa)
                    window.location
                        // chain: pichle result par .search call karte hain
                        .search,
                // new object banane ke arguments ka end
                ).get("open");
            // found naam ka variable banate hain: destinations.find( (d) => d.slug === slug, )
            const found =
                // destinations (upar ke call / list ka hissa)
                destinations.find(
                    // argument: (d) => d.slug === slug
                    (d) =>
                        // d (upar ke call / list ka hissa)
                        d.slug === slug,
                // call ka end: destinations.find(...) ke arguments yahan khatam
                );
            // if: agar found to neeche ka kaam hota hai
            if (found) setOpen(found);
        // catch: try me error aaye to yahan aata hai
        } catch (error) {}
    // function ka end (yahan function band hota hai)
    }, []);

    // useMemo: custom hook se data/function milta hai
    const list = useMemo(() => {
        // q naam ka variable banate hain: query .trim() .toLowerCase()
        const q = query
            // chain: pichle result par .trim call karte hain
            .trim()
            // chain: pichle result par .toLowerCase call karte hain
            .toLowerCase();
        // return: destinations.filter( (d) => { if ( category !==... wapas bhejte hain
        return destinations.filter(
            // argument: (d) => { if ( category !== "All" && !...
            (d) => {
                // if: agar category !== "All" && !d.categories.includes( category, ) to neeche ka kaam hota hai
                if (
                    // category (upar ke call / list ka hissa)
                    category !==
                        // value: "All"
                        "All" &&
                    // !d.categories.includes(
                    !d.categories.includes(
                        // argument: category
                        category,
                    // call ka end: d.categories.includes(...) ke arguments yahan khatam
                    )
                // if ka end
                )
                    // return: false wapas bhejte hain
                    return false;
                // if: agar region !== "All regions" && d.region !== region to neeche ka kaam hota hai
                if (
                    // region (upar ke call / list ka hissa)
                    region !==
                        // value: "All regions"
                        "All regions" &&
                    // d (upar ke call / list ka hissa)
                    d.region !== region
                // if ka end
                )
                    // return: false wapas bhejte hain
                    return false;
                // if: agar !q to neeche ka kaam hota hai
                if (!q) return true;
                // return: ( d.name + " " + d.country + " " + d.blurb + " ... wapas bhejte hain
                return (
                    // d (upar ke call / list ka hissa)
                    d.name +
                    // value: " "
                    " " +
                    // d (upar ke call / list ka hissa)
                    d.country +
                    // value: " "
                    " " +
                    // d (upar ke call / list ka hissa)
                    d.blurb +
                    // value: " "
                    " " +
                    // d (upar ke call / list ka hissa)
                    d.categories.join(
                        // argument: " "
                        " ",
                    // call ka end: d.categories.join(...) ke arguments yahan khatam
                    )
                // call ka end: .toLowerCase(...) ke arguments yahan khatam
                )
                    // chain: pichle result par .toLowerCase call karte hain
                    .toLowerCase()
                    // chain: pichle result par .includes call karte hain
                    .includes(q);
            // function ka end (yahan function band hota hai)
            },
        // call ka end: destinations.filter(...) ke arguments yahan khatam
        );
    // function ka end (yahan function band hota hai)
    }, [
        // list ka item: query
        query,
        // list ka item: category
        category,
        // list ka item: region
        region,
        // list ka item: destinations
        destinations,
    // list (array) ka end
    ]);

    // return: screen par ye UI (JSX) dikhate hain
    return (
        // <div> element: UI ka ek hissa, class "vx vx-destinations"
        <div className="vx vx-destinations">
            {/* <section> element: UI ka ek hissa, class "vx-page-hero" */}
            <section className="vx-page-hero">
                {/* <AmbientScene> (self-closing) element: UI ka ek hissa */}
                <AmbientScene />
                {/* <div> element: UI ka ek hissa, class "vx-container" */}
                <div className="vx-container">
                    {/* <span> element: UI ka ek hissa, class "vx-eyebrow light" */}
                    <span className="vx-eyebrow light">
                        DESTINATION
                        COLLECTION
                    {/* </span>: ye element yahan band hota hai */}
                    </span>
                    {/* <ExpressiveText> (self-closing) element: UI ka ek hissa */}
                    <ExpressiveText
                        // props as = "h1" dete hain
                        as="h1"
                        // props lines = [ "Discover the world,", "one place a... dete hain
                        lines={[
                            // list ka item: "Discover the world,"
                            "Discover the world,",
                            // list ka item: "one place at a time."
                            "one place at a time.",
                        // list (array) ka end
                        ]}
                        // props size = 96 dete hain
                        size={96}
                    // tag ka end: <ExpressiveText> ke props yahan khatam
                    />
                    {/* <p> element: UI ka ek hissa */}
                    <p>
                        Browse
                        hand-picked
                        destinations.
                        Open any of them
                        for live photos,
                        things to do,
                        restaurants,
                        stays and
                        events.
                    {/* </p>: ye element yahan band hota hai */}
                    </p>
                    {/* <label> element: UI ka ek hissa, class "vx-hero-search" */}
                    <label className="vx-hero-search">
                        {/* <Search> (self-closing) element: UI ka ek hissa */}
                        <Search
                            // props size = 18 dete hain
                            size={18}
                        // tag ka end: <Search> ke props yahan khatam
                        />
                        {/* <input> (self-closing) element: UI ka ek hissa */}
                        <input
                            // value: input ki value (query)
                            value={
                                // query (upar ke call / list ka hissa)
                                query
                            // JSX ke andar wale JS expression ka end
                            }
                            // prop onChange: ye event hone par ye function chalta hai
                            onChange={(
                                // parameter: e
                                e,
                            // function ka end
                            ) =>
                                // setQuery (upar ke call / list ka hissa)
                                setQuery(
                                    // e (upar ke call / list ka hissa)
                                    e
                                        // chain: pichle result par .target call karte hain
                                        .target
                                        // chain: pichle result par .value call karte hain
                                        .value,
                                // call ka end: setQuery(...) ke arguments yahan khatam
                                )
                            // JSX ke andar wale JS expression ka end
                            }
                            // placeholder: input khali ho to ye text dikhta hai
                            placeholder="Search by place, country or mood…"
                            // props aria-label = "Search destinations" dete hain
                            aria-label="Search destinations"
                        // tag ka end: <input> ke props yahan khatam
                        />
                    {/* </label>: ye element yahan band hota hai */}
                    </label>
                {/* </div>: ye element yahan band hota hai */}
                </div>
            {/* </section>: ye element yahan band hota hai */}
            </section>

            {/* <div> element: UI ka ek hissa, class "vx-container" */}
            <div className="vx-container">
                {/* <div> element: UI ka ek hissa, class "vx-toolbar" */}
                <div className="vx-toolbar">
                    {/* <div> element: UI ka ek hissa, class "vx-chips" */}
                    <div
                        // className: is element par CSS class lagate hain ("vx-chips")
                        className="vx-chips"
                        // props role = "group" dete hain
                        role="group"
                        // props aria-label = "Category" dete hain
                        aria-label="Category"
                    // tag ka end: <div> ke props yahan khatam
                    >
                        {/* .map: list ke har item ke liye ye UI banta hai */}
                        {destinationCategories.map(
                            // argument: (item) => ( <button key={ item } clas...
                            (item) => (
                                // <button> element: UI ka ek hissa
                                <button
                                    // key: list ke har item ki alag pehchaan
                                    key={
                                        // item (upar ke call / list ka hissa)
                                        item
                                    // JSX ke andar wale JS expression ka end
                                    }
                                    // className: is element par CSS class lagate hain (category === item ? "active" : "")
                                    className={
                                        // category (upar ke call / list ka hissa)
                                        category ===
                                        // item (upar ke call / list ka hissa)
                                        item
                                            // ternary: shart sach ho to ye value / UI
                                            ? "active"
                                            // ternary: shart galat ho to ye value / UI
                                            : ""
                                    // JSX ke andar wale JS expression ka end
                                    }
                                    // prop onClick: ye event hone par ye function chalta hai
                                    onClick={() =>
                                        // setCategory (upar ke call / list ka hissa)
                                        setCategory(
                                            // argument: item
                                            item,
                                        // call ka end: setCategory(...) ke arguments yahan khatam
                                        )
                                    // JSX ke andar wale JS expression ka end
                                    }
                                // tag ka end: <button> ke props yahan khatam
                                >
                                    {/* JSX me value dikhate hain: item */}
                                    {
                                        // item (upar ke call / list ka hissa)
                                        item
                                    // JSX ke andar wale JS expression ka end
                                    }
                                {/* </button>: ye element yahan band hota hai */}
                                </button>
                            // function ka end
                            ),
                        // call ka end: destinationCategories.map(...) ke arguments yahan khatam
                        )}
                    {/* </div>: ye element yahan band hota hai */}
                    </div>
                    {/* <select> element: UI ka ek hissa */}
                    <select
                        // value: input ki value (region)
                        value={region}
                        // prop onChange: ye event hone par ye function chalta hai
                        onChange={(e) =>
                            // setRegion (upar ke call / list ka hissa)
                            setRegion(
                                // e (upar ke call / list ka hissa)
                                e.target
                                    // chain: pichle result par .value call karte hain
                                    .value,
                            // call ka end: setRegion(...) ke arguments yahan khatam
                            )
                        // JSX ke andar wale JS expression ka end
                        }
                        // props aria-label = "Region" dete hain
                        aria-label="Region"
                    // tag ka end: <select> ke props yahan khatam
                    >
                        {/* .map: list ke har item ke liye ye UI banta hai */}
                        {regions.map(
                            // argument: (item) => ( <option key={ item } > { ...
                            (item) => (
                                // <option> element: UI ka ek hissa
                                <option
                                    // key: list ke har item ki alag pehchaan
                                    key={
                                        // item (upar ke call / list ka hissa)
                                        item
                                    // JSX ke andar wale JS expression ka end
                                    }
                                // tag ka end: <option> ke props yahan khatam
                                >
                                    {/* JSX me value dikhate hain: item */}
                                    {
                                        // item (upar ke call / list ka hissa)
                                        item
                                    // JSX ke andar wale JS expression ka end
                                    }
                                {/* </option>: ye element yahan band hota hai */}
                                </option>
                            // function ka end
                            ),
                        // call ka end: regions.map(...) ke arguments yahan khatam
                        )}
                    {/* </select>: ye element yahan band hota hai */}
                    </select>
                {/* </div>: ye element yahan band hota hai */}
                </div>
                {/* <p> element: UI ka ek hissa, class "vx-count" */}
                <p className="vx-count">
                    {/* JSX me value dikhate hain: list.length */}
                    {list.length}{" "}
                    {/* ternary: list.length === 1 ke hisaab se alag UI dikhta hai */}
                    {list.length === 1
                        // ternary: shart sach ho to ye value / UI
                        ? "destination"
                        // ternary: shart galat ho to ye value / UI
                        : "destinations"}
                {/* </p>: ye element yahan band hota hai */}
                </p>

                {/* ternary: list.length === 0 ke hisaab se alag UI dikhta hai */}
                {list.length === 0 ? (
                    // <div> element: UI ka ek hissa, class "vx-empty"
                    <div className="vx-empty">
                        No destinations
                        match your
                        filters. Try
                        clearing the
                        search.
                    {/* </div>: ye element yahan band hota hai */}
                    </div>
                // JSX ke andar wale JS expression ka end
                ) : (
                    // <div> element: UI ka ek hissa, class "vx-dest-grid"
                    <div className="vx-dest-grid">
                        {/* .map: list ke har item ke liye ye UI banta hai */}
                        {list.map(
                            // argument: (dest) => ( <button key={ dest.slug }...
                            (dest) => (
                                // <button> element: UI ka ek hissa, class "vx-dest-card tall"
                                <button
                                    // key: list ke har item ki alag pehchaan
                                    key={
                                        // dest (upar ke call / list ka hissa)
                                        dest.slug
                                    // JSX ke andar wale JS expression ka end
                                    }
                                    // className: is element par CSS class lagate hain ("vx-dest-card tall")
                                    className="vx-dest-card tall"
                                    // prop onClick: ye event hone par ye function chalta hai
                                    onClick={() =>
                                        // setOpen (upar ke call / list ka hissa)
                                        setOpen(
                                            // argument: dest
                                            dest,
                                        // call ka end: setOpen(...) ke arguments yahan khatam
                                        )
                                    // JSX ke andar wale JS expression ka end
                                    }
                                    // props aria-label = "Open " + dest.name dete hain
                                    aria-label={
                                        // value: "Open "
                                        "Open " +
                                        // dest (upar ke call / list ka hissa)
                                        dest.name
                                    // JSX ke andar wale JS expression ka end
                                    }
                                // tag ka end: <button> ke props yahan khatam
                                >
                                    {/* <DestinationImage> (self-closing) element: UI ka ek hissa, class "vx-dest-img" */}
                                    <DestinationImage
                                        // props dest = dest dete hain
                                        dest={
                                            // dest (upar ke call / list ka hissa)
                                            dest
                                        // JSX ke andar wale JS expression ka end
                                        }
                                        // className: is element par CSS class lagate hain ("vx-dest-img")
                                        className="vx-dest-img"
                                    // tag ka end: <DestinationImage> ke props yahan khatam
                                    />
                                    {/* <span> (self-closing) element: UI ka ek hissa, class "vx-dest-shade" */}
                                    <span className="vx-dest-shade" />
                                    {/* <div> element: UI ka ek hissa, class "vx-dest-info" */}
                                    <div className="vx-dest-info">
                                        {/* <small> element: UI ka ek hissa */}
                                        <small>
                                            {/* JSX me value dikhate hain: dest.categories.join( " · ", ) */}
                                            {dest.categories.join(
                                                // argument: " · "
                                                " · ",
                                            // call ka end: dest.categories.join(...) ke arguments yahan khatam
                                            )}
                                        {/* </small>: ye element yahan band hota hai */}
                                        </small>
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
                                        {/* <p> element: UI ka ek hissa */}
                                        <p>
                                            {/* JSX me value dikhate hain: dest.blurb */}
                                            {
                                                // dest (upar ke call / list ka hissa)
                                                dest.blurb
                                            // JSX ke andar wale JS expression ka end
                                            }
                                        {/* </p>: ye element yahan band hota hai */}
                                        </p>
                                        {/* <div> element: UI ka ek hissa, class "vx-dest-meta" */}
                                        <div className="vx-dest-meta">
                                            {/* <span> element: UI ka ek hissa */}
                                            <span>
                                                {/* <MapPin> (self-closing) element: UI ka ek hissa */}
                                                <MapPin
                                                    // props size = 12 dete hain
                                                    size={
                                                        // value: 12
                                                        12
                                                    // JSX ke andar wale JS expression ka end
                                                    }
                                                // tag ka end: <MapPin> ke props yahan khatam
                                                />{" "}
                                                {/* JSX me value dikhate hain: dest.country */}
                                                {
                                                    // dest (upar ke call / list ka hissa)
                                                    dest.country
                                                // JSX ke andar wale JS expression ka end
                                                }
                                            {/* </span>: ye element yahan band hota hai */}
                                            </span>
                                            {/* <span> element: UI ka ek hissa */}
                                            <span>
                                                {/* <CalendarDays> (self-closing) element: UI ka ek hissa */}
                                                <CalendarDays
                                                    // props size = 12 dete hain
                                                    size={
                                                        // value: 12
                                                        12
                                                    // JSX ke andar wale JS expression ka end
                                                    }
                                                // tag ka end: <CalendarDays> ke props yahan khatam
                                                />{" "}
                                                {/* JSX me value dikhate hain: dest.bestTime */}
                                                {
                                                    // dest (upar ke call / list ka hissa)
                                                    dest.bestTime
                                                // JSX ke andar wale JS expression ka end
                                                }
                                            {/* </span>: ye element yahan band hota hai */}
                                            </span>
                                        {/* </div>: ye element yahan band hota hai */}
                                        </div>
                                    {/* </div>: ye element yahan band hota hai */}
                                    </div>
                                {/* </button>: ye element yahan band hota hai */}
                                </button>
                            // function ka end
                            ),
                        // call ka end: list.map(...) ke arguments yahan khatam
                        )}
                    {/* </div>: ye element yahan band hota hai */}
                    </div>
                // ye bracket upar ke block / call ko band karta hai
                )}
                {/* <p> element: UI ka ek hissa, class "vx-note" */}
                <p className="vx-note">
                    Best-time
                    information is
                    general guidance.
                    Check weather, entry
                    rules and prices
                    with official
                    sources before you
                    travel.
                {/* </p>: ye element yahan band hota hai */}
                </p>
            {/* </div>: ye element yahan band hota hai */}
            </div>

            {/* ternary: open ke hisaab se alag UI dikhta hai */}
            {open ? (
                // <DestinationModal> (self-closing) element: UI ka ek hissa
                <DestinationModal
                    // props dest = open dete hain
                    dest={open}
                    // prop onClose: ye event hone par ye function chalta hai
                    onClose={() =>
                        // setOpen (upar ke call / list ka hissa)
                        setOpen(null)
                    // JSX ke andar wale JS expression ka end
                    }
                // tag ka end: <DestinationModal> ke props yahan khatam
                />
            // JSX ke andar wale JS expression ka end
            ) : null}
        {/* </div>: ye element yahan band hota hai */}
        </div>
    // return ke UI / value ka end
    );
// function ka end (yahan function band hota hai)
}
