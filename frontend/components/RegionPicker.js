"use client";
// File: frontend/components/RegionPicker.js
// Kaam: React component RegionPicker: screen ka ek hissa dikhata hai.
// Kahan call hoti hai: frontend/components/AppShell.js
// Export: export default RegionPicker.

// import: useEffect, useState ko package "react" se laate hain
import {
    // useEffect (upar ke call / list ka hissa)
    useEffect,
    // useState (upar ke call / list ka hissa)
    useState,
// ye bracket upar ke block / call ko band karta hai
} from "react";
// import: Globe2, ChevronDown, Search, Check ko package "lucide-react" se laate hain
import {
    // Globe2 (upar ke call / list ka hissa)
    Globe2,
    // ChevronDown (upar ke call / list ka hissa)
    ChevronDown,
    // Search (upar ke call / list ka hissa)
    Search,
    // Check (upar ke call / list ka hissa)
    Check,
// ye bracket upar ke block / call ko band karta hai
} from "lucide-react";
// import: findCountry, searchCountries ko project ki file "../data/countries" se laate hain
import {
    // findCountry (upar ke call / list ka hissa)
    findCountry,
    // searchCountries (upar ke call / list ka hissa)
    searchCountries,
// ye bracket upar ke block / call ko band karta hai
} from "../data/countries";
// import: getRegion, saveRegion ko project ki file "../lib/region" se laate hain
import {
    // getRegion (upar ke call / list ka hissa)
    getRegion,
    // saveRegion (upar ke call / list ka hissa)
    saveRegion,
// ye bracket upar ke block / call ko band karta hai
} from "../lib/region";

// Kahan call hota hai: RegionPicker: dusri files me call hota hai -> frontend/components/AppShell.js; export hota hai aur frontend/components/AppShell.js me import / require hota hai
// Searchable region picker: type karo, matching countries niche aa jaate hain, select karo to region set ho jata hai.
export default function RegionPicker() {
    // useState: iso, setIso (state value aur use badalne wala function)
    const [iso, setIso] =
        // useState (upar ke call / list ka hissa)
        useState("IN");
    // useState: open, setOpen (state value aur use badalne wala function)
    const [open, setOpen] =
        // useState (upar ke call / list ka hissa)
        useState(false);
    // useState: text, setText (state value aur use badalne wala function)
    const [text, setText] =
        // useState (upar ke call / list ka hissa)
        useState("");

    // useEffect: component dikhne par (ya dependency badalne par) ye code chalta hai
    useEffect(() => {
        // setIso: Iso state ki value badalte hain (screen dobara banti hai)
        setIso(getRegion());
    // function ka end (yahan function band hota hai)
    }, []);

    // current naam ka variable banate hain: findCountry(iso)
    const current = findCountry(iso);
    // list naam ka variable banate hain: searchCountries(text)
    const list = searchCountries(text);

    // Function pick(item): ye kaam karta hai
    function pick(item) {
        // setIso: Iso state ki value badalte hain (screen dobara banti hai)
        setIso(item.iso);
        // saveRegion ko call karte hain
        saveRegion(item.iso);
        // setOpen: Open state ki value badalte hain (screen dobara banti hai)
        setOpen(false);
        // setText: Text state ki value badalte hain (screen dobara banti hai)
        setText("");
    // function ka end (yahan function band hota hai)
    }

    // return: screen par ye UI (JSX) dikhate hain
    return (
        // <div> element: UI ka ek hissa, class "rk-region-picker"
        <div className="rk-region-picker">
            {/* <button> element: UI ka ek hissa, class "rk-region-btn" */}
            <button
                // type: element ka type ("button")
                type="button"
                // className: is element par CSS class lagate hain ("rk-region-btn")
                className="rk-region-btn"
                // prop onClick: ye event hone par ye function chalta hai
                onClick={() =>
                    // setOpen (upar ke call / list ka hissa)
                    setOpen(!open)
                // JSX ke andar wale JS expression ka end
                }
                // props aria-expanded = open dete hain
                aria-expanded={open}
                // props aria-label = "Choose region" dete hain
                aria-label="Choose region"
            // tag ka end: <button> ke props yahan khatam
            >
                {/* <Globe2> (self-closing) element: UI ka ek hissa */}
                <Globe2 size={13} />{" "}
                {/* JSX me value dikhate hain: current.name */}
                {current.name} ·{" "}
                {/* JSX me value dikhate hain: current.currency */}
                {current.currency}{" "}
                {/* <ChevronDown> (self-closing) element: UI ka ek hissa */}
                <ChevronDown
                    // props size = 11 dete hain
                    size={11}
                // tag ka end: <ChevronDown> ke props yahan khatam
                />
            {/* </button>: ye element yahan band hota hai */}
            </button>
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
                // <div> element: UI ka ek hissa, class "rk-pop rk-region-pop"
                <div className="rk-pop rk-region-pop">
                    {/* <h4> element: UI ka ek hissa */}
                    <h4>
                        Select your
                        region
                    {/* </h4>: ye element yahan band hota hai */}
                    </h4>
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
                            placeholder="Search country or currency"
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
                                region
                                found
                                for “
                                {/* JSX me value dikhate hain: text */}
                                {text}”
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
                                            // className: is element par CSS class lagate hain (item.iso === iso ? "active" : "")
                                            className={
                                                // item (upar ke call / list ka hissa)
                                                item.iso ===
                                                // iso (upar ke call / list ka hissa)
                                                iso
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
                                            {/* <small> element: UI ka ek hissa */}
                                            <small>
                                                {/* JSX me value dikhate hain: item.currency */}
                                                {
                                                    // item (upar ke call / list ka hissa)
                                                    item.currency
                                                // JSX ke andar wale JS expression ka end
                                                }
                                            {/* </small>: ye element yahan band hota hai */}
                                            </small>
                                            {/* ternary: item.iso === iso ke hisaab se alag UI dikhta hai */}
                                            {item.iso ===
                                            // iso (upar ke call / list ka hissa)
                                            iso ? (
                                                // <Check> (self-closing) element: UI ka ek hissa
                                                <Check
                                                    // props size = 14 dete hain
                                                    size={
                                                        // value: 14
                                                        14
                                                    // JSX ke andar wale JS expression ka end
                                                    }
                                                // tag ka end: <Check> ke props yahan khatam
                                                />
                                            // JSX ke andar wale JS expression ka end
                                            ) : null}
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
