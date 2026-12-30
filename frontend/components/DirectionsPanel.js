"use client";
// File: frontend/components/DirectionsPanel.js
// Kaam: React component DirectionsPanel: screen ka ek hissa dikhata hai.
// Kahan call hoti hai: frontend/components/LensScan.js, frontend/components/PlacesFinder.js, frontend/components/vx/Results.js
// Export: export default DirectionsPanel.

// import: useEffect, useState ko package "react" se laate hain
import {
    // useEffect (upar ke call / list ka hissa)
    useEffect,
    // useState (upar ke call / list ka hissa)
    useState,
// ye bracket upar ke block / call ko band karta hai
} from "react";
// import: X, Navigation ko package "lucide-react" se laate hain
import {
    // X (upar ke call / list ka hissa)
    X,
    // Navigation (upar ke call / list ka hissa)
    Navigation,
// ye bracket upar ke block / call ko band karta hai
} from "lucide-react";
// import: RouteView ko project ki file "./RouteView" se laate hain
import RouteView from "./RouteView";
// import: Spinner ko project ki file "./Spinner" se laate hain
import Spinner from "./Spinner";

// API naam ka variable banate hain: process.env.NEXT_PUBLIC_API_URL || "http://loca...
const API =
    // process (upar ke call / list ka hissa)
    process.env.NEXT_PUBLIC_API_URL ||
    // value: "http://localhost:5000"
    "http://localhost:5000";

// Kahan call hota hai: DirectionsPanel: dusri files me call hota hai -> frontend/components/LensScan.js, frontend/components/PlacesFinder.js, frontend/components/vx/Results.js; export hota hai aur frontend/components/LensScan.js, frontend/components/PlacesFinder.js, frontend/components/vx/Results.js me import / require hota hai
// Kisi jagah par click karne par uske neeche hi: tumhari location se wahan tak ka route (page ke andar)
// props.target = { name, address, lat, lon }
export default function DirectionsPanel(
    // parameter: props
    props,
// function ka end
) {
    // target naam ka variable banate hain: props.target
    const target = props.target;
    // useState: route, setRoute (state value aur use badalne wala function)
    const [route, setRoute] =
        // useState (upar ke call / list ka hissa)
        useState(null);
    // useState: busy, setBusy (state value aur use badalne wala function)
    const [busy, setBusy] =
        // useState (upar ke call / list ka hissa)
        useState(true);
    // useState: error, setError (state value aur use badalne wala function)
    const [error, setError] =
        // useState (upar ke call / list ka hissa)
        useState("");
    // useState: typedStart, setTypedStart (state value aur use badalne wala function)
    const [typedStart, setTypedStart] =
        // useState (upar ke call / list ka hissa)
        useState("");

    // Function loadRoute(query): async/await use karta hai, isliye jawab aane tak ruk jata hai
    async function loadRoute(query) {
        // setBusy: Busy state ki value badalte hain (screen dobara banti hai)
        setBusy(true);
        // setError: Error state ki value badalte hain (screen dobara banti hai)
        setError("");

        // try: yahan error aa sakta hai, isliye try me chalate hain
        try {
            // fetch: server (API) ko request bhejte hain (async/await: jawab aane tak ruk kar response me rakhte hain)
            const response =
                // await fetch( API + "/api/route?" + qu... ki value yahan se aati hai
                await fetch(
                    // API (upar ke call / list ka hissa)
                    API +
                        // value: "/api/route?"
                        "/api/route?" +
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
                        // value: "Could not find a route."
                        "Could not find a route.",
                // new object banane ke arguments ka end
                );
            // if block ka end
            }

            // setRoute: Route state ki value badalte hain (screen dobara banti hai)
            setRoute(data);
        // catch: try me error aaye to yahan aata hai
        } catch (problem) {
            // setRoute: Route state ki value badalte hain (screen dobara banti hai)
            setRoute(null);
            // setError: Error state ki value badalte hain (screen dobara banti hai)
            setError(problem.message);
        // catch block ka end
        }

        // setBusy: Busy state ki value badalte hain (screen dobara banti hai)
        setBusy(false);
    // function ka end (yahan function band hota hai)
    }

    // Function destinationQuery(): ye kaam karta hai
    function destinationQuery() {
        // if: agar target.lat && target.lon to neeche ka kaam hota hai
        if (target.lat && target.lon) {
            // return: "toLat=" + target.lat + "&toLon=" + target.lon wapas bhejte hain
            return (
                // value: "toLat="
                "toLat=" +
                // target (upar ke call / list ka hissa)
                target.lat +
                // value: "&toLon="
                "&toLon=" +
                // target (upar ke call / list ka hissa)
                target.lon
            // return ke UI / value ka end
            );
        // if block ka end
        }

        // return: "to=" + encodeURIComponent( target.name + " " +... wapas bhejte hain
        return (
            // value: "to="
            "to=" +
            // encodeURIComponent (upar ke call / list ka hissa)
            encodeURIComponent(
                // target (upar ke call / list ka hissa)
                target.name +
                    // value: " "
                    " " +
                    // argument: target.name + " " + (target.address |...
                    (target.address ||
                        // value: ""
                        ""),
            // call ka end: encodeURIComponent(...) ke arguments yahan khatam
            )
        // return ke UI / value ka end
        );
    // function ka end (yahan function band hota hai)
    }

    // Panel khulte hi user ki location maangta hai
    useEffect(() => {
        // setRoute: Route state ki value badalte hain (screen dobara banti hai)
        setRoute(null);
        // setError: Error state ki value badalte hain (screen dobara banti hai)
        setError("");
        // setBusy: Busy state ki value badalte hain (screen dobara banti hai)
        setBusy(true);

        // if: agar !navigator.geolocation to neeche ka kaam hota hai
        if (!navigator.geolocation) {
            // setBusy: Busy state ki value badalte hain (screen dobara banti hai)
            setBusy(false);
            // setError: Error state ki value badalte hain (screen dobara banti hai)
            setError(
                // argument: "Your browser cannot share location. ...
                "Your browser cannot share location. Type your starting place below.",
            // call ka end: setError(...) ke arguments yahan khatam
            );
            // return: function yahin rok dete hain
            return;
        // if block ka end
        }

        // navigator.geolocation.getCurrentPosition ko call karte hain
        navigator.geolocation.getCurrentPosition(
            // argument: (position) => { loadRoute( "fromLat="...
            (position) => {
                // loadRoute ko call karte hain
                loadRoute(
                    // value: "fromLat="
                    "fromLat=" +
                        // position (upar ke call / list ka hissa)
                        position.coords
                            // chain: pichle result par .latitude call karte hain
                            .latitude +
                        // value: "&fromLon="
                        "&fromLon=" +
                        // position (upar ke call / list ka hissa)
                        position.coords
                            // chain: pichle result par .longitude call karte hain
                            .longitude +
                        // value: "&"
                        "&" +
                        // destinationQuery (upar ke call / list ka hissa)
                        destinationQuery(),
                // call ka end: loadRoute(...) ke arguments yahan khatam
                );
            // function ka end (yahan function band hota hai)
            },
            // argument: () => { setBusy(false); setError( "Lo...
            () => {
                // setBusy: Busy state ki value badalte hain (screen dobara banti hai)
                setBusy(false);
                // setError: Error state ki value badalte hain (screen dobara banti hai)
                setError(
                    // argument: "Location was not shared. Type your s...
                    "Location was not shared. Type your starting place below to see the route.",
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
    }, [
        // target (upar ke call / list ka hissa)
        target.name,
        // target (upar ke call / list ka hissa)
        target.lat,
        // target (upar ke call / list ka hissa)
        target.lon,
    // list (array) ka end
    ]);

    // Function useTyped(event): ye kaam karta hai
    function useTyped(event) {
        // event.preventDefault ko call karte hain
        event.preventDefault();

        // if: agar typedStart.trim() to neeche ka kaam hota hai
        if (typedStart.trim()) {
            // loadRoute ko call karte hain
            loadRoute(
                // value: "from="
                "from=" +
                    // encodeURIComponent (upar ke call / list ka hissa)
                    encodeURIComponent(
                        // typedStart (upar ke call / list ka hissa)
                        typedStart.trim(),
                    // call ka end: encodeURIComponent(...) ke arguments yahan khatam
                    ) +
                    // value: "&"
                    "&" +
                    // destinationQuery (upar ke call / list ka hissa)
                    destinationQuery(),
            // call ka end: loadRoute(...) ke arguments yahan khatam
            );
        // if block ka end
        }
    // function ka end (yahan function band hota hai)
    }

    // return: screen par ye UI (JSX) dikhate hain
    return (
        // <div> element: UI ka ek hissa, class "dir-panel"
        <div className="dir-panel">
            {/* <div> element: UI ka ek hissa, class "dir-head" */}
            <div className="dir-head">
                {/* <b> element: UI ka ek hissa */}
                <b>
                    {/* <Navigation> (self-closing) element: UI ka ek hissa */}
                    <Navigation
                        // props size = 15 dete hain
                        size={15}
                    // tag ka end: <Navigation> ke props yahan khatam
                    />{" "}
                    Route to{" "}
                    {/* JSX me value dikhate hain: target.name */}
                    {target.name}
                {/* </b>: ye element yahan band hota hai */}
                </b>
                {/* <button> element: UI ka ek hissa */}
                <button
                    // type: element ka type ("button")
                    type="button"
                    // prop onClick: ye event hone par ye function chalta hai
                    onClick={
                        // props (upar ke call / list ka hissa)
                        props.onClose
                    // JSX ke andar wale JS expression ka end
                    }
                    // props aria-label = "Close map" dete hain
                    aria-label="Close map"
                // tag ka end: <button> ke props yahan khatam
                >
                    {/* <X> (self-closing) element: UI ka ek hissa */}
                    <X size={16} />
                {/* </button>: ye element yahan band hota hai */}
                </button>
            {/* </div>: ye element yahan band hota hai */}
            </div>

            {/* ternary: busy ke hisaab se alag UI dikhta hai */}
            {busy ? (
                // <Spinner> (self-closing) element: UI ka ek hissa
                <Spinner text="Finding your location and the best route..." />
            // JSX ke andar wale JS expression ka end
            ) : null}

            {/* ternary: error ke hisaab se alag UI dikhta hai */}
            {error ? (
                // <p> element: UI ka ek hissa, class "dir-error"
                <p className="dir-error">
                    {/* JSX me value dikhate hain: error */}
                    {error}
                {/* </p>: ye element yahan band hota hai */}
                </p>
            // JSX ke andar wale JS expression ka end
            ) : null}

            {/* ternary: !busy && !route ke hisaab se alag UI dikhta hai */}
            {!busy && !route ? (
                // <form> element: UI ka ek hissa, class "dir-form"
                <form
                    // className: is element par CSS class lagate hain ("dir-form")
                    className="dir-form"
                    // prop onSubmit: ye event hone par ye function chalta hai
                    onSubmit={useTyped}
                // tag ka end: <form> ke props yahan khatam
                >
                    {/* <input> (self-closing) element: UI ka ek hissa */}
                    <input
                        // value: input ki value (typedStart)
                        value={
                            // typedStart (upar ke call / list ka hissa)
                            typedStart
                        // JSX ke andar wale JS expression ka end
                        }
                        // prop onChange: ye event hone par ye function chalta hai
                        onChange={(
                            // parameter: event
                            event,
                        // function ka end
                        ) =>
                            // setTypedStart (upar ke call / list ka hissa)
                            setTypedStart(
                                // event (upar ke call / list ka hissa)
                                event
                                    // chain: pichle result par .target call karte hain
                                    .target
                                    // chain: pichle result par .value call karte hain
                                    .value,
                            // call ka end: setTypedStart(...) ke arguments yahan khatam
                            )
                        // JSX ke andar wale JS expression ka end
                        }
                        // placeholder: input khali ho to ye text dikhta hai
                        placeholder="Starting place, e.g. Jaipur railway station"
                    // tag ka end: <input> ke props yahan khatam
                    />
                    {/* <button> element: UI ka ek hissa, class "primary-btn" */}
                    <button className="primary-btn">
                        Show route
                    {/* </button>: ye element yahan band hota hai */}
                    </button>
                {/* </form>: ye element yahan band hota hai */}
                </form>
            // JSX ke andar wale JS expression ka end
            ) : null}

            {/* ternary: route ke hisaab se alag UI dikhta hai */}
            {route ? (
                // <RouteView> (self-closing) element: UI ka ek hissa
                <RouteView
                    // props route = route dete hain
                    route={route}
                    // props openSteps = false dete hain
                    openSteps={false}
                // tag ka end: <RouteView> ke props yahan khatam
                />
            // JSX ke andar wale JS expression ka end
            ) : null}
        {/* </div>: ye element yahan band hota hai */}
        </div>
    // return ke UI / value ka end
    );
// function ka end (yahan function band hota hai)
}
