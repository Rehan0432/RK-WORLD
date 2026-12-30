"use client";
// File: frontend/components/vx/panels/PlacesPanel.js
// Kaam: React component PlacesPanel: screen ka ek hissa dikhata hai.
// Kahan call hoti hai: frontend/components/vx/LiveSearch.js
// Export: export default PlacesPanel.

// import: useEffect, useState ko package "react" se laate hain
import {
    // useEffect (upar ke call / list ka hissa)
    useEffect,
    // useState (upar ke call / list ka hissa)
    useState,
// ye bracket upar ke block / call ko band karta hai
} from "react";
// import: Search, LocateFixed ko package "lucide-react" se laate hain
import {
    // Search (upar ke call / list ka hissa)
    Search,
    // LocateFixed (upar ke call / list ka hissa)
    LocateFixed,
// ye bracket upar ke block / call ko band karta hai
} from "lucide-react";
// import: Loading, ErrorNotice, Empty, useSerp ko project ki file "../ui" se laate hain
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
} from "../ui";
// import: PlaceCards ko project ki file "../Results" se laate hain
import { PlaceCards } from "../Results";

// Kahan call hota hai: PlacesPanel: dusri files me call hota hai -> frontend/components/vx/LiveSearch.js; export hota hai aur frontend/components/vx/LiveSearch.js me import / require hota hai
// kind: restaurants | attractions | hotels  (Google Maps)
export default function PlacesPanel({
    // kind ko object se nikal kar variable banate hain
    kind,
    // label ko object se nikal kar variable banate hain
    label,
    // initial ko object se nikal kar variable banate hain
    initial,
// object ka end
}) {
    // useState: city, setCity (state value aur use badalne wala function)
    const [city, setCity] = useState(
        // initial (upar ke call / list ka hissa)
        initial.city || "",
    // call ka end: useState(...) ke arguments yahan khatam
    );
    // useState: geoError, setGeoError (state value aur use badalne wala function)
    const [geoError, setGeoError] =
        // useState (upar ke call / list ka hissa)
        useState("");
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

    // Function search(event): ye kaam karta hai
    function search(event) {
        // if: agar event to neeche ka kaam hota hai
        if (event)
            // event.preventDefault ko call karte hain
            event.preventDefault();
        // setGeoError: GeoError state ki value badalte hain (screen dobara banti hai)
        setGeoError("");
        // if: agar !city.trim() to neeche ka kaam hota hai
        if (!city.trim()) return;
        // run ko call karte hain
        run("places", {
            // kind = kind
            kind,
            // city = city.trim()
            city: city.trim(),
        // object ka end
        });
    // function ka end (yahan function band hota hai)
    }

    // Function nearMe(): ye kaam karta hai
    function nearMe() {
        // setGeoError: GeoError state ki value badalte hain (screen dobara banti hai)
        setGeoError("");
        // if: agar !navigator.geolocation to neeche ka kaam hota hai
        if (!navigator.geolocation) {
            // setGeoError: GeoError state ki value badalte hain (screen dobara banti hai)
            setGeoError(
                // argument: "Your browser does not support locati...
                "Your browser does not support location.",
            // call ka end: setGeoError(...) ke arguments yahan khatam
            );
            // return: function yahin rok dete hain
            return;
        // if block ka end
        }
        // navigator.geolocation.getCurrentPosition ko call karte hain
        navigator.geolocation.getCurrentPosition(
            // argument: (position) => run("places", { kind, l...
            (position) =>
                // run (upar ke call / list ka hissa)
                run("places", {
                    // kind = kind
                    kind,
                    // lat = position.coords .latitude
                    lat: position.coords
                        // chain: pichle result par .latitude call karte hain
                        .latitude,
                    // lng = position.coords .longitude
                    lng: position.coords
                        // chain: pichle result par .longitude call karte hain
                        .longitude,
                // object ka end
                }),
            // argument: () => setGeoError( "Location permissi...
            () =>
                // setGeoError (upar ke call / list ka hissa)
                setGeoError(
                    // argument: "Location permission was denied. Type...
                    "Location permission was denied. Type a city instead.",
                // call ka end: setGeoError(...) ke arguments yahan khatam
                ),
            // argument: { timeout: 10000 }
            { timeout: 10000 },
        // call ka end: navigator.geolocation.getCu...(...) ke arguments yahan khatam
        );
    // function ka end (yahan function band hota hai)
    }

    // useEffect: component dikhne par (ya dependency badalne par) ye code chalta hai
    useEffect(() => {
        // if: agar initial.city to neeche ka kaam hota hai
        if (initial.city) search();
    // function ka end (yahan function band hota hai)
    }, []);

    // return: screen par ye UI (JSX) dikhate hain
    return (
        // <div> element: UI ka ek hissa
        <div>
            {/* <form> element: UI ka ek hissa, class "vx-form single" */}
            <form
                // className: is element par CSS class lagate hain ("vx-form single")
                className="vx-form single"
                // prop onSubmit: ye event hone par ye function chalta hai
                onSubmit={search}
            // tag ka end: <form> ke props yahan khatam
            >
                {/* <label> element: UI ka ek hissa, class "vx-field" */}
                <label className="vx-field">
                    {/* <span> element: UI ka ek hissa */}
                    <span>
                        CITY OR AREA
                    {/* </span>: ye element yahan band hota hai */}
                    </span>
                    {/* <input> (self-closing) element: UI ka ek hissa */}
                    <input
                        // value: input ki value (city)
                        value={city}
                        // prop onChange: ye event hone par ye function chalta hai
                        onChange={(e) =>
                            // setCity (upar ke call / list ka hissa)
                            setCity(
                                // e (upar ke call / list ka hissa)
                                e.target
                                    // chain: pichle result par .value call karte hain
                                    .value,
                            // call ka end: setCity(...) ke arguments yahan khatam
                            )
                        // JSX ke andar wale JS expression ka end
                        }
                        // placeholder: input khali ho to ye text dikhta hai
                        placeholder="e.g. Jaipur, India"
                    // tag ka end: <input> ke props yahan khatam
                    />
                {/* </label>: ye element yahan band hota hai */}
                </label>
                {/* <button> element: UI ka ek hissa, class "vx-submit" */}
                <button
                    // className: is element par CSS class lagate hain ("vx-submit")
                    className="vx-submit"
                    // type: element ka type ("submit")
                    type="submit"
                // tag ka end: <button> ke props yahan khatam
                >
                    {/* <Search> (self-closing) element: UI ka ek hissa */}
                    <Search size={16} />{" "}
                    Search {label}
                {/* </button>: ye element yahan band hota hai */}
                </button>
                {/* <button> element: UI ka ek hissa, class "vx-btn outline" */}
                <button
                    // className: is element par CSS class lagate hain ("vx-btn outline")
                    className="vx-btn outline"
                    // type: element ka type ("button")
                    type="button"
                    // prop onClick: ye event hone par ye function chalta hai
                    onClick={nearMe}
                // tag ka end: <button> ke props yahan khatam
                >
                    {/* <LocateFixed> (self-closing) element: UI ka ek hissa */}
                    <LocateFixed
                        // props size = 16 dete hain
                        size={16}
                    // tag ka end: <LocateFixed> ke props yahan khatam
                    />{" "}
                    Near me
                {/* </button>: ye element yahan band hota hai */}
                </button>
            {/* </form>: ye element yahan band hota hai */}
            </form>
            {/* ternary: geoError ke hisaab se alag UI dikhta hai */}
            {geoError ? (
                // <p> element: UI ka ek hissa, class "vx-form-error"
                <p className="vx-form-error">
                    {/* JSX me value dikhate hain: geoError */}
                    {geoError}
                {/* </p>: ye element yahan band hota hai */}
                </p>
            // JSX ke andar wale JS expression ka end
            ) : null}
            {/* ternary: loading ke hisaab se alag UI dikhta hai */}
            {loading ? (
                // <Loading> (self-closing) element: UI ka ek hissa
                <Loading text="Searching Google Maps…" />
            // JSX ke andar wale JS expression ka end
            ) : null}
            {/* <ErrorNotice> (self-closing) element: UI ka ek hissa */}
            <ErrorNotice
                // props error = error dete hain
                error={error}
            // tag ka end: <ErrorNotice> ke props yahan khatam
            />
            {/* ternary: data ke hisaab se alag UI dikhta hai */}
            {data ? (
                // data (upar ke call / list ka hissa)
                data.places.length ===
                // value: 0
                0 ? (
                    // <Empty> (self-closing) element: UI ka ek hissa
                    <Empty />
                // JSX ke andar wale JS expression ka end
                ) : (
                    // <PlaceCards> (self-closing) element: UI ka ek hissa
                    <PlaceCards
                        // props places = data.places dete hain
                        places={
                            // data (upar ke call / list ka hissa)
                            data.places
                        // JSX ke andar wale JS expression ka end
                        }
                    // tag ka end: <PlaceCards> ke props yahan khatam
                    />
                // ye bracket upar ke block / call ko band karta hai
                )
            // JSX ke andar wale JS expression ka end
            ) : null}
        {/* </div>: ye element yahan band hota hai */}
        </div>
    // return ke UI / value ka end
    );
// function ka end (yahan function band hota hai)
}
