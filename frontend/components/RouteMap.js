"use client";
// File: frontend/components/RouteMap.js
// Kaam: React component RouteMap: screen ka ek hissa dikhata hai.
// Kahan call hoti hai: frontend/app/destinations/[slug]/page.js, frontend/components/FeaturePage.js
// Export: export default RouteMap.

// import: useEffect, useState ko package "react" se laate hain
import {
    // useEffect (upar ke call / list ka hissa)
    useEffect,
    // useState (upar ke call / list ka hissa)
    useState,
// ye bracket upar ke block / call ko band karta hai
} from "react";
// import: LocateFixed, Search ko package "lucide-react" se laate hain
import {
    // LocateFixed (upar ke call / list ka hissa)
    LocateFixed,
    // Search (upar ke call / list ka hissa)
    Search,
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

// spotTypes naam ki list (array) banate hain
const spotTypes = [
    // list ka item: ["tourism", "Tourist attractions"]
    ["tourism", "Tourist attractions"],
    // list ka item: ["historic", "Forts and monuments"]
    ["historic", "Forts and monuments"],
    // list ka item: ["temple", "Temples"]
    ["temple", "Temples"],
    // list ka item: ["museum", "Museums"]
    ["museum", "Museums"],
    // list ka item: ["park", "Parks and gardens"]
    ["park", "Parks and gardens"],
    // list ka item: ["restaurant", "Restaurants"]
    ["restaurant", "Restaurants"],
// list (array) ka end
];

// Kahan call hota hai: RouteMap: dusri files me call hota hai -> frontend/app/destinations/[slug]/page.js, frontend/components/FeaturePage.js; export hota hai aur frontend/app/destinations/[slug]/page.js, frontend/components/FeaturePage.js me import / require hota hai
// "Jaipur se Delhi": map par route, doori, time, cab/bus/train ka approx price aur ghumne ki jagah
export default function RouteMap(
    // parameter: props
    props,
// function ka end
) {
    // useState: from, setFrom (state value aur use badalne wala function)
    const [from, setFrom] = useState(
        // props (upar ke call / list ka hissa)
        props.initialFrom || "",
    // call ka end: useState(...) ke arguments yahan khatam
    );
    // useState: to, setTo (state value aur use badalne wala function)
    const [to, setTo] = useState(
        // props (upar ke call / list ka hissa)
        props.initialTo || "",
    // call ka end: useState(...) ke arguments yahan khatam
    );
    // useState: fromPoint, setFromPoint (state value aur use badalne wala function)
    const [fromPoint, setFromPoint] =
        // useState (upar ke call / list ka hissa)
        useState(null);
    // useState: spotType, setSpotType (state value aur use badalne wala function)
    const [spotType, setSpotType] =
        // useState (upar ke call / list ka hissa)
        useState("tourism");
    // useState: route, setRoute (state value aur use badalne wala function)
    const [route, setRoute] =
        // useState (upar ke call / list ka hissa)
        useState(null);
    // useState: places, setPlaces (state value aur use badalne wala function)
    const [places, setPlaces] =
        // useState (upar ke call / list ka hissa)
        useState([]);
    // useState: busy, setBusy (state value aur use badalne wala function)
    const [busy, setBusy] =
        // useState (upar ke call / list ka hissa)
        useState(false);
    // useState: error, setError (state value aur use badalne wala function)
    const [error, setError] =
        // useState (upar ke call / list ka hissa)
        useState("");

    // Function loadPlaces(destination, type): async/await use karta hai, isliye jawab aane tak ruk jata hai
    async function loadPlaces(
        // parameter: destination
        destination,
        // parameter: type
        type,
    // function ka end
    ) {
        // try: yahan error aa sakta hai, isliye try me chalate hain
        try {
            // fetch: server (API) ko request bhejte hain (async/await: jawab aane tak ruk kar response me rakhte hain)
            const response =
                // await fetch( API + "/api/tools/places... ki value yahan se aati hai
                await fetch(
                    // API (upar ke call / list ka hissa)
                    API +
                        // value: "/api/tools/places?category="
                        "/api/tools/places?category=" +
                        // type (upar ke call / list ka hissa)
                        type +
                        // value: "&lat="
                        "&lat=" +
                        // destination (upar ke call / list ka hissa)
                        destination.lat +
                        // value: "&lon="
                        "&lon=" +
                        // destination (upar ke call / list ka hissa)
                        destination.lon,
                // call ka end: fetch(...) ke arguments yahan khatam
                );
            // json: data ko JSON ki tarah bhejte / padhte hain (async/await: jawab aane tak ruk kar data me rakhte hain)
            const data =
                // await response.json() ki value yahan se aati hai
                await response.json();
            // setPlaces: Places state ki value badalte hain (screen dobara banti hai)
            setPlaces(
                // response (upar ke call / list ka hissa)
                response.ok
                    // ternary: shart sach ho to ye value / UI
                    ? data.results.slice(
                          // argument: 0
                          0,
                          // argument: 10
                          10,
                      // call ka end: data.results.slice(...) ke arguments yahan khatam
                      )
                    // ternary: shart galat ho to ye value / UI
                    : [],
            // call ka end: setPlaces(...) ke arguments yahan khatam
            );
        // catch: try me error aaye to yahan aata hai
        } catch (problem) {
            // setPlaces: Places state ki value badalte hain (screen dobara banti hai)
            setPlaces([]);
        // catch block ka end
        }
    // function ka end (yahan function band hota hai)
    }

    // Function findRoute(event): async/await use karta hai, isliye jawab aane tak ruk jata hai
    async function findRoute(event) {
        // if: agar event to neeche ka kaam hota hai
        if (event) {
            // event.preventDefault ko call karte hain
            event.preventDefault();
        // if block ka end
        }

        // if: agar !to.trim() || (!from.trim() && !fromPoint) to neeche ka kaam hota hai
        if (
            // !to.trim() ||
            !to.trim() ||
            // (!from.trim() && !fromPoint)
            (!from.trim() && !fromPoint)
        // if ka end
        ) {
            // setError: Error state ki value badalte hain (screen dobara banti hai)
            setError(
                // argument: "Enter both the starting place and th...
                "Enter both the starting place and the destination.",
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
        // setRoute: Route state ki value badalte hain (screen dobara banti hai)
        setRoute(null);
        // setPlaces: Places state ki value badalte hain (screen dobara banti hai)
        setPlaces([]);

        // start naam ka variable banate hain: fromPoint ? "fromLat=" + fromPoint.lat + "&from...
        const start = fromPoint
            // ternary: shart sach ho to ye value / UI
            ? "fromLat=" +
              // fromPoint (upar ke call / list ka hissa)
              fromPoint.lat +
              // value: "&fromLon="
              "&fromLon=" +
              // fromPoint (upar ke call / list ka hissa)
              fromPoint.lon
            // ternary: shart galat ho to ye value / UI
            : "from=" +
              // encodeURIComponent (upar ke call / list ka hissa)
              encodeURIComponent(
                  // from (upar ke call / list ka hissa)
                  from.trim(),
              // call ka end: encodeURIComponent(...) ke arguments yahan khatam
              );

        // try: yahan error aa sakta hai, isliye try me chalate hain
        try {
            // fetch: server (API) ko request bhejte hain (async/await: jawab aane tak ruk kar response me rakhte hain)
            const response =
                // await fetch( API + "/api/route?" + st... ki value yahan se aati hai
                await fetch(
                    // API (upar ke call / list ka hissa)
                    API +
                        // value: "/api/route?"
                        "/api/route?" +
                        // start (upar ke call / list ka hissa)
                        start +
                        // value: "&to="
                        "&to=" +
                        // encodeURIComponent (upar ke call / list ka hissa)
                        encodeURIComponent(
                            // to (upar ke call / list ka hissa)
                            to.trim(),
                        // call ka end: encodeURIComponent(...) ke arguments yahan khatam
                        ),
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

            // if: agar props.showPlaces to neeche ka kaam hota hai
            if (props.showPlaces) {
                // async/await: loadPlaces ka kaam khatam hone tak ruk jate hain
                await loadPlaces(
                    // data (upar ke call / list ka hissa)
                    data.to,
                    // argument: spotType
                    spotType,
                // call ka end: loadPlaces(...) ke arguments yahan khatam
                );
            // if block ka end
            }
        // catch: try me error aaye to yahan aata hai
        } catch (problem) {
            // setError: Error state ki value badalte hain (screen dobara banti hai)
            setError(problem.message);
        // catch block ka end
        }

        // setBusy: Busy state ki value badalte hain (screen dobara banti hai)
        setBusy(false);
    // function ka end (yahan function band hota hai)
    }

    // Function useMyLocation(): ye kaam karta hai
    function useMyLocation() {
        // if: agar !navigator.geolocation to neeche ka kaam hota hai
        if (!navigator.geolocation) {
            // setError: Error state ki value badalte hain (screen dobara banti hai)
            setError(
                // argument: "This browser cannot share location."
                "This browser cannot share location.",
            // call ka end: setError(...) ke arguments yahan khatam
            );
            // return: function yahin rok dete hain
            return;
        // if block ka end
        }

        // navigator.geolocation.getCurrentPosition ko call karte hain
        navigator.geolocation.getCurrentPosition(
            // argument: (position) => { setFromPoint({ lat: p...
            (position) => {
                // setFromPoint: FromPoint state ki value badalte hain (screen dobara banti hai)
                setFromPoint({
                    // lat = position.coords .latitude
                    lat: position.coords
                        // chain: pichle result par .latitude call karte hain
                        .latitude,
                    // lon = position.coords .longitude
                    lon: position.coords
                        // chain: pichle result par .longitude call karte hain
                        .longitude,
                // object ka end
                });
                // setFrom: From state ki value badalte hain (screen dobara banti hai)
                setFrom(
                    // argument: "My current location"
                    "My current location",
                // call ka end: setFrom(...) ke arguments yahan khatam
                );
                // setError: Error state ki value badalte hain (screen dobara banti hai)
                setError("");
            // function ka end (yahan function band hota hai)
            },
            // argument: (problem) => setError( "Location was ...
            (problem) =>
                // setError (upar ke call / list ka hissa)
                setError(
                    // value: "Location was not shared: "
                    "Location was not shared: " +
                        // problem (upar ke call / list ka hissa)
                        problem.message,
                // call ka end: setError(...) ke arguments yahan khatam
                ),
            // argument: { enableHighAccuracy: true, timeout: ...
            {
                // enableHighAccuracy = true
                enableHighAccuracy: true,
                // timeout = 15000
                timeout: 15000,
            // object ka end
            },
        // call ka end: navigator.geolocation.getCu...(...) ke arguments yahan khatam
        );
    // function ka end (yahan function band hota hai)
    }

    // Spot type badalte hi nayi list
    useEffect(() => {
        // if: agar route && props.showPlaces to neeche ka kaam hota hai
        if (route && props.showPlaces) {
            // loadPlaces ko call karte hain
            loadPlaces(
                // route (upar ke call / list ka hissa)
                route.to,
                // argument: spotType
                spotType,
            // call ka end: loadPlaces(...) ke arguments yahan khatam
            );
        // if block ka end
        }
    // function ka end (yahan function band hota hai)
    }, [spotType]);

    // Destination page par apne aap route dikhana
    useEffect(() => {
        // if: agar props.autoStart && from && to to neeche ka kaam hota hai
        if (
            // props (upar ke call / list ka hissa)
            props.autoStart &&
            // from (upar ke call / list ka hissa)
            from &&
            // to (upar ke call / list ka hissa)
            to
        // if ka end
        ) {
            // findRoute ko call karte hain
            findRoute();
        // if block ka end
        }
    // function ka end (yahan function band hota hai)
    }, []);

    // return: screen par ye UI (JSX) dikhate hain
    return (
        // <div> element: UI ka ek hissa, class "routemap"
        <div className="routemap">
            {/* ternary: props.title ke hisaab se alag UI dikhta hai */}
            {props.title ? (
                // <h2> element: UI ka ek hissa, class "places-title"
                <h2 className="places-title">
                    {/* JSX me value dikhate hain: props.title */}
                    {props.title}
                {/* </h2>: ye element yahan band hota hai */}
                </h2>
            // JSX ke andar wale JS expression ka end
            ) : null}

            {/* <form> element: UI ka ek hissa, class "routemap-form" */}
            <form
                // className: is element par CSS class lagate hain ("routemap-form")
                className="routemap-form"
                // prop onSubmit: ye event hone par ye function chalta hai
                onSubmit={findRoute}
            // tag ka end: <form> ke props yahan khatam
            >
                {/* <label> element: UI ka ek hissa */}
                <label>
                    From
                    {/* <input> (self-closing) element: UI ka ek hissa */}
                    <input
                        // value: input ki value (from)
                        value={from}
                        // prop onChange: ye event hone par ye function chalta hai
                        onChange={(
                            // parameter: event
                            event,
                        // function ka end
                        ) => {
                            // setFrom: From state ki value badalte hain (screen dobara banti hai)
                            setFrom(
                                // event (upar ke call / list ka hissa)
                                event
                                    // chain: pichle result par .target call karte hain
                                    .target
                                    // chain: pichle result par .value call karte hain
                                    .value,
                            // call ka end: setFrom(...) ke arguments yahan khatam
                            );
                            // setFromPoint: FromPoint state ki value badalte hain (screen dobara banti hai)
                            setFromPoint(
                                // argument: null
                                null,
                            // call ka end: setFromPoint(...) ke arguments yahan khatam
                            );
                        // function ka end (yahan function band hota hai)
                        }}
                        // placeholder: input khali ho to ye text dikhta hai
                        placeholder="Starting city, e.g. Jaipur"
                    // tag ka end: <input> ke props yahan khatam
                    />
                {/* </label>: ye element yahan band hota hai */}
                </label>
                {/* <label> element: UI ka ek hissa */}
                <label>
                    To
                    {/* <input> (self-closing) element: UI ka ek hissa */}
                    <input
                        // value: input ki value (to)
                        value={to}
                        // prop onChange: ye event hone par ye function chalta hai
                        onChange={(
                            // parameter: event
                            event,
                        // function ka end
                        ) =>
                            // setTo (upar ke call / list ka hissa)
                            setTo(
                                // event (upar ke call / list ka hissa)
                                event
                                    // chain: pichle result par .target call karte hain
                                    .target
                                    // chain: pichle result par .value call karte hain
                                    .value,
                            // call ka end: setTo(...) ke arguments yahan khatam
                            )
                        // JSX ke andar wale JS expression ka end
                        }
                        // placeholder: input khali ho to ye text dikhta hai
                        placeholder="Destination, e.g. Delhi"
                    // tag ka end: <input> ke props yahan khatam
                    />
                {/* </label>: ye element yahan band hota hai */}
                </label>
                {/* ternary: props.showPlaces ke hisaab se alag UI dikhta hai */}
                {props.showPlaces ? (
                    // <label> element: UI ka ek hissa
                    <label>
                        Show near
                        destination
                        {/* <select> element: UI ka ek hissa */}
                        <select
                            // value: input ki value (spotType)
                            value={
                                // spotType (upar ke call / list ka hissa)
                                spotType
                            // JSX ke andar wale JS expression ka end
                            }
                            // prop onChange: ye event hone par ye function chalta hai
                            onChange={(
                                // parameter: event
                                event,
                            // function ka end
                            ) =>
                                // setSpotType (upar ke call / list ka hissa)
                                setSpotType(
                                    // event (upar ke call / list ka hissa)
                                    event
                                        // chain: pichle result par .target call karte hain
                                        .target
                                        // chain: pichle result par .value call karte hain
                                        .value,
                                // call ka end: setSpotType(...) ke arguments yahan khatam
                                )
                            // JSX ke andar wale JS expression ka end
                            }
                        // tag ka end: <select> ke props yahan khatam
                        >
                            {/* .map: list ke har item ke liye ye UI banta hai */}
                            {spotTypes.map(
                                // argument: ( item, ) => ( <option key={ item[0] ...
                                (
                                    // parameter: item
                                    item,
                                // function ka end
                                ) => (
                                    // <option> element: UI ka ek hissa
                                    <option
                                        // key: list ke har item ki alag pehchaan
                                        key={
                                            // item (upar ke call / list ka hissa)
                                            item[0]
                                        // JSX ke andar wale JS expression ka end
                                        }
                                        // value: input ki value (item[0])
                                        value={
                                            // item (upar ke call / list ka hissa)
                                            item[0]
                                        // JSX ke andar wale JS expression ka end
                                        }
                                    // tag ka end: <option> ke props yahan khatam
                                    >
                                        {/* JSX me value dikhate hain: item[1] */}
                                        {
                                            // item (upar ke call / list ka hissa)
                                            item[1]
                                        // JSX ke andar wale JS expression ka end
                                        }
                                    {/* </option>: ye element yahan band hota hai */}
                                    </option>
                                // function ka end
                                ),
                            // call ka end: spotTypes.map(...) ke arguments yahan khatam
                            )}
                        {/* </select>: ye element yahan band hota hai */}
                        </select>
                    {/* </label>: ye element yahan band hota hai */}
                    </label>
                // JSX ke andar wale JS expression ka end
                ) : null}
                {/* <div> element: UI ka ek hissa, class "routemap-buttons" */}
                <div className="routemap-buttons">
                    {/* <button> element: UI ka ek hissa, class "primary-btn" */}
                    <button
                        // className: is element par CSS class lagate hain ("primary-btn")
                        className="primary-btn"
                        // disabled: band hone ki shart (busy)
                        disabled={busy}
                    // tag ka end: <button> ke props yahan khatam
                    >
                        {/* <Search> (self-closing) element: UI ka ek hissa */}
                        <Search
                            // props size = 16 dete hain
                            size={16}
                        // tag ka end: <Search> ke props yahan khatam
                        />{" "}
                        {/* ternary: busy ke hisaab se alag UI dikhta hai */}
                        {busy
                            // ternary: shart sach ho to ye value / UI
                            ? "Finding route..."
                            // ternary: shart galat ho to ye value / UI
                            : "Show route"}
                    {/* </button>: ye element yahan band hota hai */}
                    </button>
                    {/* <button> element: UI ka ek hissa, class "places-locate" */}
                    <button
                        // type: element ka type ("button")
                        type="button"
                        // className: is element par CSS class lagate hain ("places-locate")
                        className="places-locate"
                        // prop onClick: ye event hone par ye function chalta hai
                        onClick={
                            // useMyLocation (upar ke call / list ka hissa)
                            useMyLocation
                        // JSX ke andar wale JS expression ka end
                        }
                    // tag ka end: <button> ke props yahan khatam
                    >
                        {/* <LocateFixed> (self-closing) element: UI ka ek hissa */}
                        <LocateFixed
                            // props size = 16 dete hain
                            size={16}
                        // tag ka end: <LocateFixed> ke props yahan khatam
                        />{" "}
                        Use my location
                    {/* </button>: ye element yahan band hota hai */}
                    </button>
                {/* </div>: ye element yahan band hota hai */}
                </div>
            {/* </form>: ye element yahan band hota hai */}
            </form>

            {/* ternary: busy ke hisaab se alag UI dikhta hai */}
            {busy ? (
                // <Spinner> (self-closing) element: UI ka ek hissa
                <Spinner text="Finding the best route..." />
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

            {/* ternary: route ke hisaab se alag UI dikhta hai */}
            {route ? (
                // <RouteView> (self-closing) element: UI ka ek hissa
                <RouteView
                    // props route = route dete hain
                    route={route}
                    // props places = places dete hain
                    places={places}
                    // props showPrices = props.showPrices !== false dete hain
                    showPrices={
                        // props (upar ke call / list ka hissa)
                        props.showPrices !==
                        // value: false
                        false
                    // JSX ke andar wale JS expression ka end
                    }
                    // props openSteps = false dete hain
                    openSteps={false}
                    // props placesTitle = "Places to visit near " + route.to.na... dete hain
                    placesTitle={
                        // value: "Places to visit near "
                        "Places to visit near " +
                        // route (upar ke call / list ka hissa)
                        route.to.name.split(
                            // argument: ","
                            ",",
                        // call ka end: route.to.name.split(...) ke arguments yahan khatam
                        )[0]
                    // JSX ke andar wale JS expression ka end
                    }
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
