"use client";
// File: frontend/components/vx/Results.js
// Kaam: React component Results: screen ka ek hissa dikhata hai.
// Kahan call hoti hai: frontend/components/vx/DestinationModal.js, frontend/components/vx/panels/EventsPanel.js, frontend/components/vx/panels/ImagesPanel.js, frontend/components/vx/panels/InfoPanel.js, frontend/components/vx/panels/PlacesPanel.js
// Export: named exports: PlaceCards, EventCards, ImageGrid, InfoCard.

// import: useState ko package "react" se laate hain
import { useState } from "react";
// import: Rating ko project ki file "./ui" se laate hain
import { Rating } from "./ui";
// import: DirectionsPanel ko project ki file "../DirectionsPanel" se laate hain
import DirectionsPanel from "../DirectionsPanel";

// Kahan call hota hai: PlaceCards: dusri files me call hota hai -> frontend/components/vx/DestinationModal.js, frontend/components/vx/panels/PlacesPanel.js; export hota hai aur frontend/components/vx/DestinationModal.js, frontend/components/vx/panels/EventsPanel.js, frontend/components/vx/panels/ImagesPanel.js ... me import / require hota hai
// export: ye dusri files me import ho sakta hai
export function PlaceCards({ places }) {
    // useState: openIndex, setOpenIndex (state value aur use badalne wala function)
    const [openIndex, setOpenIndex] =
        // useState (upar ke call / list ka hissa)
        useState(-1);
    // opened naam ka variable banate hain: openIndex >= 0 ? places[openIndex] : null
    const opened =
        // openIndex (upar ke call / list ka hissa)
        openIndex >= 0
            // ternary: shart sach ho to ye value / UI
            ? places[openIndex]
            // ternary: shart galat ho to ye value / UI
            : null;

    // return: screen par ye UI (JSX) dikhate hain
    return (
        // <> fragment: bina extra tag ke bachchon ko group karta hai
        <>
            {/* <div> element: UI ka ek hissa, class "vx-card-grid" */}
            <div className="vx-card-grid">
                {/* .map: list ke har item ke liye ye UI banta hai */}
                {places.map(
                    // argument: (place, i) => ( <article className="v...
                    (place, i) => (
                        // <article> element: UI ka ek hissa, class "vx-place"
                        <article
                            // className: is element par CSS class lagate hain ("vx-place")
                            className="vx-place"
                            // key: list ke har item ki alag pehchaan
                            key={
                                // (place.placeId ||
                                (place.placeId ||
                                    // place (upar ke call / list ka hissa)
                                    place.title) +
                                // i (upar ke call / list ka hissa)
                                i
                            // JSX ke andar wale JS expression ka end
                            }
                        // tag ka end: <article> ke props yahan khatam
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
                                    alt={
                                        // place (upar ke call / list ka hissa)
                                        place.title
                                    // JSX ke andar wale JS expression ka end
                                    }
                                    // props loading = "lazy" dete hain
                                    loading="lazy"
                                // tag ka end: <img> ke props yahan khatam
                                />
                            // JSX ke andar wale JS expression ka end
                            ) : (
                                // <div> element: UI ka ek hissa, class "vx-place-noimg"
                                <div className="vx-place-noimg">
                                    {/* JSX me value dikhate hain: ( place.title || "?" ).charAt( 0, ) */}
                                    {(
                                        // place (upar ke call / list ka hissa)
                                        place.title ||
                                        // value: "?"
                                        "?"
                                    // call ka end: .charAt(...) ke arguments yahan khatam
                                    ).charAt(
                                        // argument: 0
                                        0,
                                    // call ka end: .charAt(...) ke arguments yahan khatam
                                    )}
                                {/* </div>: ye element yahan band hota hai */}
                                </div>
                            // ye bracket upar ke block / call ko band karta hai
                            )}
                            {/* <div> element: UI ka ek hissa, class "vx-place-body" */}
                            <div className="vx-place-body">
                                {/* <h4> element: UI ka ek hissa */}
                                <h4>
                                    {/* JSX me value dikhate hain: place.title */}
                                    {
                                        // place (upar ke call / list ka hissa)
                                        place.title
                                    // JSX ke andar wale JS expression ka end
                                    }
                                {/* </h4>: ye element yahan band hota hai */}
                                </h4>
                                {/* <div> element: UI ka ek hissa, class "vx-meta" */}
                                <div className="vx-meta">
                                    {/* <Rating> (self-closing) element: UI ka ek hissa */}
                                    <Rating
                                        // value: input ki value (place.rating)
                                        value={
                                            // place (upar ke call / list ka hissa)
                                            place.rating
                                        // JSX ke andar wale JS expression ka end
                                        }
                                        // props count = place.reviews dete hain
                                        count={
                                            // place (upar ke call / list ka hissa)
                                            place.reviews
                                        // JSX ke andar wale JS expression ka end
                                        }
                                    // tag ka end: <Rating> ke props yahan khatam
                                    />
                                    {/* ternary: place.type ke hisaab se alag UI dikhta hai */}
                                    {place.type ? (
                                        // <span> element: UI ka ek hissa
                                        <span>
                                            {/* JSX me value dikhate hain: place.type */}
                                            {
                                                // place (upar ke call / list ka hissa)
                                                place.type
                                            // JSX ke andar wale JS expression ka end
                                            }
                                        {/* </span>: ye element yahan band hota hai */}
                                        </span>
                                    // JSX ke andar wale JS expression ka end
                                    ) : null}
                                    {/* ternary: place.price ke hisaab se alag UI dikhta hai */}
                                    {place.price ? (
                                        // <span> element: UI ka ek hissa
                                        <span>
                                            {/* JSX me value dikhate hain: place.price */}
                                            {
                                                // place (upar ke call / list ka hissa)
                                                place.price
                                            // JSX ke andar wale JS expression ka end
                                            }
                                        {/* </span>: ye element yahan band hota hai */}
                                        </span>
                                    // JSX ke andar wale JS expression ka end
                                    ) : null}
                                {/* </div>: ye element yahan band hota hai */}
                                </div>
                                {/* ternary: place.address ke hisaab se alag UI dikhta hai */}
                                {place.address ? (
                                    // <p> element: UI ka ek hissa
                                    <p>
                                        {/* JSX me value dikhate hain: place.address */}
                                        {
                                            // place (upar ke call / list ka hissa)
                                            place.address
                                        // JSX ke andar wale JS expression ka end
                                        }
                                    {/* </p>: ye element yahan band hota hai */}
                                    </p>
                                // JSX ke andar wale JS expression ka end
                                ) : null}
                                {/* ternary: place.open ke hisaab se alag UI dikhta hai */}
                                {place.open ? (
                                    // <small> element: UI ka ek hissa, class "vx-open"
                                    <small className="vx-open">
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
                                {/* <div> element: UI ka ek hissa, class "vx-actions" */}
                                <div className="vx-actions">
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
                                                    // i (upar ke call / list ka hissa)
                                                    i
                                                    // ternary: shart sach ho to ye value / UI
                                                    ? -1
                                                    // ternary: shart galat ho to ye value / UI
                                                    : i,
                                            // call ka end: setOpenIndex(...) ke arguments yahan khatam
                                            )
                                        // JSX ke andar wale JS expression ka end
                                        }
                                    // tag ka end: <button> ke props yahan khatam
                                    >
                                        {/* ternary: openIndex === i ke hisaab se alag UI dikhta hai */}
                                        {openIndex ===
                                        // i (upar ke call / list ka hissa)
                                        i
                                            // ternary: shart sach ho to ye value / UI
                                            ? "Hide map"
                                            // ternary: shart galat ho to ye value / UI
                                            : "Map and directions"}
                                    {/* </button>: ye element yahan band hota hai */}
                                    </button>
                                    {/* ternary: place.phone ke hisaab se alag UI dikhta hai */}
                                    {place.phone ? (
                                        // <a> element: UI ka ek hissa
                                        <a
                                            // href: link ka address ("tel:" + place.phone)
                                            href={
                                                // value: "tel:"
                                                "tel:" +
                                                // place (upar ke call / list ka hissa)
                                                place.phone
                                            // JSX ke andar wale JS expression ka end
                                            }
                                        // tag ka end: <a> ke props yahan khatam
                                        >
                                            Call
                                        {/* </a>: ye element yahan band hota hai */}
                                        </a>
                                    // JSX ke andar wale JS expression ka end
                                    ) : null}
                                {/* </div>: ye element yahan band hota hai */}
                                </div>
                            {/* </div>: ye element yahan band hota hai */}
                            </div>
                        {/* </article>: ye element yahan band hota hai */}
                        </article>
                    // function ka end
                    ),
                // call ka end: places.map(...) ke arguments yahan khatam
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
        {/* </>: ye element yahan band hota hai */}
        </>
    // return ke UI / value ka end
    );
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: EventCards: dusri files me call hota hai -> frontend/components/vx/DestinationModal.js, frontend/components/vx/panels/EventsPanel.js; export hota hai aur frontend/components/vx/DestinationModal.js, frontend/components/vx/panels/EventsPanel.js, frontend/components/vx/panels/ImagesPanel.js ... me import / require hota hai
// export: ye dusri files me import ho sakta hai
export function EventCards({ events }) {
    // return: screen par ye UI (JSX) dikhate hain
    return (
        // <div> element: UI ka ek hissa, class "vx-card-grid"
        <div className="vx-card-grid">
            {/* .map: list ke har item ke liye ye UI banta hai */}
            {events.map((event, i) => (
                // <article> element: UI ka ek hissa, class "vx-place"
                <article
                    // className: is element par CSS class lagate hain ("vx-place")
                    className="vx-place"
                    // key: list ke har item ki alag pehchaan
                    key={
                        // event (upar ke call / list ka hissa)
                        event.title + i
                    // JSX ke andar wale JS expression ka end
                    }
                // tag ka end: <article> ke props yahan khatam
                >
                    {/* ternary: event.thumbnail ke hisaab se alag UI dikhta hai */}
                    {event.thumbnail ? (
                        // <img> (self-closing) element: UI ka ek hissa
                        <img
                            // src: image / video ka path (event.thumbnail)
                            src={
                                // event (upar ke call / list ka hissa)
                                event.thumbnail
                            // JSX ke andar wale JS expression ka end
                            }
                            // alt: image ka naam (screen reader ke liye)
                            alt={
                                // event (upar ke call / list ka hissa)
                                event.title
                            // JSX ke andar wale JS expression ka end
                            }
                            // props loading = "lazy" dete hain
                            loading="lazy"
                        // tag ka end: <img> ke props yahan khatam
                        />
                    // JSX ke andar wale JS expression ka end
                    ) : (
                        // <div> element: UI ka ek hissa, class "vx-place-noimg"
                        <div className="vx-place-noimg">
                            ✦
                        {/* </div>: ye element yahan band hota hai */}
                        </div>
                    // ye bracket upar ke block / call ko band karta hai
                    )}
                    {/* <div> element: UI ka ek hissa, class "vx-place-body" */}
                    <div className="vx-place-body">
                        {/* <h4> element: UI ka ek hissa */}
                        <h4>
                            {/* JSX me value dikhate hain: event.title */}
                            {
                                // event (upar ke call / list ka hissa)
                                event.title
                            // JSX ke andar wale JS expression ka end
                            }
                        {/* </h4>: ye element yahan band hota hai */}
                        </h4>
                        {/* ternary: event.when ke hisaab se alag UI dikhta hai */}
                        {event.when ? (
                            // <div> element: UI ka ek hissa, class "vx-meta"
                            <div className="vx-meta">
                                {/* <span> element: UI ka ek hissa */}
                                <span>
                                    {/* JSX me value dikhate hain: event.when */}
                                    {
                                        // event (upar ke call / list ka hissa)
                                        event.when
                                    // JSX ke andar wale JS expression ka end
                                    }
                                {/* </span>: ye element yahan band hota hai */}
                                </span>
                            {/* </div>: ye element yahan band hota hai */}
                            </div>
                        // JSX ke andar wale JS expression ka end
                        ) : null}
                        {/* ternary: event.venue ke hisaab se alag UI dikhta hai */}
                        {event.venue ? (
                            // <p> element: UI ka ek hissa
                            <p>
                                {/* <b> element: UI ka ek hissa */}
                                <b>
                                    {/* JSX me value dikhate hain: event.venue */}
                                    {
                                        // event (upar ke call / list ka hissa)
                                        event.venue
                                    // JSX ke andar wale JS expression ka end
                                    }
                                {/* </b>: ye element yahan band hota hai */}
                                </b>
                                {/* ternary: event.address ke hisaab se alag UI dikhta hai */}
                                {event.address
                                    // ternary: shart sach ho to ye value / UI
                                    ? " · " +
                                      // event (upar ke call / list ka hissa)
                                      event.address
                                    // ternary: shart galat ho to ye value / UI
                                    : ""}
                            {/* </p>: ye element yahan band hota hai */}
                            </p>
                        // JSX ke andar wale JS expression ka end
                        ) : event.address ? (
                            // <p> element: UI ka ek hissa
                            <p>
                                {/* JSX me value dikhate hain: event.address */}
                                {
                                    // event (upar ke call / list ka hissa)
                                    event.address
                                // JSX ke andar wale JS expression ka end
                                }
                            {/* </p>: ye element yahan band hota hai */}
                            </p>
                        // JSX ke andar wale JS expression ka end
                        ) : null}
                        {/* ternary: event.description ke hisaab se alag UI dikhta hai */}
                        {event.description ? (
                            // <p> element: UI ka ek hissa, class "vx-clamp"
                            <p className="vx-clamp">
                                {/* JSX me value dikhate hain: event.description */}
                                {
                                    // event (upar ke call / list ka hissa)
                                    event.description
                                // JSX ke andar wale JS expression ka end
                                }
                            {/* </p>: ye element yahan band hota hai */}
                            </p>
                        // JSX ke andar wale JS expression ka end
                        ) : null}
                        {/* ternary: event.ticketLink ke hisaab se alag UI dikhta hai */}
                        {event.ticketLink ? (
                            // <div> element: UI ka ek hissa, class "vx-actions"
                            <div className="vx-actions">
                                {/* <a> element: UI ka ek hissa */}
                                <a
                                    // href: link ka address (event.ticketLink)
                                    href={
                                        // event (upar ke call / list ka hissa)
                                        event.ticketLink
                                    // JSX ke andar wale JS expression ka end
                                    }
                                    // props target = "_blank" dete hain
                                    target="_blank"
                                    // props rel = "noopener noreferrer" dete hain
                                    rel="noopener noreferrer"
                                // tag ka end: <a> ke props yahan khatam
                                >
                                    Tickets
                                    &
                                    details
                                    ↗
                                {/* </a>: ye element yahan band hota hai */}
                                </a>
                            {/* </div>: ye element yahan band hota hai */}
                            </div>
                        // JSX ke andar wale JS expression ka end
                        ) : null}
                    {/* </div>: ye element yahan band hota hai */}
                    </div>
                {/* </article>: ye element yahan band hota hai */}
                </article>
            // function ka end
            ))}
        {/* </div>: ye element yahan band hota hai */}
        </div>
    // return ke UI / value ka end
    );
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: ImageGrid: dusri files me call hota hai -> frontend/components/vx/DestinationModal.js, frontend/components/vx/panels/ImagesPanel.js; export hota hai aur frontend/components/vx/DestinationModal.js, frontend/components/vx/panels/EventsPanel.js, frontend/components/vx/panels/ImagesPanel.js ... me import / require hota hai
// export: ye dusri files me import ho sakta hai
export function ImageGrid({ images }) {
    // return: screen par ye UI (JSX) dikhate hain
    return (
        // <div> element: UI ka ek hissa, class "vx-image-grid"
        <div className="vx-image-grid">
            {/* .map: list ke har item ke liye ye UI banta hai */}
            {images.map((image, i) => (
                // <a> element: UI ka ek hissa
                <a
                    // key: list ke har item ki alag pehchaan
                    key={
                        // (image.thumbnail ||
                        (image.thumbnail ||
                            // image (upar ke call / list ka hissa)
                            image.original) +
                        // i (upar ke call / list ka hissa)
                        i
                    // JSX ke andar wale JS expression ka end
                    }
                    // href: link ka address (image.link || image.original)
                    href={
                        // image (upar ke call / list ka hissa)
                        image.link ||
                        // image (upar ke call / list ka hissa)
                        image.original
                    // JSX ke andar wale JS expression ka end
                    }
                    // props target = "_blank" dete hain
                    target="_blank"
                    // props rel = "noopener noreferrer" dete hain
                    rel="noopener noreferrer"
                    // props title = image.title dete hain
                    title={image.title}
                // tag ka end: <a> ke props yahan khatam
                >
                    {/* <img> (self-closing) element: UI ka ek hissa */}
                    <img
                        // src: image / video ka path (image.thumbnail || image.original)
                        src={
                            // image (upar ke call / list ka hissa)
                            image.thumbnail ||
                            // image (upar ke call / list ka hissa)
                            image.original
                        // JSX ke andar wale JS expression ka end
                        }
                        // alt: image ka naam (screen reader ke liye)
                        alt={
                            // image (upar ke call / list ka hissa)
                            image.title ||
                            // value: "Travel image"
                            "Travel image"
                        // JSX ke andar wale JS expression ka end
                        }
                        // props loading = "lazy" dete hain
                        loading="lazy"
                    // tag ka end: <img> ke props yahan khatam
                    />
                    {/* ternary: image.source ke hisaab se alag UI dikhta hai */}
                    {image.source ? (
                        // <span> element: UI ka ek hissa
                        <span>
                            {/* JSX me value dikhate hain: image.source */}
                            {
                                // image (upar ke call / list ka hissa)
                                image.source
                            // JSX ke andar wale JS expression ka end
                            }
                        {/* </span>: ye element yahan band hota hai */}
                        </span>
                    // JSX ke andar wale JS expression ka end
                    ) : null}
                {/* </a>: ye element yahan band hota hai */}
                </a>
            // function ka end
            ))}
        {/* </div>: ye element yahan band hota hai */}
        </div>
    // return ke UI / value ka end
    );
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: InfoCard: dusri files me call hota hai -> frontend/components/vx/DestinationModal.js, frontend/components/vx/panels/InfoPanel.js; export hota hai aur frontend/components/vx/DestinationModal.js, frontend/components/vx/panels/EventsPanel.js, frontend/components/vx/panels/ImagesPanel.js ... me import / require hota hai
// export: ye dusri files me import ho sakta hai
export function InfoCard({ data }) {
    // knowledge naam ka variable banate hain: data.knowledge
    const knowledge = data.knowledge;
    // return: screen par ye UI (JSX) dikhate hain
    return (
        // <div> element: UI ka ek hissa, class "vx-info"
        <div className="vx-info">
            {/* ternary: knowledge ke hisaab se alag UI dikhta hai */}
            {knowledge ? (
                // <div> element: UI ka ek hissa, class "vx-info-main"
                <div className="vx-info-main">
                    {/* ternary: knowledge.images && knowledge.im... ke hisaab se alag UI dikhta hai */}
                    {knowledge.images &&
                    // knowledge (upar ke call / list ka hissa)
                    knowledge.images
                        // chain: pichle result par .length call karte hain
                        .length > 0 ? (
                        // <div> element: UI ka ek hissa, class "vx-info-images"
                        <div className="vx-info-images">
                            {/* .map: list ke har item ke liye ye UI banta hai */}
                            {knowledge.images.map(
                                // argument: ( src, i, ) => ( <img key={ i } src={...
                                (
                                    // parameter: src
                                    src,
                                    // parameter: i
                                    i,
                                // function ka end
                                ) => (
                                    // <img> (self-closing) element: UI ka ek hissa
                                    <img
                                        // key: list ke har item ki alag pehchaan
                                        key={
                                            // i (upar ke call / list ka hissa)
                                            i
                                        // JSX ke andar wale JS expression ka end
                                        }
                                        // src: image / video ka path (src)
                                        src={
                                            // src (upar ke call / list ka hissa)
                                            src
                                        // JSX ke andar wale JS expression ka end
                                        }
                                        // alt: image ka naam (screen reader ke liye)
                                        alt=""
                                        // props loading = "lazy" dete hain
                                        loading="lazy"
                                    // tag ka end: <img> ke props yahan khatam
                                    />
                                // function ka end
                                ),
                            // call ka end: knowledge.images.map(...) ke arguments yahan khatam
                            )}
                        {/* </div>: ye element yahan band hota hai */}
                        </div>
                    // JSX ke andar wale JS expression ka end
                    ) : null}
                    {/* <h3> element: UI ka ek hissa */}
                    <h3>
                        {/* JSX me value dikhate hain: knowledge.title */}
                        {
                            // knowledge (upar ke call / list ka hissa)
                            knowledge.title
                        // JSX ke andar wale JS expression ka end
                        }
                    {/* </h3>: ye element yahan band hota hai */}
                    </h3>
                    {/* ternary: knowledge.type ke hisaab se alag UI dikhta hai */}
                    {knowledge.type ? (
                        // <small> element: UI ka ek hissa, class "vx-chip-static"
                        <small className="vx-chip-static">
                            {/* JSX me value dikhate hain: knowledge.type */}
                            {
                                // knowledge (upar ke call / list ka hissa)
                                knowledge.type
                            // JSX ke andar wale JS expression ka end
                            }
                        {/* </small>: ye element yahan band hota hai */}
                        </small>
                    // JSX ke andar wale JS expression ka end
                    ) : null}
                    {/* ternary: knowledge.description ke hisaab se alag UI dikhta hai */}
                    {knowledge.description ? (
                        // <p> element: UI ka ek hissa
                        <p>
                            {/* JSX me value dikhate hain: knowledge.description */}
                            {
                                // knowledge (upar ke call / list ka hissa)
                                knowledge.description
                            // JSX ke andar wale JS expression ka end
                            }
                        {/* </p>: ye element yahan band hota hai */}
                        </p>
                    // JSX ke andar wale JS expression ka end
                    ) : null}
                    {/* ternary: knowledge.source ke hisaab se alag UI dikhta hai */}
                    {knowledge.source ? (
                        // <a> element: UI ka ek hissa
                        <a
                            // href: link ka address (knowledge .source .link)
                            href={
                                // knowledge (upar ke call / list ka hissa)
                                knowledge
                                    // chain: pichle result par .source call karte hain
                                    .source
                                    // chain: pichle result par .link call karte hain
                                    .link
                            // JSX ke andar wale JS expression ka end
                            }
                            // props target = "_blank" dete hain
                            target="_blank"
                            // props rel = "noopener noreferrer" dete hain
                            rel="noopener noreferrer"
                        // tag ka end: <a> ke props yahan khatam
                        >
                            Source:{" "}
                            {/* JSX me value dikhate hain: knowledge .source .name */}
                            {
                                // knowledge (upar ke call / list ka hissa)
                                knowledge
                                    // chain: pichle result par .source call karte hain
                                    .source
                                    // chain: pichle result par .name call karte hain
                                    .name
                            // JSX ke andar wale JS expression ka end
                            }{" "}
                            ↗
                        {/* </a>: ye element yahan band hota hai */}
                        </a>
                    // JSX ke andar wale JS expression ka end
                    ) : null}
                    {/* ternary: knowledge.facts && knowledge.fac... ke hisaab se alag UI dikhta hai */}
                    {knowledge.facts &&
                    // knowledge (upar ke call / list ka hissa)
                    knowledge.facts
                        // chain: pichle result par .length call karte hain
                        .length > 0 ? (
                        // <dl> element: UI ka ek hissa
                        <dl>
                            {/* .map: list ke har item ke liye ye UI banta hai */}
                            {knowledge.facts.map(
                                // argument: ( fact, ) => ( <div key={ fact.label ...
                                (
                                    // parameter: fact
                                    fact,
                                // function ka end
                                ) => (
                                    // <div> element: UI ka ek hissa
                                    <div
                                        // key: list ke har item ki alag pehchaan
                                        key={
                                            // fact (upar ke call / list ka hissa)
                                            fact.label
                                        // JSX ke andar wale JS expression ka end
                                        }
                                    // tag ka end: <div> ke props yahan khatam
                                    >
                                        {/* <dt> element: UI ka ek hissa */}
                                        <dt>
                                            {/* JSX me value dikhate hain: fact.label */}
                                            {
                                                // fact (upar ke call / list ka hissa)
                                                fact.label
                                            // JSX ke andar wale JS expression ka end
                                            }
                                        {/* </dt>: ye element yahan band hota hai */}
                                        </dt>
                                        {/* <dd> element: UI ka ek hissa */}
                                        <dd>
                                            {/* JSX me value dikhate hain: fact.value */}
                                            {
                                                // fact (upar ke call / list ka hissa)
                                                fact.value
                                            // JSX ke andar wale JS expression ka end
                                            }
                                        {/* </dd>: ye element yahan band hota hai */}
                                        </dd>
                                    {/* </div>: ye element yahan band hota hai */}
                                    </div>
                                // function ka end
                                ),
                            // call ka end: knowledge.facts.map(...) ke arguments yahan khatam
                            )}
                        {/* </dl>: ye element yahan band hota hai */}
                        </dl>
                    // JSX ke andar wale JS expression ka end
                    ) : null}
                {/* </div>: ye element yahan band hota hai */}
                </div>
            // JSX ke andar wale JS expression ka end
            ) : null}
            {/* ternary: data.answer ke hisaab se alag UI dikhta hai */}
            {data.answer ? (
                // <div> element: UI ka ek hissa, class "vx-answer"
                <div className="vx-answer">
                    {/* JSX me value dikhate hain: data.answer */}
                    {data.answer}
                {/* </div>: ye element yahan band hota hai */}
                </div>
            // JSX ke andar wale JS expression ka end
            ) : null}
            {/* ternary: data.questions && data.questions... ke hisaab se alag UI dikhta hai */}
            {data.questions &&
            // data (upar ke call / list ka hissa)
            data.questions.length >
                // value: 0
                0 ? (
                // <div> element: UI ka ek hissa, class "vx-faq"
                <div className="vx-faq">
                    {/* <h4> element: UI ka ek hissa */}
                    <h4>
                        People also ask
                    {/* </h4>: ye element yahan band hota hai */}
                    </h4>
                    {/* .map: list ke har item ke liye ye UI banta hai */}
                    {data.questions.map(
                        // argument: (item, i) => ( <details key={i} > <su...
                        (item, i) => (
                            // <details> element: UI ka ek hissa
                            <details
                                // key: list ke har item ki alag pehchaan
                                key={i}
                            // tag ka end: <details> ke props yahan khatam
                            >
                                {/* <summary> element: UI ka ek hissa */}
                                <summary>
                                    {/* JSX me value dikhate hain: item.question */}
                                    {
                                        // item (upar ke call / list ka hissa)
                                        item.question
                                    // JSX ke andar wale JS expression ka end
                                    }
                                {/* </summary>: ye element yahan band hota hai */}
                                </summary>
                                {/* <p> element: UI ka ek hissa */}
                                <p>
                                    {/* JSX me value dikhate hain: item.snippet */}
                                    {
                                        // item (upar ke call / list ka hissa)
                                        item.snippet
                                    // JSX ke andar wale JS expression ka end
                                    }
                                {/* </p>: ye element yahan band hota hai */}
                                </p>
                            {/* </details>: ye element yahan band hota hai */}
                            </details>
                        // function ka end
                        ),
                    // call ka end: data.questions.map(...) ke arguments yahan khatam
                    )}
                {/* </div>: ye element yahan band hota hai */}
                </div>
            // JSX ke andar wale JS expression ka end
            ) : null}
            {/* ternary: data.results && data.results.len... ke hisaab se alag UI dikhta hai */}
            {data.results &&
            // data (upar ke call / list ka hissa)
            data.results.length > 0 ? (
                // <div> element: UI ka ek hissa, class "vx-links"
                <div className="vx-links">
                    {/* <h4> element: UI ka ek hissa */}
                    <h4>Top results</h4>
                    {/* .map: list ke har item ke liye ye UI banta hai */}
                    {data.results.map(
                        // argument: (item, i) => ( <a key={i} href={ item...
                        (item, i) => (
                            // <a> element: UI ka ek hissa
                            <a
                                // key: list ke har item ki alag pehchaan
                                key={i}
                                // href: link ka address (item.link)
                                href={
                                    // item (upar ke call / list ka hissa)
                                    item.link
                                // JSX ke andar wale JS expression ka end
                                }
                                // props target = "_blank" dete hain
                                target="_blank"
                                // props rel = "noopener noreferrer" dete hain
                                rel="noopener noreferrer"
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
                                {/* <span> element: UI ka ek hissa */}
                                <span>
                                    {/* JSX me value dikhate hain: item.snippet */}
                                    {
                                        // item (upar ke call / list ka hissa)
                                        item.snippet
                                    // JSX ke andar wale JS expression ka end
                                    }
                                {/* </span>: ye element yahan band hota hai */}
                                </span>
                                {/* <small> element: UI ka ek hissa */}
                                <small>
                                    {/* JSX me value dikhate hain: item.source */}
                                    {
                                        // item (upar ke call / list ka hissa)
                                        item.source
                                    // JSX ke andar wale JS expression ka end
                                    }
                                {/* </small>: ye element yahan band hota hai */}
                                </small>
                            {/* </a>: ye element yahan band hota hai */}
                            </a>
                        // function ka end
                        ),
                    // call ka end: data.results.map(...) ke arguments yahan khatam
                    )}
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
