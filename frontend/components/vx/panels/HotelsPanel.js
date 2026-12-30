"use client";
// File: frontend/components/vx/panels/HotelsPanel.js
// Kaam: React component HotelsPanel: screen ka ek hissa dikhata hai.
// Kahan call hoti hai: frontend/components/vx/LiveSearch.js
// Export: export default HotelsPanel.

// import: useEffect, useState ko package "react" se laate hain
import {
    // useEffect (upar ke call / list ka hissa)
    useEffect,
    // useState (upar ke call / list ka hissa)
    useState,
// ye bracket upar ke block / call ko band karta hai
} from "react";
// import: Search, X ko package "lucide-react" se laate hain
import {
    // Search (upar ke call / list ka hissa)
    Search,
    // X (upar ke call / list ka hissa)
    X,
// ye bracket upar ke block / call ko band karta hai
} from "lucide-react";
// import: Autocomplete, hotelItems ko project ki file "../Autocomplete" se laate hain
import Autocomplete, {
    // hotelItems (upar ke call / list ka hissa)
    hotelItems,
// ye bracket upar ke block / call ko band karta hai
} from "../Autocomplete";
// import: Loading, ErrorNotice, Empty, Rating, useSerp ko project ki file "../ui" se laate hain
import {
    // Loading (upar ke call / list ka hissa)
    Loading,
    // ErrorNotice (upar ke call / list ka hissa)
    ErrorNotice,
    // Empty (upar ke call / list ka hissa)
    Empty,
    // Rating (upar ke call / list ka hissa)
    Rating,
    // useSerp (upar ke call / list ka hissa)
    useSerp,
// ye bracket upar ke block / call ko band karta hai
} from "../ui";
// import: today ko project ki file "../../../lib/serp" se laate hain
import { today } from "../../../lib/serp";

// Kahan call hota hai: HotelDetail: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// Component HotelDetail: props = { hotel, onClose }
function HotelDetail({
    // hotel ko object se nikal kar variable banate hain
    hotel,
    // onClose ko object se nikal kar variable banate hain
    onClose,
// object ka end
}) {
    // useSerp: custom hook se data/function milta hai
    const photos = useSerp();
    // useSerp: custom hook se data/function milta hai
    const reviews = useSerp();

    // useEffect: component dikhne par (ya dependency badalne par) ye code chalta hai
    useEffect(() => {
        // if: agar hotel.token to neeche ka kaam hota hai
        if (hotel.token) {
            // photos.run ko call karte hain
            photos.run("hotel-photos", {
                // token = hotel.token
                token: hotel.token,
            // object ka end
            });
            // reviews.run ko call karte hain
            reviews.run(
                // argument: "hotel-reviews"
                "hotel-reviews",
                // argument: { token: hotel.token }
                { token: hotel.token },
            // call ka end: reviews.run(...) ke arguments yahan khatam
            );
        // if block ka end
        }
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
        // return: () => document.removeEventListener( "keydown", ... wapas bhejte hain
        return () =>
            // document (upar ke call / list ka hissa)
            document.removeEventListener(
                // argument: "keydown"
                "keydown",
                // argument: onKey
                onKey,
            // call ka end: document.removeEventListener(...) ke arguments yahan khatam
            );
    // function ka end (yahan function band hota hai)
    }, [hotel.token]);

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
            {/* <div> element: UI ka ek hissa, class "vx-modal narrow" */}
            <div
                // className: is element par CSS class lagate hain ("vx-modal narrow")
                className="vx-modal narrow"
                // props role = "dialog" dete hain
                role="dialog"
                // props aria-modal = "true" dete hain
                aria-modal="true"
                // props aria-label = hotel.name dete hain
                aria-label={hotel.name}
                // prop onClick: ye event hone par ye function chalta hai
                onClick={(e) =>
                    // e (upar ke call / list ka hissa)
                    e.stopPropagation()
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
                {/* <div> element: UI ka ek hissa, class "vx-modal-body" */}
                <div className="vx-modal-body">
                    {/* <h2> element: UI ka ek hissa, class "vx-detail-title" */}
                    <h2 className="vx-detail-title">
                        {/* JSX me value dikhate hain: hotel.name */}
                        {hotel.name}
                    {/* </h2>: ye element yahan band hota hai */}
                    </h2>
                    {/* <div> element: UI ka ek hissa, class "vx-meta" */}
                    <div className="vx-meta">
                        {/* <Rating> (self-closing) element: UI ka ek hissa */}
                        <Rating
                            // value: input ki value (hotel.rating)
                            value={
                                // hotel (upar ke call / list ka hissa)
                                hotel.rating
                            // JSX ke andar wale JS expression ka end
                            }
                            // props count = hotel.reviews dete hain
                            count={
                                // hotel (upar ke call / list ka hissa)
                                hotel.reviews
                            // JSX ke andar wale JS expression ka end
                            }
                        // tag ka end: <Rating> ke props yahan khatam
                        />
                        {/* ternary: hotel.rate ke hisaab se alag UI dikhta hai */}
                        {hotel.rate ? (
                            // <span> element: UI ka ek hissa
                            <span>
                                {/* JSX me value dikhate hain: hotel.rate */}
                                {
                                    // hotel (upar ke call / list ka hissa)
                                    hotel.rate
                                // JSX ke andar wale JS expression ka end
                                }{" "}
                                / night
                            {/* </span>: ye element yahan band hota hai */}
                            </span>
                        // JSX ke andar wale JS expression ka end
                        ) : null}
                    {/* </div>: ye element yahan band hota hai */}
                    </div>
                    {/* <h3> element: UI ka ek hissa, class "vx-sub" */}
                    <h3 className="vx-sub">
                        Photos
                    {/* </h3>: ye element yahan band hota hai */}
                    </h3>
                    {/* ternary: photos.loading ke hisaab se alag UI dikhta hai */}
                    {photos.loading ? (
                        // <Loading> (self-closing) element: UI ka ek hissa
                        <Loading text="Loading photos…" />
                    // JSX ke andar wale JS expression ka end
                    ) : null}
                    {/* <ErrorNotice> (self-closing) element: UI ka ek hissa */}
                    <ErrorNotice
                        // props error = photos.error dete hain
                        error={
                            // photos (upar ke call / list ka hissa)
                            photos.error
                        // JSX ke andar wale JS expression ka end
                        }
                    // tag ka end: <ErrorNotice> ke props yahan khatam
                    />
                    {/* ternary: photos.data ke hisaab se alag UI dikhta hai */}
                    {photos.data ? (
                        // photos (upar ke call / list ka hissa)
                        photos.data
                            // chain: pichle result par .photos call karte hain
                            .photos
                            // chain: pichle result par .length call karte hain
                            .length ? (
                            // <div> element: UI ka ek hissa, class "vx-image-grid"
                            <div className="vx-image-grid">
                                {/* .map: list ke har item ke liye ye UI banta hai */}
                                {photos.data.photos.map(
                                    // argument: ( p, i, ) => ( <a key={ i } href={ p....
                                    (
                                        // parameter: p
                                        p,
                                        // parameter: i
                                        i,
                                    // function ka end
                                    ) => (
                                        // <a> element: UI ka ek hissa
                                        <a
                                            // key: list ke har item ki alag pehchaan
                                            key={
                                                // i (upar ke call / list ka hissa)
                                                i
                                            // JSX ke andar wale JS expression ka end
                                            }
                                            // href: link ka address (p.full || p.thumb)
                                            href={
                                                // p (upar ke call / list ka hissa)
                                                p.full ||
                                                // p (upar ke call / list ka hissa)
                                                p.thumb
                                            // JSX ke andar wale JS expression ka end
                                            }
                                            // props target = "_blank" dete hain
                                            target="_blank"
                                            // props rel = "noopener noreferrer" dete hain
                                            rel="noopener noreferrer"
                                        // tag ka end: <a> ke props yahan khatam
                                        >
                                            {/* <img> (self-closing) element: UI ka ek hissa */}
                                            <img
                                                // src: image / video ka path (p.thumb || p.full)
                                                src={
                                                    // p (upar ke call / list ka hissa)
                                                    p.thumb ||
                                                    // p (upar ke call / list ka hissa)
                                                    p.full
                                                // JSX ke andar wale JS expression ka end
                                                }
                                                // alt: image ka naam (screen reader ke liye)
                                                alt={
                                                    // p (upar ke call / list ka hissa)
                                                    p.alt ||
                                                    // hotel (upar ke call / list ka hissa)
                                                    hotel.name
                                                // JSX ke andar wale JS expression ka end
                                                }
                                                // props loading = "lazy" dete hain
                                                loading="lazy"
                                            // tag ka end: <img> ke props yahan khatam
                                            />
                                        {/* </a>: ye element yahan band hota hai */}
                                        </a>
                                    // function ka end
                                    ),
                                // call ka end: photos.data.photos.map(...) ke arguments yahan khatam
                                )}
                            {/* </div>: ye element yahan band hota hai */}
                            </div>
                        // JSX ke andar wale JS expression ka end
                        ) : (
                            // <Empty> (self-closing) element: UI ka ek hissa
                            <Empty text="No photos available." />
                        // ye bracket upar ke block / call ko band karta hai
                        )
                    // JSX ke andar wale JS expression ka end
                    ) : null}
                    {/* <h3> element: UI ka ek hissa, class "vx-sub" */}
                    <h3 className="vx-sub">
                        Guest reviews
                    {/* </h3>: ye element yahan band hota hai */}
                    </h3>
                    {/* ternary: reviews.loading ke hisaab se alag UI dikhta hai */}
                    {reviews.loading ? (
                        // <Loading> (self-closing) element: UI ka ek hissa
                        <Loading text="Loading reviews…" />
                    // JSX ke andar wale JS expression ka end
                    ) : null}
                    {/* <ErrorNotice> (self-closing) element: UI ka ek hissa */}
                    <ErrorNotice
                        // props error = reviews.error dete hain
                        error={
                            // reviews (upar ke call / list ka hissa)
                            reviews.error
                        // JSX ke andar wale JS expression ka end
                        }
                    // tag ka end: <ErrorNotice> ke props yahan khatam
                    />
                    {/* ternary: reviews.data ke hisaab se alag UI dikhta hai */}
                    {reviews.data ? (
                        // reviews (upar ke call / list ka hissa)
                        reviews.data
                            // chain: pichle result par .reviews call karte hain
                            .reviews
                            // chain: pichle result par .length call karte hain
                            .length ? (
                            // <div> element: UI ka ek hissa, class "vx-reviews"
                            <div className="vx-reviews">
                                {/* .map: list ke har item ke liye ye UI banta hai */}
                                {reviews.data.reviews.map(
                                    // argument: ( r, i, ) => ( <div className="vx-rev...
                                    (
                                        // parameter: r
                                        r,
                                        // parameter: i
                                        i,
                                    // function ka end
                                    ) => (
                                        // <div> element: UI ka ek hissa, class "vx-review"
                                        <div
                                            // className: is element par CSS class lagate hain ("vx-review")
                                            className="vx-review"
                                            // key: list ke har item ki alag pehchaan
                                            key={
                                                // i (upar ke call / list ka hissa)
                                                i
                                            // JSX ke andar wale JS expression ka end
                                            }
                                        // tag ka end: <div> ke props yahan khatam
                                        >
                                            {/* <div> element: UI ka ek hissa, class "vx-review-head" */}
                                            <div className="vx-review-head">
                                                {/* ternary: r.avatar ke hisaab se alag UI dikhta hai */}
                                                {r.avatar ? (
                                                    // <img> (self-closing) element: UI ka ek hissa
                                                    <img
                                                        // src: image / video ka path (r.avatar)
                                                        src={
                                                            // r (upar ke call / list ka hissa)
                                                            r.avatar
                                                        // JSX ke andar wale JS expression ka end
                                                        }
                                                        // alt: image ka naam (screen reader ke liye)
                                                        alt=""
                                                    // tag ka end: <img> ke props yahan khatam
                                                    />
                                                // JSX ke andar wale JS expression ka end
                                                ) : (
                                                    // <span> element: UI ka ek hissa, class "vx-avatar"
                                                    <span className="vx-avatar">
                                                        {/* JSX me value dikhate hain: ( r.name || "G" ).charAt( 0, ) */}
                                                        {(
                                                            // r (upar ke call / list ka hissa)
                                                            r.name ||
                                                            // value: "G"
                                                            "G"
                                                        // call ka end: .charAt(...) ke arguments yahan khatam
                                                        ).charAt(
                                                            // argument: 0
                                                            0,
                                                        // call ka end: .charAt(...) ke arguments yahan khatam
                                                        )}
                                                    {/* </span>: ye element yahan band hota hai */}
                                                    </span>
                                                // ye bracket upar ke block / call ko band karta hai
                                                )}
                                                {/* <div> element: UI ka ek hissa */}
                                                <div>
                                                    {/* <b> element: UI ka ek hissa */}
                                                    <b>
                                                        {/* r.name khali ho to dusri value (default) dikhate hain */}
                                                        {r.name ||
                                                            // value: "Guest"
                                                            "Guest"}
                                                    {/* </b>: ye element yahan band hota hai */}
                                                    </b>
                                                    {/* <small> element: UI ka ek hissa */}
                                                    <small>
                                                        {/* JSX me value dikhate hain: r.date */}
                                                        {
                                                            // r (upar ke call / list ka hissa)
                                                            r.date
                                                        // JSX ke andar wale JS expression ka end
                                                        }
                                                    {/* </small>: ye element yahan band hota hai */}
                                                    </small>
                                                {/* </div>: ye element yahan band hota hai */}
                                                </div>
                                                {/* ternary: r.rating ke hisaab se alag UI dikhta hai */}
                                                {r.rating ? (
                                                    // <span> element: UI ka ek hissa, class "vx-rating"
                                                    <span className="vx-rating">
                                                        ★{" "}
                                                        {/* JSX me value dikhate hain: r.rating */}
                                                        {
                                                            // r (upar ke call / list ka hissa)
                                                            r.rating
                                                        // JSX ke andar wale JS expression ka end
                                                        }
                                                    {/* </span>: ye element yahan band hota hai */}
                                                    </span>
                                                // JSX ke andar wale JS expression ka end
                                                ) : null}
                                            {/* </div>: ye element yahan band hota hai */}
                                            </div>
                                            {/* ternary: r.text ke hisaab se alag UI dikhta hai */}
                                            {r.text ? (
                                                // <p> element: UI ka ek hissa
                                                <p>
                                                    {/* JSX me value dikhate hain: r.text */}
                                                    {
                                                        // r (upar ke call / list ka hissa)
                                                        r.text
                                                    // JSX ke andar wale JS expression ka end
                                                    }
                                                {/* </p>: ye element yahan band hota hai */}
                                                </p>
                                            // JSX ke andar wale JS expression ka end
                                            ) : null}
                                        {/* </div>: ye element yahan band hota hai */}
                                        </div>
                                    // function ka end
                                    ),
                                // call ka end: reviews.data.reviews.map(...) ke arguments yahan khatam
                                )}
                            {/* </div>: ye element yahan band hota hai */}
                            </div>
                        // JSX ke andar wale JS expression ka end
                        ) : (
                            // <Empty> (self-closing) element: UI ka ek hissa
                            <Empty text="No reviews available." />
                        // ye bracket upar ke block / call ko band karta hai
                        )
                    // JSX ke andar wale JS expression ka end
                    ) : null}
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

// Kahan call hota hai: HotelsPanel: dusri files me call hota hai -> frontend/components/vx/LiveSearch.js; export hota hai aur frontend/components/vx/LiveSearch.js me import / require hota hai
// export default: dusri files isse import kar sakti hain
export default function HotelsPanel({
    // initial ko object se nikal kar variable banate hain
    initial,
// object ka end
}) {
    // useState: q, setQ (state value aur use badalne wala function)
    const [q, setQ] = useState(
        // initial (upar ke call / list ka hissa)
        initial.q || "",
    // call ka end: useState(...) ke arguments yahan khatam
    );
    // useState: checkIn, setCheckIn (state value aur use badalne wala function)
    const [checkIn, setCheckIn] =
        // useState (upar ke call / list ka hissa)
        useState(
            // initial (upar ke call / list ka hissa)
            initial.checkIn ||
                // today (upar ke call / list ka hissa)
                today(14),
        // call ka end: useState(...) ke arguments yahan khatam
        );
    // useState: checkOut, setCheckOut (state value aur use badalne wala function)
    const [checkOut, setCheckOut] =
        // useState (upar ke call / list ka hissa)
        useState(
            // initial (upar ke call / list ka hissa)
            initial.checkOut ||
                // today (upar ke call / list ka hissa)
                today(16),
        // call ka end: useState(...) ke arguments yahan khatam
        );
    // useState: adults, setAdults (state value aur use badalne wala function)
    const [adults, setAdults] =
        // useState (upar ke call / list ka hissa)
        useState(initial.adults || "2");
    // useState: sort, setSort (state value aur use badalne wala function)
    const [sort, setSort] = useState(
        // argument: "relevance"
        "relevance",
    // call ka end: useState(...) ke arguments yahan khatam
    );
    // useState: selected, setSelected (state value aur use badalne wala function)
    const [selected, setSelected] =
        // useState (upar ke call / list ka hissa)
        useState(null);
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
        // if: agar !q.trim() to neeche ka kaam hota hai
        if (!q.trim()) return;
        // run ko call karte hain
        run("hotels", {
            // q = q.trim()
            q: q.trim(),
            // checkIn = checkIn
            checkIn,
            // checkOut = checkOut
            checkOut,
            // adults = adults
            adults,
            // sort = sort
            sort,
        // object ka end
        });
    // function ka end (yahan function band hota hai)
    }

    // useEffect: component dikhne par (ya dependency badalne par) ye code chalta hai
    useEffect(() => {
        // if: agar initial.q to neeche ka kaam hota hai
        if (initial.q) search();
    // function ka end (yahan function band hota hai)
    }, []);

    // return: screen par ye UI (JSX) dikhate hain
    return (
        // <div> element: UI ka ek hissa
        <div>
            {/* <form> element: UI ka ek hissa, class "vx-form" */}
            <form
                // className: is element par CSS class lagate hain ("vx-form")
                className="vx-form"
                // prop onSubmit: ye event hone par ye function chalta hai
                onSubmit={search}
            // tag ka end: <form> ke props yahan khatam
            >
                {/* <Autocomplete> (self-closing) element: UI ka ek hissa */}
                <Autocomplete
                    // props label = "DESTINATION OR HOTEL" dete hain
                    label="DESTINATION OR HOTEL"
                    // value: input ki value (q)
                    value={q}
                    // placeholder: input khali ho to ye text dikhta hai
                    placeholder="City, area or hotel name"
                    // props path = "hotel-autocomplete" dete hain
                    path="hotel-autocomplete"
                    // props toItems = hotelItems dete hain
                    toItems={hotelItems}
                    // prop onChange: ye event hone par ye function chalta hai
                    onChange={setQ}
                    // prop onPick: ye event hone par ye function chalta hai
                    onPick={(item) =>
                        // setQ (upar ke call / list ka hissa)
                        setQ(item.label)
                    // JSX ke andar wale JS expression ka end
                    }
                // tag ka end: <Autocomplete> ke props yahan khatam
                />
                {/* <label> element: UI ka ek hissa, class "vx-field" */}
                <label className="vx-field">
                    {/* <span> element: UI ka ek hissa */}
                    <span>
                        CHECK-IN
                    {/* </span>: ye element yahan band hota hai */}
                    </span>
                    {/* <input> (self-closing) element: UI ka ek hissa */}
                    <input
                        // type: element ka type ("date")
                        type="date"
                        // value: input ki value (checkIn)
                        value={checkIn}
                        // props min = today(0) dete hain
                        min={today(0)}
                        // prop onChange: ye event hone par ye function chalta hai
                        onChange={(e) =>
                            // setCheckIn (upar ke call / list ka hissa)
                            setCheckIn(
                                // e (upar ke call / list ka hissa)
                                e.target
                                    // chain: pichle result par .value call karte hain
                                    .value,
                            // call ka end: setCheckIn(...) ke arguments yahan khatam
                            )
                        // JSX ke andar wale JS expression ka end
                        }
                    // tag ka end: <input> ke props yahan khatam
                    />
                {/* </label>: ye element yahan band hota hai */}
                </label>
                {/* <label> element: UI ka ek hissa, class "vx-field" */}
                <label className="vx-field">
                    {/* <span> element: UI ka ek hissa */}
                    <span>
                        CHECK-OUT
                    {/* </span>: ye element yahan band hota hai */}
                    </span>
                    {/* <input> (self-closing) element: UI ka ek hissa */}
                    <input
                        // type: element ka type ("date")
                        type="date"
                        // value: input ki value (checkOut)
                        value={checkOut}
                        // props min = checkIn dete hain
                        min={checkIn}
                        // prop onChange: ye event hone par ye function chalta hai
                        onChange={(e) =>
                            // setCheckOut (upar ke call / list ka hissa)
                            setCheckOut(
                                // e (upar ke call / list ka hissa)
                                e.target
                                    // chain: pichle result par .value call karte hain
                                    .value,
                            // call ka end: setCheckOut(...) ke arguments yahan khatam
                            )
                        // JSX ke andar wale JS expression ka end
                        }
                    // tag ka end: <input> ke props yahan khatam
                    />
                {/* </label>: ye element yahan band hota hai */}
                </label>
                {/* <label> element: UI ka ek hissa, class "vx-field" */}
                <label className="vx-field">
                    {/* <span> element: UI ka ek hissa */}
                    <span>GUESTS</span>
                    {/* <select> element: UI ka ek hissa */}
                    <select
                        // value: input ki value (adults)
                        value={adults}
                        // prop onChange: ye event hone par ye function chalta hai
                        onChange={(e) =>
                            // setAdults (upar ke call / list ka hissa)
                            setAdults(
                                // e (upar ke call / list ka hissa)
                                e.target
                                    // chain: pichle result par .value call karte hain
                                    .value,
                            // call ka end: setAdults(...) ke arguments yahan khatam
                            )
                        // JSX ke andar wale JS expression ka end
                        }
                    // tag ka end: <select> ke props yahan khatam
                    >
                        {/* .map: list ke har item ke liye ye UI banta hai */}
                        {[
                            // list ka item: 1
                            1, 2, 3, 4,
                            // list ka item: 5
                            5, 6,
                        // list (array) ka end
                        ].map((n) => (
                            // <option> element: UI ka ek hissa
                            <option
                                // key: list ke har item ki alag pehchaan
                                key={n}
                                // value: input ki value (n)
                                value={
                                    // n (upar ke call / list ka hissa)
                                    n
                                // JSX ke andar wale JS expression ka end
                                }
                            // tag ka end: <option> ke props yahan khatam
                            >
                                {/* JSX me value dikhate hain: n */}
                                {n}
                            {/* </option>: ye element yahan band hota hai */}
                            </option>
                        // function ka end
                        ))}
                    {/* </select>: ye element yahan band hota hai */}
                    </select>
                {/* </label>: ye element yahan band hota hai */}
                </label>
                {/* <label> element: UI ka ek hissa, class "vx-field" */}
                <label className="vx-field">
                    {/* <span> element: UI ka ek hissa */}
                    <span>SORT BY</span>
                    {/* <select> element: UI ka ek hissa */}
                    <select
                        // value: input ki value (sort)
                        value={sort}
                        // prop onChange: ye event hone par ye function chalta hai
                        onChange={(e) =>
                            // setSort (upar ke call / list ka hissa)
                            setSort(
                                // e (upar ke call / list ka hissa)
                                e.target
                                    // chain: pichle result par .value call karte hain
                                    .value,
                            // call ka end: setSort(...) ke arguments yahan khatam
                            )
                        // JSX ke andar wale JS expression ka end
                        }
                    // tag ka end: <select> ke props yahan khatam
                    >
                        {/* <option> element: UI ka ek hissa */}
                        <option value="relevance">
                            Recommended
                        {/* </option>: ye element yahan band hota hai */}
                        </option>
                        {/* <option> element: UI ka ek hissa */}
                        <option value="price">
                            Lowest price
                        {/* </option>: ye element yahan band hota hai */}
                        </option>
                        {/* <option> element: UI ka ek hissa */}
                        <option value="rating">
                            Highest
                            rating
                        {/* </option>: ye element yahan band hota hai */}
                        </option>
                    {/* </select>: ye element yahan band hota hai */}
                    </select>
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
                    Search
                {/* </button>: ye element yahan band hota hai */}
                </button>
            {/* </form>: ye element yahan band hota hai */}
            </form>
            {/* ternary: loading ke hisaab se alag UI dikhta hai */}
            {loading ? (
                // <Loading> (self-closing) element: UI ka ek hissa
                <Loading text="Finding stays…" />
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
                data.properties
                    // chain: pichle result par .length call karte hain
                    .length === 0 ? (
                    // <Empty> (self-closing) element: UI ka ek hissa
                    <Empty text="No hotels found." />
                // JSX ke andar wale JS expression ka end
                ) : (
                    // <div> element: UI ka ek hissa, class "vx-hotel-list"
                    <div className="vx-hotel-list">
                        {/* .map: list ke har item ke liye ye UI banta hai */}
                        {data.properties.map(
                            // argument: ( hotel, i, ) => ( <article className...
                            (
                                // parameter: hotel
                                hotel,
                                // parameter: i
                                i,
                            // function ka end
                            ) => (
                                // <article> element: UI ka ek hissa, class "vx-hotel"
                                <article
                                    // className: is element par CSS class lagate hain ("vx-hotel")
                                    className="vx-hotel"
                                    // key: list ke har item ki alag pehchaan
                                    key={
                                        // (hotel.token ||
                                        (hotel.token ||
                                            // hotel (upar ke call / list ka hissa)
                                            hotel.name) +
                                        // i (upar ke call / list ka hissa)
                                        i
                                    // JSX ke andar wale JS expression ka end
                                    }
                                // tag ka end: <article> ke props yahan khatam
                                >
                                    {/* ternary: hotel.thumbnail ke hisaab se alag UI dikhta hai */}
                                    {hotel.thumbnail ? (
                                        // <img> (self-closing) element: UI ka ek hissa
                                        <img
                                            // src: image / video ka path (hotel.thumbnail)
                                            src={
                                                // hotel (upar ke call / list ka hissa)
                                                hotel.thumbnail
                                            // JSX ke andar wale JS expression ka end
                                            }
                                            // alt: image ka naam (screen reader ke liye)
                                            alt={
                                                // hotel (upar ke call / list ka hissa)
                                                hotel.name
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
                                            {/* JSX me value dikhate hain: hotel.name.charAt( 0, ) */}
                                            {hotel.name.charAt(
                                                // argument: 0
                                                0,
                                            // call ka end: hotel.name.charAt(...) ke arguments yahan khatam
                                            )}
                                        {/* </div>: ye element yahan band hota hai */}
                                        </div>
                                    // ye bracket upar ke block / call ko band karta hai
                                    )}
                                    {/* <div> element: UI ka ek hissa, class "vx-hotel-body" */}
                                    <div className="vx-hotel-body">
                                        {/* <h4> element: UI ka ek hissa */}
                                        <h4>
                                            {/* JSX me value dikhate hain: hotel.name */}
                                            {
                                                // hotel (upar ke call / list ka hissa)
                                                hotel.name
                                            // JSX ke andar wale JS expression ka end
                                            }
                                        {/* </h4>: ye element yahan band hota hai */}
                                        </h4>
                                        {/* <div> element: UI ka ek hissa, class "vx-meta" */}
                                        <div className="vx-meta">
                                            {/* <Rating> (self-closing) element: UI ka ek hissa */}
                                            <Rating
                                                // value: input ki value (hotel.rating)
                                                value={
                                                    // hotel (upar ke call / list ka hissa)
                                                    hotel.rating
                                                // JSX ke andar wale JS expression ka end
                                                }
                                                // props count = hotel.reviews dete hain
                                                count={
                                                    // hotel (upar ke call / list ka hissa)
                                                    hotel.reviews
                                                // JSX ke andar wale JS expression ka end
                                                }
                                            // tag ka end: <Rating> ke props yahan khatam
                                            />
                                            {/* ternary: hotel.hotelClass ke hisaab se alag UI dikhta hai */}
                                            {hotel.hotelClass ? (
                                                // <span> element: UI ka ek hissa
                                                <span>
                                                    {/* JSX me value dikhate hain: hotel.hotelClass */}
                                                    {
                                                        // hotel (upar ke call / list ka hissa)
                                                        hotel.hotelClass
                                                    // JSX ke andar wale JS expression ka end
                                                    }
                                                    -star
                                                {/* </span>: ye element yahan band hota hai */}
                                                </span>
                                            // JSX ke andar wale JS expression ka end
                                            ) : null}
                                            {/* ternary: hotel.type ke hisaab se alag UI dikhta hai */}
                                            {hotel.type ? (
                                                // <span> element: UI ka ek hissa
                                                <span>
                                                    {/* JSX me value dikhate hain: hotel.type */}
                                                    {
                                                        // hotel (upar ke call / list ka hissa)
                                                        hotel.type
                                                    // JSX ke andar wale JS expression ka end
                                                    }
                                                {/* </span>: ye element yahan band hota hai */}
                                                </span>
                                            // JSX ke andar wale JS expression ka end
                                            ) : null}
                                        {/* </div>: ye element yahan band hota hai */}
                                        </div>
                                        {/* ternary: hotel.description ke hisaab se alag UI dikhta hai */}
                                        {hotel.description ? (
                                            // <p> element: UI ka ek hissa, class "vx-clamp"
                                            <p className="vx-clamp">
                                                {/* JSX me value dikhate hain: hotel.description */}
                                                {
                                                    // hotel (upar ke call / list ka hissa)
                                                    hotel.description
                                                // JSX ke andar wale JS expression ka end
                                                }
                                            {/* </p>: ye element yahan band hota hai */}
                                            </p>
                                        // JSX ke andar wale JS expression ka end
                                        ) : null}
                                        {/* ternary: hotel .amenities .length > 0 ke hisaab se alag UI dikhta hai */}
                                        {hotel
                                            // chain: pichle result par .amenities call karte hain
                                            .amenities
                                            // chain: pichle result par .length call karte hain
                                            .length >
                                        // value: 0
                                        0 ? (
                                            // <div> element: UI ka ek hissa, class "vx-tags"
                                            <div className="vx-tags">
                                                {/* .map: list ke har item ke liye ye UI banta hai */}
                                                {hotel.amenities
                                                    // .slice: list ke items par kaam karta hai
                                                    .slice(
                                                        // argument: 0
                                                        0,
                                                        // argument: 5
                                                        5,
                                                    // call ka end: hotel.amenities.slice(...) ke arguments yahan khatam
                                                    )
                                                    // .map: list ke items par kaam karta hai
                                                    .map(
                                                        // argument: ( a, ) => ( <span key={ a } > { a } <...
                                                        (
                                                            // parameter: a
                                                            a,
                                                        // function ka end
                                                        ) => (
                                                            // <span> element: UI ka ek hissa
                                                            <span
                                                                // key: list ke har item ki alag pehchaan
                                                                key={
                                                                    // a (upar ke call / list ka hissa)
                                                                    a
                                                                // JSX ke andar wale JS expression ka end
                                                                }
                                                            // tag ka end: <span> ke props yahan khatam
                                                            >
                                                                {/* JSX me value dikhate hain: a */}
                                                                {
                                                                    // a (upar ke call / list ka hissa)
                                                                    a
                                                                // JSX ke andar wale JS expression ka end
                                                                }
                                                            {/* </span>: ye element yahan band hota hai */}
                                                            </span>
                                                        // function ka end
                                                        ),
                                                    // call ka end: hotel.amenities.slice().map(...) ke arguments yahan khatam
                                                    )}
                                            {/* </div>: ye element yahan band hota hai */}
                                            </div>
                                        // JSX ke andar wale JS expression ka end
                                        ) : null}
                                    {/* </div>: ye element yahan band hota hai */}
                                    </div>
                                    {/* <div> element: UI ka ek hissa, class "vx-hotel-side" */}
                                    <div className="vx-hotel-side">
                                        {/* <b> element: UI ka ek hissa */}
                                        <b>
                                            {/* hotel.rate khali ho to dusri value (default) dikhate hain */}
                                            {hotel.rate ||
                                                // value: "—"
                                                "—"}
                                        {/* </b>: ye element yahan band hota hai */}
                                        </b>
                                        {/* <small> element: UI ka ek hissa */}
                                        <small>
                                            per
                                            night
                                        {/* </small>: ye element yahan band hota hai */}
                                        </small>
                                        {/* ternary: hotel.total ke hisaab se alag UI dikhta hai */}
                                        {hotel.total ? (
                                            // <small> element: UI ka ek hissa
                                            <small>
                                                {/* JSX me value dikhate hain: hotel.total */}
                                                {
                                                    // hotel (upar ke call / list ka hissa)
                                                    hotel.total
                                                // JSX ke andar wale JS expression ka end
                                                }{" "}
                                                total
                                            {/* </small>: ye element yahan band hota hai */}
                                            </small>
                                        // JSX ke andar wale JS expression ka end
                                        ) : null}
                                        {/* ternary: hotel.token ke hisaab se alag UI dikhta hai */}
                                        {hotel.token ? (
                                            // <button> element: UI ka ek hissa, class "vx-btn outline small"
                                            <button
                                                // className: is element par CSS class lagate hain ("vx-btn outline small")
                                                className="vx-btn outline small"
                                                // prop onClick: ye event hone par ye function chalta hai
                                                onClick={() =>
                                                    // setSelected (upar ke call / list ka hissa)
                                                    setSelected(
                                                        // argument: hotel
                                                        hotel,
                                                    // call ka end: setSelected(...) ke arguments yahan khatam
                                                    )
                                                // JSX ke andar wale JS expression ka end
                                                }
                                            // tag ka end: <button> ke props yahan khatam
                                            >
                                                Photos
                                                &
                                                reviews
                                            {/* </button>: ye element yahan band hota hai */}
                                            </button>
                                        // JSX ke andar wale JS expression ka end
                                        ) : null}
                                        {/* ternary: hotel.link ke hisaab se alag UI dikhta hai */}
                                        {hotel.link ? (
                                            // <a> element: UI ka ek hissa, class "vx-btn gold small"
                                            <a
                                                // className: is element par CSS class lagate hain ("vx-btn gold small")
                                                className="vx-btn gold small"
                                                // href: link ka address (hotel.link)
                                                href={
                                                    // hotel (upar ke call / list ka hissa)
                                                    hotel.link
                                                // JSX ke andar wale JS expression ka end
                                                }
                                                // props target = "_blank" dete hain
                                                target="_blank"
                                                // props rel = "noopener noreferrer" dete hain
                                                rel="noopener noreferrer"
                                            // tag ka end: <a> ke props yahan khatam
                                            >
                                                Hotel
                                                site
                                                ↗
                                            {/* </a>: ye element yahan band hota hai */}
                                            </a>
                                        // JSX ke andar wale JS expression ka end
                                        ) : null}
                                    {/* </div>: ye element yahan band hota hai */}
                                    </div>
                                {/* </article>: ye element yahan band hota hai */}
                                </article>
                            // function ka end
                            ),
                        // call ka end: data.properties.map(...) ke arguments yahan khatam
                        )}
                    {/* </div>: ye element yahan band hota hai */}
                    </div>
                // ye bracket upar ke block / call ko band karta hai
                )
            // JSX ke andar wale JS expression ka end
            ) : null}
            {/* ternary: data ke hisaab se alag UI dikhta hai */}
            {data ? (
                // <p> element: UI ka ek hissa, class "vx-note"
                <p className="vx-note">
                    Rates are
                    indicative. Confirm
                    availability and
                    final price with the
                    hotel or booking
                    site.
                {/* </p>: ye element yahan band hota hai */}
                </p>
            // JSX ke andar wale JS expression ka end
            ) : null}
            {/* ternary: selected ke hisaab se alag UI dikhta hai */}
            {selected ? (
                // <HotelDetail> (self-closing) element: UI ka ek hissa
                <HotelDetail
                    // props hotel = selected dete hain
                    hotel={selected}
                    // prop onClose: ye event hone par ye function chalta hai
                    onClose={() =>
                        // setSelected (upar ke call / list ka hissa)
                        setSelected(
                            // argument: null
                            null,
                        // call ka end: setSelected(...) ke arguments yahan khatam
                        )
                    // JSX ke andar wale JS expression ka end
                    }
                // tag ka end: <HotelDetail> ke props yahan khatam
                />
            // JSX ke andar wale JS expression ka end
            ) : null}
        {/* </div>: ye element yahan band hota hai */}
        </div>
    // return ke UI / value ka end
    );
// function ka end (yahan function band hota hai)
}
