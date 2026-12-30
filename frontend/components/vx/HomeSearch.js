"use client";
// File: frontend/components/vx/HomeSearch.js
// Kaam: React component HomeSearch: screen ka ek hissa dikhata hai.
// Kahan call hoti hai: frontend/app/page.js
// Export: export default HomeSearch.

// import: useState ko package "react" se laate hain
import { useState } from "react";
// import: useRouter ko package "next/navigation" se laate hain
import { useRouter } from "next/navigation";
// import: Plane, Hotel, Search, ArrowLeftRight ko package "lucide-react" se laate hain
import {
    // Plane (upar ke call / list ka hissa)
    Plane,
    // Hotel (upar ke call / list ka hissa)
    Hotel,
    // Search (upar ke call / list ka hissa)
    Search,
    // ArrowLeftRight (upar ke call / list ka hissa)
    ArrowLeftRight,
// ye bracket upar ke block / call ko band karta hai
} from "lucide-react";
// import: Autocomplete, airportItems, hotelItems ko project ki file "./Autocomplete" se laate hain
import Autocomplete, {
    // airportItems (upar ke call / list ka hissa)
    airportItems,
    // hotelItems (upar ke call / list ka hissa)
    hotelItems,
// ye bracket upar ke block / call ko band karta hai
} from "./Autocomplete";
// import: resolveCode, today ko project ki file "../../lib/serp" se laate hain
import {
    // resolveCode (upar ke call / list ka hissa)
    resolveCode,
    // today (upar ke call / list ka hissa)
    today,
// ye bracket upar ke block / call ko band karta hai
} from "../../lib/serp";

// Kahan call hota hai: HomeSearch: dusri files me call hota hai -> frontend/app/page.js; export hota hai aur frontend/app/page.js me import / require hota hai
// Home page ka search card: sirf form hai, result /live-search page par dikhte hain.
export default function HomeSearch() {
    // useRouter: page badalne (navigate) ke liye router
    const router = useRouter();
    // useState: tab, setTab (state value aur use badalne wala function)
    const [tab, setTab] =
        // useState (upar ke call / list ka hissa)
        useState("flights");
    // useState: error, setError (state value aur use badalne wala function)
    const [error, setError] =
        // useState (upar ke call / list ka hissa)
        useState("");
    // useState: from, setFrom (state value aur use badalne wala function)
    const [from, setFrom] = useState({
        // text = "Delhi (DEL)"
        text: "Delhi (DEL)",
        // code = "DEL"
        code: "DEL",
    // object ka end
    });
    // useState: to, setTo (state value aur use badalne wala function)
    const [to, setTo] = useState({
        // text = ""
        text: "",
        // code = ""
        code: "",
    // object ka end
    });
    // useState: date, setDate (state value aur use badalne wala function)
    const [date, setDate] = useState(
        // today (upar ke call / list ka hissa)
        today(14),
    // call ka end: useState(...) ke arguments yahan khatam
    );
    // useState: returnDate, setReturnDate (state value aur use badalne wala function)
    const [returnDate, setReturnDate] =
        // useState (upar ke call / list ka hissa)
        useState("");
    // useState: adults, setAdults (state value aur use badalne wala function)
    const [adults, setAdults] =
        // useState (upar ke call / list ka hissa)
        useState("1");
    // useState: place, setPlace (state value aur use badalne wala function)
    const [place, setPlace] =
        // useState (upar ke call / list ka hissa)
        useState("");
    // useState: checkIn, setCheckIn (state value aur use badalne wala function)
    const [checkIn, setCheckIn] =
        // useState (upar ke call / list ka hissa)
        useState(today(14));
    // useState: checkOut, setCheckOut (state value aur use badalne wala function)
    const [checkOut, setCheckOut] =
        // useState (upar ke call / list ka hissa)
        useState(today(16));
    // useState: guests, setGuests (state value aur use badalne wala function)
    const [guests, setGuests] =
        // useState (upar ke call / list ka hissa)
        useState("2");

    // Function swap(): ye kaam karta hai
    function swap() {
        // setFrom: From state ki value badalte hain (screen dobara banti hai)
        setFrom(to.text ? to : from);
        // setTo: To state ki value badalte hain (screen dobara banti hai)
        setTo(from);
    // function ka end (yahan function band hota hai)
    }

    // Function submit(event): ye kaam karta hai
    function submit(event) {
        // event.preventDefault ko call karte hain
        event.preventDefault();
        // setError: Error state ki value badalte hain (screen dobara banti hai)
        setError("");
        // if: agar tab === "flights" to neeche ka kaam hota hai
        if (tab === "flights") {
            // fromCode naam ka variable banate hain: resolveCode( from.text, from.code, )
            const fromCode =
                // resolveCode (upar ke call / list ka hissa)
                resolveCode(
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
                // setError: Error state ki value badalte hain (screen dobara banti hai)
                setError(
                    // argument: "Choose airports from the suggestions...
                    "Choose airports from the suggestions, or type a 3-letter code like DEL.",
                // call ka end: setError(...) ke arguments yahan khatam
                );
                // return: function yahin rok dete hain
                return;
            // if block ka end
            }
            // params ke liye naya URLSearchParams object banate hain
            const params =
                // new URLSearchParams({ tab: "flights",... ki value yahan se aati hai
                new URLSearchParams({
                    // tab = "flights"
                    tab: "flights",
                    // from = fromCode
                    from: fromCode,
                    // to = toCode
                    to: toCode,
                    // date = date
                    date,
                    // adults = adults
                    adults,
                // object ka end
                });
            // if: agar returnDate to neeche ka kaam hota hai
            if (returnDate)
                // params.set ko call karte hain
                params.set(
                    // argument: "returnDate"
                    "returnDate",
                    // argument: returnDate
                    returnDate,
                // call ka end: params.set(...) ke arguments yahan khatam
                );
            // useRouter: dusre page par bhejte hain
            router.push(
                // value: "/live-search?"
                "/live-search?" +
                    // params (upar ke call / list ka hissa)
                    params.toString(),
            // call ka end: router.push(...) ke arguments yahan khatam
            );
        // else: agar upar ki shart galat ho to ye chalta hai
        } else {
            // if: agar !place.trim() to neeche ka kaam hota hai
            if (!place.trim()) {
                // setError: Error state ki value badalte hain (screen dobara banti hai)
                setError(
                    // argument: "Enter a city or hotel name."
                    "Enter a city or hotel name.",
                // call ka end: setError(...) ke arguments yahan khatam
                );
                // return: function yahin rok dete hain
                return;
            // if block ka end
            }
            // useRouter: dusre page par bhejte hain
            router.push(
                // value: "/live-search?"
                "/live-search?" +
                    // new URLSearchParams(
                    new URLSearchParams(
                        // argument: { tab: "hotels", q: place.trim(), che...
                        {
                            // tab = "hotels"
                            tab: "hotels",
                            // q = place.trim()
                            q: place.trim(),
                            // checkIn = checkIn
                            checkIn,
                            // checkOut = checkOut
                            checkOut,
                            // adults = guests
                            adults: guests,
                        // object ka end
                        },
                    // new object banane ke arguments ka end
                    ).toString(),
            // call ka end: router.push(...) ke arguments yahan khatam
            );
        // if block ka end
        }
    // function ka end (yahan function band hota hai)
    }

    // return: screen par ye UI (JSX) dikhate hain
    return (
        // <form> element: UI ka ek hissa, class "vx-search"
        <form
            // className: is element par CSS class lagate hain ("vx-search")
            className="vx-search"
            // prop onSubmit: ye event hone par ye function chalta hai
            onSubmit={submit}
        // tag ka end: <form> ke props yahan khatam
        >
            {/* <div> element: UI ka ek hissa, class "vx-search-tabs" */}
            <div
                // className: is element par CSS class lagate hain ("vx-search-tabs")
                className="vx-search-tabs"
                // props role = "tablist" dete hain
                role="tablist"
            // tag ka end: <div> ke props yahan khatam
            >
                {/* <button> element: UI ka ek hissa */}
                <button
                    // type: element ka type ("button")
                    type="button"
                    // props role = "tab" dete hain
                    role="tab"
                    // props aria-selected = tab === "flights" dete hain
                    aria-selected={
                        // tab (upar ke call / list ka hissa)
                        tab ===
                        // value: "flights"
                        "flights"
                    // JSX ke andar wale JS expression ka end
                    }
                    // className: is element par CSS class lagate hain (tab === "flights" ? "active" : "")
                    className={
                        // tab (upar ke call / list ka hissa)
                        tab ===
                        // value: "flights"
                        "flights"
                            // ternary: shart sach ho to ye value / UI
                            ? "active"
                            // ternary: shart galat ho to ye value / UI
                            : ""
                    // JSX ke andar wale JS expression ka end
                    }
                    // prop onClick: ye event hone par ye function chalta hai
                    onClick={() =>
                        // setTab (upar ke call / list ka hissa)
                        setTab(
                            // argument: "flights"
                            "flights",
                        // call ka end: setTab(...) ke arguments yahan khatam
                        )
                    // JSX ke andar wale JS expression ka end
                    }
                // tag ka end: <button> ke props yahan khatam
                >
                    {/* <Plane> (self-closing) element: UI ka ek hissa */}
                    <Plane size={15} />{" "}
                    Flights
                {/* </button>: ye element yahan band hota hai */}
                </button>
                {/* <button> element: UI ka ek hissa */}
                <button
                    // type: element ka type ("button")
                    type="button"
                    // props role = "tab" dete hain
                    role="tab"
                    // props aria-selected = tab === "hotels" dete hain
                    aria-selected={
                        // tab (upar ke call / list ka hissa)
                        tab === "hotels"
                    // JSX ke andar wale JS expression ka end
                    }
                    // className: is element par CSS class lagate hain (tab === "hotels" ? "active" : "")
                    className={
                        // tab (upar ke call / list ka hissa)
                        tab === "hotels"
                            // ternary: shart sach ho to ye value / UI
                            ? "active"
                            // ternary: shart galat ho to ye value / UI
                            : ""
                    // JSX ke andar wale JS expression ka end
                    }
                    // prop onClick: ye event hone par ye function chalta hai
                    onClick={() =>
                        // setTab (upar ke call / list ka hissa)
                        setTab("hotels")
                    // JSX ke andar wale JS expression ka end
                    }
                // tag ka end: <button> ke props yahan khatam
                >
                    {/* <Hotel> (self-closing) element: UI ka ek hissa */}
                    <Hotel size={15} />{" "}
                    Hotels
                {/* </button>: ye element yahan band hota hai */}
                </button>
            {/* </div>: ye element yahan band hota hai */}
            </div>
            {/* ternary: tab === "flights" ke hisaab se alag UI dikhta hai */}
            {tab === "flights" ? (
                // <div> element: UI ka ek hissa, class "vx-search-grid flights"
                <div className="vx-search-grid flights">
                    {/* <Autocomplete> (self-closing) element: UI ka ek hissa */}
                    <Autocomplete
                        // props label = "FROM" dete hain
                        label="FROM"
                        // value: input ki value (from.text)
                        value={
                            // from (upar ke call / list ka hissa)
                            from.text
                        // JSX ke andar wale JS expression ka end
                        }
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
                        onChange={(
                            // parameter: text
                            text,
                        // function ka end
                        ) =>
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
                        onPick={(
                            // parameter: item
                            item,
                        // function ka end
                        ) =>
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
                        // prop onClick: ye event hone par ye function chalta hai
                        onClick={swap}
                        // props aria-label = "Swap airports" dete hain
                        aria-label="Swap airports"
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
                        onChange={(
                            // parameter: text
                            text,
                        // function ka end
                        ) =>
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
                        onPick={(
                            // parameter: item
                            item,
                        // function ka end
                        ) =>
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
                        <span>
                            DEPART
                        {/* </span>: ye element yahan band hota hai */}
                        </span>
                        {/* <input> (self-closing) element: UI ka ek hissa */}
                        <input
                            // type: element ka type ("date")
                            type="date"
                            // value: input ki value (date)
                            value={date}
                            // props min = today( 0, ) dete hain
                            min={today(
                                // argument: 0
                                0,
                            // call ka end: today(...) ke arguments yahan khatam
                            )}
                            // prop onChange: ye event hone par ye function chalta hai
                            onChange={(
                                // parameter: e
                                e,
                            // function ka end
                            ) =>
                                // setDate (upar ke call / list ka hissa)
                                setDate(
                                    // e (upar ke call / list ka hissa)
                                    e
                                        // chain: pichle result par .target call karte hain
                                        .target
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
                        <span>
                            RETURN
                            (OPTIONAL)
                        {/* </span>: ye element yahan band hota hai */}
                        </span>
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
                            onChange={(
                                // parameter: e
                                e,
                            // function ka end
                            ) =>
                                // setReturnDate (upar ke call / list ka hissa)
                                setReturnDate(
                                    // e (upar ke call / list ka hissa)
                                    e
                                        // chain: pichle result par .target call karte hain
                                        .target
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
                            value={
                                // adults (upar ke call / list ka hissa)
                                adults
                            // JSX ke andar wale JS expression ka end
                            }
                            // prop onChange: ye event hone par ye function chalta hai
                            onChange={(
                                // parameter: e
                                e,
                            // function ka end
                            ) =>
                                // setAdults (upar ke call / list ka hissa)
                                setAdults(
                                    // e (upar ke call / list ka hissa)
                                    e
                                        // chain: pichle result par .target call karte hain
                                        .target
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
                                1, 2, 3,
                                // list ka item: 4
                                4, 5, 6,
                            // list (array) ka end
                            ].map(
                                // argument: (n) => ( <option key={ n } value={ n ...
                                (n) => (
                                    // <option> element: UI ka ek hissa
                                    <option
                                        // key: list ke har item ki alag pehchaan
                                        key={
                                            // n (upar ke call / list ka hissa)
                                            n
                                        // JSX ke andar wale JS expression ka end
                                        }
                                        // value: input ki value (n)
                                        value={
                                            // n (upar ke call / list ka hissa)
                                            n
                                        // JSX ke andar wale JS expression ka end
                                        }
                                    // tag ka end: <option> ke props yahan khatam
                                    >
                                        {/* JSX me value dikhate hain: n */}
                                        {
                                            // n (upar ke call / list ka hissa)
                                            n
                                        // JSX ke andar wale JS expression ka end
                                        }{" "}
                                        {/* ternary: n === 1 ke hisaab se alag UI dikhta hai */}
                                        {n ===
                                        // value: 1
                                        1
                                            // ternary: shart sach ho to ye value / UI
                                            ? "Adult"
                                            // ternary: shart galat ho to ye value / UI
                                            : "Adults"}
                                    {/* </option>: ye element yahan band hota hai */}
                                    </option>
                                // function ka end
                                ),
                            // call ka end: .map(...) ke arguments yahan khatam
                            )}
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
                        <Search
                            // props size = 17 dete hain
                            size={17}
                        // tag ka end: <Search> ke props yahan khatam
                        />{" "}
                        Search flights
                    {/* </button>: ye element yahan band hota hai */}
                    </button>
                {/* </div>: ye element yahan band hota hai */}
                </div>
            // JSX ke andar wale JS expression ka end
            ) : (
                // <div> element: UI ka ek hissa, class "vx-search-grid hotels"
                <div className="vx-search-grid hotels">
                    {/* <Autocomplete> (self-closing) element: UI ka ek hissa */}
                    <Autocomplete
                        // props label = "DESTINATION OR HOTEL" dete hain
                        label="DESTINATION OR HOTEL"
                        // value: input ki value (place)
                        value={place}
                        // placeholder: input khali ho to ye text dikhta hai
                        placeholder="City, area or hotel name"
                        // props path = "hotel-autocomplete" dete hain
                        path="hotel-autocomplete"
                        // props toItems = hotelItems dete hain
                        toItems={
                            // hotelItems (upar ke call / list ka hissa)
                            hotelItems
                        // JSX ke andar wale JS expression ka end
                        }
                        // prop onChange: ye event hone par ye function chalta hai
                        onChange={
                            // setPlace (upar ke call / list ka hissa)
                            setPlace
                        // JSX ke andar wale JS expression ka end
                        }
                        // prop onPick: ye event hone par ye function chalta hai
                        onPick={(
                            // parameter: item
                            item,
                        // function ka end
                        ) =>
                            // setPlace (upar ke call / list ka hissa)
                            setPlace(
                                // item (upar ke call / list ka hissa)
                                item.label,
                            // call ka end: setPlace(...) ke arguments yahan khatam
                            )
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
                            value={
                                // checkIn (upar ke call / list ka hissa)
                                checkIn
                            // JSX ke andar wale JS expression ka end
                            }
                            // props min = today( 0, ) dete hain
                            min={today(
                                // argument: 0
                                0,
                            // call ka end: today(...) ke arguments yahan khatam
                            )}
                            // prop onChange: ye event hone par ye function chalta hai
                            onChange={(
                                // parameter: e
                                e,
                            // function ka end
                            ) =>
                                // setCheckIn (upar ke call / list ka hissa)
                                setCheckIn(
                                    // e (upar ke call / list ka hissa)
                                    e
                                        // chain: pichle result par .target call karte hain
                                        .target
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
                            value={
                                // checkOut (upar ke call / list ka hissa)
                                checkOut
                            // JSX ke andar wale JS expression ka end
                            }
                            // props min = checkIn dete hain
                            min={
                                // checkIn (upar ke call / list ka hissa)
                                checkIn
                            // JSX ke andar wale JS expression ka end
                            }
                            // prop onChange: ye event hone par ye function chalta hai
                            onChange={(
                                // parameter: e
                                e,
                            // function ka end
                            ) =>
                                // setCheckOut (upar ke call / list ka hissa)
                                setCheckOut(
                                    // e (upar ke call / list ka hissa)
                                    e
                                        // chain: pichle result par .target call karte hain
                                        .target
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
                        <span>
                            GUESTS
                        {/* </span>: ye element yahan band hota hai */}
                        </span>
                        {/* <select> element: UI ka ek hissa */}
                        <select
                            // value: input ki value (guests)
                            value={
                                // guests (upar ke call / list ka hissa)
                                guests
                            // JSX ke andar wale JS expression ka end
                            }
                            // prop onChange: ye event hone par ye function chalta hai
                            onChange={(
                                // parameter: e
                                e,
                            // function ka end
                            ) =>
                                // setGuests (upar ke call / list ka hissa)
                                setGuests(
                                    // e (upar ke call / list ka hissa)
                                    e
                                        // chain: pichle result par .target call karte hain
                                        .target
                                        // chain: pichle result par .value call karte hain
                                        .value,
                                // call ka end: setGuests(...) ke arguments yahan khatam
                                )
                            // JSX ke andar wale JS expression ka end
                            }
                        // tag ka end: <select> ke props yahan khatam
                        >
                            {/* .map: list ke har item ke liye ye UI banta hai */}
                            {[
                                // list ka item: 1
                                1, 2, 3,
                                // list ka item: 4
                                4, 5, 6,
                            // list (array) ka end
                            ].map(
                                // argument: (n) => ( <option key={ n } value={ n ...
                                (n) => (
                                    // <option> element: UI ka ek hissa
                                    <option
                                        // key: list ke har item ki alag pehchaan
                                        key={
                                            // n (upar ke call / list ka hissa)
                                            n
                                        // JSX ke andar wale JS expression ka end
                                        }
                                        // value: input ki value (n)
                                        value={
                                            // n (upar ke call / list ka hissa)
                                            n
                                        // JSX ke andar wale JS expression ka end
                                        }
                                    // tag ka end: <option> ke props yahan khatam
                                    >
                                        {/* JSX me value dikhate hain: n */}
                                        {
                                            // n (upar ke call / list ka hissa)
                                            n
                                        // JSX ke andar wale JS expression ka end
                                        }{" "}
                                        {/* ternary: n === 1 ke hisaab se alag UI dikhta hai */}
                                        {n ===
                                        // value: 1
                                        1
                                            // ternary: shart sach ho to ye value / UI
                                            ? "Guest"
                                            // ternary: shart galat ho to ye value / UI
                                            : "Guests"}
                                    {/* </option>: ye element yahan band hota hai */}
                                    </option>
                                // function ka end
                                ),
                            // call ka end: .map(...) ke arguments yahan khatam
                            )}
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
                        <Search
                            // props size = 17 dete hain
                            size={17}
                        // tag ka end: <Search> ke props yahan khatam
                        />{" "}
                        Search hotels
                    {/* </button>: ye element yahan band hota hai */}
                    </button>
                {/* </div>: ye element yahan band hota hai */}
                </div>
            // ye bracket upar ke block / call ko band karta hai
            )}
            {/* ternary: error ke hisaab se alag UI dikhta hai */}
            {error ? (
                // <p> element: UI ka ek hissa, class "vx-form-error"
                <p className="vx-form-error">
                    {/* JSX me value dikhate hain: error */}
                    {error}
                {/* </p>: ye element yahan band hota hai */}
                </p>
            // JSX ke andar wale JS expression ka end
            ) : null}
        {/* </form>: ye element yahan band hota hai */}
        </form>
    // return ke UI / value ka end
    );
// function ka end (yahan function band hota hai)
}
