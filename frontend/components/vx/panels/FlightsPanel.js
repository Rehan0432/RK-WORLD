"use client";
// File: frontend/components/vx/panels/FlightsPanel.js
// Kaam: React component FlightsPanel: screen ka ek hissa dikhata hai.
// Kahan call hoti hai: frontend/components/vx/LiveSearch.js
// Export: export default FlightsPanel.

// import: useEffect, useState ko package "react" se laate hain
import {
    // useEffect (upar ke call / list ka hissa)
    useEffect,
    // useState (upar ke call / list ka hissa)
    useState,
// ye bracket upar ke block / call ko band karta hai
} from "react";
// import: Search, ArrowLeftRight ko package "lucide-react" se laate hain
import {
    // Search (upar ke call / list ka hissa)
    Search,
    // ArrowLeftRight (upar ke call / list ka hissa)
    ArrowLeftRight,
// ye bracket upar ke block / call ko band karta hai
} from "lucide-react";
// import: Autocomplete, airportItems ko project ki file "../Autocomplete" se laate hain
import Autocomplete, {
    // airportItems (upar ke call / list ka hissa)
    airportItems,
// ye bracket upar ke block / call ko band karta hai
} from "../Autocomplete";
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
// import: resolveCode, today, inr, minutesToText ko project ki file "../../../lib/serp" se laate hain
import {
    // resolveCode (upar ke call / list ka hissa)
    resolveCode,
    // today (upar ke call / list ka hissa)
    today,
    // inr (upar ke call / list ka hissa)
    inr,
    // minutesToText (upar ke call / list ka hissa)
    minutesToText,
// ye bracket upar ke block / call ko band karta hai
} from "../../../lib/serp";

// Kahan call hota hai: clock: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// Function clock(value): ye kaam karta hai
function clock(value) {
    // return: String(value || "").split( " ", )[1] || value |... wapas bhejte hain
    return (
        // String (upar ke call / list ka hissa)
        String(value || "").split(
            // argument: " "
            " ",
        // call ka end: String().split(...) ke arguments yahan khatam
        )[1] ||
        // value (upar ke call / list ka hissa)
        value ||
        // value: ""
        ""
    // return ke UI / value ka end
    );
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: FlightCard: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// Component FlightCard: props = { flight }
function FlightCard({ flight }) {
    // first naam ka variable banate hain: flight.legs[0] || {}
    const first = flight.legs[0] || {};
    // last naam ka variable banate hain: flight.legs[ flight.legs.length - 1 ] || {}
    const last =
        // flight (upar ke call / list ka hissa)
        flight.legs[
            // flight (upar ke call / list ka hissa)
            flight.legs.length - 1
        // ye bracket upar ke block / call ko band karta hai
        ] || {};
    // stops naam ka variable banate hain: flight.legs.length - 1
    const stops =
        // flight (upar ke call / list ka hissa)
        flight.legs.length - 1;
    // return: screen par ye UI (JSX) dikhate hain
    return (
        // <article> element: UI ka ek hissa, class "vx-flight"
        <article className="vx-flight">
            {/* <div> element: UI ka ek hissa, class "vx-flight-main" */}
            <div className="vx-flight-main">
                {/* <div> element: UI ka ek hissa, class "vx-flight-airline" */}
                <div className="vx-flight-airline">
                    {/* ternary: first.logo ke hisaab se alag UI dikhta hai */}
                    {first.logo ? (
                        // <img> (self-closing) element: UI ka ek hissa
                        <img
                            // src: image / video ka path (first.logo)
                            src={
                                // first (upar ke call / list ka hissa)
                                first.logo
                            // JSX ke andar wale JS expression ka end
                            }
                            // alt: image ka naam (screen reader ke liye)
                            alt=""
                        // tag ka end: <img> ke props yahan khatam
                        />
                    // JSX ke andar wale JS expression ka end
                    ) : null}
                    {/* <div> element: UI ka ek hissa */}
                    <div>
                        {/* <b> element: UI ka ek hissa */}
                        <b>
                            {/* JSX me value dikhate hain: [ ...new Set( flight.legs.map( ( l, )... */}
                            {[
                                // spread (...): purane data ko yahan phailate hain
                                ...new Set(
                                    // flight (upar ke call / list ka hissa)
                                    flight.legs.map(
                                        // argument: ( l, ) => l.airline
                                        (
                                            // parameter: l
                                            l,
                                        // function ka end
                                        ) =>
                                            // l (upar ke call / list ka hissa)
                                            l.airline,
                                    // call ka end: flight.legs.map(...) ke arguments yahan khatam
                                    ),
                                // new object banane ke arguments ka end
                                ),
                            // list (array) ka end
                            ].join(
                                // argument: " + "
                                " + ",
                            // call ka end: .join(...) ke arguments yahan khatam
                            )}
                        {/* </b>: ye element yahan band hota hai */}
                        </b>
                        {/* <small> element: UI ka ek hissa */}
                        <small>
                            {/* JSX me value dikhate hain: flight.legs .map( ( l, ) => l.flightN... */}
                            {flight.legs
                                // .map: list ke items par kaam karta hai
                                .map(
                                    // argument: ( l, ) => l.flightNumber
                                    (
                                        // parameter: l
                                        l,
                                    // function ka end
                                    ) =>
                                        // l (upar ke call / list ka hissa)
                                        l.flightNumber,
                                // call ka end: flight.legs.map(...) ke arguments yahan khatam
                                )
                                // .filter: list ke items par kaam karta hai
                                .filter(
                                    // argument: Boolean
                                    Boolean,
                                // call ka end: flight.legs.map().filter(...) ke arguments yahan khatam
                                )
                                // chain: pichle result par .join call karte hain
                                .join(
                                    // argument: ", "
                                    ", ",
                                // call ka end: flight.legs.map().filter()....(...) ke arguments yahan khatam
                                )}
                        {/* </small>: ye element yahan band hota hai */}
                        </small>
                    {/* </div>: ye element yahan band hota hai */}
                    </div>
                {/* </div>: ye element yahan band hota hai */}
                </div>
                {/* <div> element: UI ka ek hissa, class "vx-flight-route" */}
                <div className="vx-flight-route">
                    {/* <div> element: UI ka ek hissa */}
                    <div>
                        {/* <b> element: UI ka ek hissa */}
                        <b>
                            {/* JSX me value dikhate hain: clock( first.depTime, ) */}
                            {clock(
                                // first (upar ke call / list ka hissa)
                                first.depTime,
                            // call ka end: clock(...) ke arguments yahan khatam
                            )}
                        {/* </b>: ye element yahan band hota hai */}
                        </b>
                        {/* <small> element: UI ka ek hissa */}
                        <small>
                            {/* JSX me value dikhate hain: first.from */}
                            {first.from}
                        {/* </small>: ye element yahan band hota hai */}
                        </small>
                    {/* </div>: ye element yahan band hota hai */}
                    </div>
                    {/* <div> element: UI ka ek hissa, class "vx-flight-line" */}
                    <div className="vx-flight-line">
                        {/* <small> element: UI ka ek hissa */}
                        <small>
                            {/* JSX me value dikhate hain: minutesToText( flight.totalDuration, ) */}
                            {minutesToText(
                                // flight (upar ke call / list ka hissa)
                                flight.totalDuration,
                            // call ka end: minutesToText(...) ke arguments yahan khatam
                            )}
                        {/* </small>: ye element yahan band hota hai */}
                        </small>
                        {/* <i> (self-closing) element: UI ka ek hissa */}
                        <i />
                        {/* <small> element: UI ka ek hissa */}
                        <small>
                            {/* ternary: stops === 0 ke hisaab se alag UI dikhta hai */}
                            {stops === 0
                                // ternary: shart sach ho to ye value / UI
                                ? "Non-stop"
                                // ternary: shart galat ho to ye value / UI
                                : stops +
                                  // (stops ===
                                  (stops ===
                                  // value: 1
                                  1
                                      // ternary: shart sach ho to ye value / UI
                                      ? " stop"
                                      // ternary: shart galat ho to ye value / UI
                                      : " stops")}
                        {/* </small>: ye element yahan band hota hai */}
                        </small>
                    {/* </div>: ye element yahan band hota hai */}
                    </div>
                    {/* <div> element: UI ka ek hissa */}
                    <div>
                        {/* <b> element: UI ka ek hissa */}
                        <b>
                            {/* JSX me value dikhate hain: clock( last.arrTime, ) */}
                            {clock(
                                // last (upar ke call / list ka hissa)
                                last.arrTime,
                            // call ka end: clock(...) ke arguments yahan khatam
                            )}
                        {/* </b>: ye element yahan band hota hai */}
                        </b>
                        {/* <small> element: UI ka ek hissa */}
                        <small>
                            {/* JSX me value dikhate hain: last.to */}
                            {last.to}
                        {/* </small>: ye element yahan band hota hai */}
                        </small>
                    {/* </div>: ye element yahan band hota hai */}
                    </div>
                {/* </div>: ye element yahan band hota hai */}
                </div>
                {/* <div> element: UI ka ek hissa, class "vx-flight-price" */}
                <div className="vx-flight-price">
                    {/* <b> element: UI ka ek hissa */}
                    <b>
                        {/* JSX me value dikhate hain: inr( flight.price, ) */}
                        {inr(
                            // flight (upar ke call / list ka hissa)
                            flight.price,
                        // call ka end: inr(...) ke arguments yahan khatam
                        )}
                    {/* </b>: ye element yahan band hota hai */}
                    </b>
                    {/* <small> element: UI ka ek hissa */}
                    <small>
                        per traveller
                    {/* </small>: ye element yahan band hota hai */}
                    </small>
                {/* </div>: ye element yahan band hota hai */}
                </div>
            {/* </div>: ye element yahan band hota hai */}
            </div>
            {/* ternary: flight.layovers.length > 0 ke hisaab se alag UI dikhta hai */}
            {flight.layovers.length >
            // value: 0
            0 ? (
                // <div> element: UI ka ek hissa, class "vx-flight-extra"
                <div className="vx-flight-extra">
                    Layover:{" "}
                    {/* JSX me value dikhate hain: flight.layovers .map( (l) => (l.name ... */}
                    {flight.layovers
                        // .map: list ke items par kaam karta hai
                        .map(
                            // argument: (l) => (l.name || l.id) + " (" + minu...
                            (l) =>
                                // (l.name ||
                                (l.name ||
                                    // l (upar ke call / list ka hissa)
                                    l.id) +
                                // value: " ("
                                " (" +
                                // minutesToText (upar ke call / list ka hissa)
                                minutesToText(
                                    // l (upar ke call / list ka hissa)
                                    l.duration,
                                // call ka end: minutesToText(...) ke arguments yahan khatam
                                ) +
                                // value: ")"
                                ")",
                        // call ka end: flight.layovers.map(...) ke arguments yahan khatam
                        )
                        // chain: pichle result par .join call karte hain
                        .join(" · ")}
                {/* </div>: ye element yahan band hota hai */}
                </div>
            // JSX ke andar wale JS expression ka end
            ) : null}
        {/* </article>: ye element yahan band hota hai */}
        </article>
    // return ke UI / value ka end
    );
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: FlightsPanel: dusri files me call hota hai -> frontend/components/vx/LiveSearch.js; export hota hai aur frontend/components/vx/LiveSearch.js me import / require hota hai
// export default: dusri files isse import kar sakti hain
export default function FlightsPanel({
    // initial ko object se nikal kar variable banate hain
    initial,
// object ka end
}) {
    // useState: from, setFrom (state value aur use badalne wala function)
    const [from, setFrom] = useState({
        // text = initial.from || "Delhi (DEL)"
        text:
            // initial (upar ke call / list ka hissa)
            initial.from ||
            // value: "Delhi (DEL)"
            "Delhi (DEL)",
        // code = initial.from || "DEL"
        code: initial.from || "DEL",
    // object ka end
    });
    // useState: to, setTo (state value aur use badalne wala function)
    const [to, setTo] = useState({
        // text = initial.to || ""
        text: initial.to || "",
        // code = initial.to || ""
        code: initial.to || "",
    // object ka end
    });
    // useState: date, setDate (state value aur use badalne wala function)
    const [date, setDate] = useState(
        // initial (upar ke call / list ka hissa)
        initial.date || today(14),
    // call ka end: useState(...) ke arguments yahan khatam
    );
    // useState: returnDate, setReturnDate (state value aur use badalne wala function)
    const [returnDate, setReturnDate] =
        // useState (upar ke call / list ka hissa)
        useState(
            // initial (upar ke call / list ka hissa)
            initial.returnDate || "",
        // call ka end: useState(...) ke arguments yahan khatam
        );
    // useState: adults, setAdults (state value aur use badalne wala function)
    const [adults, setAdults] =
        // useState (upar ke call / list ka hissa)
        useState(initial.adults || "1");
    // useState: cabin, setCabin (state value aur use badalne wala function)
    const [cabin, setCabin] =
        // useState (upar ke call / list ka hissa)
        useState("1");
    // useState: formError, setFormError (state value aur use badalne wala function)
    const [formError, setFormError] =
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
        // setFormError: FormError state ki value badalte hain (screen dobara banti hai)
        setFormError("");
        // fromCode naam ka variable banate hain: resolveCode( from.text, from.code, )
        const fromCode = resolveCode(
            // from (upar ke call / list ka hissa)
            from.text,
            // from (upar ke call / list ka hissa)
            from.code,
        // call ka end: resolveCode(...) ke arguments yahan khatam
        );
        // toCode naam ka variable banate hain: resolveCode( to.text, to.code, )
        const toCode = resolveCode(
            // to (upar ke call / list ka hissa)
            to.text,
            // to (upar ke call / list ka hissa)
            to.code,
        // call ka end: resolveCode(...) ke arguments yahan khatam
        );
        // if: agar !fromCode || !toCode to neeche ka kaam hota hai
        if (!fromCode || !toCode) {
            // setFormError: FormError state ki value badalte hain (screen dobara banti hai)
            setFormError(
                // argument: "Choose airports from the suggestions...
                "Choose airports from the suggestions, or type a 3-letter code like DEL.",
            // call ka end: setFormError(...) ke arguments yahan khatam
            );
            // return: function yahin rok dete hain
            return;
        // if block ka end
        }
        // run ko call karte hain
        run("flights", {
            // from = fromCode
            from: fromCode,
            // to = toCode
            to: toCode,
            // date = date
            date,
            // returnDate = returnDate
            returnDate,
            // adults = adults
            adults,
            // cabin = cabin
            cabin,
        // object ka end
        });
    // function ka end (yahan function band hota hai)
    }

    // useEffect: component dikhne par (ya dependency badalne par) ye code chalta hai
    useEffect(() => {
        // if: agar initial.from && initial.to && initial.date to neeche ka kaam hota hai
        if (
            // initial (upar ke call / list ka hissa)
            initial.from &&
            // initial (upar ke call / list ka hissa)
            initial.to &&
            // initial (upar ke call / list ka hissa)
            initial.date
        // if ka end
        )
            // search ko call karte hain
            search();
    // function ka end (yahan function band hota hai)
    }, []);

    // insights naam ka variable banate hain: data && data.priceInsights
    const insights =
        // data (upar ke call / list ka hissa)
        data && data.priceInsights;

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
                    // props label = "FROM" dete hain
                    label="FROM"
                    // value: input ki value (from.text)
                    value={from.text}
                    // placeholder: input khali ho to ye text dikhta hai
                    placeholder="City or airport"
                    // props path = "flight-autocomplete" dete hain
                    path="flight-autocomplete"
                    // props toItems = airportItems dete hain
                    toItems={
                        // airportItems (upar ke call / list ka hissa)
                        airportItems
                    // JSX ke andar wale JS expression ka end
                    }
                    // prop onChange: ye event hone par ye function chalta hai
                    onChange={(text) =>
                        // setFrom (upar ke call / list ka hissa)
                        setFrom({
                            // text = text
                            text,
                            // code = ""
                            code: "",
                        // object ka end
                        })
                    // JSX ke andar wale JS expression ka end
                    }
                    // prop onPick: ye event hone par ye function chalta hai
                    onPick={(item) =>
                        // setFrom (upar ke call / list ka hissa)
                        setFrom({
                            // text = item.label
                            text: item.label,
                            // code = item.code
                            code: item.code,
                        // object ka end
                        })
                    // JSX ke andar wale JS expression ka end
                    }
                // tag ka end: <Autocomplete> ke props yahan khatam
                />
                {/* <button> element: UI ka ek hissa, class "vx-swap" */}
                <button
                    // type: element ka type ("button")
                    type="button"
                    // className: is element par CSS class lagate hain ("vx-swap")
                    className="vx-swap"
                    // props aria-label = "Swap" dete hain
                    aria-label="Swap"
                    // prop onClick: ye event hone par ye function chalta hai
                    onClick={() => {
                        // setFrom: From state ki value badalte hain (screen dobara banti hai)
                        setFrom(
                            // to (upar ke call / list ka hissa)
                            to.text
                                // ternary: shart sach ho to ye value / UI
                                ? to
                                // ternary: shart galat ho to ye value / UI
                                : from,
                        // call ka end: setFrom(...) ke arguments yahan khatam
                        );
                        // setTo: To state ki value badalte hain (screen dobara banti hai)
                        setTo(from);
                    // function ka end (yahan function band hota hai)
                    }}
                // tag ka end: <button> ke props yahan khatam
                >
                    {/* <ArrowLeftRight> (self-closing) element: UI ka ek hissa */}
                    <ArrowLeftRight
                        // props size = 16 dete hain
                        size={16}
                    // tag ka end: <ArrowLeftRight> ke props yahan khatam
                    />
                {/* </button>: ye element yahan band hota hai */}
                </button>
                {/* <Autocomplete> (self-closing) element: UI ka ek hissa */}
                <Autocomplete
                    // props label = "TO" dete hain
                    label="TO"
                    // value: input ki value (to.text)
                    value={to.text}
                    // placeholder: input khali ho to ye text dikhta hai
                    placeholder="Where to?"
                    // props path = "flight-autocomplete" dete hain
                    path="flight-autocomplete"
                    // props toItems = airportItems dete hain
                    toItems={
                        // airportItems (upar ke call / list ka hissa)
                        airportItems
                    // JSX ke andar wale JS expression ka end
                    }
                    // prop onChange: ye event hone par ye function chalta hai
                    onChange={(text) =>
                        // setTo (upar ke call / list ka hissa)
                        setTo({
                            // text = text
                            text,
                            // code = ""
                            code: "",
                        // object ka end
                        })
                    // JSX ke andar wale JS expression ka end
                    }
                    // prop onPick: ye event hone par ye function chalta hai
                    onPick={(item) =>
                        // setTo (upar ke call / list ka hissa)
                        setTo({
                            // text = item.label
                            text: item.label,
                            // code = item.code
                            code: item.code,
                        // object ka end
                        })
                    // JSX ke andar wale JS expression ka end
                    }
                // tag ka end: <Autocomplete> ke props yahan khatam
                />
                {/* <label> element: UI ka ek hissa, class "vx-field" */}
                <label className="vx-field">
                    {/* <span> element: UI ka ek hissa */}
                    <span>DEPART</span>
                    {/* <input> (self-closing) element: UI ka ek hissa */}
                    <input
                        // type: element ka type ("date")
                        type="date"
                        // value: input ki value (date)
                        value={date}
                        // props min = today(0) dete hain
                        min={today(0)}
                        // prop onChange: ye event hone par ye function chalta hai
                        onChange={(e) =>
                            // setDate (upar ke call / list ka hissa)
                            setDate(
                                // e (upar ke call / list ka hissa)
                                e.target
                                    // chain: pichle result par .value call karte hain
                                    .value,
                            // call ka end: setDate(...) ke arguments yahan khatam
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
                    <span>RETURN</span>
                    {/* <input> (self-closing) element: UI ka ek hissa */}
                    <input
                        // type: element ka type ("date")
                        type="date"
                        // value: input ki value (returnDate)
                        value={
                            // returnDate (upar ke call / list ka hissa)
                            returnDate
                        // JSX ke andar wale JS expression ka end
                        }
                        // props min = date dete hain
                        min={date}
                        // prop onChange: ye event hone par ye function chalta hai
                        onChange={(e) =>
                            // setReturnDate (upar ke call / list ka hissa)
                            setReturnDate(
                                // e (upar ke call / list ka hissa)
                                e.target
                                    // chain: pichle result par .value call karte hain
                                    .value,
                            // call ka end: setReturnDate(...) ke arguments yahan khatam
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
                        TRAVELLERS
                    {/* </span>: ye element yahan band hota hai */}
                    </span>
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
                    <span>CABIN</span>
                    {/* <select> element: UI ka ek hissa */}
                    <select
                        // value: input ki value (cabin)
                        value={cabin}
                        // prop onChange: ye event hone par ye function chalta hai
                        onChange={(e) =>
                            // setCabin (upar ke call / list ka hissa)
                            setCabin(
                                // e (upar ke call / list ka hissa)
                                e.target
                                    // chain: pichle result par .value call karte hain
                                    .value,
                            // call ka end: setCabin(...) ke arguments yahan khatam
                            )
                        // JSX ke andar wale JS expression ka end
                        }
                    // tag ka end: <select> ke props yahan khatam
                    >
                        {/* <option> element: UI ka ek hissa */}
                        <option value="1">
                            Economy
                        {/* </option>: ye element yahan band hota hai */}
                        </option>
                        {/* <option> element: UI ka ek hissa */}
                        <option value="2">
                            Premium
                            economy
                        {/* </option>: ye element yahan band hota hai */}
                        </option>
                        {/* <option> element: UI ka ek hissa */}
                        <option value="3">
                            Business
                        {/* </option>: ye element yahan band hota hai */}
                        </option>
                        {/* <option> element: UI ka ek hissa */}
                        <option value="4">
                            First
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
            {/* ternary: formError ke hisaab se alag UI dikhta hai */}
            {formError ? (
                // <p> element: UI ka ek hissa, class "vx-form-error"
                <p className="vx-form-error">
                    {/* JSX me value dikhate hain: formError */}
                    {formError}
                {/* </p>: ye element yahan band hota hai */}
                </p>
            // JSX ke andar wale JS expression ka end
            ) : null}
            {/* ternary: loading ke hisaab se alag UI dikhta hai */}
            {loading ? (
                // <Loading> (self-closing) element: UI ka ek hissa
                <Loading text="Finding flights…" />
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
                // <div> element: UI ka ek hissa, class "vx-results"
                <div className="vx-results">
                    {/* ternary: insights && insights.lowest ke hisaab se alag UI dikhta hai */}
                    {insights &&
                    // insights (upar ke call / list ka hissa)
                    insights.lowest ? (
                        // <div> element: UI ka ek hissa, class "vx-insight"
                        <div className="vx-insight">
                            Lowest fare
                            found:{" "}
                            {/* <b> element: UI ka ek hissa */}
                            <b>
                                {/* JSX me value dikhate hain: inr( insights.lowest, ) */}
                                {inr(
                                    // insights (upar ke call / list ka hissa)
                                    insights.lowest,
                                // call ka end: inr(...) ke arguments yahan khatam
                                )}
                            {/* </b>: ye element yahan band hota hai */}
                            </b>
                            {/* ternary: insights.level ke hisaab se alag UI dikhta hai */}
                            {insights.level
                                // ternary: shart sach ho to ye value / UI
                                ? " · prices are " +
                                  // insights (upar ke call / list ka hissa)
                                  insights.level +
                                  // value: " for this route"
                                  " for this route"
                                // ternary: shart galat ho to ye value / UI
                                : ""}
                        {/* </div>: ye element yahan band hota hai */}
                        </div>
                    // JSX ke andar wale JS expression ka end
                    ) : null}
                    {/* ternary: data.best .length === 0 && data.... ke hisaab se alag UI dikhta hai */}
                    {data.best
                        // chain: pichle result par .length call karte hain
                        .length === 0 &&
                    // data (upar ke call / list ka hissa)
                    data.other
                        // chain: pichle result par .length call karte hain
                        .length ===
                        // value: 0
                        0 ? (
                        // <Empty> (self-closing) element: UI ka ek hissa
                        <Empty text="No flights found for these dates." />
                    // JSX ke andar wale JS expression ka end
                    ) : null}
                    {/* ternary: data.best.length > 0 ke hisaab se alag UI dikhta hai */}
                    {data.best.length >
                    // value: 0
                    0 ? (
                        // <> fragment: bina extra tag ke bachchon ko group karta hai
                        <>
                            {/* <h3> element: UI ka ek hissa, class "vx-sub" */}
                            <h3 className="vx-sub">
                                Best
                                options
                            {/* </h3>: ye element yahan band hota hai */}
                            </h3>
                            {/* .map: list ke har item ke liye ye UI banta hai */}
                            {data.best.map(
                                // argument: ( f, i, ) => ( <FlightCard flight={ f...
                                (
                                    // parameter: f
                                    f,
                                    // parameter: i
                                    i,
                                // function ka end
                                ) => (
                                    // <FlightCard> (self-closing) element: UI ka ek hissa
                                    <FlightCard
                                        // props flight = f dete hain
                                        flight={
                                            // f (upar ke call / list ka hissa)
                                            f
                                        // JSX ke andar wale JS expression ka end
                                        }
                                        // key: list ke har item ki alag pehchaan
                                        key={
                                            // value: "b"
                                            "b" +
                                            // i (upar ke call / list ka hissa)
                                            i
                                        // JSX ke andar wale JS expression ka end
                                        }
                                    // tag ka end: <FlightCard> ke props yahan khatam
                                    />
                                // function ka end
                                ),
                            // call ka end: data.best.map(...) ke arguments yahan khatam
                            )}
                        {/* </>: ye element yahan band hota hai */}
                        </>
                    // JSX ke andar wale JS expression ka end
                    ) : null}
                    {/* ternary: data.other.length > 0 ke hisaab se alag UI dikhta hai */}
                    {data.other.length >
                    // value: 0
                    0 ? (
                        // <> fragment: bina extra tag ke bachchon ko group karta hai
                        <>
                            {/* <h3> element: UI ka ek hissa, class "vx-sub" */}
                            <h3 className="vx-sub">
                                More
                                flights
                            {/* </h3>: ye element yahan band hota hai */}
                            </h3>
                            {/* .map: list ke har item ke liye ye UI banta hai */}
                            {data.other.map(
                                // argument: ( f, i, ) => ( <FlightCard flight={ f...
                                (
                                    // parameter: f
                                    f,
                                    // parameter: i
                                    i,
                                // function ka end
                                ) => (
                                    // <FlightCard> (self-closing) element: UI ka ek hissa
                                    <FlightCard
                                        // props flight = f dete hain
                                        flight={
                                            // f (upar ke call / list ka hissa)
                                            f
                                        // JSX ke andar wale JS expression ka end
                                        }
                                        // key: list ke har item ki alag pehchaan
                                        key={
                                            // value: "o"
                                            "o" +
                                            // i (upar ke call / list ka hissa)
                                            i
                                        // JSX ke andar wale JS expression ka end
                                        }
                                    // tag ka end: <FlightCard> ke props yahan khatam
                                    />
                                // function ka end
                                ),
                            // call ka end: data.other.map(...) ke arguments yahan khatam
                            )}
                        {/* </>: ye element yahan band hota hai */}
                        </>
                    // JSX ke andar wale JS expression ka end
                    ) : null}
                    {/* ternary: data.googleFlightsUrl ke hisaab se alag UI dikhta hai */}
                    {data.googleFlightsUrl ? (
                        // <a> element: UI ka ek hissa, class "vx-btn outline small"
                        <a
                            // className: is element par CSS class lagate hain ("vx-btn outline small")
                            className="vx-btn outline small"
                            // href: link ka address (data.googleFlightsUrl)
                            href={
                                // data (upar ke call / list ka hissa)
                                data.googleFlightsUrl
                            // JSX ke andar wale JS expression ka end
                            }
                            // props target = "_blank" dete hain
                            target="_blank"
                            // props rel = "noopener noreferrer" dete hain
                            rel="noopener noreferrer"
                        // tag ka end: <a> ke props yahan khatam
                        >
                            Book or view
                            on Google
                            Flights ↗
                        {/* </a>: ye element yahan band hota hai */}
                        </a>
                    // JSX ke andar wale JS expression ka end
                    ) : null}
                    {/* <p> element: UI ka ek hissa, class "vx-note" */}
                    <p className="vx-note">
                        Fares are
                        indicative and
                        change quickly.
                        RK World does
                        not issue
                        tickets; confirm
                        price and rules
                        with the airline
                        or booking
                        provider.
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
