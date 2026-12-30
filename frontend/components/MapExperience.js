"use client";
// File: frontend/components/MapExperience.js
// Kaam: React component MapExperience: screen ka ek hissa dikhata hai.
// Kahan call hoti hai: frontend/components/FeaturePage.js
// Export: export default MapExperience.

// import: useEffect, useState ko package "react" se laate hain
import {
    // useEffect (upar ke call / list ka hissa)
    useEffect,
    // useState (upar ke call / list ka hissa)
    useState,
// ye bracket upar ke block / call ko band karta hai
} from "react";
// import: L ko package "leaflet" se laate hain
import L from "leaflet";
// import: Search, LocateFixed, MapPin, Navigation, LoaderCircle ko package "lucide-react" se laate hain
import {
    // Search (upar ke call / list ka hissa)
    Search,
    // LocateFixed (upar ke call / list ka hissa)
    LocateFixed,
    // MapPin (upar ke call / list ka hissa)
    MapPin,
    // Navigation (upar ke call / list ka hissa)
    Navigation,
    // LoaderCircle (upar ke call / list ka hissa)
    LoaderCircle,
// ye bracket upar ke block / call ko band karta hai
} from "lucide-react";
// pin naam ka variable banate hain: L.divIcon({ className: "lux-map-pin", html: "<s...
const pin = L.divIcon({
    // className = "lux-map-pin"
    className: "lux-map-pin",
    // html = "<span></span>"
    html: "<span></span>",
    // iconSize: list (array) shuru
    iconSize: [26, 26],
    // iconAnchor: list (array) shuru
    iconAnchor: [13, 13],
// object ka end
});
// Kahan call hota hai: MapExperience: dusri files me call hota hai -> frontend/components/FeaturePage.js; export hota hai aur frontend/components/FeaturePage.js me import / require hota hai
// export default: dusri files isse import kar sakti hain
export default function MapExperience() {
    // useState: position, setPosition (state value aur use badalne wala function)
    const [position, setPosition] =
        // useState (upar ke call / list ka hissa)
        useState([26.9124, 75.7873]);
    // useState: query, setQuery (state value aur use badalne wala function)
    const [query, setQuery] =
        // useState (upar ke call / list ka hissa)
        useState("");
    // useState: place, setPlace (state value aur use badalne wala function)
    const [place, setPlace] =
        // useState (upar ke call / list ka hissa)
        useState(null);
    // useState: busy, setBusy (state value aur use badalne wala function)
    const [busy, setBusy] =
        // useState (upar ke call / list ka hissa)
        useState(false);
    // Seedha Leaflet use karte hain (react-leaflet nahi), isliye "already initialized" error nahi aa sakta
    const [container, setContainer] =
        // useState (upar ke call / list ka hissa)
        useState(null);
    // useState: mapObject, setMapObject (state value aur use badalne wala function)
    const [mapObject, setMapObject] =
        // useState (upar ke call / list ka hissa)
        useState(null);
    // useState: markerObject, setMarkerObject (state value aur use badalne wala function)
    const [
        // markerObject (upar ke call / list ka hissa)
        markerObject,
        // setMarkerObject (upar ke call / list ka hissa)
        setMarkerObject,
    // list (array) ka end
    ] = useState(null);
    // useState: message, setMessage (state value aur use badalne wala function)
    const [message, setMessage] =
        // useState (upar ke call / list ka hissa)
        useState(
            // argument: "Map is centred on Jaipur. Search for...
            "Map is centred on Jaipur. Search for a destination or share your location.",
        // call ka end: useState(...) ke arguments yahan khatam
        );

    // Map banana (div milte hi) aur page chhodte hi hata dena
    useEffect(() => {
        // if: agar !container to neeche ka kaam hota hai
        if (!container) {
            // return: undefined wapas bhejte hain
            return undefined;
        // if block ka end
        }

        // map naam ka variable banate hain: L.map(container, { scrollWheelZoom: true, }).se...
        const map = L.map(container, {
            // scrollWheelZoom = true
            scrollWheelZoom: true,
        // object ka end
        }).setView(position, 12);

        // L.tileLayer().addTo ko call karte hain
        L.tileLayer(
            // argument: "https://{s}.tile.openstreetmap.org/{...
            "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
            // argument: { attribution: "&copy; OpenStreetMap ...
            {
                // attribution = "&copy; OpenStreetMap contributors"
                attribution:
                    // value: "&copy; OpenStreetMap contributors"
                    "&copy; OpenStreetMap contributors",
                // maxZoom = 19
                maxZoom: 19,
            // object ka end
            },
        // call ka end: L.tileLayer(...) ke arguments yahan khatam
        ).addTo(map);

        // marker naam ka variable banate hain: L.marker( position, { icon: pin }, ).addTo(map)
        const marker = L.marker(
            // argument: position
            position,
            // argument: { icon: pin }
            { icon: pin },
        // call ka end: L.marker(...) ke arguments yahan khatam
        ).addTo(map);
        // marker.bindPopup ko call karte hain
        marker.bindPopup(
            // argument: "Map centre · Jaipur"
            "Map centre · Jaipur",
        // call ka end: marker.bindPopup(...) ke arguments yahan khatam
        );

        // setMapObject: MapObject state ki value badalte hain (screen dobara banti hai)
        setMapObject(map);
        // setMarkerObject: MarkerObject state ki value badalte hain (screen dobara banti hai)
        setMarkerObject(marker);

        // Container ka size theek karna (kabhi kabhi pehle 0 hota hai)
        const timer = setTimeout(
            // argument: () => map.invalidateSize()
            () => map.invalidateSize(),
            // argument: 300
            300,
        // call ka end: setTimeout(...) ke arguments yahan khatam
        );

        // return: () => { clearTimeout(timer); map.remove(); setM... wapas bhejte hain
        return () => {
            // clearTimeout ko call karte hain
            clearTimeout(timer);
            // map.remove ko call karte hain
            map.remove();
            // setMapObject: MapObject state ki value badalte hain (screen dobara banti hai)
            setMapObject(null);
            // setMarkerObject: MarkerObject state ki value badalte hain (screen dobara banti hai)
            setMarkerObject(null);
        // function ka end (yahan function band hota hai)
        };
    // function ka end (yahan function band hota hai)
    }, [container]);

    // Position badalte hi marker aur map wahan le jao
    useEffect(() => {
        // if: agar !mapObject || !markerObject to neeche ka kaam hota hai
        if (
            // !mapObject ||
            !mapObject ||
            // !markerObject
            !markerObject
        // if ka end
        ) {
            // return: function yahin rok dete hain
            return;
        // if block ka end
        }

        // markerObject.setLatLng ko call karte hain
        markerObject.setLatLng(
            // argument: position
            position,
        // call ka end: markerObject.setLatLng(...) ke arguments yahan khatam
        );
        // markerObject.bindPopup ko call karte hain
        markerObject.bindPopup(
            // place (upar ke call / list ka hissa)
            place && place.name
                // ternary: shart sach ho to ye value / UI
                ? place.name
                // ternary: shart galat ho to ye value / UI
                : "Map centre · Jaipur",
        // call ka end: markerObject.bindPopup(...) ke arguments yahan khatam
        );
        // mapObject.flyTo ko call karte hain
        mapObject.flyTo(position, 13, {
            // duration = 1.2
            duration: 1.2,
        // object ka end
        });
    // function ka end (yahan function band hota hai)
    }, [position]);

    // Function searchPlace(e): async/await use karta hai, isliye jawab aane tak ruk jata hai
    async function searchPlace(e) {
        // ye expression chalta hai: e?.preventDefault()
        e?.preventDefault();
        // if: agar !query.trim() to neeche ka kaam hota hai
        if (!query.trim()) return;
        // setBusy: Busy state ki value badalte hain (screen dobara banti hai)
        setBusy(true);
        // setMessage: Message state ki value badalte hain (screen dobara banti hai)
        setMessage(
            // argument: "Searching the map…"
            "Searching the map…",
        // call ka end: setMessage(...) ke arguments yahan khatam
        );
        // try: yahan error aa sakta hai, isliye try me chalate hain
        try {
            // fetch: server (API) ko request bhejte hain (async/await: jawab aane tak ruk kar r me rakhte hain)
            const r = await fetch(
                // value: "https://nominatim.openstreetmap.org/...
                "https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&q=" +
                    // encodeURIComponent (upar ke call / list ka hissa)
                    encodeURIComponent(
                        // argument: query
                        query,
                    // call ka end: encodeURIComponent(...) ke arguments yahan khatam
                    ),
            // call ka end: fetch(...) ke arguments yahan khatam
            );
            // json: data ko JSON ki tarah bhejte / padhte hain (async/await: jawab aane tak ruk kar data me rakhte hain)
            const data = await r.json();
            // if: agar !data.length to neeche ka kaam hota hai
            if (!data.length) {
                // setMessage: Message state ki value badalte hain (screen dobara banti hai)
                setMessage(
                    // argument: "No matching place found. Try a city,...
                    "No matching place found. Try a city, landmark or full address.",
                // call ka end: setMessage(...) ke arguments yahan khatam
                );
                // return: function yahin rok dete hain
                return;
            // if block ka end
            }
            // p naam ka variable banate hain: data[0]
            const p = data[0];
            // coords naam ki list (array) banate hain
            const coords = [
                // Number (upar ke call / list ka hissa)
                Number(p.lat),
                // Number (upar ke call / list ka hissa)
                Number(p.lon),
            // list (array) ka end
            ];
            // setPosition: Position state ki value badalte hain (screen dobara banti hai)
            setPosition(coords);
            // setPlace: Place state ki value badalte hain (screen dobara banti hai)
            setPlace({
                // name = p.display_name
                name: p.display_name,
                // lat = coords[0]
                lat: coords[0],
                // lng = coords[1]
                lng: coords[1],
            // object ka end
            });
            // setMessage: Message state ki value badalte hain (screen dobara banti hai)
            setMessage(
                // value: "Found: "
                "Found: " +
                    // p (upar ke call / list ka hissa)
                    p.display_name,
            // call ka end: setMessage(...) ke arguments yahan khatam
            );
        // catch: try me error aaye to yahan aata hai
        } catch (e) {
            // setMessage: Message state ki value badalte hain (screen dobara banti hai)
            setMessage(
                // argument: "Place search could not connect. Chec...
                "Place search could not connect. Check your internet and try again.",
            // call ka end: setMessage(...) ke arguments yahan khatam
            );
        // finally: error aaye ya na aaye, ye hamesha chalta hai
        } finally {
            // setBusy: Busy state ki value badalte hain (screen dobara banti hai)
            setBusy(false);
        // finally block ka end
        }
    // function ka end (yahan function band hota hai)
    }
    // Function locate(): ye kaam karta hai
    function locate() {
        // if: agar !navigator.geolocation to neeche ka kaam hota hai
        if (!navigator.geolocation) {
            // setMessage: Message state ki value badalte hain (screen dobara banti hai)
            setMessage(
                // argument: "This browser does not support locati...
                "This browser does not support location access.",
            // call ka end: setMessage(...) ke arguments yahan khatam
            );
            // return: function yahin rok dete hain
            return;
        // if block ka end
        }
        // setBusy: Busy state ki value badalte hain (screen dobara banti hai)
        setBusy(true);
        // setMessage: Message state ki value badalte hain (screen dobara banti hai)
        setMessage(
            // argument: "Waiting for your location permission…"
            "Waiting for your location permission…",
        // call ka end: setMessage(...) ke arguments yahan khatam
        );
        // navigator.geolocation.getCurrentPosition ko call karte hain
        navigator.geolocation.getCurrentPosition(
            // argument: (pos) => { const coords = [ pos.coord...
            (pos) => {
                // coords naam ki list (array) banate hain
                const coords = [
                    // pos (upar ke call / list ka hissa)
                    pos.coords.latitude,
                    // pos (upar ke call / list ka hissa)
                    pos.coords
                        // chain: pichle result par .longitude call karte hain
                        .longitude,
                // list (array) ka end
                ];
                // setPosition: Position state ki value badalte hain (screen dobara banti hai)
                setPosition(coords);
                // setPlace: Place state ki value badalte hain (screen dobara banti hai)
                setPlace({
                    // name = "Your current location"
                    name: "Your current location",
                    // lat = coords[0]
                    lat: coords[0],
                    // lng = coords[1]
                    lng: coords[1],
                // object ka end
                });
                // setMessage: Message state ki value badalte hain (screen dobara banti hai)
                setMessage(
                    // argument: "Your current location is shown on th...
                    "Your current location is shown on the map.",
                // call ka end: setMessage(...) ke arguments yahan khatam
                );
                // setBusy: Busy state ki value badalte hain (screen dobara banti hai)
                setBusy(false);
            // function ka end (yahan function band hota hai)
            },
            // argument: (err) => { setMessage( "Location was ...
            (err) => {
                // setMessage: Message state ki value badalte hain (screen dobara banti hai)
                setMessage(
                    // value: "Location was not shared: "
                    "Location was not shared: " +
                        // err (upar ke call / list ka hissa)
                        err.message,
                // call ka end: setMessage(...) ke arguments yahan khatam
                );
                // setBusy: Busy state ki value badalte hain (screen dobara banti hai)
                setBusy(false);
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
        // <div> element: UI ka ek hissa, class "lux-map-workspace"
        <div className="lux-map-workspace">
            {/* <div> element: UI ka ek hissa, class "lux-map-toolbar" */}
            <div className="lux-map-toolbar">
                {/* <form> element: UI ka ek hissa */}
                <form
                    // prop onSubmit: ye event hone par ye function chalta hai
                    onSubmit={
                        // searchPlace (upar ke call / list ka hissa)
                        searchPlace
                    // JSX ke andar wale JS expression ka end
                    }
                // tag ka end: <form> ke props yahan khatam
                >
                    {/* <Search> (self-closing) element: UI ka ek hissa */}
                    <Search size={17} />
                    {/* <input> (self-closing) element: UI ka ek hissa */}
                    <input
                        // value: input ki value (query)
                        value={query}
                        // prop onChange: ye event hone par ye function chalta hai
                        onChange={(e) =>
                            // setQuery (upar ke call / list ka hissa)
                            setQuery(
                                // e (upar ke call / list ka hissa)
                                e.target
                                    // chain: pichle result par .value call karte hain
                                    .value,
                            // call ka end: setQuery(...) ke arguments yahan khatam
                            )
                        // JSX ke andar wale JS expression ka end
                        }
                        // placeholder: input khali ho to ye text dikhta hai
                        placeholder="Search city, hotel, landmark or address…"
                    // tag ka end: <input> ke props yahan khatam
                    />
                    {/* <button> element: UI ka ek hissa */}
                    <button
                        // disabled: band hone ki shart (busy)
                        disabled={busy}
                    // tag ka end: <button> ke props yahan khatam
                    >
                        {/* ternary: busy ke hisaab se alag UI dikhta hai */}
                        {busy ? (
                            // <LoaderCircle> (self-closing) element: UI ka ek hissa, class "spin-icon"
                            <LoaderCircle
                                // props size = 16 dete hain
                                size={
                                    // value: 16
                                    16
                                // JSX ke andar wale JS expression ka end
                                }
                                // className: is element par CSS class lagate hain ("spin-icon")
                                className="spin-icon"
                            // tag ka end: <LoaderCircle> ke props yahan khatam
                            />
                        // JSX ke andar wale JS expression ka end
                        ) : (
                            // value: "Search"
                            "Search"
                        // ye bracket upar ke block / call ko band karta hai
                        )}
                    {/* </button>: ye element yahan band hota hai */}
                    </button>
                {/* </form>: ye element yahan band hota hai */}
                </form>
                {/* <button> element: UI ka ek hissa, class "map-locate-button" */}
                <button
                    // className: is element par CSS class lagate hain ("map-locate-button")
                    className="map-locate-button"
                    // prop onClick: ye event hone par ye function chalta hai
                    onClick={locate}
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
            {/* <div> element: UI ka ek hissa, class "lux-map-layout" */}
            <div className="lux-map-layout">
                {/* <aside> element: UI ka ek hissa, class "lux-map-details" */}
                <aside className="lux-map-details">
                    {/* <span> element: UI ka ek hissa, class "eyebrow" */}
                    <span className="eyebrow">
                        WORLDWIDE
                        EXPLORATION
                    {/* </span>: ye element yahan band hota hai */}
                    </span>
                    {/* <h2> element: UI ka ek hissa */}
                    <h2>
                        Find your next
                        {/* <br> (self-closing) element: UI ka ek hissa */}
                        <br />
                        {/* <em> element: UI ka ek hissa */}
                        <em>
                            waypoint.
                        {/* </em>: ye element yahan band hota hai */}
                        </em>
                    {/* </h2>: ye element yahan band hota hai */}
                    </h2>
                    {/* <p> element: UI ka ek hissa */}
                    <p>
                        Explore places
                        on the map.
                        Search for a
                        destination or
                        allow location
                        access to centre
                        the map around
                        you.
                    {/* </p>: ye element yahan band hota hai */}
                    </p>
                    {/* <div> element: UI ka ek hissa, class "map-status-card" */}
                    <div className="map-status-card">
                        {/* <MapPin> (self-closing) element: UI ka ek hissa */}
                        <MapPin
                            // props size = 17 dete hain
                            size={17}
                        // tag ka end: <MapPin> ke props yahan khatam
                        />
                        {/* <span> element: UI ka ek hissa */}
                        <span>
                            {/* JSX me value dikhate hain: message */}
                            {message}
                        {/* </span>: ye element yahan band hota hai */}
                        </span>
                    {/* </div>: ye element yahan band hota hai */}
                    </div>
                    {/* agar place sach ho to hi aage ka UI dikhta hai */}
                    {place && (
                        // <div> element: UI ka ek hissa, class "map-place-card"
                        <div className="map-place-card">
                            {/* <small> element: UI ka ek hissa */}
                            <small>
                                SELECTED
                                LOCATION
                            {/* </small>: ye element yahan band hota hai */}
                            </small>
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
                            {/* <a> element: UI ka ek hissa */}
                            <a
                                // props target = "_blank" dete hain
                                target="_blank"
                                // props rel = "noreferrer" dete hain
                                rel="noreferrer"
                                // href: link ka address (`https://www.openstreetmap.org/?...)
                                href={`https://www.openstreetmap.org/?mlat=${place.lat}&mlon=${place.lng}#map=15/${place.lat}/${place.lng}`}
                            // tag ka end: <a> ke props yahan khatam
                            >
                                Open in
                                OpenStreetMap
                                ↗
                            {/* </a>: ye element yahan band hota hai */}
                            </a>
                        {/* </div>: ye element yahan band hota hai */}
                        </div>
                    // ye bracket upar ke block / call ko band karta hai
                    )}
                    {/* <div> element: UI ka ek hissa, class "map-provider-note" */}
                    <div className="map-provider-note">
                        Map data ©
                        OpenStreetMap
                        contributors.
                        Nearby listings
                        and turn-by-turn
                        routing need a
                        connected
                        places/routing
                        provider.
                    {/* </div>: ye element yahan band hota hai */}
                    </div>
                {/* </aside>: ye element yahan band hota hai */}
                </aside>
                {/* <div> element: UI ka ek hissa, class "lux-map-canvas" */}
                <div className="lux-map-canvas">
                    {/* <div> (self-closing) element: UI ka ek hissa */}
                    <div
                        // ref: is element ko code me pakadne ke liye ref
                        ref={
                            // setContainer (upar ke call / list ka hissa)
                            setContainer
                        // JSX ke andar wale JS expression ka end
                        }
                        // style: seedha CSS style dete hain
                        style={{
                            // height = "100%"
                            height: "100%",
                            // minHeight = 540
                            minHeight: 540,
                            // width = "100%"
                            width: "100%",
                        // object ka end
                        }}
                    // tag ka end: <div> ke props yahan khatam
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
