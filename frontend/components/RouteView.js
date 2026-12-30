"use client";
// File: frontend/components/RouteView.js
// Kaam: React component RouteView: screen ka ek hissa dikhata hai.
// Kahan call hoti hai: frontend/components/DirectionsPanel.js, frontend/components/RouteMap.js
// Export: export default RouteView.

// import: useEffect, useRef, useState ko package "react" se laate hain
import {
    // useEffect (upar ke call / list ka hissa)
    useEffect,
    // useRef (upar ke call / list ka hissa)
    useRef,
    // useState (upar ke call / list ka hissa)
    useState,
// ye bracket upar ke block / call ko band karta hai
} from "react";
// import: Car, Bus, TrainFront, Clock, Route, MapPin, Star, Navigation, Square ko package "lucide-react" se laate hain
import {
    // Car (upar ke call / list ka hissa)
    Car,
    // Bus (upar ke call / list ka hissa)
    Bus,
    // TrainFront (upar ke call / list ka hissa)
    TrainFront,
    // Clock (upar ke call / list ka hissa)
    Clock,
    // Route (upar ke call / list ka hissa)
    Route,
    // MapPin (upar ke call / list ka hissa)
    MapPin,
    // Star (upar ke call / list ka hissa)
    Star,
    // Navigation (upar ke call / list ka hissa)
    Navigation,
    // Square (upar ke call / list ka hissa)
    Square,
// ye bracket upar ke block / call ko band karta hai
} from "lucide-react";

// Kahan call hota hai: hoursText: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// Function hoursText(minutes): ye kaam karta hai
function hoursText(minutes) {
    // hours naam ka variable banate hain: Math.floor( minutes / 60, )
    const hours = Math.floor(
        // minutes (upar ke call / list ka hissa)
        minutes / 60,
    // call ka end: Math.floor(...) ke arguments yahan khatam
    );
    // rest naam ka variable banate hain: minutes % 60
    const rest = minutes % 60;

    // if: agar hours === 0 to neeche ka kaam hota hai
    if (hours === 0) {
        // return: rest + " min" wapas bhejte hain
        return rest + " min";
    // if block ka end
    }

    // return: hours + " h " + rest + " min" wapas bhejte hain
    return (
        // hours (upar ke call / list ka hissa)
        hours + " h " + rest + " min"
    // return ke UI / value ka end
    );
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: money: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// Function money(value): ye kaam karta hai
function money(value) {
    // return: "₹" + Number(value).toLocaleString( "en-IN", ) wapas bhejte hain
    return (
        // value: "₹"
        "₹" +
        // Number (upar ke call / list ka hissa)
        Number(value).toLocaleString(
            // argument: "en-IN"
            "en-IN",
        // call ka end: Number().toLocaleString(...) ke arguments yahan khatam
        )
    // return ke UI / value ka end
    );
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: meters: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// Do point ke beech seedhi doori (meter)
function meters(
    // parameter: lat1
    lat1,
    // parameter: lon1
    lon1,
    // parameter: lat2
    lat2,
    // parameter: lon2
    lon2,
// function ka end
) {
    // function banate hain
    const toRad = (value) =>
        // (value * Math.PI) / 180;
        (value * Math.PI) / 180;
    // dLat naam ka variable banate hain: toRad(lat2 - lat1)
    const dLat = toRad(lat2 - lat1);
    // dLon naam ka variable banate hain: toRad(lon2 - lon1)
    const dLon = toRad(lon2 - lon1);
    // x naam ka variable banate hain: Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math....
    const x =
        // Math (upar ke call / list ka hissa)
        Math.sin(dLat / 2) *
            // Math (upar ke call / list ka hissa)
            Math.sin(dLat / 2) +
        // Math (upar ke call / list ka hissa)
        Math.cos(toRad(lat1)) *
            // Math (upar ke call / list ka hissa)
            Math.cos(toRad(lat2)) *
            // Math (upar ke call / list ka hissa)
            Math.sin(dLon / 2) *
            // Math (upar ke call / list ka hissa)
            Math.sin(dLon / 2);

    // return: 6371000 * 2 * Math.atan2( Math.sqrt(x), Math.sq... wapas bhejte hain
    return (
        // value: 6371000
        6371000 *
        // value: 2
        2 *
        // Math (upar ke call / list ka hissa)
        Math.atan2(
            // Math (upar ke call / list ka hissa)
            Math.sqrt(x),
            // Math (upar ke call / list ka hissa)
            Math.sqrt(1 - x),
        // call ka end: Math.atan2(...) ke arguments yahan khatam
        )
    // return ke UI / value ka end
    );
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: distText: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// Function distText(value): ye kaam karta hai
function distText(value) {
    // if: agar value >= 1000 to neeche ka kaam hota hai
    if (value >= 1000) {
        // return: (value / 1000).toFixed(1) + " km" wapas bhejte hain
        return (
            // (value / 1000).toFixed(1) +
            (value / 1000).toFixed(1) +
            // value: " km"
            " km"
        // return ke UI / value ka end
        );
    // if block ka end
    }

    // return: Math.round(value / 10) * 10 + " m" wapas bhejte hain
    return (
        // Math (upar ke call / list ka hissa)
        Math.round(value / 10) * 10 +
        // value: " m"
        " m"
    // return ke UI / value ka end
    );
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: RouteView: dusri files me call hota hai -> frontend/components/DirectionsPanel.js, frontend/components/RouteMap.js; export hota hai aur frontend/components/DirectionsPanel.js, frontend/components/RouteMap.js me import / require hota hai
// Route ka map (page ke andar hi), distance, time, approx price aur turn-by-turn steps
// props.route  : backend /api/route ka jawab
// props.places : ghumne / khane ki jagah (lat, lon wali list)
// props.showPrices : cab, bus, train ka approx price dikhana hai ya nahi
export default function RouteView(
    // parameter: props
    props,
// function ka end
) {
    // route naam ka variable banate hain: props.route
    const route = props.route;
    // places naam ka variable banate hain: props.places || []
    const places = props.places || [];
    // useState: container, setContainer (state value aur use badalne wala function)
    const [container, setContainer] =
        // useState (upar ke call / list ka hissa)
        useState(null);
    // useState: mapState, setMapState (state value aur use badalne wala function)
    const [mapState, setMapState] =
        // useState (upar ke call / list ka hissa)
        useState(null);
    // useState: focus, setFocus (state value aur use badalne wala function)
    const [focus, setFocus] =
        // useState (upar ke call / list ka hissa)
        useState(-1);
    // Live navigation (Start button)
    const [navOn, setNavOn] =
        // useState (upar ke call / list ka hissa)
        useState(false);
    // useState: navPos, setNavPos (state value aur use badalne wala function)
    const [navPos, setNavPos] =
        // useState (upar ke call / list ka hissa)
        useState(null);
    // useState: navStep, setNavStep (state value aur use badalne wala function)
    const [navStep, setNavStep] =
        // useState (upar ke call / list ka hissa)
        useState(0);
    // useState: navError, setNavError (state value aur use badalne wala function)
    const [navError, setNavError] =
        // useState (upar ke call / list ka hissa)
        useState("");
    // useRef: element ya value ko yaad rakhne ke liye ref
    const meMarker = useRef(null);

    // Map banana. Leaflet browser me hi load hota hai (server par window nahi hota)
    useEffect(() => {
        // if: agar !container || !route to neeche ka kaam hota hai
        if (!container || !route) {
            // return: undefined wapas bhejte hain
            return undefined;
        // if block ka end
        }

        // cancelled naam ka variable banate hain: false
        let cancelled = false;
        // map naam ka variable banate hain: null
        let map = null;

        // .then: promise ka jawab aane par ye kaam chalta hai
        import("leaflet").then(
            // argument: (module) => { if (cancelled) { return...
            (module) => {
                // if: agar cancelled to neeche ka kaam hota hai
                if (cancelled) {
                    // return: function yahin rok dete hain
                    return;
                // if block ka end
                }

                // L naam ka variable banate hain: module.default || module
                const L =
                    // module (upar ke call / list ka hissa)
                    module.default ||
                    // module (upar ke call / list ka hissa)
                    module;

                // map me nayi value rakhte hain
                map = L.map(container, {
                    // scrollWheelZoom = false
                    scrollWheelZoom: false,
                // object ka end
                });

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

                // line naam ka variable banate hain: L.polyline( route.points, { color: "#17301f", w...
                const line = L.polyline(
                    // route (upar ke call / list ka hissa)
                    route.points,
                    // argument: { color: "#17301f", weight: 5, opacit...
                    {
                        // color = "#17301f"
                        color: "#17301f",
                        // weight = 5
                        weight: 5,
                        // opacity = 0.85
                        opacity: 0.85,
                    // object ka end
                    },
                // call ka end: L.polyline(...) ke arguments yahan khatam
                ).addTo(map);

                // start naam ka variable banate hain: L.divIcon( { className: "rv-pin start", html: "...
                const start = L.divIcon(
                    // argument: { className: "rv-pin start", html: "<...
                    {
                        // className = "rv-pin start"
                        className:
                            // value: "rv-pin start"
                            "rv-pin start",
                        // html = "<span>A</span>"
                        html: "<span>A</span>",
                        // iconSize: list (array) shuru
                        iconSize: [
                            // list ka item: 30
                            30, 30,
                        // list (array) ka end
                        ],
                        // iconAnchor: list (array) shuru
                        iconAnchor: [
                            // list ka item: 15
                            15, 15,
                        // list (array) ka end
                        ],
                    // object ka end
                    },
                // call ka end: L.divIcon(...) ke arguments yahan khatam
                );
                // end naam ka variable banate hain: L.divIcon({ className: "rv-pin end", html: "<sp...
                const end = L.divIcon({
                    // className = "rv-pin end"
                    className:
                        // value: "rv-pin end"
                        "rv-pin end",
                    // html = "<span>B</span>"
                    html: "<span>B</span>",
                    // iconSize: list (array) shuru
                    iconSize: [30, 30],
                    // iconAnchor: list (array) shuru
                    iconAnchor: [
                        // list ka item: 15
                        15, 15,
                    // list (array) ka end
                    ],
                // object ka end
                });

                // L.marker().addTo().bindPopup ko call karte hain
                L.marker(
                    // argument: [ route.from.lat, route.from.lon, ]
                    [
                        // route (upar ke call / list ka hissa)
                        route.from.lat,
                        // route (upar ke call / list ka hissa)
                        route.from.lon,
                    // list (array) ka end
                    ],
                    // argument: { icon: start }
                    { icon: start },
                // call ka end: L.marker(...) ke arguments yahan khatam
                )
                    // chain: pichle result par .addTo call karte hain
                    .addTo(map)
                    // chain: pichle result par .bindPopup call karte hain
                    .bindPopup(
                        // route (upar ke call / list ka hissa)
                        route.from
                            // chain: pichle result par .name call karte hain
                            .name ||
                            // value: "Start"
                            "Start",
                    // call ka end: L.marker().addTo().bindPopup(...) ke arguments yahan khatam
                    );
                // L.marker().addTo().bindPopup ko call karte hain
                L.marker(
                    // argument: [ route.to.lat, route.to.lon, ]
                    [
                        // route (upar ke call / list ka hissa)
                        route.to.lat,
                        // route (upar ke call / list ka hissa)
                        route.to.lon,
                    // list (array) ka end
                    ],
                    // argument: { icon: end }
                    { icon: end },
                // call ka end: L.marker(...) ke arguments yahan khatam
                )
                    // chain: pichle result par .addTo call karte hain
                    .addTo(map)
                    // chain: pichle result par .bindPopup call karte hain
                    .bindPopup(
                        // route (upar ke call / list ka hissa)
                        route.to.name ||
                            // value: "Destination"
                            "Destination",
                    // call ka end: L.marker().addTo().bindPopup(...) ke arguments yahan khatam
                    );

                // markers naam ka variable banate hain: places .filter( (place) => place.lat && place.l...
                const markers = places
                    // .filter: list ke items par kaam karta hai
                    .filter(
                        // argument: (place) => place.lat && place.lon
                        (place) =>
                            // place (upar ke call / list ka hissa)
                            place.lat &&
                            // place (upar ke call / list ka hissa)
                            place.lon,
                    // call ka end: places.filter(...) ke arguments yahan khatam
                    )
                    // .map: list ke items par kaam karta hai
                    .map(
                        // argument: ( place, index, ) => { const icon = L...
                        (
                            // parameter: place
                            place,
                            // parameter: index
                            index,
                        // function ka end
                        ) => {
                            // icon naam ka variable banate hain: L.divIcon( { className: "rv-pin spot", html: "<...
                            const icon =
                                // L (upar ke call / list ka hissa)
                                L.divIcon(
                                    // argument: { className: "rv-pin spot", html: "<s...
                                    {
                                        // className = "rv-pin spot"
                                        className:
                                            // value: "rv-pin spot"
                                            "rv-pin spot",
                                        // html = "<span>" + (index + 1) + "</span>"
                                        html:
                                            // value: "<span>"
                                            "<span>" +
                                            // (index +
                                            (index +
                                                // value: 1
                                                1) +
                                            // value: "</span>"
                                            "</span>",
                                        // iconSize: list (array) shuru
                                        iconSize:
                                            // [
                                            [
                                                // list ka item: 26
                                                26,
                                                // list ka item: 26
                                                26,
                                            // list (array) ka end
                                            ],
                                        // iconAnchor: list (array) shuru
                                        iconAnchor:
                                            // [
                                            [
                                                // list ka item: 13
                                                13,
                                                // list ka item: 13
                                                13,
                                            // list (array) ka end
                                            ],
                                    // object ka end
                                    },
                                // call ka end: L.divIcon(...) ke arguments yahan khatam
                                );

                            // return: L.marker( [ Number( place.lat, ), Number( place... wapas bhejte hain
                            return L.marker(
                                // argument: [ Number( place.lat, ), Number( place...
                                [
                                    // Number (upar ke call / list ka hissa)
                                    Number(
                                        // place (upar ke call / list ka hissa)
                                        place.lat,
                                    // call ka end: Number(...) ke arguments yahan khatam
                                    ),
                                    // Number (upar ke call / list ka hissa)
                                    Number(
                                        // place (upar ke call / list ka hissa)
                                        place.lon,
                                    // call ka end: Number(...) ke arguments yahan khatam
                                    ),
                                // list (array) ka end
                                ],
                                // argument: { icon: icon, }
                                {
                                    // icon = icon
                                    icon: icon,
                                // object ka end
                                },
                            // call ka end: L.marker(...) ke arguments yahan khatam
                            )
                                // chain: pichle result par .addTo call karte hain
                                .addTo(
                                    // argument: map
                                    map,
                                // call ka end: L.marker().addTo(...) ke arguments yahan khatam
                                )
                                // chain: pichle result par .bindPopup call karte hain
                                .bindPopup(
                                    // place (upar ke call / list ka hissa)
                                    place.name ||
                                        // place (upar ke call / list ka hissa)
                                        place.title ||
                                        // value: "Place"
                                        "Place",
                                // call ka end: L.marker().addTo().bindPopup(...) ke arguments yahan khatam
                                );
                        // function ka end (yahan function band hota hai)
                        },
                    // call ka end: places.filter().map(...) ke arguments yahan khatam
                    );

                // map.fitBounds ko call karte hain
                map.fitBounds(
                    // line (upar ke call / list ka hissa)
                    line.getBounds(),
                    // argument: { padding: [ 30, 30, ], }
                    {
                        // padding: list (array) shuru
                        padding: [
                            // list ka item: 30
                            30, 30,
                        // list (array) ka end
                        ],
                    // object ka end
                    },
                // call ka end: map.fitBounds(...) ke arguments yahan khatam
                );

                // Size theek karne ke liye
                map.invalidateSize();

                // setMapState: MapState state ki value badalte hain (screen dobara banti hai)
                setMapState({
                    // map = map
                    map: map,
                    // markers = markers
                    markers: markers,
                // object ka end
                });
            // function ka end (yahan function band hota hai)
            },
        // call ka end: .then(...) ke arguments yahan khatam
        );

        // return: () => { cancelled = true; setMapState(null); if... wapas bhejte hain
        return () => {
            // cancelled me nayi value rakhte hain
            cancelled = true;
            // setMapState: MapState state ki value badalte hain (screen dobara banti hai)
            setMapState(null);

            // if: agar map to neeche ka kaam hota hai
            if (map) {
                // map.remove ko call karte hain
                map.remove();
            // if block ka end
            }
        // function ka end (yahan function band hota hai)
        };
    // function ka end (yahan function band hota hai)
    }, [
        // list ka item: container
        container,
        // list ka item: route
        route,
        // places (upar ke call / list ka hissa)
        places.length,
    // list (array) ka end
    ]);

    // List me kisi jagah par click karte hi map us par jaye
    useEffect(() => {
        // if: agar !mapState || focus < 0 || !mapState.markers[focus] to neeche ka kaam hota hai
        if (
            // !mapState ||
            !mapState ||
            // focus (upar ke call / list ka hissa)
            focus < 0 ||
            // !mapState.markers[focus]
            !mapState.markers[focus]
        // if ka end
        ) {
            // return: function yahin rok dete hain
            return;
        // if block ka end
        }

        // marker naam ka variable banate hain: mapState.markers[focus]
        const marker =
            // mapState (upar ke call / list ka hissa)
            mapState.markers[focus];
        // mapState.map.flyTo ko call karte hain
        mapState.map.flyTo(
            // marker (upar ke call / list ka hissa)
            marker.getLatLng(),
            // argument: 15
            15,
            // argument: { duration: 0.8 }
            { duration: 0.8 },
        // call ka end: mapState.map.flyTo(...) ke arguments yahan khatam
        );
        // marker.openPopup ko call karte hain
        marker.openPopup();
    // function ka end (yahan function band hota hai)
    }, [focus]);

    // Start dabate hi GPS follow shuru
    useEffect(() => {
        // if: agar !navOn to neeche ka kaam hota hai
        if (!navOn) {
            // return: undefined wapas bhejte hain
            return undefined;
        // if block ka end
        }

        // if: agar !navigator.geolocation to neeche ka kaam hota hai
        if (!navigator.geolocation) {
            // setNavError: NavError state ki value badalte hain (screen dobara banti hai)
            setNavError(
                // argument: "This browser cannot share live locat...
                "This browser cannot share live location.",
            // call ka end: setNavError(...) ke arguments yahan khatam
            );
            // setNavOn: NavOn state ki value badalte hain (screen dobara banti hai)
            setNavOn(false);
            // return: undefined wapas bhejte hain
            return undefined;
        // if block ka end
        }

        // setNavError: NavError state ki value badalte hain (screen dobara banti hai)
        setNavError("");

        // watchId naam ka variable banate hain: navigator.geolocation.watchPosition( (position)...
        const watchId =
            // navigator (upar ke call / list ka hissa)
            navigator.geolocation.watchPosition(
                // argument: (position) => { setNavPos({ lat: posi...
                (position) => {
                    // setNavPos: NavPos state ki value badalte hain (screen dobara banti hai)
                    setNavPos({
                        // lat = position .coords .latitude
                        lat: position
                            // chain: pichle result par .coords call karte hain
                            .coords
                            // chain: pichle result par .latitude call karte hain
                            .latitude,
                        // lon = position .coords .longitude
                        lon: position
                            // chain: pichle result par .coords call karte hain
                            .coords
                            // chain: pichle result par .longitude call karte hain
                            .longitude,
                    // object ka end
                    });
                // function ka end (yahan function band hota hai)
                },
                // argument: (problem) => { setNavError( "Live loc...
                (problem) => {
                    // setNavError: NavError state ki value badalte hain (screen dobara banti hai)
                    setNavError(
                        // value: "Live location problem: "
                        "Live location problem: " +
                            // problem (upar ke call / list ka hissa)
                            problem.message,
                    // call ka end: setNavError(...) ke arguments yahan khatam
                    );
                // function ka end (yahan function band hota hai)
                },
                // argument: { enableHighAccuracy: true, maximumAg...
                {
                    // enableHighAccuracy = true
                    enableHighAccuracy: true,
                    // maximumAge = 2000
                    maximumAge: 2000,
                    // timeout = 20000
                    timeout: 20000,
                // object ka end
                },
            // call ka end: navigator.geolocation.watch...(...) ke arguments yahan khatam
            );

        // return: () => { navigator.geolocation.clearWatch( watch... wapas bhejte hain
        return () => {
            // navigator.geolocation.clearWatch ko call karte hain
            navigator.geolocation.clearWatch(
                // argument: watchId
                watchId,
            // call ka end: navigator.geolocation.clear...(...) ke arguments yahan khatam
            );
        // function ka end (yahan function band hota hai)
        };
    // function ka end (yahan function band hota hai)
    }, [navOn]);

    // Position badalte hi neela dot aur map follow, aur agla turn
    useEffect(() => {
        // if: agar !navOn || !navPos || !mapState || !route to neeche ka kaam hota hai
        if (
            // !navOn ||
            !navOn ||
            // !navPos ||
            !navPos ||
            // !mapState ||
            !mapState ||
            // !route
            !route
        // if ka end
        ) {
            // return: function yahin rok dete hain
            return;
        // if block ka end
        }

        // .then: promise ka jawab aane par ye kaam chalta hai
        import("leaflet").then(
            // argument: (module) => { const L = module.defaul...
            (module) => {
                // L naam ka variable banate hain: module.default || module
                const L =
                    // module (upar ke call / list ka hissa)
                    module.default ||
                    // module (upar ke call / list ka hissa)
                    module;
                // here naam ki list (array) banate hain
                const here = [
                    // navPos (upar ke call / list ka hissa)
                    navPos.lat,
                    // navPos (upar ke call / list ka hissa)
                    navPos.lon,
                // list (array) ka end
                ];

                // if: agar !meMarker.current to neeche ka kaam hota hai
                if (!meMarker.current) {
                    // icon naam ka variable banate hain: L.divIcon({ className: "rv-me", html: "<span></...
                    const icon =
                        // L (upar ke call / list ka hissa)
                        L.divIcon({
                            // className = "rv-me"
                            className:
                                // value: "rv-me"
                                "rv-me",
                            // html = "<span></span>"
                            html: "<span></span>",
                            // iconSize: list (array) shuru
                            iconSize: [
                                // list ka item: 22
                                22, 22,
                            // list (array) ka end
                            ],
                            // iconAnchor: list (array) shuru
                            iconAnchor:
                                // [
                                [
                                    // list ka item: 11
                                    11,
                                    // list ka item: 11
                                    11,
                                // list (array) ka end
                                ],
                        // object ka end
                        });
                    // meMarker.current me nayi value rakhte hain
                    meMarker.current =
                        // L (upar ke call / list ka hissa)
                        L.marker(here, {
                            // icon = icon
                            icon: icon,
                            // zIndexOffset = 1000
                            zIndexOffset: 1000,
                        // object ka end
                        }).addTo(
                            // mapState (upar ke call / list ka hissa)
                            mapState.map,
                        // call ka end: L.marker().addTo(...) ke arguments yahan khatam
                        );
                // else: agar upar ki shart galat ho to ye chalta hai
                } else {
                    // meMarker.current.setLatLng ko call karte hain
                    meMarker.current.setLatLng(
                        // argument: here
                        here,
                    // call ka end: meMarker.current.setLatLng(...) ke arguments yahan khatam
                    );
                // if block ka end
                }

                // mapState.map.setView ko call karte hain
                mapState.map.setView(
                    // argument: here
                    here,
                    // Math (upar ke call / list ka hissa)
                    Math.max(
                        // mapState (upar ke call / list ka hissa)
                        mapState.map.getZoom(),
                        // argument: 16
                        16,
                    // call ka end: Math.max(...) ke arguments yahan khatam
                    ),
                // call ka end: mapState.map.setView(...) ke arguments yahan khatam
                );
            // function ka end (yahan function band hota hai)
            },
        // call ka end: .then(...) ke arguments yahan khatam
        );

        // steps naam ka variable banate hain: route.steps || []
        const steps = route.steps || [];
        // upcoming naam ka variable banate hain: steps[navStep + 1]
        const upcoming =
            // steps (upar ke call / list ka hissa)
            steps[navStep + 1];

        // if: agar upcoming && upcoming.lat !== undefined && meters( navPos.lat, navPo... to neeche ka kaam hota hai
        if (
            // upcoming (upar ke call / list ka hissa)
            upcoming &&
            // upcoming (upar ke call / list ka hissa)
            upcoming.lat !==
                // undefined (upar ke call / list ka hissa)
                undefined &&
            // meters (upar ke call / list ka hissa)
            meters(
                // navPos (upar ke call / list ka hissa)
                navPos.lat,
                // navPos (upar ke call / list ka hissa)
                navPos.lon,
                // upcoming (upar ke call / list ka hissa)
                upcoming.lat,
                // upcoming (upar ke call / list ka hissa)
                upcoming.lon,
            // call ka end: meters(...) ke arguments yahan khatam
            ) < 40
        // if ka end
        ) {
            // setNavStep: NavStep state ki value badalte hain (screen dobara banti hai)
            setNavStep(navStep + 1);
        // if block ka end
        }
    // function ka end (yahan function band hota hai)
    }, [navPos]);

    // Function stopNav(): ye kaam karta hai
    function stopNav() {
        // setNavOn: NavOn state ki value badalte hain (screen dobara banti hai)
        setNavOn(false);
        // setNavPos: NavPos state ki value badalte hain (screen dobara banti hai)
        setNavPos(null);
        // setNavStep: NavStep state ki value badalte hain (screen dobara banti hai)
        setNavStep(0);

        // if: agar meMarker.current to neeche ka kaam hota hai
        if (meMarker.current) {
            // meMarker.current.remove ko call karte hain
            meMarker.current.remove();
            // meMarker.current me nayi value rakhte hain
            meMarker.current = null;
        // if block ka end
        }

        // if: agar mapState && route to neeche ka kaam hota hai
        if (mapState && route) {
            // mapState.map.fitBounds ko call karte hain
            mapState.map.fitBounds(
                // route (upar ke call / list ka hissa)
                route.points,
                // argument: { padding: [30, 30] }
                { padding: [30, 30] },
            // call ka end: mapState.map.fitBounds(...) ke arguments yahan khatam
            );
        // if block ka end
        }
    // function ka end (yahan function band hota hai)
    }

    // if: agar !route to neeche ka kaam hota hai
    if (!route) {
        // return: null wapas bhejte hain
        return null;
    // if block ka end
    }

    // navSteps naam ka variable banate hain: route.steps || []
    const navSteps = route.steps || [];
    // nextStep naam ka variable banate hain: navSteps[navStep + 1]
    const nextStep =
        // navSteps (upar ke call / list ka hissa)
        navSteps[navStep + 1];
    // toNext naam ka variable banate hain: navPos && nextStep && nextStep.lat !== undefine...
    const toNext =
        // navPos (upar ke call / list ka hissa)
        navPos &&
        // nextStep (upar ke call / list ka hissa)
        nextStep &&
        // nextStep (upar ke call / list ka hissa)
        nextStep.lat !== undefined
            // ternary: shart sach ho to ye value / UI
            ? meters(
                  // navPos (upar ke call / list ka hissa)
                  navPos.lat,
                  // navPos (upar ke call / list ka hissa)
                  navPos.lon,
                  // nextStep (upar ke call / list ka hissa)
                  nextStep.lat,
                  // nextStep (upar ke call / list ka hissa)
                  nextStep.lon,
              // call ka end: meters(...) ke arguments yahan khatam
              )
            // ternary: shart galat ho to ye value / UI
            : null;
    // toEnd naam ka variable banate hain: navPos ? meters( navPos.lat, navPos.lon, route....
    const toEnd = navPos
        // ternary: shart sach ho to ye value / UI
        ? meters(
              // navPos (upar ke call / list ka hissa)
              navPos.lat,
              // navPos (upar ke call / list ka hissa)
              navPos.lon,
              // route (upar ke call / list ka hissa)
              route.to.lat,
              // route (upar ke call / list ka hissa)
              route.to.lon,
          // call ka end: meters(...) ke arguments yahan khatam
          )
        // ternary: shart galat ho to ye value / UI
        : null;
    // arrived naam ka variable banate hain: toEnd !== null && toEnd < 50
    const arrived =
        // toEnd (upar ke call / list ka hissa)
        toEnd !== null && toEnd < 50;

    // prices naam ka variable banate hain: route.prices
    const prices = route.prices;

    // return: screen par ye UI (JSX) dikhate hain
    return (
        // <div> element: UI ka ek hissa, class "rv"
        <div className="rv">
            {/* <div> element: UI ka ek hissa, class "rv-summary" */}
            <div className="rv-summary">
                {/* <div> element: UI ka ek hissa */}
                <div>
                    {/* <Route> (self-closing) element: UI ka ek hissa */}
                    <Route size={18} />
                    {/* <b> element: UI ka ek hissa */}
                    <b>
                        {/* JSX me value dikhate hain: route.distanceKm */}
                        {
                            // route (upar ke call / list ka hissa)
                            route.distanceKm
                        // JSX ke andar wale JS expression ka end
                        }{" "}
                        km
                    {/* </b>: ye element yahan band hota hai */}
                    </b>
                    {/* <span> element: UI ka ek hissa */}
                    <span>by road</span>
                {/* </div>: ye element yahan band hota hai */}
                </div>
                {/* <div> element: UI ka ek hissa */}
                <div>
                    {/* <Clock> (self-closing) element: UI ka ek hissa */}
                    <Clock size={18} />
                    {/* <b> element: UI ka ek hissa */}
                    <b>
                        {/* JSX me value dikhate hain: hoursText( route.durationMin, ) */}
                        {hoursText(
                            // route (upar ke call / list ka hissa)
                            route.durationMin,
                        // call ka end: hoursText(...) ke arguments yahan khatam
                        )}
                    {/* </b>: ye element yahan band hota hai */}
                    </b>
                    {/* <span> element: UI ka ek hissa */}
                    <span>by car</span>
                {/* </div>: ye element yahan band hota hai */}
                </div>
                {/* <div> element: UI ka ek hissa, class "rv-names" */}
                <div className="rv-names">
                    {/* <span> element: UI ka ek hissa */}
                    <span>
                        {/* <i> element: UI ka ek hissa, class "rv-dot a" */}
                        <i className="rv-dot a">
                            A
                        {/* </i>: ye element yahan band hota hai */}
                        </i>{" "}
                        {/* JSX me value dikhate hain: route.from .name */}
                        {
                            // route (upar ke call / list ka hissa)
                            route.from
                                // chain: pichle result par .name call karte hain
                                .name
                        // JSX ke andar wale JS expression ka end
                        }
                    {/* </span>: ye element yahan band hota hai */}
                    </span>
                    {/* <span> element: UI ka ek hissa */}
                    <span>
                        {/* <i> element: UI ka ek hissa, class "rv-dot b" */}
                        <i className="rv-dot b">
                            B
                        {/* </i>: ye element yahan band hota hai */}
                        </i>{" "}
                        {/* JSX me value dikhate hain: route.to.name */}
                        {route.to.name}
                    {/* </span>: ye element yahan band hota hai */}
                    </span>
                {/* </div>: ye element yahan band hota hai */}
                </div>
            {/* </div>: ye element yahan band hota hai */}
            </div>

            {/* <div> element: UI ka ek hissa, class "rv-nav-bar" */}
            <div className="rv-nav-bar">
                {/* ternary: !navOn ke hisaab se alag UI dikhta hai */}
                {!navOn ? (
                    // <button> element: UI ka ek hissa, class "rv-start"
                    <button
                        // type: element ka type ("button")
                        type="button"
                        // className: is element par CSS class lagate hain ("rv-start")
                        className="rv-start"
                        // prop onClick: ye event hone par ye function chalta hai
                        onClick={() =>
                            // setNavOn (upar ke call / list ka hissa)
                            setNavOn(
                                // argument: true
                                true,
                            // call ka end: setNavOn(...) ke arguments yahan khatam
                            )
                        // JSX ke andar wale JS expression ka end
                        }
                    // tag ka end: <button> ke props yahan khatam
                    >
                        {/* <Navigation> (self-closing) element: UI ka ek hissa */}
                        <Navigation
                            // props size = 16 dete hain
                            size={16}
                        // tag ka end: <Navigation> ke props yahan khatam
                        />{" "}
                        Start
                    {/* </button>: ye element yahan band hota hai */}
                    </button>
                // JSX ke andar wale JS expression ka end
                ) : (
                    // <button> element: UI ka ek hissa, class "rv-stop"
                    <button
                        // type: element ka type ("button")
                        type="button"
                        // className: is element par CSS class lagate hain ("rv-stop")
                        className="rv-stop"
                        // prop onClick: ye event hone par ye function chalta hai
                        onClick={
                            // stopNav (upar ke call / list ka hissa)
                            stopNav
                        // JSX ke andar wale JS expression ka end
                        }
                    // tag ka end: <button> ke props yahan khatam
                    >
                        {/* <Square> (self-closing) element: UI ka ek hissa */}
                        <Square
                            // props size = 14 dete hain
                            size={14}
                        // tag ka end: <Square> ke props yahan khatam
                        />{" "}
                        Stop
                    {/* </button>: ye element yahan band hota hai */}
                    </button>
                // ye bracket upar ke block / call ko band karta hai
                )}
                {/* ternary: navError ke hisaab se alag UI dikhta hai */}
                {navError ? (
                    // <span> element: UI ka ek hissa, class "dir-error"
                    <span className="dir-error">
                        {/* JSX me value dikhate hain: navError */}
                        {navError}
                    {/* </span>: ye element yahan band hota hai */}
                    </span>
                // JSX ke andar wale JS expression ka end
                ) : null}
            {/* </div>: ye element yahan band hota hai */}
            </div>

            {/* ternary: navOn ke hisaab se alag UI dikhta hai */}
            {navOn ? (
                // <div> element: UI ka ek hissa, class "rv-nav-card"
                <div className="rv-nav-card">
                    {/* ternary: !navPos ke hisaab se alag UI dikhta hai */}
                    {!navPos ? (
                        // <b> element: UI ka ek hissa
                        <b>
                            Finding your
                            live
                            location...
                        {/* </b>: ye element yahan band hota hai */}
                        </b>
                    // JSX ke andar wale JS expression ka end
                    ) : arrived ? (
                        // <b> element: UI ka ek hissa
                        <b>
                            You have
                            arrived at{" "}
                            {/* JSX me value dikhate hain: route.to .name */}
                            {
                                // route (upar ke call / list ka hissa)
                                route.to
                                    // chain: pichle result par .name call karte hain
                                    .name
                            // JSX ke andar wale JS expression ka end
                            }
                        {/* </b>: ye element yahan band hota hai */}
                        </b>
                    // JSX ke andar wale JS expression ka end
                    ) : (
                        // <> fragment: bina extra tag ke bachchon ko group karta hai
                        <>
                            {/* <b> element: UI ka ek hissa */}
                            <b>
                                {/* ternary: nextStep ke hisaab se alag UI dikhta hai */}
                                {nextStep
                                    // ternary: shart sach ho to ye value / UI
                                    ? (toNext !==
                                      // value: null
                                      null
                                          // ternary: shart sach ho to ye value / UI
                                          ? "In " +
                                            // distText (upar ke call / list ka hissa)
                                            distText(
                                                // argument: toNext
                                                toNext,
                                            // call ka end: distText(...) ke arguments yahan khatam
                                            ) +
                                            // value: ": "
                                            ": "
                                          // ternary: shart galat ho to ye value / UI
                                          : "") +
                                      // nextStep (upar ke call / list ka hissa)
                                      nextStep.text
                                    // ternary: shart galat ho to ye value / UI
                                    : "Head to " +
                                      // route (upar ke call / list ka hissa)
                                      route
                                          // chain: pichle result par .to call karte hain
                                          .to
                                          // chain: pichle result par .name call karte hain
                                          .name}
                            {/* </b>: ye element yahan band hota hai */}
                            </b>
                            {/* <small> element: UI ka ek hissa */}
                            <small>
                                {/* JSX me value dikhate hain: distText( toEnd, ) */}
                                {distText(
                                    // argument: toEnd
                                    toEnd,
                                // call ka end: distText(...) ke arguments yahan khatam
                                )}{" "}
                                left to
                                destination
                            {/* </small>: ye element yahan band hota hai */}
                            </small>
                        {/* </>: ye element yahan band hota hai */}
                        </>
                    // ye bracket upar ke block / call ko band karta hai
                    )}
                {/* </div>: ye element yahan band hota hai */}
                </div>
            // JSX ke andar wale JS expression ka end
            ) : null}

            {/* <div> (self-closing) element: UI ka ek hissa, class "rv-map" */}
            <div
                // className: is element par CSS class lagate hain ("rv-map")
                className="rv-map"
                // ref: is element ko code me pakadne ke liye ref
                ref={setContainer}
            // tag ka end: <div> ke props yahan khatam
            />

            {/* ternary: props.showPrices ke hisaab se alag UI dikhta hai */}
            {props.showPrices ? (
                // <div> element: UI ka ek hissa, class "rv-prices"
                <div className="rv-prices">
                    {/* <h4> element: UI ka ek hissa */}
                    <h4>
                        Approximate fare
                        for{" "}
                        {/* JSX me value dikhate hain: route.distanceKm */}
                        {
                            // route (upar ke call / list ka hissa)
                            route.distanceKm
                        // JSX ke andar wale JS expression ka end
                        }{" "}
                        km
                    {/* </h4>: ye element yahan band hota hai */}
                    </h4>
                    {/* <div> element: UI ka ek hissa, class "rv-price-grid" */}
                    <div className="rv-price-grid">
                        {/* <div> element: UI ka ek hissa */}
                        <div>
                            {/* <Car> (self-closing) element: UI ka ek hissa */}
                            <Car
                                // props size = 18 dete hain
                                size={
                                    // value: 18
                                    18
                                // JSX ke andar wale JS expression ka end
                                }
                            // tag ka end: <Car> ke props yahan khatam
                            />
                            {/* <span> element: UI ka ek hissa */}
                            <span>
                                Cab Mini
                            {/* </span>: ye element yahan band hota hai */}
                            </span>
                            {/* <b> element: UI ka ek hissa */}
                            <b>
                                {/* JSX me value dikhate hain: money( prices.cabMini, ) */}
                                {money(
                                    // prices (upar ke call / list ka hissa)
                                    prices.cabMini,
                                // call ka end: money(...) ke arguments yahan khatam
                                )}
                            {/* </b>: ye element yahan band hota hai */}
                            </b>
                        {/* </div>: ye element yahan band hota hai */}
                        </div>
                        {/* <div> element: UI ka ek hissa */}
                        <div>
                            {/* <Car> (self-closing) element: UI ka ek hissa */}
                            <Car
                                // props size = 18 dete hain
                                size={
                                    // value: 18
                                    18
                                // JSX ke andar wale JS expression ka end
                                }
                            // tag ka end: <Car> ke props yahan khatam
                            />
                            {/* <span> element: UI ka ek hissa */}
                            <span>
                                Cab
                                Sedan
                            {/* </span>: ye element yahan band hota hai */}
                            </span>
                            {/* <b> element: UI ka ek hissa */}
                            <b>
                                {/* JSX me value dikhate hain: money( prices.cabSedan, ) */}
                                {money(
                                    // prices (upar ke call / list ka hissa)
                                    prices.cabSedan,
                                // call ka end: money(...) ke arguments yahan khatam
                                )}
                            {/* </b>: ye element yahan band hota hai */}
                            </b>
                        {/* </div>: ye element yahan band hota hai */}
                        </div>
                        {/* <div> element: UI ka ek hissa */}
                        <div>
                            {/* <Car> (self-closing) element: UI ka ek hissa */}
                            <Car
                                // props size = 18 dete hain
                                size={
                                    // value: 18
                                    18
                                // JSX ke andar wale JS expression ka end
                                }
                            // tag ka end: <Car> ke props yahan khatam
                            />
                            {/* <span> element: UI ka ek hissa */}
                            <span>
                                Cab SUV
                            {/* </span>: ye element yahan band hota hai */}
                            </span>
                            {/* <b> element: UI ka ek hissa */}
                            <b>
                                {/* JSX me value dikhate hain: money( prices.cabSuv, ) */}
                                {money(
                                    // prices (upar ke call / list ka hissa)
                                    prices.cabSuv,
                                // call ka end: money(...) ke arguments yahan khatam
                                )}
                            {/* </b>: ye element yahan band hota hai */}
                            </b>
                        {/* </div>: ye element yahan band hota hai */}
                        </div>
                        {/* <div> element: UI ka ek hissa */}
                        <div>
                            {/* <Bus> (self-closing) element: UI ka ek hissa */}
                            <Bus
                                // props size = 18 dete hain
                                size={
                                    // value: 18
                                    18
                                // JSX ke andar wale JS expression ka end
                                }
                            // tag ka end: <Bus> ke props yahan khatam
                            />
                            {/* <span> element: UI ka ek hissa */}
                            <span>
                                Bus
                            {/* </span>: ye element yahan band hota hai */}
                            </span>
                            {/* <b> element: UI ka ek hissa */}
                            <b>
                                {/* JSX me value dikhate hain: money( prices.bus, ) */}
                                {money(
                                    // prices (upar ke call / list ka hissa)
                                    prices.bus,
                                // call ka end: money(...) ke arguments yahan khatam
                                )}
                            {/* </b>: ye element yahan band hota hai */}
                            </b>
                        {/* </div>: ye element yahan band hota hai */}
                        </div>
                        {/* <div> element: UI ka ek hissa */}
                        <div>
                            {/* <TrainFront> (self-closing) element: UI ka ek hissa */}
                            <TrainFront
                                // props size = 18 dete hain
                                size={
                                    // value: 18
                                    18
                                // JSX ke andar wale JS expression ka end
                                }
                            // tag ka end: <TrainFront> ke props yahan khatam
                            />
                            {/* <span> element: UI ka ek hissa */}
                            <span>
                                Train
                            {/* </span>: ye element yahan band hota hai */}
                            </span>
                            {/* <b> element: UI ka ek hissa */}
                            <b>
                                {/* JSX me value dikhate hain: money( prices.train, ) */}
                                {money(
                                    // prices (upar ke call / list ka hissa)
                                    prices.train,
                                // call ka end: money(...) ke arguments yahan khatam
                                )}
                            {/* </b>: ye element yahan band hota hai */}
                            </b>
                        {/* </div>: ye element yahan band hota hai */}
                        </div>
                    {/* </div>: ye element yahan band hota hai */}
                    </div>
                    {/* <small> element: UI ka ek hissa */}
                    <small>
                        {/* JSX me value dikhate hain: route.note */}
                        {route.note}
                    {/* </small>: ye element yahan band hota hai */}
                    </small>
                {/* </div>: ye element yahan band hota hai */}
                </div>
            // JSX ke andar wale JS expression ka end
            ) : null}

            {/* ternary: route.steps && route.steps.lengt... ke hisaab se alag UI dikhta hai */}
            {route.steps &&
            // route (upar ke call / list ka hissa)
            route.steps.length > 0 ? (
                // <details> element: UI ka ek hissa, class "rv-steps"
                <details
                    // className: is element par CSS class lagate hain ("rv-steps")
                    className="rv-steps"
                    // props open = props.openSteps dete hain
                    open={
                        // props (upar ke call / list ka hissa)
                        props.openSteps
                    // JSX ke andar wale JS expression ka end
                    }
                // tag ka end: <details> ke props yahan khatam
                >
                    {/* <summary> element: UI ka ek hissa */}
                    <summary>
                        Turn-by-turn
                        directions (
                        {/* JSX me value dikhate hain: route.steps .length */}
                        {
                            // route (upar ke call / list ka hissa)
                            route.steps
                                // chain: pichle result par .length call karte hain
                                .length
                        // JSX ke andar wale JS expression ka end
                        }{" "}
                        steps)
                    {/* </summary>: ye element yahan band hota hai */}
                    </summary>
                    {/* <ol> element: UI ka ek hissa */}
                    <ol>
                        {/* .map: list ke har item ke liye ye UI banta hai */}
                        {route.steps.map(
                            // argument: ( step, index, ) => ( <li key={ index...
                            (
                                // parameter: step
                                step,
                                // parameter: index
                                index,
                            // function ka end
                            ) => (
                                // <li> element: UI ka ek hissa
                                <li
                                    // key: list ke har item ki alag pehchaan
                                    key={
                                        // index (upar ke call / list ka hissa)
                                        index
                                    // JSX ke andar wale JS expression ka end
                                    }
                                // tag ka end: <li> ke props yahan khatam
                                >
                                    {/* JSX me value dikhate hain: step.text */}
                                    {
                                        // step (upar ke call / list ka hissa)
                                        step.text
                                    // JSX ke andar wale JS expression ka end
                                    }
                                    {/* ternary: step.distanceM > 0 ke hisaab se alag UI dikhta hai */}
                                    {step.distanceM >
                                    // value: 0
                                    0 ? (
                                        // <small> element: UI ka ek hissa
                                        <small>
                                            {/* ternary: step.distanceM >= 1000 ke hisaab se alag UI dikhta hai */}
                                            {step.distanceM >=
                                            // value: 1000
                                            1000
                                                // ternary: shart sach ho to ye value / UI
                                                ? (
                                                      // step (upar ke call / list ka hissa)
                                                      step.distanceM /
                                                      // value: 1000
                                                      1000
                                                  // call ka end: .toFixed(...) ke arguments yahan khatam
                                                  ).toFixed(
                                                      // argument: 1
                                                      1,
                                                  // call ka end: .toFixed(...) ke arguments yahan khatam
                                                  ) +
                                                  // value: " km"
                                                  " km"
                                                // ternary: shart galat ho to ye value / UI
                                                : step.distanceM +
                                                  // value: " m"
                                                  " m"}
                                        {/* </small>: ye element yahan band hota hai */}
                                        </small>
                                    // JSX ke andar wale JS expression ka end
                                    ) : null}
                                {/* </li>: ye element yahan band hota hai */}
                                </li>
                            // function ka end
                            ),
                        // call ka end: route.steps.map(...) ke arguments yahan khatam
                        )}
                    {/* </ol>: ye element yahan band hota hai */}
                    </ol>
                {/* </details>: ye element yahan band hota hai */}
                </details>
            // JSX ke andar wale JS expression ka end
            ) : null}

            {/* ternary: places.length > 0 ke hisaab se alag UI dikhta hai */}
            {places.length > 0 ? (
                // <div> element: UI ka ek hissa, class "rv-places"
                <div className="rv-places">
                    {/* <h4> element: UI ka ek hissa */}
                    <h4>
                        {/* props.placesTitle khali ho to dusri value (default) dikhate hain */}
                        {props.placesTitle ||
                            // value: "Places to visit near your destination"
                            "Places to visit near your destination"}
                    {/* </h4>: ye element yahan band hota hai */}
                    </h4>
                    {/* <div> element: UI ka ek hissa, class "rv-place-list" */}
                    <div className="rv-place-list">
                        {/* .map: list ke har item ke liye ye UI banta hai */}
                        {places.map(
                            // argument: ( place, index, ) => ( <button type="...
                            (
                                // parameter: place
                                place,
                                // parameter: index
                                index,
                            // function ka end
                            ) => (
                                // <button> element: UI ka ek hissa
                                <button
                                    // type: element ka type ("button")
                                    type="button"
                                    // key: list ke har item ki alag pehchaan
                                    key={
                                        // index (upar ke call / list ka hissa)
                                        index
                                    // JSX ke andar wale JS expression ka end
                                    }
                                    // className: is element par CSS class lagate hain (focus === index ? "active" : "")
                                    className={
                                        // focus (upar ke call / list ka hissa)
                                        focus ===
                                        // index (upar ke call / list ka hissa)
                                        index
                                            // ternary: shart sach ho to ye value / UI
                                            ? "active"
                                            // ternary: shart galat ho to ye value / UI
                                            : ""
                                    // JSX ke andar wale JS expression ka end
                                    }
                                    // prop onClick: ye event hone par ye function chalta hai
                                    onClick={() =>
                                        // setFocus (upar ke call / list ka hissa)
                                        setFocus(
                                            // argument: index
                                            index,
                                        // call ka end: setFocus(...) ke arguments yahan khatam
                                        )
                                    // JSX ke andar wale JS expression ka end
                                    }
                                // tag ka end: <button> ke props yahan khatam
                                >
                                    {/* <i> element: UI ka ek hissa */}
                                    <i>
                                        {/* JSX me value dikhate hain: index + 1 */}
                                        {index +
                                            // value: 1
                                            1}
                                    {/* </i>: ye element yahan band hota hai */}
                                    </i>
                                    {/* <span> element: UI ka ek hissa */}
                                    <span>
                                        {/* <b> element: UI ka ek hissa */}
                                        <b>
                                            {/* place.name khali ho to dusri value (default) dikhate hain */}
                                            {place.name ||
                                                // place (upar ke call / list ka hissa)
                                                place.title}
                                        {/* </b>: ye element yahan band hota hai */}
                                        </b>
                                        {/* <small> element: UI ka ek hissa */}
                                        <small>
                                            {/* ternary: place.rating ke hisaab se alag UI dikhta hai */}
                                            {place.rating ? (
                                                // <> fragment: bina extra tag ke bachchon ko group karta hai
                                                <>
                                                    {/* <Star> (self-closing) element: UI ka ek hissa */}
                                                    <Star
                                                        // props size = 11 dete hain
                                                        size={
                                                            // value: 11
                                                            11
                                                        // JSX ke andar wale JS expression ka end
                                                        }
                                                    // tag ka end: <Star> ke props yahan khatam
                                                    />{" "}
                                                    {/* JSX me value dikhate hain: place.rating */}
                                                    {
                                                        // place (upar ke call / list ka hissa)
                                                        place.rating
                                                    // JSX ke andar wale JS expression ka end
                                                    }{" "}
                                                {/* </>: ye element yahan band hota hai */}
                                                </>
                                            // JSX ke andar wale JS expression ka end
                                            ) : null}
                                            {/* place.type khali ho to dusri value (default) dikhate hain */}
                                            {place.type ||
                                                // value: ""
                                                ""}
                                            {/* ternary: place.distanceKm !== undefined ke hisaab se alag UI dikhta hai */}
                                            {place.distanceKm !==
                                            // undefined (upar ke call / list ka hissa)
                                            undefined
                                                // ternary: shart sach ho to ye value / UI
                                                ? " · " +
                                                  // place (upar ke call / list ka hissa)
                                                  place.distanceKm +
                                                  // value: " km from destination"
                                                  " km from destination"
                                                // ternary: shart galat ho to ye value / UI
                                                : ""}
                                        {/* </small>: ye element yahan band hota hai */}
                                        </small>
                                    {/* </span>: ye element yahan band hota hai */}
                                    </span>
                                    {/* <MapPin> (self-closing) element: UI ka ek hissa */}
                                    <MapPin
                                        // props size = 14 dete hain
                                        size={
                                            // value: 14
                                            14
                                        // JSX ke andar wale JS expression ka end
                                        }
                                    // tag ka end: <MapPin> ke props yahan khatam
                                    />
                                {/* </button>: ye element yahan band hota hai */}
                                </button>
                            // function ka end
                            ),
                        // call ka end: places.map(...) ke arguments yahan khatam
                        )}
                    {/* </div>: ye element yahan band hota hai */}
                    </div>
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
