"use client";
// File: frontend/components/PhoneField.js
// Kaam: React component PhoneField: screen ka ek hissa dikhata hai.
// Kahan call hoti hai: frontend/app/register/page.js, frontend/components/FeaturePage.js
// Export: export default PhoneField.

// import: useEffect, useState ko package "react" se laate hain
import {
    // useEffect (upar ke call / list ka hissa)
    useEffect,
    // useState (upar ke call / list ka hissa)
    useState,
// ye bracket upar ke block / call ko band karta hai
} from "react";
// import: ChevronDown, Search ko package "lucide-react" se laate hain
import {
    // ChevronDown (upar ke call / list ka hissa)
    ChevronDown,
    // Search (upar ke call / list ka hissa)
    Search,
// ye bracket upar ke block / call ko band karta hai
} from "lucide-react";
// import: countries, findCountry, searchCountries ko project ki file "../data/countries" se laate hain
import {
    // countries (upar ke call / list ka hissa)
    countries,
    // findCountry (upar ke call / list ka hissa)
    findCountry,
    // searchCountries (upar ke call / list ka hissa)
    searchCountries,
// ye bracket upar ke block / call ko band karta hai
} from "../data/countries";
// import: getRegion ko project ki file "../lib/region" se laate hain
import { getRegion } from "../lib/region";

// Kahan call hota hai: PhoneField: dusri files me call hota hai -> frontend/app/register/page.js, frontend/components/FeaturePage.js; export hota hai aur frontend/app/register/page.js, frontend/components/FeaturePage.js me import / require hota hai
// Phone number ke aage country code (searchable).
// props: label, countryCode ("+91"), phone (sirf digits), onCode(value), onPhone(value), required
export default function PhoneField(
    // parameter: props
    props,
// function ka end
) {
    // useState: open, setOpen (state value aur use badalne wala function)
    const [open, setOpen] =
        // useState (upar ke call / list ka hissa)
        useState(false);
    // useState: text, setText (state value aur use badalne wala function)
    const [text, setText] =
        // useState (upar ke call / list ka hissa)
        useState("");

    // Pehli baar: chuna hua region ka country-code default me daalo
    useEffect(() => {
        // if: agar !props.countryCode to neeche ka kaam hota hai
        if (!props.countryCode) {
            // props.onCode ko call karte hain
            props.onCode(
                // findCountry (upar ke call / list ka hissa)
                findCountry(getRegion())
                    // chain: pichle result par .dial call karte hain
                    .dial,
            // call ka end: props.onCode(...) ke arguments yahan khatam
            );
        // if block ka end
        }
    // function ka end (yahan function band hota hai)
    }, []);

    // list naam ka variable banate hain: searchCountries(text)
    const list = searchCountries(text);
    // current naam ka variable banate hain: countries.find( (item) => item.dial === props.c...
    const current =
        // countries (upar ke call / list ka hissa)
        countries.find(
            // argument: (item) => item.dial === props.country...
            (item) =>
                // item (upar ke call / list ka hissa)
                item.dial ===
                // props (upar ke call / list ka hissa)
                props.countryCode,
        // call ka end: countries.find(...) ke arguments yahan khatam
        ) || findCountry(getRegion());

    // Function pick(item): ye kaam karta hai
    function pick(item) {
        // props.onCode ko call karte hain
        props.onCode(item.dial);
        // setOpen: Open state ki value badalte hain (screen dobara banti hai)
        setOpen(false);
        // setText: Text state ki value badalte hain (screen dobara banti hai)
        setText("");
    // function ka end (yahan function band hota hai)
    }

    // return: screen par ye UI (JSX) dikhate hain
    return (
        // <div> element: UI ka ek hissa, class "rk-phone"
        <div className="rk-phone">
            {/* <span> element: UI ka ek hissa, class "rk-phone-label" */}
            <span className="rk-phone-label">
                {/* props.label khali ho to dusri value (default) dikhate hain */}
                {props.label ||
                    // value: "Phone number"
                    "Phone number"}
            {/* </span>: ye element yahan band hota hai */}
            </span>
            {/* <div> element: UI ka ek hissa, class "rk-phone-row" */}
            <div className="rk-phone-row">
                {/* <button> element: UI ka ek hissa, class "rk-phone-code" */}
                <button
                    // type: element ka type ("button")
                    type="button"
                    // className: is element par CSS class lagate hain ("rk-phone-code")
                    className="rk-phone-code"
                    // prop onClick: ye event hone par ye function chalta hai
                    onClick={() =>
                        // setOpen (upar ke call / list ka hissa)
                        setOpen(!open)
                    // JSX ke andar wale JS expression ka end
                    }
                    // props aria-expanded = open dete hain
                    aria-expanded={open}
                    // props aria-label = "Choose country code" dete hain
                    aria-label="Choose country code"
                // tag ka end: <button> ke props yahan khatam
                >
                    {/* <b> element: UI ka ek hissa */}
                    <b>{current.iso}</b>{" "}
                    {/* props.countryCode khali ho to dusri value (default) dikhate hain */}
                    {props.countryCode ||
                        // current (upar ke call / list ka hissa)
                        current.dial}{" "}
                    {/* <ChevronDown> (self-closing) element: UI ka ek hissa */}
                    <ChevronDown
                        // props size = 13 dete hain
                        size={13}
                    // tag ka end: <ChevronDown> ke props yahan khatam
                    />
                {/* </button>: ye element yahan band hota hai */}
                </button>
                {/* <input> (self-closing) element: UI ka ek hissa */}
                <input
                    // type: element ka type ("tel")
                    type="tel"
                    // props inputMode = "numeric" dete hain
                    inputMode="numeric"
                    // props autoComplete = "tel-national" dete hain
                    autoComplete="tel-national"
                    // placeholder: input khali ho to ye text dikhta hai
                    placeholder="Mobile number"
                    // value: input ki value (props.phone || "")
                    value={
                        // props (upar ke call / list ka hissa)
                        props.phone ||
                        // value: ""
                        ""
                    // JSX ke andar wale JS expression ka end
                    }
                    // props required = props.required dete hain
                    required={
                        // props (upar ke call / list ka hissa)
                        props.required
                    // JSX ke andar wale JS expression ka end
                    }
                    // prop onChange: ye event hone par ye function chalta hai
                    onChange={(event) =>
                        // props (upar ke call / list ka hissa)
                        props.onPhone(
                            // event (upar ke call / list ka hissa)
                            event.target.value
                                // chain: pichle result par .replace call karte hain
                                .replace(
                                    // hisaab / jodne ka agla hissa
                                    /\D/g,
                                    // argument: ""
                                    "",
                                // call ka end: event.target.value.replace(...) ke arguments yahan khatam
                                )
                                // .slice: list ke items par kaam karta hai
                                .slice(
                                    // argument: 0
                                    0,
                                    // argument: 14
                                    14,
                                // call ka end: event.target.value.replace(...(...) ke arguments yahan khatam
                                ),
                        // call ka end: props.onPhone(...) ke arguments yahan khatam
                        )
                    // JSX ke andar wale JS expression ka end
                    }
                // tag ka end: <input> ke props yahan khatam
                />
            {/* </div>: ye element yahan band hota hai */}
            </div>
            {/* agar open sach ho to hi aage ka UI dikhta hai */}
            {open && (
                // <div> (self-closing) element: UI ka ek hissa, class "rk-pop-backdrop"
                <div
                    // className: is element par CSS class lagate hain ("rk-pop-backdrop")
                    className="rk-pop-backdrop"
                    // prop onClick: ye event hone par ye function chalta hai
                    onClick={() =>
                        // setOpen (upar ke call / list ka hissa)
                        setOpen(false)
                    // JSX ke andar wale JS expression ka end
                    }
                // tag ka end: <div> ke props yahan khatam
                />
            // ye bracket upar ke block / call ko band karta hai
            )}
            {/* agar open sach ho to hi aage ka UI dikhta hai */}
            {open && (
                // <div> element: UI ka ek hissa, class "rk-pop rk-phone-pop"
                <div className="rk-pop rk-phone-pop">
                    {/* <label> element: UI ka ek hissa, class "rk-pop-search" */}
                    <label className="rk-pop-search">
                        {/* <Search> (self-closing) element: UI ka ek hissa */}
                        <Search
                            // props size = 14 dete hain
                            size={14}
                        // tag ka end: <Search> ke props yahan khatam
                        />
                        {/* <input> (self-closing) element: UI ka ek hissa */}
                        <input
                            // props autoFocus = true dete hain
                            autoFocus
                            // value: input ki value (text)
                            value={text}
                            // prop onChange: ye event hone par ye function chalta hai
                            onChange={(
                                // parameter: event
                                event,
                            // function ka end
                            ) =>
                                // setText (upar ke call / list ka hissa)
                                setText(
                                    // event (upar ke call / list ka hissa)
                                    event
                                        // chain: pichle result par .target call karte hain
                                        .target
                                        // chain: pichle result par .value call karte hain
                                        .value,
                                // call ka end: setText(...) ke arguments yahan khatam
                                )
                            // JSX ke andar wale JS expression ka end
                            }
                            // placeholder: input khali ho to ye text dikhta hai
                            placeholder="Search country or code"
                        // tag ka end: <input> ke props yahan khatam
                        />
                    {/* </label>: ye element yahan band hota hai */}
                    </label>
                    {/* <ul> element: UI ka ek hissa */}
                    <ul>
                        {/* ternary: list.length === 0 ke hisaab se alag UI dikhta hai */}
                        {list.length ===
                        // value: 0
                        0 ? (
                            // <li> element: UI ka ek hissa, class "rk-pop-empty"
                            <li className="rk-pop-empty">
                                No
                                country
                                found
                            {/* </li>: ye element yahan band hota hai */}
                            </li>
                        // JSX ke andar wale JS expression ka end
                        ) : (
                            // list (upar ke call / list ka hissa)
                            list.map(
                                // argument: ( item, ) => ( <li key={ item.iso } >...
                                (
                                    // parameter: item
                                    item,
                                // function ka end
                                ) => (
                                    // <li> element: UI ka ek hissa
                                    <li
                                        // key: list ke har item ki alag pehchaan
                                        key={
                                            // item (upar ke call / list ka hissa)
                                            item.iso
                                        // JSX ke andar wale JS expression ka end
                                        }
                                    // tag ka end: <li> ke props yahan khatam
                                    >
                                        {/* <button> element: UI ka ek hissa */}
                                        <button
                                            // type: element ka type ("button")
                                            type="button"
                                            // prop onClick: ye event hone par ye function chalta hai
                                            onClick={() =>
                                                // pick (upar ke call / list ka hissa)
                                                pick(
                                                    // argument: item
                                                    item,
                                                // call ka end: pick(...) ke arguments yahan khatam
                                                )
                                            // JSX ke andar wale JS expression ka end
                                            }
                                            // className: is element par CSS class lagate hain (item.dial === props.countryCode ...)
                                            className={
                                                // item (upar ke call / list ka hissa)
                                                item.dial ===
                                                // props (upar ke call / list ka hissa)
                                                props.countryCode
                                                    // ternary: shart sach ho to ye value / UI
                                                    ? "active"
                                                    // ternary: shart galat ho to ye value / UI
                                                    : ""
                                            // JSX ke andar wale JS expression ka end
                                            }
                                        // tag ka end: <button> ke props yahan khatam
                                        >
                                            {/* <span> element: UI ka ek hissa */}
                                            <span>
                                                {/* JSX me value dikhate hain: item.name */}
                                                {
                                                    // item (upar ke call / list ka hissa)
                                                    item.name
                                                // JSX ke andar wale JS expression ka end
                                                }
                                            {/* </span>: ye element yahan band hota hai */}
                                            </span>
                                            {/* <b> element: UI ka ek hissa */}
                                            <b>
                                                {/* JSX me value dikhate hain: item.dial */}
                                                {
                                                    // item (upar ke call / list ka hissa)
                                                    item.dial
                                                // JSX ke andar wale JS expression ka end
                                                }
                                            {/* </b>: ye element yahan band hota hai */}
                                            </b>
                                        {/* </button>: ye element yahan band hota hai */}
                                        </button>
                                    {/* </li>: ye element yahan band hota hai */}
                                    </li>
                                // function ka end
                                ),
                            // call ka end: list.map(...) ke arguments yahan khatam
                            )
                        // ye bracket upar ke block / call ko band karta hai
                        )}
                    {/* </ul>: ye element yahan band hota hai */}
                    </ul>
                {/* </div>: ye element yahan band hota hai */}
                </div>
            // ye bracket upar ke block / call ko band karta hai
            )}
        {/* </div>: ye element yahan band hota hai */}
        </div>
    // return ke UI / value ka end
    );
// function ka end (yahan function band hota hai)
}
