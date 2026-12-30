"use client";
// File: frontend/components/PlacesFinder.js
// Kaam: React component PlacesFinder: screen ka ek hissa dikhata hai.
// Kahan call hoti hai: frontend/components/ToolWorkspace.js
// Export: export default PlacesFinder.

// import: useEffect, useState ko package "react" se laate hain
import {
    // useEffect (upar ke call / list ka hissa)
    useEffect,
    // useState (upar ke call / list ka hissa)
    useState,
// ye bracket upar ke block / call ko band karta hai
} from "react";
// import: Search, MapPin, LocateFixed, Star, Navigation ko package "lucide-react" se laate hain
import {
    // Search (upar ke call / list ka hissa)
    Search,
    // MapPin (upar ke call / list ka hissa)
    MapPin,
    // LocateFixed (upar ke call / list ka hissa)
    LocateFixed,
    // Star (upar ke call / list ka hissa)
    Star,
    // Navigation (upar ke call / list ka hissa)
    Navigation,
// ye bracket upar ke block / call ko band karta hai
} from "lucide-react";
// import: Spinner ko project ki file "./Spinner" se laate hain
import Spinner from "./Spinner";
// import: DirectionsPanel ko project ki file "./DirectionsPanel" se laate hain
import DirectionsPanel from "./DirectionsPanel";

// API naam ka variable banate hain: process.env.NEXT_PUBLIC_API_URL || "http://loca...
const API =
    // process (upar ke call / list ka hissa)
    process.env.NEXT_PUBLIC_API_URL ||
    // value: "http://localhost:5000"
    "http://localhost:5000";

// Har page ka apna alag menu aur text
const modes = {
    // food: andar ka object shuru
    food: {
        // heading = "Find food"
        heading: "Find food",
        // placeholder = "City or area, e.g. Jaipur"
        placeholder:
            // value: "City or area, e.g. Jaipur"
            "City or area, e.g. Jaipur",
        // first = "restaurant"
        first: "restaurant",
        // options: list (array) shuru
        options: [
            // list ka item: [ "restaurant", "Restaurants", ]
            [
                // list ka item: "restaurant"
                "restaurant",
                // list ka item: "Restaurants"
                "Restaurants",
            // list (array) ka end
            ],
            // list ka item: ["veg", "Pure vegetarian"]
            ["veg", "Pure vegetarian"],
            // list ka item: ["cafe", "Cafes"]
            ["cafe", "Cafes"],
            // list ka item: [ "fastfood", "Street food and fast f...
            [
                // list ka item: "fastfood"
                "fastfood",
                // list ka item: "Street food and fast food"
                "Street food and fast food",
            // list (array) ka end
            ],
            // list ka item: ["bakery", "Bakeries"]
            ["bakery", "Bakeries"],
            // list ka item: ["sweets", "Sweet shops"]
            ["sweets", "Sweet shops"],
        // list (array) ka end
        ],
        // locateText = "Food near me"
        locateText: "Food near me",
    // object ka end
    },
    // nearby: andar ka object shuru
    nearby: {
        // heading = "Find places around you"
        heading:
            // value: "Find places around you"
            "Find places around you",
        // placeholder = "City or area, e.g. Jaipur"
        placeholder:
            // value: "City or area, e.g. Jaipur"
            "City or area, e.g. Jaipur",
        // first = "tourism"
        first: "tourism",
        // options: list (array) shuru
        options: [
            // list ka item: [ "tourism", "Tourist attractions", ]
            [
                // list ka item: "tourism"
                "tourism",
                // list ka item: "Tourist attractions"
                "Tourist attractions",
            // list (array) ka end
            ],
            // list ka item: [ "historic", "Historic sites", ]
            [
                // list ka item: "historic"
                "historic",
                // list ka item: "Historic sites"
                "Historic sites",
            // list (array) ka end
            ],
            // list ka item: [ "temple", "Temples and places of wo...
            [
                // list ka item: "temple"
                "temple",
                // list ka item: "Temples and places of worship"
                "Temples and places of worship",
            // list (array) ka end
            ],
            // list ka item: [ "park", "Parks and gardens", ]
            [
                // list ka item: "park"
                "park",
                // list ka item: "Parks and gardens"
                "Parks and gardens",
            // list (array) ka end
            ],
            // list ka item: [ "shopping", "Shopping and markets", ]
            [
                // list ka item: "shopping"
                "shopping",
                // list ka item: "Shopping and markets"
                "Shopping and markets",
            // list (array) ka end
            ],
            // list ka item: ["hospital", "Hospitals"]
            ["hospital", "Hospitals"],
            // list ka item: ["pharmacy", "Pharmacies"]
            ["pharmacy", "Pharmacies"],
            // list ka item: ["atm", "ATMs and banks"]
            ["atm", "ATMs and banks"],
            // list ka item: ["petrol", "Petrol pumps"]
            ["petrol", "Petrol pumps"],
            // list ka item: [ "police", "Police stations", ]
            [
                // list ka item: "police"
                "police",
                // list ka item: "Police stations"
                "Police stations",
            // list (array) ka end
            ],
        // list (array) ka end
        ],
        // locateText = "Places near me"
        locateText: "Places near me",
    // object ka end
    },
    // explore: andar ka object shuru
    explore: {
        // heading = "Explore a destination"
        heading:
            // value: "Explore a destination"
            "Explore a destination",
        // placeholder = "Destination, e.g. Udaipur"
        placeholder:
            // value: "Destination, e.g. Udaipur"
            "Destination, e.g. Udaipur",
        // first = "tourism"
        first: "tourism",
        // options: list (array) shuru
        options: [
            // list ka item: [ "tourism", "Top attractions", ]
            [
                // list ka item: "tourism"
                "tourism",
                // list ka item: "Top attractions"
                "Top attractions",
            // list (array) ka end
            ],
            // list ka item: [ "historic", "Forts and monuments", ]
            [
                // list ka item: "historic"
                "historic",
                // list ka item: "Forts and monuments"
                "Forts and monuments",
            // list (array) ka end
            ],
            // list ka item: ["museum", "Museums"]
            ["museum", "Museums"],
            // list ka item: [ "park", "Parks and gardens", ]
            [
                // list ka item: "park"
                "park",
                // list ka item: "Parks and gardens"
                "Parks and gardens",
            // list (array) ka end
            ],
            // list ka item: ["temple", "Temples"]
            ["temple", "Temples"],
        // list (array) ka end
        ],
        // locateText = "Around me"
        locateText: "Around me",
    // object ka end
    },
    // activities: andar ka object shuru
    activities: {
        // heading = "Things to do"
        heading: "Things to do",
        // placeholder = "Destination, e.g. Goa"
        placeholder:
            // value: "Destination, e.g. Goa"
            "Destination, e.g. Goa",
        // first = "tourism"
        first: "tourism",
        // options: list (array) shuru
        options: [
            // list ka item: ["tourism", "Attractions"]
            ["tourism", "Attractions"],
            // list ka item: [ "themepark", "Theme parks, zoos and...
            [
                // list ka item: "themepark"
                "themepark",
                // list ka item: "Theme parks, zoos and aquariums"
                "Theme parks, zoos and aquariums",
            // list (array) ka end
            ],
            // list ka item: [ "adventure", "Adventure and sports", ]
            [
                // list ka item: "adventure"
                "adventure",
                // list ka item: "Adventure and sports"
                "Adventure and sports",
            // list (array) ka end
            ],
            // list ka item: [ "tours", "Sightseeing and tour desk...
            [
                // list ka item: "tours"
                "tours",
                // list ka item: "Sightseeing and tour desks"
                "Sightseeing and tour desks",
            // list (array) ka end
            ],
            // list ka item: ["museum", "Museums"]
            ["museum", "Museums"],
        // list (array) ka end
        ],
        // locateText = "Activities near me"
        locateText:
            // value: "Activities near me"
            "Activities near me",
    // object ka end
    },
// object ka end
};

// Kahan call hota hai: PlacesFinder: dusri files me call hota hai -> frontend/components/ToolWorkspace.js; export hota hai aur frontend/components/ToolWorkspace.js me import / require hota hai
// export default: dusri files isse import kar sakti hain
export default function PlacesFinder(
    // parameter: props
    props,
// function ka end
) {
    // mode naam ka variable banate hain: modes[props.mode] || modes.nearby
    const mode =
        // modes (upar ke call / list ka hissa)
        modes[props.mode] ||
        // modes (upar ke call / list ka hissa)
        modes.nearby;
    // useState: city, setCity (state value aur use badalne wala function)
    const [city, setCity] =
        // useState (upar ke call / list ka hissa)
        useState("Jaipur");
    // useState: category, setCategory (state value aur use badalne wala function)
    const [category, setCategory] =
        // useState (upar ke call / list ka hissa)
        useState(mode.first);
    // useState: busy, setBusy (state value aur use badalne wala function)
    const [busy, setBusy] =
        // useState (upar ke call / list ka hissa)
        useState(false);
    // useState: error, setError (state value aur use badalne wala function)
    const [error, setError] =
        // useState (upar ke call / list ka hissa)
        useState("");
    // useState: result, setResult (state value aur use badalne wala function)
    const [result, setResult] =
        // useState (upar ke call / list ka hissa)
        useState(null);
    // useState: info, setInfo (state value aur use badalne wala function)
    const [info, setInfo] =
        // useState (upar ke call / list ka hissa)
        useState("");
    // Jis jagah ka route neeche khula hai
    const [openIndex, setOpenIndex] =
        // useState (upar ke call / list ka hissa)
        useState(-1);

    // Page badalte hi menu aur purane result saaf
    useEffect(() => {
        // setCategory: Category state ki value badalte hain (screen dobara banti hai)
        setCategory(mode.first);
        // setResult: Result state ki value badalte hain (screen dobara banti hai)
        setResult(null);
        // setError: Error state ki value badalte hain (screen dobara banti hai)
        setError("");
        // setInfo: Info state ki value badalte hain (screen dobara banti hai)
        setInfo("");
    // function ka end (yahan function band hota hai)
    }, [props.mode]);

    // Function load(query, note): async/await use karta hai, isliye jawab aane tak ruk jata hai
    async function load(query, note) {
        // setBusy: Busy state ki value badalte hain (screen dobara banti hai)
        setBusy(true);
        // setError: Error state ki value badalte hain (screen dobara banti hai)
        setError("");
        // setInfo: Info state ki value badalte hain (screen dobara banti hai)
        setInfo(note);
        // setOpenIndex: OpenIndex state ki value badalte hain (screen dobara banti hai)
        setOpenIndex(-1);

        // try: yahan error aa sakta hai, isliye try me chalate hain
        try {
            // fetch: server (API) ko request bhejte hain (async/await: jawab aane tak ruk kar response me rakhte hain)
            const response =
                // await fetch( API + "/api/tools/places... ki value yahan se aati hai
                await fetch(
                    // API (upar ke call / list ka hissa)
                    API +
                        // value: "/api/tools/places?"
                        "/api/tools/places?" +
                        // query (upar ke call / list ka hissa)
                        query,
                // call ka end: fetch(...) ke arguments yahan khatam
                );
            // json: data ko JSON ki tarah bhejte / padhte hain (async/await: jawab aane tak ruk kar data me rakhte hain)
            const data =
                // await response.json() ki value yahan se aati hai
                await response.json();

            // if: agar !response.ok to neeche ka kaam hota hai
            if (!response.ok) {
                // throw: error uthate hain, jo catch me pakda jata hai
                throw new Error(
                    // data (upar ke call / list ka hissa)
                    data.message ||
                        // value: "Search failed."
                        "Search failed.",
                // new object banane ke arguments ka end
                );
            // if block ka end
            }

            // setResult: Result state ki value badalte hain (screen dobara banti hai)
            setResult(data);
        // catch: try me error aaye to yahan aata hai
        } catch (problem) {
            // setResult: Result state ki value badalte hain (screen dobara banti hai)
            setResult(null);
            // setError: Error state ki value badalte hain (screen dobara banti hai)
            setError(problem.message);
        // finally: error aaye ya na aaye, ye hamesha chalta hai
        } finally {
            // setBusy: Busy state ki value badalte hain (screen dobara banti hai)
            setBusy(false);
        // finally block ka end
        }
    // function ka end (yahan function band hota hai)
    }

    // Function searchCity(event): ye kaam karta hai
    function searchCity(event) {
        // event.preventDefault ko call karte hain
        event.preventDefault();

        // if: agar !city.trim() to neeche ka kaam hota hai
        if (!city.trim()) {
            // setError: Error state ki value badalte hain (screen dobara banti hai)
            setError(
                // argument: "Please enter a city or destination."
                "Please enter a city or destination.",
            // call ka end: setError(...) ke arguments yahan khatam
            );
            // return: function yahin rok dete hain
            return;
        // if block ka end
        }

        // load ko call karte hain
        load(
            // value: "category="
            "category=" +
                // category (upar ke call / list ka hissa)
                category +
                // value: "&city="
                "&city=" +
                // encodeURIComponent (upar ke call / list ka hissa)
                encodeURIComponent(
                    // city (upar ke call / list ka hissa)
                    city.trim(),
                // call ka end: encodeURIComponent(...) ke arguments yahan khatam
                ),
            // value: "Showing results for "
            "Showing results for " +
                // city (upar ke call / list ka hissa)
                city.trim(),
        // call ka end: load(...) ke arguments yahan khatam
        );
    // function ka end (yahan function band hota hai)
    }

    // Function searchHere(): ye kaam karta hai
    function searchHere() {
        // if: agar !navigator.geolocation to neeche ka kaam hota hai
        if (!navigator.geolocation) {
            // setError: Error state ki value badalte hain (screen dobara banti hai)
            setError(
                // argument: "This browser does not support locati...
                "This browser does not support location access.",
            // call ka end: setError(...) ke arguments yahan khatam
            );
            // return: function yahin rok dete hain
            return;
        // if block ka end
        }

        // setBusy: Busy state ki value badalte hain (screen dobara banti hai)
        setBusy(true);
        // setError: Error state ki value badalte hain (screen dobara banti hai)
        setError("");
        // setInfo: Info state ki value badalte hain (screen dobara banti hai)
        setInfo(
            // argument: "Waiting for your location permission...
            "Waiting for your location permission...",
        // call ka end: setInfo(...) ke arguments yahan khatam
        );

        // navigator.geolocation.getCurrentPosition ko call karte hain
        navigator.geolocation.getCurrentPosition(
            // argument: (position) => { const lat = position....
            (position) => {
                // lat naam ka variable banate hain: position.coords .latitude
                const lat =
                    // position (upar ke call / list ka hissa)
                    position.coords
                        // chain: pichle result par .latitude call karte hain
                        .latitude;
                // lon naam ka variable banate hain: position.coords .longitude
                const lon =
                    // position (upar ke call / list ka hissa)
                    position.coords
                        // chain: pichle result par .longitude call karte hain
                        .longitude;
                // load ko call karte hain
                load(
                    // value: "category="
                    "category=" +
                        // category (upar ke call / list ka hissa)
                        category +
                        // value: "&lat="
                        "&lat=" +
                        // lat (upar ke call / list ka hissa)
                        lat +
                        // value: "&lon="
                        "&lon=" +
                        // lon (upar ke call / list ka hissa)
                        lon,
                    // argument: "Showing results near your current lo...
                    "Showing results near your current location",
                // call ka end: load(...) ke arguments yahan khatam
                );
            // function ka end (yahan function band hota hai)
            },
            // argument: (problem) => { setBusy(false); setInf...
            (problem) => {
                // setBusy: Busy state ki value badalte hain (screen dobara banti hai)
                setBusy(false);
                // setInfo: Info state ki value badalte hain (screen dobara banti hai)
                setInfo("");
                // setError: Error state ki value badalte hain (screen dobara banti hai)
                setError(
                    // value: "Location was not shared: "
                    "Location was not shared: " +
                        // problem (upar ke call / list ka hissa)
                        problem.message +
                        // value: ". You can type a city instead."
                        ". You can type a city instead.",
                // call ka end: setError(...) ke arguments yahan khatam
                );
            // function ka end (yahan function band hota hai)
            },
            // argument: { enableHighAccuracy: true, timeout: ...
            {
                // enableHighAccuracy = true
                enableHighAccuracy: true,
                // timeout = 15000
                timeout: 15000,
                // maximumAge = 30000
                maximumAge: 30000,
            // object ka end
            },
        // call ka end: navigator.geolocation.getCu...(...) ke arguments yahan khatam
        );
    // function ka end (yahan function band hota hai)
    }

    // return: screen par ye UI (JSX) dikhate hain
    return (
        // <div> element: UI ka ek hissa, class "places-finder"
        <div className="places-finder">
            {/* <h2> element: UI ka ek hissa, class "places-title" */}
            <h2 className="places-title">
                {/* JSX me value dikhate hain: mode.heading */}
                {mode.heading}
            {/* </h2>: ye element yahan band hota hai */}
            </h2>

            {/* <form> element: UI ka ek hissa, class "tool-row" */}
            <form
                // className: is element par CSS class lagate hain ("tool-row")
                className="tool-row"
                // prop onSubmit: ye event hone par ye function chalta hai
                onSubmit={searchCity}
            // tag ka end: <form> ke props yahan khatam
            >
                {/* <input> (self-closing) element: UI ka ek hissa */}
                <input
                    // value: input ki value (city)
                    value={city}
                    // prop onChange: ye event hone par ye function chalta hai
                    onChange={(event) =>
                        // setCity (upar ke call / list ka hissa)
                        setCity(
                            // event (upar ke call / list ka hissa)
                            event.target
                                // chain: pichle result par .value call karte hain
                                .value,
                        // call ka end: setCity(...) ke arguments yahan khatam
                        )
                    // JSX ke andar wale JS expression ka end
                    }
                    // placeholder: input khali ho to ye text dikhta hai
                    placeholder={
                        // mode (upar ke call / list ka hissa)
                        mode.placeholder
                    // JSX ke andar wale JS expression ka end
                    }
                // tag ka end: <input> ke props yahan khatam
                />
                {/* <select> element: UI ka ek hissa */}
                <select
                    // value: input ki value (category)
                    value={category}
                    // prop onChange: ye event hone par ye function chalta hai
                    onChange={(event) =>
                        // setCategory (upar ke call / list ka hissa)
                        setCategory(
                            // event (upar ke call / list ka hissa)
                            event.target
                                // chain: pichle result par .value call karte hain
                                .value,
                        // call ka end: setCategory(...) ke arguments yahan khatam
                        )
                    // JSX ke andar wale JS expression ka end
                    }
                // tag ka end: <select> ke props yahan khatam
                >
                    {/* .map: list ke har item ke liye ye UI banta hai */}
                    {mode.options.map(
                        // argument: (option) => ( <option key={ option[0]...
                        (option) => (
                            // <option> element: UI ka ek hissa
                            <option
                                // key: list ke har item ki alag pehchaan
                                key={
                                    // option (upar ke call / list ka hissa)
                                    option[0]
                                // JSX ke andar wale JS expression ka end
                                }
                                // value: input ki value (option[0])
                                value={
                                    // option (upar ke call / list ka hissa)
                                    option[0]
                                // JSX ke andar wale JS expression ka end
                                }
                            // tag ka end: <option> ke props yahan khatam
                            >
                                {/* JSX me value dikhate hain: option[1] */}
                                {
                                    // option (upar ke call / list ka hissa)
                                    option[1]
                                // JSX ke andar wale JS expression ka end
                                }
                            {/* </option>: ye element yahan band hota hai */}
                            </option>
                        // function ka end
                        ),
                    // call ka end: mode.options.map(...) ke arguments yahan khatam
                    )}
                {/* </select>: ye element yahan band hota hai */}
                </select>
                {/* <button> element: UI ka ek hissa, class "primary-btn" */}
                <button
                    // className: is element par CSS class lagate hain ("primary-btn")
                    className="primary-btn"
                    // disabled: band hone ki shart (busy)
                    disabled={busy}
                // tag ka end: <button> ke props yahan khatam
                >
                    {/* <Search> (self-closing) element: UI ka ek hissa */}
                    <Search size={16} />{" "}
                    {/* ternary: busy ke hisaab se alag UI dikhta hai */}
                    {busy
                        // ternary: shart sach ho to ye value / UI
                        ? "Searching..."
                        // ternary: shart galat ho to ye value / UI
                        : "Search"}
                {/* </button>: ye element yahan band hota hai */}
                </button>
            {/* </form>: ye element yahan band hota hai */}
            </form>

            {/* <button> element: UI ka ek hissa, class "places-locate" */}
            <button
                // type: element ka type ("button")
                type="button"
                // className: is element par CSS class lagate hain ("places-locate")
                className="places-locate"
                // prop onClick: ye event hone par ye function chalta hai
                onClick={searchHere}
                // disabled: band hone ki shart (busy)
                disabled={busy}
            // tag ka end: <button> ke props yahan khatam
            >
                {/* <LocateFixed> (self-closing) element: UI ka ek hissa */}
                <LocateFixed
                    // props size = 16 dete hain
                    size={16}
                // tag ka end: <LocateFixed> ke props yahan khatam
                />{" "}
                {/* JSX me value dikhate hain: mode.locateText */}
                {mode.locateText}
            {/* </button>: ye element yahan band hota hai */}
            </button>

            {/* ternary: busy ke hisaab se alag UI dikhta hai */}
            {busy ? (
                // <Spinner> (self-closing) element: UI ka ek hissa
                <Spinner text="Loading places..." />
            // JSX ke andar wale JS expression ka end
            ) : null}

            {/* ternary: info && !busy ke hisaab se alag UI dikhta hai */}
            {info && !busy ? (
                // <p> element: UI ka ek hissa, class "muted"
                <p className="muted">
                    {/* JSX me value dikhate hain: info */}
                    {info}
                {/* </p>: ye element yahan band hota hai */}
                </p>
            // JSX ke andar wale JS expression ka end
            ) : null}
            {/* ternary: error ke hisaab se alag UI dikhta hai */}
            {error ? (
                // <p> element: UI ka ek hissa, class "places-error"
                <p className="places-error">
                    {/* JSX me value dikhate hain: error */}
                    {error}
                {/* </p>: ye element yahan band hota hai */}
                </p>
            // JSX ke andar wale JS expression ka end
            ) : null}

            {/* ternary: result && !busy ke hisaab se alag UI dikhta hai */}
            {result && !busy ? (
                // <div> element: UI ka ek hissa, class "tool-list"
                <div className="tool-list">
                    {/* ternary: result.results .length === 0 ke hisaab se alag UI dikhta hai */}
                    {result.results
                        // chain: pichle result par .length call karte hain
                        .length ===
                    // value: 0
                    0 ? (
                        // <p> element: UI ka ek hissa, class "muted"
                        <p className="muted">
                            No places
                            found. Try
                            another name
                            or category.
                        {/* </p>: ye element yahan band hota hai */}
                        </p>
                    // JSX ke andar wale JS expression ka end
                    ) : null}

                    {/* .map: list ke har item ke liye ye UI banta hai */}
                    {result.results.map(
                        // argument: ( place, index, ) => ( <div key={ ind...
                        (
                            // parameter: place
                            place,
                            // parameter: index
                            index,
                        // function ka end
                        ) => (
                            // <div> element: UI ka ek hissa, class "place-block"
                            <div
                                // key: list ke har item ki alag pehchaan
                                key={
                                    // index (upar ke call / list ka hissa)
                                    index
                                // JSX ke andar wale JS expression ka end
                                }
                                // className: is element par CSS class lagate hain ("place-block")
                                className="place-block"
                            // tag ka end: <div> ke props yahan khatam
                            >
                                {/* <article> element: UI ka ek hissa */}
                                <article>
                                    {/* <MapPin> (self-closing) element: UI ka ek hissa */}
                                    <MapPin />
                                    {/* <div> element: UI ka ek hissa */}
                                    <div>
                                        {/* <b> element: UI ka ek hissa */}
                                        <b>
                                            {/* JSX me value dikhate hain: place.name */}
                                            {
                                                // place (upar ke call / list ka hissa)
                                                place.name
                                            // JSX ke andar wale JS expression ka end
                                            }
                                        {/* </b>: ye element yahan band hota hai */}
                                        </b>
                                        {/* ternary: place.rating ke hisaab se alag UI dikhta hai */}
                                        {place.rating ? (
                                            // <small> element: UI ka ek hissa
                                            <small>
                                                {/* <Star> (self-closing) element: UI ka ek hissa */}
                                                <Star
                                                    // props size = 12 dete hain
                                                    size={
                                                        // value: 12
                                                        12
                                                    // JSX ke andar wale JS expression ka end
                                                    }
                                                // tag ka end: <Star> ke props yahan khatam
                                                />{" "}
                                                {/* JSX me value dikhate hain: place.rating */}
                                                {
                                                    // place (upar ke call / list ka hissa)
                                                    place.rating
                                                // JSX ke andar wale JS expression ka end
                                                }
                                                {/* ternary: place.reviews ke hisaab se alag UI dikhta hai */}
                                                {place.reviews
                                                    // ternary: shart sach ho to ye value / UI
                                                    ? " (" +
                                                      // place (upar ke call / list ka hissa)
                                                      place.reviews +
                                                      // value: " reviews)"
                                                      " reviews)"
                                                    // ternary: shart galat ho to ye value / UI
                                                    : ""}
                                                {/* ternary: place.type ke hisaab se alag UI dikhta hai */}
                                                {place.type
                                                    // ternary: shart sach ho to ye value / UI
                                                    ? " · " +
                                                      // place (upar ke call / list ka hissa)
                                                      place.type
                                                    // ternary: shart galat ho to ye value / UI
                                                    : ""}
                                            {/* </small>: ye element yahan band hota hai */}
                                            </small>
                                        // JSX ke andar wale JS expression ka end
                                        ) : place.type ? (
                                            // <small> element: UI ka ek hissa
                                            <small>
                                                {/* JSX me value dikhate hain: place.type */}
                                                {
                                                    // place (upar ke call / list ka hissa)
                                                    place.type
                                                // JSX ke andar wale JS expression ka end
                                                }
                                            {/* </small>: ye element yahan band hota hai */}
                                            </small>
                                        // JSX ke andar wale JS expression ka end
                                        ) : null}
                                        {/* ternary: place.distanceKm !== undefined ke hisaab se alag UI dikhta hai */}
                                        {place.distanceKm !==
                                        // undefined (upar ke call / list ka hissa)
                                        undefined ? (
                                            // <small> element: UI ka ek hissa
                                            <small>
                                                {/* JSX me value dikhate hain: place.distanceKm */}
                                                {
                                                    // place (upar ke call / list ka hissa)
                                                    place.distanceKm
                                                // JSX ke andar wale JS expression ka end
                                                }{" "}
                                                km
                                                away
                                            {/* </small>: ye element yahan band hota hai */}
                                            </small>
                                        // JSX ke andar wale JS expression ka end
                                        ) : null}
                                        {/* ternary: place.address ke hisaab se alag UI dikhta hai */}
                                        {place.address ? (
                                            // <small> element: UI ka ek hissa
                                            <small>
                                                {/* JSX me value dikhate hain: place.address */}
                                                {
                                                    // place (upar ke call / list ka hissa)
                                                    place.address
                                                // JSX ke andar wale JS expression ka end
                                                }
                                            {/* </small>: ye element yahan band hota hai */}
                                            </small>
                                        // JSX ke andar wale JS expression ka end
                                        ) : null}
                                        {/* ternary: place.open ke hisaab se alag UI dikhta hai */}
                                        {place.open ? (
                                            // <small> element: UI ka ek hissa
                                            <small>
                                                {/* JSX me value dikhate hain: place.open */}
                                                {
                                                    // place (upar ke call / list ka hissa)
                                                    place.open
                                                // JSX ke andar wale JS expression ka end
                                                }
                                            {/* </small>: ye element yahan band hota hai */}
                                            </small>
                                        // JSX ke andar wale JS expression ka end
                                        ) : null}
                                        {/* <span> element: UI ka ek hissa, class "places-links" */}
                                        <span className="places-links">
                                            {/* <button> element: UI ka ek hissa, class "rk-link-btn" */}
                                            <button
                                                // type: element ka type ("button")
                                                type="button"
                                                // className: is element par CSS class lagate hain ("rk-link-btn")
                                                className="rk-link-btn"
                                                // prop onClick: ye event hone par ye function chalta hai
                                                onClick={() =>
                                                    // setOpenIndex (upar ke call / list ka hissa)
                                                    setOpenIndex(
                                                        // openIndex (upar ke call / list ka hissa)
                                                        openIndex ===
                                                            // index (upar ke call / list ka hissa)
                                                            index
                                                            // ternary: shart sach ho to ye value / UI
                                                            ? -1
                                                            // ternary: shart galat ho to ye value / UI
                                                            : index,
                                                    // call ka end: setOpenIndex(...) ke arguments yahan khatam
                                                    )
                                                // JSX ke andar wale JS expression ka end
                                                }
                                            // tag ka end: <button> ke props yahan khatam
                                            >
                                                {/* <Navigation> (self-closing) element: UI ka ek hissa */}
                                                <Navigation
                                                    // props size = 12 dete hain
                                                    size={
                                                        // value: 12
                                                        12
                                                    // JSX ke andar wale JS expression ka end
                                                    }
                                                // tag ka end: <Navigation> ke props yahan khatam
                                                />{" "}
                                                {/* ternary: openIndex === index ke hisaab se alag UI dikhta hai */}
                                                {openIndex ===
                                                // index (upar ke call / list ka hissa)
                                                index
                                                    // ternary: shart sach ho to ye value / UI
                                                    ? "Hide map"
                                                    // ternary: shart galat ho to ye value / UI
                                                    : "Map and directions"}
                                            {/* </button>: ye element yahan band hota hai */}
                                            </button>
                                        {/* </span>: ye element yahan band hota hai */}
                                        </span>
                                    {/* </div>: ye element yahan band hota hai */}
                                    </div>
                                {/* </article>: ye element yahan band hota hai */}
                                </article>

                                {/* ternary: openIndex === index ke hisaab se alag UI dikhta hai */}
                                {openIndex ===
                                // index (upar ke call / list ka hissa)
                                index ? (
                                    // <DirectionsPanel> (self-closing) element: UI ka ek hissa
                                    <DirectionsPanel
                                        // props target = { name: place.name, address: place.ad... dete hain
                                        target={{
                                            // name = place.name
                                            name: place.name,
                                            // address = place.address
                                            address:
                                                // place (upar ke call / list ka hissa)
                                                place.address,
                                            // lat = place.lat
                                            lat: place.lat,
                                            // lon = place.lon
                                            lon: place.lon,
                                        // object ka end
                                        }}
                                        // prop onClose: ye event hone par ye function chalta hai
                                        onClose={() =>
                                            // setOpenIndex (upar ke call / list ka hissa)
                                            setOpenIndex(
                                                // hisaab / jodne ka agla hissa
                                                -1,
                                            // call ka end: setOpenIndex(...) ke arguments yahan khatam
                                            )
                                        // JSX ke andar wale JS expression ka end
                                        }
                                    // tag ka end: <DirectionsPanel> ke props yahan khatam
                                    />
                                // JSX ke andar wale JS expression ka end
                                ) : null}
                            {/* </div>: ye element yahan band hota hai */}
                            </div>
                        // function ka end
                        ),
                    // call ka end: result.results.map(...) ke arguments yahan khatam
                    )}

                    {/* ternary: result.source ke hisaab se alag UI dikhta hai */}
                    {result.source ? (
                        // <small> element: UI ka ek hissa
                        <small>
                            Source:{" "}
                            {/* JSX me value dikhate hain: result.source */}
                            {
                                // result (upar ke call / list ka hissa)
                                result.source
                            // JSX ke andar wale JS expression ka end
                            }
                        {/* </small>: ye element yahan band hota hai */}
                        </small>
                    // JSX ke andar wale JS expression ka end
                    ) : null}
                    {/* <small> element: UI ka ek hissa */}
                    <small>
                        {/* JSX me value dikhate hain: result.disclaimer */}
                        {
                            // result (upar ke call / list ka hissa)
                            result.disclaimer
                        // JSX ke andar wale JS expression ka end
                        }
                    {/* </small>: ye element yahan band hota hai */}
                    </small>
                {/* </div>: ye element yahan band hota hai */}
                </div>
            // JSX ke andar wale JS expression ka end
            ) : null}
        {/* </div>: ye element yahan band hota hai */}
        </div>
    // return ke UI / value ka end
    );
// function ka end (yahan function band hota hai)
}
