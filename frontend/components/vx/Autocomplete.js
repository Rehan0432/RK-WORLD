"use client";
// File: frontend/components/vx/Autocomplete.js
// Kaam: React component Autocomplete: screen ka ek hissa dikhata hai.
// Kahan call hoti hai: frontend/components/vx/HomeSearch.js, frontend/components/vx/panels/DealsPanel.js, frontend/components/vx/panels/FlightsPanel.js, frontend/components/vx/panels/HotelsPanel.js
// Export: export default Autocomplete; named exports: airportItems, hotelItems.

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
// import: serpGet ko project ki file "../../lib/serp" se laate hain
import { serpGet } from "../../lib/serp";

// Kahan call hota hai: Autocomplete: dusri files me call hota hai -> frontend/components/vx/HomeSearch.js, frontend/components/vx/panels/DealsPanel.js, frontend/components/vx/panels/FlightsPanel.js, frontend/components/vx/panels/HotelsPanel.js; export hota hai aur frontend/components/vx/HomeSearch.js, frontend/components/vx/panels/DealsPanel.js, frontend/components/vx/panels/FlightsPanel.js ... me import / require hota hai
// Airport / hotel suggestions. Agar SerpApi key nahi hai to silently normal input ki tarah kaam karta hai.
// toItems(data) -> [{key,label,sub,...extra}]
export default function Autocomplete({
    // label ko object se nikal kar variable banate hain
    label,
    // value ko object se nikal kar variable banate hain
    value,
    // onChange ko object se nikal kar variable banate hain
    onChange,
    // onPick ko object se nikal kar variable banate hain
    onPick,
    // path ko object se nikal kar variable banate hain
    path,
    // toItems ko object se nikal kar variable banate hain
    toItems,
    // placeholder ko object se nikal kar variable banate hain
    placeholder,
    // minChars ko object se nikal kar variable banate hain
    minChars,
// object ka end
}) {
    // useState: items, setItems (state value aur use badalne wala function)
    const [items, setItems] = useState(
        // argument: []
        [],
    // call ka end: useState(...) ke arguments yahan khatam
    );
    // useState: open, setOpen (state value aur use badalne wala function)
    const [open, setOpen] =
        // useState (upar ke call / list ka hissa)
        useState(false);
    // useRef: element ya value ko yaad rakhne ke liye ref
    const box = useRef(null);
    // useRef: element ya value ko yaad rakhne ke liye ref
    const skip = useRef(false);
    // min naam ka variable banate hain: minChars || 2
    const min = minChars || 2;

    // useEffect: component dikhne par (ya dependency badalne par) ye code chalta hai
    useEffect(() => {
        // if: agar skip.current to neeche ka kaam hota hai
        if (skip.current) {
            // skip.current me nayi value rakhte hain
            skip.current = false;
            // return: undefined wapas bhejte hain
            return undefined;
        // if block ka end
        }
        // q naam ka variable banate hain: String( value || "", ).trim()
        const q = String(
            // value (upar ke call / list ka hissa)
            value || "",
        // call ka end: String(...) ke arguments yahan khatam
        ).trim();
        // if: agar q.length < min to neeche ka kaam hota hai
        if (q.length < min) {
            // setItems: Items state ki value badalte hain (screen dobara banti hai)
            setItems([]);
            // return: undefined wapas bhejte hain
            return undefined;
        // if block ka end
        }
        // cancelled naam ka variable banate hain: false
        let cancelled = false;
        // timer naam ka variable banate hain: setTimeout( async () => { try { const data = aw...
        const timer = setTimeout(
            // argument: async () => { try { const data = awai...
            async () => {
                // try: yahan error aa sakta hai, isliye try me chalate hain
                try {
                    // async/await: jawab aane tak ruk kar data me rakhte hain
                    const data =
                        // await serpGet( path, { q }, ) ki value yahan se aati hai
                        await serpGet(
                            // argument: path
                            path,
                            // argument: { q }
                            { q },
                        // call ka end: serpGet(...) ke arguments yahan khatam
                        );
                    // if: agar !cancelled to neeche ka kaam hota hai
                    if (!cancelled) {
                        // setItems: Items state ki value badalte hain (screen dobara banti hai)
                        setItems(
                            // toItems (upar ke call / list ka hissa)
                            toItems(
                                // argument: data
                                data,
                            // call ka end: toItems(...) ke arguments yahan khatam
                            ),
                        // call ka end: setItems(...) ke arguments yahan khatam
                        );
                        // setOpen: Open state ki value badalte hain (screen dobara banti hai)
                        setOpen(true);
                    // if block ka end
                    }
                // catch: try me error aaye to yahan aata hai
                } catch (error) {
                    // if: agar !cancelled to neeche ka kaam hota hai
                    if (!cancelled)
                        // setItems: Items state ki value badalte hain (screen dobara banti hai)
                        setItems([]);
                // catch block ka end
                }
            // function ka end (yahan function band hota hai)
            },
            // argument: 350
            350,
        // call ka end: setTimeout(...) ke arguments yahan khatam
        );
        // return: () => { cancelled = true; clearTimeout(timer); } wapas bhejte hain
        return () => {
            // cancelled me nayi value rakhte hain
            cancelled = true;
            // clearTimeout ko call karte hain
            clearTimeout(timer);
        // function ka end (yahan function band hota hai)
        };
    // function ka end (yahan function band hota hai)
    }, [value]);

    // useEffect: component dikhne par (ya dependency badalne par) ye code chalta hai
    useEffect(() => {
        // Function close(event): ye kaam karta hai
        function close(event) {
            // if: agar box.current && !box.current.contains( event.target, ) to neeche ka kaam hota hai
            if (
                // box (upar ke call / list ka hissa)
                box.current &&
                // !box.current.contains(
                !box.current.contains(
                    // event (upar ke call / list ka hissa)
                    event.target,
                // call ka end: box.current.contains(...) ke arguments yahan khatam
                )
            // if ka end
            )
                // setOpen: Open state ki value badalte hain (screen dobara banti hai)
                setOpen(false);
        // function ka end (yahan function band hota hai)
        }
        // document.addEventListener ko call karte hain
        document.addEventListener(
            // argument: "mousedown"
            "mousedown",
            // argument: close
            close,
        // call ka end: document.addEventListener(...) ke arguments yahan khatam
        );
        // return: () => document.removeEventListener( "mousedown"... wapas bhejte hain
        return () =>
            // document (upar ke call / list ka hissa)
            document.removeEventListener(
                // argument: "mousedown"
                "mousedown",
                // argument: close
                close,
            // call ka end: document.removeEventListener(...) ke arguments yahan khatam
            );
    // function ka end (yahan function band hota hai)
    }, []);

    // return: screen par ye UI (JSX) dikhate hain
    return (
        // <div> element: UI ka ek hissa, class "vx-field"
        <div
            // className: is element par CSS class lagate hain ("vx-field")
            className="vx-field"
            // ref: is element ko code me pakadne ke liye ref
            ref={box}
        // tag ka end: <div> ke props yahan khatam
        >
            {/* <span> element: UI ka ek hissa */}
            <span>{label}</span>
            {/* <input> (self-closing) element: UI ka ek hissa */}
            <input
                // value: input ki value (value)
                value={value}
                // placeholder: input khali ho to ye text dikhta hai
                placeholder={
                    // placeholder (upar ke call / list ka hissa)
                    placeholder
                // JSX ke andar wale JS expression ka end
                }
                // props autoComplete = "off" dete hain
                autoComplete="off"
                // prop onChange: ye event hone par ye function chalta hai
                onChange={(event) => {
                    // onChange ko call karte hain
                    onChange(
                        // event (upar ke call / list ka hissa)
                        event.target
                            // chain: pichle result par .value call karte hain
                            .value,
                    // call ka end: onChange(...) ke arguments yahan khatam
                    );
                    // setOpen: Open state ki value badalte hain (screen dobara banti hai)
                    setOpen(true);
                // function ka end (yahan function band hota hai)
                }}
                // prop onFocus: ye event hone par ye function chalta hai
                onFocus={() => {
                    // if: agar items.length to neeche ka kaam hota hai
                    if (items.length)
                        // setOpen: Open state ki value badalte hain (screen dobara banti hai)
                        setOpen(true);
                // function ka end (yahan function band hota hai)
                }}
            // tag ka end: <input> ke props yahan khatam
            />
            {/* agar open && items.length > 0 sach ho to hi aage ka UI dikhta hai */}
            {open &&
                // items (upar ke call / list ka hissa)
                items.length > 0 && (
                    // <ul> element: UI ka ek hissa, class "vx-suggest"
                    <ul className="vx-suggest">
                        {/* .map: list ke har item ke liye ye UI banta hai */}
                        {items.map(
                            // argument: (item) => ( <li key={ item.key } > <b...
                            (item) => (
                                // <li> element: UI ka ek hissa
                                <li
                                    // key: list ke har item ki alag pehchaan
                                    key={
                                        // item (upar ke call / list ka hissa)
                                        item.key
                                    // JSX ke andar wale JS expression ka end
                                    }
                                // tag ka end: <li> ke props yahan khatam
                                >
                                    {/* <button> element: UI ka ek hissa */}
                                    <button
                                        // type: element ka type ("button")
                                        type="button"
                                        // prop onClick: ye event hone par ye function chalta hai
                                        onClick={() => {
                                            // skip.current me nayi value rakhte hain
                                            skip.current = true;
                                            // onPick ko call karte hain
                                            onPick(
                                                // argument: item
                                                item,
                                            // call ka end: onPick(...) ke arguments yahan khatam
                                            );
                                            // setOpen: Open state ki value badalte hain (screen dobara banti hai)
                                            setOpen(
                                                // argument: false
                                                false,
                                            // call ka end: setOpen(...) ke arguments yahan khatam
                                            );
                                        // function ka end (yahan function band hota hai)
                                        }}
                                    // tag ka end: <button> ke props yahan khatam
                                    >
                                        {/* <b> element: UI ka ek hissa */}
                                        <b>
                                            {/* JSX me value dikhate hain: item.label */}
                                            {
                                                // item (upar ke call / list ka hissa)
                                                item.label
                                            // JSX ke andar wale JS expression ka end
                                            }
                                        {/* </b>: ye element yahan band hota hai */}
                                        </b>
                                        {/* ternary: item.sub ke hisaab se alag UI dikhta hai */}
                                        {item.sub ? (
                                            // <small> element: UI ka ek hissa
                                            <small>
                                                {/* JSX me value dikhate hain: item.sub */}
                                                {
                                                    // item (upar ke call / list ka hissa)
                                                    item.sub
                                                // JSX ke andar wale JS expression ka end
                                                }
                                            {/* </small>: ye element yahan band hota hai */}
                                            </small>
                                        // JSX ke andar wale JS expression ka end
                                        ) : null}
                                    {/* </button>: ye element yahan band hota hai */}
                                    </button>
                                {/* </li>: ye element yahan band hota hai */}
                                </li>
                            // function ka end
                            ),
                        // call ka end: items.map(...) ke arguments yahan khatam
                        )}
                    {/* </ul>: ye element yahan band hota hai */}
                    </ul>
                // ye bracket upar ke block / call ko band karta hai
                )}
        {/* </div>: ye element yahan band hota hai */}
        </div>
    // return ke UI / value ka end
    );
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: airportItems: dusri files me call hota hai -> frontend/components/vx/HomeSearch.js, frontend/components/vx/panels/DealsPanel.js, frontend/components/vx/panels/FlightsPanel.js; export hota hai aur frontend/components/vx/HomeSearch.js, frontend/components/vx/panels/DealsPanel.js, frontend/components/vx/panels/FlightsPanel.js ... me import / require hota hai
// export: ye dusri files me import ho sakta hai
export function airportItems(data) {
    // items naam ki list (array) banate hain
    const items = [];
    // .forEach ko call karte hain
    (data.suggestions || []).forEach(
        // argument: (suggestion, i) => { ( suggestion.air...
        (suggestion, i) => {
            // .forEach ko call karte hain
            (
                // suggestion (upar ke call / list ka hissa)
                suggestion.airports ||
                // []
                []
            // call ka end: .forEach(...) ke arguments yahan khatam
            ).forEach((airport) => {
                // items.push ko call karte hain
                items.push({
                    // key = i + "-" + airport.code
                    key:
                        // i (upar ke call / list ka hissa)
                        i +
                        // value: "-"
                        "-" +
                        // airport (upar ke call / list ka hissa)
                        airport.code,
                    // label = (airport.city || suggestion.name) + "...
                    label:
                        // (airport.city ||
                        (airport.city ||
                            // suggestion (upar ke call / list ka hissa)
                            suggestion.name) +
                        // value: " ("
                        " (" +
                        // airport (upar ke call / list ka hissa)
                        airport.code +
                        // value: ")"
                        ")",
                    // sub = airport.name
                    sub: airport.name,
                    // code = airport.code
                    code: airport.code,
                // object ka end
                });
            // function ka end (yahan function band hota hai)
            });
        // function ka end (yahan function band hota hai)
        },
    // call ka end: .forEach(...) ke arguments yahan khatam
    );
    // return: items.slice(0, 8) wapas bhejte hain
    return items.slice(0, 8);
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: hotelItems: dusri files me call hota hai -> frontend/components/vx/HomeSearch.js, frontend/components/vx/panels/HotelsPanel.js; export hota hai aur frontend/components/vx/HomeSearch.js, frontend/components/vx/panels/DealsPanel.js, frontend/components/vx/panels/FlightsPanel.js ... me import / require hota hai
// export: ye dusri files me import ho sakta hai
export function hotelItems(data) {
    // return: (data.suggestions || []).map( (suggestion, i) =... wapas bhejte hain
    return (data.suggestions || []).map(
        // argument: (suggestion, i) => ({ key: i + "-" + ...
        (suggestion, i) => ({
            // key = i + "-" + suggestion.value
            key:
                // i (upar ke call / list ka hissa)
                i +
                // value: "-"
                "-" +
                // suggestion (upar ke call / list ka hissa)
                suggestion.value,
            // label = suggestion.value
            label: suggestion.value,
            // sub = suggestion.location || suggestion.type
            sub:
                // suggestion (upar ke call / list ka hissa)
                suggestion.location ||
                // suggestion (upar ke call / list ka hissa)
                suggestion.type,
            // token = suggestion.propertyToken
            token: suggestion.propertyToken,
        // object ka end
        }),
    // call ka end: .map(...) ke arguments yahan khatam
    );
// function ka end (yahan function band hota hai)
}
