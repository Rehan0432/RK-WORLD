"use client";
// File: frontend/components/LensScan.js
// Kaam: React component LensScan: screen ka ek hissa dikhata hai.
// Kahan call hoti hai: frontend/components/DocumentsPanel.js, frontend/components/ToolWorkspace.js
// Export: export default LensScan; named exports: shrinkPhoto.

// import: useState ko package "react" se laate hain
import { useState } from "react";
// import: Search, MapPin, Star, Utensils, Hotel, Landmark, Navigation ko package "lucide-react" se laate hain
import {
    // Search (upar ke call / list ka hissa)
    Search,
    // MapPin (upar ke call / list ka hissa)
    MapPin,
    // Star (upar ke call / list ka hissa)
    Star,
    // Utensils (upar ke call / list ka hissa)
    Utensils,
    // Hotel (upar ke call / list ka hissa)
    Hotel,
    // Landmark (upar ke call / list ka hissa)
    Landmark,
    // Navigation (upar ke call / list ka hissa)
    Navigation,
// ye bracket upar ke block / call ko band karta hai
} from "lucide-react";
// import: DirectionsPanel ko project ki file "./DirectionsPanel" se laate hain
import DirectionsPanel from "./DirectionsPanel";

// API naam ka variable banate hain: process.env.NEXT_PUBLIC_API_URL || "http://loca...
const API =
    // process (upar ke call / list ka hissa)
    process.env.NEXT_PUBLIC_API_URL ||
    // value: "http://localhost:5000"
    "http://localhost:5000";

// Kahan call hota hai: shrinkPhoto: dusri files me call hota hai -> frontend/components/DocumentsPanel.js, frontend/components/ToolWorkspace.js; export hota hai aur frontend/components/DocumentsPanel.js, frontend/components/ToolWorkspace.js me import / require hota hai
// Photo ko chhota karta hai, taaki jaldi upload ho
export function shrinkPhoto(
    // parameter: dataUrl
    dataUrl,
    // parameter: maxSize
    maxSize,
// function ka end
) {
    // return: new Promise((resolve) => { const image = new Im... wapas bhejte hain
    return new Promise((resolve) => {
        // image ke liye naya Image object banate hain
        const image = new Image();

        // image.onload me nayi value rakhte hain
        image.onload = () => {
            // scale naam ka variable banate hain: Math.min( 1, maxSize / Math.max( image.width, i...
            const scale = Math.min(
                // argument: 1
                1,
                // maxSize (upar ke call / list ka hissa)
                maxSize /
                    // Math (upar ke call / list ka hissa)
                    Math.max(
                        // image (upar ke call / list ka hissa)
                        image.width,
                        // image (upar ke call / list ka hissa)
                        image.height,
                    // call ka end: Math.max(...) ke arguments yahan khatam
                    ),
            // call ka end: Math.min(...) ke arguments yahan khatam
            );
            // canvas naam ka variable banate hain: document.createElement( "canvas", )
            const canvas =
                // document (upar ke call / list ka hissa)
                document.createElement(
                    // argument: "canvas"
                    "canvas",
                // call ka end: document.createElement(...) ke arguments yahan khatam
                );
            // canvas.width me nayi value rakhte hain
            canvas.width = Math.round(
                // image (upar ke call / list ka hissa)
                image.width * scale,
            // call ka end: Math.round(...) ke arguments yahan khatam
            );
            // canvas.height me nayi value rakhte hain
            canvas.height = Math.round(
                // image (upar ke call / list ka hissa)
                image.height * scale,
            // call ka end: Math.round(...) ke arguments yahan khatam
            );
            // canvas.getContext().drawImage ko call karte hain
            canvas
                // chain: pichle result par .getContext call karte hain
                .getContext("2d")
                // chain: pichle result par .drawImage call karte hain
                .drawImage(
                    // argument: image
                    image,
                    // argument: 0
                    0,
                    // argument: 0
                    0,
                    // canvas (upar ke call / list ka hissa)
                    canvas.width,
                    // canvas (upar ke call / list ka hissa)
                    canvas.height,
                // call ka end: canvas.getContext().drawImage(...) ke arguments yahan khatam
                );
            // resolve ko call karte hain
            resolve(
                // canvas (upar ke call / list ka hissa)
                canvas.toDataURL(
                    // argument: "image/jpeg"
                    "image/jpeg",
                    // argument: 0.85
                    0.85,
                // call ka end: canvas.toDataURL(...) ke arguments yahan khatam
                ),
            // call ka end: resolve(...) ke arguments yahan khatam
            );
        // function ka end (yahan function band hota hai)
        };

        // image.onerror me nayi value rakhte hain
        image.onerror = () =>
            // resolve (upar ke call / list ka hissa)
            resolve(dataUrl);
        // image.src me nayi value rakhte hain
        image.src = dataUrl;
    // function ka end (yahan function band hota hai)
    });
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: PlaceList: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// Component PlaceList: props = props
function PlaceList(props) {
    // useState: openIndex, setOpenIndex (state value aur use badalne wala function)
    const [openIndex, setOpenIndex] =
        // useState (upar ke call / list ka hissa)
        useState(-1);

    // if: agar !props.items || props.items.length === 0 to neeche ka kaam hota hai
    if (
        // !props.items ||
        !props.items ||
        // props (upar ke call / list ka hissa)
        props.items.length === 0
    // if ka end
    ) {
        // return: null wapas bhejte hain
        return null;
    // if block ka end
    }

    // Icon naam ka variable banate hain: props.icon
    const Icon = props.icon;
    // opened naam ka variable banate hain: openIndex >= 0 ? props.items[openIndex] : null
    const opened =
        // openIndex (upar ke call / list ka hissa)
        openIndex >= 0
            // ternary: shart sach ho to ye value / UI
            ? props.items[openIndex]
            // ternary: shart galat ho to ye value / UI
            : null;

    // return: screen par ye UI (JSX) dikhate hain
    return (
        // <section> element: UI ka ek hissa, class "lens-block"
        <section className="lens-block">
            {/* <h3> element: UI ka ek hissa */}
            <h3>
                {/* <Icon> (self-closing) element: UI ka ek hissa */}
                <Icon size={17} />{" "}
                {/* JSX me value dikhate hain: props.title */}
                {props.title}
            {/* </h3>: ye element yahan band hota hai */}
            </h3>
            {/* <div> element: UI ka ek hissa, class "lens-places" */}
            <div className="lens-places">
                {/* .map: list ke har item ke liye ye UI banta hai */}
                {props.items.map(
                    // argument: (place, index) => ( <button type="but...
                    (place, index) => (
                        // <button> element: UI ka ek hissa
                        <button
                            // type: element ka type ("button")
                            type="button"
                            // key: list ke har item ki alag pehchaan
                            key={index}
                            // className: is element par CSS class lagate hain (openIndex === index ? "lens-plac...)
                            className={
                                // openIndex (upar ke call / list ka hissa)
                                openIndex ===
                                // index (upar ke call / list ka hissa)
                                index
                                    // ternary: shart sach ho to ye value / UI
                                    ? "lens-place active"
                                    // ternary: shart galat ho to ye value / UI
                                    : "lens-place"
                            // JSX ke andar wale JS expression ka end
                            }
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
                            {/* ternary: place.thumbnail ke hisaab se alag UI dikhta hai */}
                            {place.thumbnail ? (
                                // <img> (self-closing) element: UI ka ek hissa
                                <img
                                    // src: image / video ka path (place.thumbnail)
                                    src={
                                        // place (upar ke call / list ka hissa)
                                        place.thumbnail
                                    // JSX ke andar wale JS expression ka end
                                    }
                                    // alt: image ka naam (screen reader ke liye)
                                    alt=""
                                // tag ka end: <img> ke props yahan khatam
                                />
                            // JSX ke andar wale JS expression ka end
                            ) : (
                                // <span> element: UI ka ek hissa, class "lens-place-icon"
                                <span className="lens-place-icon">
                                    {/* <MapPin> (self-closing) element: UI ka ek hissa */}
                                    <MapPin
                                        // props size = 18 dete hain
                                        size={
                                            // value: 18
                                            18
                                        // JSX ke andar wale JS expression ka end
                                        }
                                    // tag ka end: <MapPin> ke props yahan khatam
                                    />
                                {/* </span>: ye element yahan band hota hai */}
                                </span>
                            // ye bracket upar ke block / call ko band karta hai
                            )}
                            {/* <div> element: UI ka ek hissa */}
                            <div>
                                {/* <b> element: UI ka ek hissa */}
                                <b>
                                    {/* JSX me value dikhate hain: place.title */}
                                    {
                                        // place (upar ke call / list ka hissa)
                                        place.title
                                    // JSX ke andar wale JS expression ka end
                                    }
                                {/* </b>: ye element yahan band hota hai */}
                                </b>
                                {/* <small> element: UI ka ek hissa */}
                                <small>
                                    {/* ternary: place.rating ke hisaab se alag UI dikhta hai */}
                                    {place.rating ? (
                                        // <span> element: UI ka ek hissa, class "lens-rate"
                                        <span className="lens-rate">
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
                                                  // value: ")"
                                                  ")"
                                                // ternary: shart galat ho to ye value / UI
                                                : ""}
                                        {/* </span>: ye element yahan band hota hai */}
                                        </span>
                                    // JSX ke andar wale JS expression ka end
                                    ) : null}
                                    {/* ternary: place.type ke hisaab se alag UI dikhta hai */}
                                    {place.type
                                        // ternary: shart sach ho to ye value / UI
                                        ? " " +
                                          // place (upar ke call / list ka hissa)
                                          place.type
                                        // ternary: shart galat ho to ye value / UI
                                        : ""}
                                {/* </small>: ye element yahan band hota hai */}
                                </small>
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
                            {/* </div>: ye element yahan band hota hai */}
                            </div>
                            {/* <Navigation> (self-closing) element: UI ka ek hissa */}
                            <Navigation
                                // props size = 14 dete hain
                                size={
                                    // value: 14
                                    14
                                // JSX ke andar wale JS expression ka end
                                }
                            // tag ka end: <Navigation> ke props yahan khatam
                            />
                        {/* </button>: ye element yahan band hota hai */}
                        </button>
                    // function ka end
                    ),
                // call ka end: props.items.map(...) ke arguments yahan khatam
                )}
            {/* </div>: ye element yahan band hota hai */}
            </div>

            {/* ternary: opened ke hisaab se alag UI dikhta hai */}
            {opened ? (
                // <DirectionsPanel> (self-closing) element: UI ka ek hissa
                <DirectionsPanel
                    // props target = { name: opened.title, address: opened... dete hain
                    target={{
                        // name = opened.title
                        name: opened.title,
                        // address = opened.address
                        address:
                            // opened (upar ke call / list ka hissa)
                            opened.address,
                        // lat = opened.lat
                        lat: opened.lat,
                        // lon = opened.lng
                        lon: opened.lng,
                    // object ka end
                    }}
                    // prop onClose: ye event hone par ye function chalta hai
                    onClose={() =>
                        // setOpenIndex (upar ke call / list ka hissa)
                        setOpenIndex(-1)
                    // JSX ke andar wale JS expression ka end
                    }
                // tag ka end: <DirectionsPanel> ke props yahan khatam
                />
            // JSX ke andar wale JS expression ka end
            ) : null}
        {/* </section>: ye element yahan band hota hai */}
        </section>
    // return ke UI / value ka end
    );
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: LensScan: dusri files me call hota hai -> frontend/components/DocumentsPanel.js, frontend/components/ToolWorkspace.js; export hota hai aur frontend/components/DocumentsPanel.js, frontend/components/ToolWorkspace.js me import / require hota hai
// Google Lens jaisa: photo se naam, jaankari aur aas-paas ki jagah
export default function LensScan(
    // parameter: props
    props,
// function ka end
) {
    // useState: busy, setBusy (state value aur use badalne wala function)
    const [busy, setBusy] =
        // useState (upar ke call / list ka hissa)
        useState(false);
    // useState: error, setError (state value aur use badalne wala function)
    const [error, setError] =
        // useState (upar ke call / list ka hissa)
        useState("");
    // useState: data, setData (state value aur use badalne wala function)
    const [data, setData] =
        // useState (upar ke call / list ka hissa)
        useState(null);

    // Function scan(): async/await use karta hai, isliye jawab aane tak ruk jata hai
    async function scan() {
        // setBusy: Busy state ki value badalte hain (screen dobara banti hai)
        setBusy(true);
        // setError: Error state ki value badalte hain (screen dobara banti hai)
        setError("");
        // setData: Data state ki value badalte hain (screen dobara banti hai)
        setData(null);

        // try: yahan error aa sakta hai, isliye try me chalate hain
        try {
            // async/await: jawab aane tak ruk kar small me rakhte hain
            const small =
                // await shrinkPhoto( props.image, 1024, ) ki value yahan se aati hai
                await shrinkPhoto(
                    // props (upar ke call / list ka hissa)
                    props.image,
                    // argument: 1024
                    1024,
                // call ka end: shrinkPhoto(...) ke arguments yahan khatam
                );

            // fetch: server (API) ko request bhejte hain (async/await: jawab aane tak ruk kar response me rakhte hain)
            const response =
                // await fetch( API + "/api/lens/scan", ... ki value yahan se aati hai
                await fetch(
                    // API (upar ke call / list ka hissa)
                    API +
                        // value: "/api/lens/scan"
                        "/api/lens/scan",
                    // argument: { method: "POST", headers: { "Content...
                    {
                        // method = "POST"
                        method: "POST",
                        // headers: andar ka object shuru
                        headers: {
                            // Content-Type = "application/json"
                            "Content-Type":
                                // value: "application/json"
                                "application/json",
                        // object ka end
                        },
                        // body = JSON.stringify( { image: small, }, )
                        body: JSON.stringify(
                            // argument: { image: small, }
                            {
                                // image = small
                                image: small,
                            // object ka end
                            },
                        // call ka end: JSON.stringify(...) ke arguments yahan khatam
                        ),
                    // object ka end
                    },
                // call ka end: fetch(...) ke arguments yahan khatam
                );
            // json: data ko JSON ki tarah bhejte / padhte hain (async/await: jawab aane tak ruk kar result me rakhte hain)
            const result =
                // await response.json() ki value yahan se aati hai
                await response.json();

            // if: agar !response.ok to neeche ka kaam hota hai
            if (!response.ok) {
                // throw: error uthate hain, jo catch me pakda jata hai
                throw new Error(
                    // result (upar ke call / list ka hissa)
                    result.message ||
                        // value: "Could not analyse the photo."
                        "Could not analyse the photo.",
                // new object banane ke arguments ka end
                );
            // if block ka end
            }

            // setData: Data state ki value badalte hain (screen dobara banti hai)
            setData(result);
        // catch: try me error aaye to yahan aata hai
        } catch (problem) {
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

    // identity naam ka variable banate hain: data ? data.identity : null
    const identity = data
        // ternary: shart sach ho to ye value / UI
        ? data.identity
        // ternary: shart galat ho to ye value / UI
        : null;
    // extra naam ka variable banate hain: data ? data.extra : null
    const extra = data
        // ternary: shart sach ho to ye value / UI
        ? data.extra
        // ternary: shart galat ho to ye value / UI
        : null;

    // return: screen par ye UI (JSX) dikhate hain
    return (
        // <div> element: UI ka ek hissa, class "lens-scan"
        <div className="lens-scan">
            {/* <button> element: UI ka ek hissa, class "primary-btn" */}
            <button
                // className: is element par CSS class lagate hain ("primary-btn")
                className="primary-btn"
                // disabled: band hone ki shart (!props.image || busy)
                disabled={
                    // !props.image || busy
                    !props.image || busy
                // JSX ke andar wale JS expression ka end
                }
                // prop onClick: ye event hone par ye function chalta hai
                onClick={scan}
            // tag ka end: <button> ke props yahan khatam
            >
                {/* <Search> (self-closing) element: UI ka ek hissa */}
                <Search size={16} />{" "}
                {/* ternary: busy ke hisaab se alag UI dikhta hai */}
                {busy
                    // ternary: shart sach ho to ye value / UI
                    ? "Identifying..."
                    // ternary: shart galat ho to ye value / UI
                    : "Identify and explore nearby"}
            {/* </button>: ye element yahan band hota hai */}
            </button>

            {/* ternary: error ke hisaab se alag UI dikhta hai */}
            {error ? (
                // <p> element: UI ka ek hissa, class "lens-error"
                <p className="lens-error">
                    {/* JSX me value dikhate hain: error */}
                    {error}
                {/* </p>: ye element yahan band hota hai */}
                </p>
            // JSX ke andar wale JS expression ka end
            ) : null}

            {/* ternary: identity ke hisaab se alag UI dikhta hai */}
            {identity ? (
                // <div> element: UI ka ek hissa, class "lens-result"
                <div className="lens-result">
                    {/* <div> element: UI ka ek hissa, class "lens-head" */}
                    <div className="lens-head">
                        {/* <span> element: UI ka ek hissa, class "lens-tag" */}
                        <span className="lens-tag">
                            {/* JSX me value dikhate hain: identity.category */}
                            {
                                // identity (upar ke call / list ka hissa)
                                identity.category
                            // JSX ke andar wale JS expression ka end
                            }
                        {/* </span>: ye element yahan band hota hai */}
                        </span>
                        {/* <span> element: UI ka ek hissa */}
                        <span
                            // className: is element par CSS class lagate hain ("lens-conf " + identity.confidence)
                            className={
                                // value: "lens-conf "
                                "lens-conf " +
                                // identity (upar ke call / list ka hissa)
                                identity.confidence
                            // JSX ke andar wale JS expression ka end
                            }
                        // tag ka end: <span> ke props yahan khatam
                        >
                            {/* JSX me value dikhate hain: identity.confidence */}
                            {
                                // identity (upar ke call / list ka hissa)
                                identity.confidence
                            // JSX ke andar wale JS expression ka end
                            }{" "}
                            confidence
                        {/* </span>: ye element yahan band hota hai */}
                        </span>
                        {/* <h2> element: UI ka ek hissa */}
                        <h2>
                            {/* JSX me value dikhate hain: identity.name */}
                            {
                                // identity (upar ke call / list ka hissa)
                                identity.name
                            // JSX ke andar wale JS expression ka end
                            }
                        {/* </h2>: ye element yahan band hota hai */}
                        </h2>
                        {/* <p> element: UI ka ek hissa */}
                        <p>
                            {/* JSX me value dikhate hain: identity.summary */}
                            {
                                // identity (upar ke call / list ka hissa)
                                identity.summary
                            // JSX ke andar wale JS expression ka end
                            }
                        {/* </p>: ye element yahan band hota hai */}
                        </p>
                    {/* </div>: ye element yahan band hota hai */}
                    </div>

                    {/* ternary: extra.knowledge && extra.knowled... ke hisaab se alag UI dikhta hai */}
                    {extra.knowledge &&
                    // extra (upar ke call / list ka hissa)
                    extra.knowledge
                        // chain: pichle result par .description call karte hain
                        .description ? (
                        // <section> element: UI ka ek hissa, class "lens-block"
                        <section className="lens-block">
                            {/* <h3> element: UI ka ek hissa */}
                            <h3>
                                From
                                Google
                            {/* </h3>: ye element yahan band hota hai */}
                            </h3>
                            {/* <p> element: UI ka ek hissa */}
                            <p>
                                {/* JSX me value dikhate hain: extra .knowledge .description */}
                                {
                                    // extra (upar ke call / list ka hissa)
                                    extra
                                        // chain: pichle result par .knowledge call karte hain
                                        .knowledge
                                        // chain: pichle result par .description call karte hain
                                        .description
                                // JSX ke andar wale JS expression ka end
                                }
                            {/* </p>: ye element yahan band hota hai */}
                            </p>
                            {/* ternary: extra .knowledge .website ke hisaab se alag UI dikhta hai */}
                            {extra
                                // chain: pichle result par .knowledge call karte hain
                                .knowledge
                                // chain: pichle result par .website call karte hain
                                .website ? (
                                // <a> element: UI ka ek hissa
                                <a
                                    // href: link ka address (extra .knowledge .website)
                                    href={
                                        // extra (upar ke call / list ka hissa)
                                        extra
                                            // chain: pichle result par .knowledge call karte hain
                                            .knowledge
                                            // chain: pichle result par .website call karte hain
                                            .website
                                    // JSX ke andar wale JS expression ka end
                                    }
                                    // props target = "_blank" dete hain
                                    target="_blank"
                                    // props rel = "noreferrer" dete hain
                                    rel="noreferrer"
                                // tag ka end: <a> ke props yahan khatam
                                >
                                    Official
                                    website
                                {/* </a>: ye element yahan band hota hai */}
                                </a>
                            // JSX ke andar wale JS expression ka end
                            ) : null}
                        {/* </section>: ye element yahan band hota hai */}
                        </section>
                    // JSX ke andar wale JS expression ka end
                    ) : null}

                    {/* ternary: identity.history ke hisaab se alag UI dikhta hai */}
                    {identity.history ? (
                        // <section> element: UI ka ek hissa, class "lens-block"
                        <section className="lens-block">
                            {/* <h3> element: UI ka ek hissa */}
                            <h3>
                                History
                                and
                                background
                            {/* </h3>: ye element yahan band hota hai */}
                            </h3>
                            {/* <p> element: UI ka ek hissa */}
                            <p>
                                {/* JSX me value dikhate hain: identity.history */}
                                {
                                    // identity (upar ke call / list ka hissa)
                                    identity.history
                                // JSX ke andar wale JS expression ka end
                                }
                            {/* </p>: ye element yahan band hota hai */}
                            </p>
                        {/* </section>: ye element yahan band hota hai */}
                        </section>
                    // JSX ke andar wale JS expression ka end
                    ) : null}

                    {/* ternary: identity.highlights .length > 0 ke hisaab se alag UI dikhta hai */}
                    {identity.highlights
                        // chain: pichle result par .length call karte hain
                        .length > 0 ? (
                        // <section> element: UI ka ek hissa, class "lens-block"
                        <section className="lens-block">
                            {/* <h3> element: UI ka ek hissa */}
                            <h3>
                                Highlights
                            {/* </h3>: ye element yahan band hota hai */}
                            </h3>
                            {/* <ul> element: UI ka ek hissa */}
                            <ul>
                                {/* .map: list ke har item ke liye ye UI banta hai */}
                                {identity.highlights.map(
                                    // argument: ( item, index, ) => ( <li key={ index...
                                    (
                                        // parameter: item
                                        item,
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
                                            {/* JSX me value dikhate hain: item */}
                                            {
                                                // item (upar ke call / list ka hissa)
                                                item
                                            // JSX ke andar wale JS expression ka end
                                            }
                                        {/* </li>: ye element yahan band hota hai */}
                                        </li>
                                    // function ka end
                                    ),
                                // call ka end: identity.highlights.map(...) ke arguments yahan khatam
                                )}
                            {/* </ul>: ye element yahan band hota hai */}
                            </ul>
                        {/* </section>: ye element yahan band hota hai */}
                        </section>
                    // JSX ke andar wale JS expression ka end
                    ) : null}

                    {/* ternary: identity .visitorTips .length > 0 ke hisaab se alag UI dikhta hai */}
                    {identity
                        // chain: pichle result par .visitorTips call karte hain
                        .visitorTips
                        // chain: pichle result par .length call karte hain
                        .length > 0 ? (
                        // <section> element: UI ka ek hissa, class "lens-block"
                        <section className="lens-block">
                            {/* <h3> element: UI ka ek hissa */}
                            <h3>
                                Visitor
                                tips
                            {/* </h3>: ye element yahan band hota hai */}
                            </h3>
                            {/* <ul> element: UI ka ek hissa */}
                            <ul>
                                {/* .map: list ke har item ke liye ye UI banta hai */}
                                {identity.visitorTips.map(
                                    // argument: ( item, index, ) => ( <li key={ index...
                                    (
                                        // parameter: item
                                        item,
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
                                            {/* JSX me value dikhate hain: item */}
                                            {
                                                // item (upar ke call / list ka hissa)
                                                item
                                            // JSX ke andar wale JS expression ka end
                                            }
                                        {/* </li>: ye element yahan band hota hai */}
                                        </li>
                                    // function ka end
                                    ),
                                // call ka end: identity.visitorTips.map(...) ke arguments yahan khatam
                                )}
                            {/* </ul>: ye element yahan band hota hai */}
                            </ul>
                        {/* </section>: ye element yahan band hota hai */}
                        </section>
                    // JSX ke andar wale JS expression ka end
                    ) : null}

                    {/* ternary: identity.signText ke hisaab se alag UI dikhta hai */}
                    {identity.signText ? (
                        // <section> element: UI ka ek hissa, class "lens-block"
                        <section className="lens-block">
                            {/* <h3> element: UI ka ek hissa */}
                            <h3>
                                Text in
                                the
                                photo
                            {/* </h3>: ye element yahan band hota hai */}
                            </h3>
                            {/* <p> element: UI ka ek hissa */}
                            <p>
                                {/* JSX me value dikhate hain: identity.signText */}
                                {
                                    // identity (upar ke call / list ka hissa)
                                    identity.signText
                                // JSX ke andar wale JS expression ka end
                                }
                            {/* </p>: ye element yahan band hota hai */}
                            </p>
                        {/* </section>: ye element yahan band hota hai */}
                        </section>
                    // JSX ke andar wale JS expression ka end
                    ) : null}

                    {/* <PlaceList> (self-closing) element: UI ka ek hissa */}
                    <PlaceList
                        // props title = "Places to see nearby" dete hain
                        title="Places to see nearby"
                        // props icon = Landmark dete hain
                        icon={Landmark}
                        // props items = extra.attractions dete hain
                        items={
                            // extra (upar ke call / list ka hissa)
                            extra.attractions
                        // JSX ke andar wale JS expression ka end
                        }
                        // props near = identity.name dete hain
                        near={
                            // identity (upar ke call / list ka hissa)
                            identity.name
                        // JSX ke andar wale JS expression ka end
                        }
                    // tag ka end: <PlaceList> ke props yahan khatam
                    />
                    {/* <PlaceList> (self-closing) element: UI ka ek hissa */}
                    <PlaceList
                        // props title = "Restaurants nearby" dete hain
                        title="Restaurants nearby"
                        // props icon = Utensils dete hain
                        icon={Utensils}
                        // props items = extra.restaurants dete hain
                        items={
                            // extra (upar ke call / list ka hissa)
                            extra.restaurants
                        // JSX ke andar wale JS expression ka end
                        }
                        // props near = identity.name dete hain
                        near={
                            // identity (upar ke call / list ka hissa)
                            identity.name
                        // JSX ke andar wale JS expression ka end
                        }
                    // tag ka end: <PlaceList> ke props yahan khatam
                    />
                    {/* <PlaceList> (self-closing) element: UI ka ek hissa */}
                    <PlaceList
                        // props title = "Hotels nearby" dete hain
                        title="Hotels nearby"
                        // props icon = Hotel dete hain
                        icon={Hotel}
                        // props items = extra.hotels dete hain
                        items={
                            // extra (upar ke call / list ka hissa)
                            extra.hotels
                        // JSX ke andar wale JS expression ka end
                        }
                        // props near = identity.name dete hain
                        near={
                            // identity (upar ke call / list ka hissa)
                            identity.name
                        // JSX ke andar wale JS expression ka end
                        }
                    // tag ka end: <PlaceList> ke props yahan khatam
                    />

                    {/* ternary: extra.webResults .length > 0 ke hisaab se alag UI dikhta hai */}
                    {extra.webResults
                        // chain: pichle result par .length call karte hain
                        .length > 0 ? (
                        // <section> element: UI ka ek hissa, class "lens-block"
                        <section className="lens-block">
                            {/* <h3> element: UI ka ek hissa */}
                            <h3>
                                More
                                about
                                this on
                                the web
                            {/* </h3>: ye element yahan band hota hai */}
                            </h3>
                            {/* .map: list ke har item ke liye ye UI banta hai */}
                            {extra.webResults.map(
                                // argument: ( item, index, ) => ( <a key={ index ...
                                (
                                    // parameter: item
                                    item,
                                    // parameter: index
                                    index,
                                // function ka end
                                ) => (
                                    // <a> element: UI ka ek hissa, class "lens-web"
                                    <a
                                        // key: list ke har item ki alag pehchaan
                                        key={
                                            // index (upar ke call / list ka hissa)
                                            index
                                        // JSX ke andar wale JS expression ka end
                                        }
                                        // className: is element par CSS class lagate hain ("lens-web")
                                        className="lens-web"
                                        // href: link ka address (item.link)
                                        href={
                                            // item (upar ke call / list ka hissa)
                                            item.link
                                        // JSX ke andar wale JS expression ka end
                                        }
                                        // props target = "_blank" dete hain
                                        target="_blank"
                                        // props rel = "noreferrer" dete hain
                                        rel="noreferrer"
                                    // tag ka end: <a> ke props yahan khatam
                                    >
                                        {/* <b> element: UI ka ek hissa */}
                                        <b>
                                            {/* JSX me value dikhate hain: item.title */}
                                            {
                                                // item (upar ke call / list ka hissa)
                                                item.title
                                            // JSX ke andar wale JS expression ka end
                                            }
                                        {/* </b>: ye element yahan band hota hai */}
                                        </b>
                                        {/* <small> element: UI ka ek hissa */}
                                        <small>
                                            {/* JSX me value dikhate hain: item.snippet */}
                                            {
                                                // item (upar ke call / list ka hissa)
                                                item.snippet
                                            // JSX ke andar wale JS expression ka end
                                            }
                                        {/* </small>: ye element yahan band hota hai */}
                                        </small>
                                    {/* </a>: ye element yahan band hota hai */}
                                    </a>
                                // function ka end
                                ),
                            // call ka end: extra.webResults.map(...) ke arguments yahan khatam
                            )}
                        {/* </section>: ye element yahan band hota hai */}
                        </section>
                    // JSX ke andar wale JS expression ka end
                    ) : null}

                    {/* ternary: !extra.configured ke hisaab se alag UI dikhta hai */}
                    {!extra.configured ? (
                        // <p> element: UI ka ek hissa, class "lens-note"
                        <p className="lens-note">
                            Nearby
                            places,
                            restaurants
                            and Google
                            information
                            need
                            SERPAPI_KEY
                            in
                            backend/.env.
                            The photo
                            identification
                            above is
                            from AI.
                        {/* </p>: ye element yahan band hota hai */}
                        </p>
                    // JSX ke andar wale JS expression ka end
                    ) : null}

                    {/* ternary: extra.configured && extra.attrac... ke hisaab se alag UI dikhta hai */}
                    {extra.configured &&
                    // extra (upar ke call / list ka hissa)
                    extra.attractions
                        // chain: pichle result par .length call karte hain
                        .length === 0 &&
                    // identity (upar ke call / list ka hissa)
                    identity.category ===
                        // value: "other"
                        "other" ? (
                        // <p> element: UI ka ek hissa, class "lens-note"
                        <p className="lens-note">
                            The AI could
                            not
                            recognise a
                            specific
                            place, so
                            nearby
                            places are
                            not shown.
                        {/* </p>: ye element yahan band hota hai */}
                        </p>
                    // JSX ke andar wale JS expression ka end
                    ) : null}

                    {/* <p> element: UI ka ek hissa, class "lens-note" */}
                    <p className="lens-note">
                        AI
                        identification
                        can be wrong.
                        Please confirm
                        important
                        details before
                        travelling.
                    {/* </p>: ye element yahan band hota hai */}
                    </p>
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
