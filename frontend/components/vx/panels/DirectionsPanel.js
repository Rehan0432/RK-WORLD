"use client";
// File: frontend/components/vx/panels/DirectionsPanel.js
// Kaam: React component DirectionsPanel: screen ka ek hissa dikhata hai.
// Kahan call hoti hai: frontend/components/vx/LiveSearch.js
// Export: export default DirectionsPanel.

// import: useState ko package "react" se laate hain
import { useState } from "react";
// import: Search ko package "lucide-react" se laate hain
import { Search } from "lucide-react";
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

// modes naam ki list (array) banate hain
const modes = [
    // list ka item: ["best", "Best"]
    ["best", "Best"],
    // list ka item: ["driving", "Drive"]
    ["driving", "Drive"],
    // list ka item: ["transit", "Transit"]
    ["transit", "Transit"],
    // list ka item: ["walking", "Walk"]
    ["walking", "Walk"],
    // list ka item: ["cycling", "Cycle"]
    ["cycling", "Cycle"],
// list (array) ka end
];

// Kahan call hota hai: DirectionsPanel: dusri files me call hota hai -> frontend/components/vx/LiveSearch.js; export hota hai aur frontend/components/vx/LiveSearch.js me import / require hota hai
// export default: dusri files isse import kar sakti hain
export default function DirectionsPanel() {
    // useState: from, setFrom (state value aur use badalne wala function)
    const [from, setFrom] =
        // useState (upar ke call / list ka hissa)
        useState("");
    // useState: to, setTo (state value aur use badalne wala function)
    const [to, setTo] = useState("");
    // useState: mode, setMode (state value aur use badalne wala function)
    const [mode, setMode] =
        // useState (upar ke call / list ka hissa)
        useState("best");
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
        // event.preventDefault ko call karte hain
        event.preventDefault();
        // if: agar !from.trim() || !to.trim() to neeche ka kaam hota hai
        if (!from.trim() || !to.trim())
            // return: function yahin rok dete hain
            return;
        // run ko call karte hain
        run("directions", {
            // from = from.trim()
            from: from.trim(),
            // to = to.trim()
            to: to.trim(),
            // mode = mode
            mode,
        // object ka end
        });
    // function ka end (yahan function band hota hai)
    }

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
                {/* <label> element: UI ka ek hissa, class "vx-field" */}
                <label className="vx-field">
                    {/* <span> element: UI ka ek hissa */}
                    <span>START</span>
                    {/* <input> (self-closing) element: UI ka ek hissa */}
                    <input
                        // value: input ki value (from)
                        value={from}
                        // prop onChange: ye event hone par ye function chalta hai
                        onChange={(e) =>
                            // setFrom (upar ke call / list ka hissa)
                            setFrom(
                                // e (upar ke call / list ka hissa)
                                e.target
                                    // chain: pichle result par .value call karte hain
                                    .value,
                            // call ka end: setFrom(...) ke arguments yahan khatam
                            )
                        // JSX ke andar wale JS expression ka end
                        }
                        // placeholder: input khali ho to ye text dikhta hai
                        placeholder="e.g. Jaipur Railway Station"
                    // tag ka end: <input> ke props yahan khatam
                    />
                {/* </label>: ye element yahan band hota hai */}
                </label>
                {/* <label> element: UI ka ek hissa, class "vx-field" */}
                <label className="vx-field">
                    {/* <span> element: UI ka ek hissa */}
                    <span>
                        DESTINATION
                    {/* </span>: ye element yahan band hota hai */}
                    </span>
                    {/* <input> (self-closing) element: UI ka ek hissa */}
                    <input
                        // value: input ki value (to)
                        value={to}
                        // prop onChange: ye event hone par ye function chalta hai
                        onChange={(e) =>
                            // setTo (upar ke call / list ka hissa)
                            setTo(
                                // e (upar ke call / list ka hissa)
                                e.target
                                    // chain: pichle result par .value call karte hain
                                    .value,
                            // call ka end: setTo(...) ke arguments yahan khatam
                            )
                        // JSX ke andar wale JS expression ka end
                        }
                        // placeholder: input khali ho to ye text dikhta hai
                        placeholder="e.g. Amer Fort"
                    // tag ka end: <input> ke props yahan khatam
                    />
                {/* </label>: ye element yahan band hota hai */}
                </label>
                {/* <label> element: UI ka ek hissa, class "vx-field" */}
                <label className="vx-field">
                    {/* <span> element: UI ka ek hissa */}
                    <span>
                        TRAVEL MODE
                    {/* </span>: ye element yahan band hota hai */}
                    </span>
                    {/* <select> element: UI ka ek hissa */}
                    <select
                        // value: input ki value (mode)
                        value={mode}
                        // prop onChange: ye event hone par ye function chalta hai
                        onChange={(e) =>
                            // setMode (upar ke call / list ka hissa)
                            setMode(
                                // e (upar ke call / list ka hissa)
                                e.target
                                    // chain: pichle result par .value call karte hain
                                    .value,
                            // call ka end: setMode(...) ke arguments yahan khatam
                            )
                        // JSX ke andar wale JS expression ka end
                        }
                    // tag ka end: <select> ke props yahan khatam
                    >
                        {/* .map: list ke har item ke liye ye UI banta hai */}
                        {modes.map(
                            // argument: ([ value, text, ]) => ( <option key={...
                            ([
                                // value (upar ke call / list ka hissa)
                                value,
                                // text (upar ke call / list ka hissa)
                                text,
                            // list (array) ka end
                            ]) => (
                                // <option> element: UI ka ek hissa
                                <option
                                    // key: list ke har item ki alag pehchaan
                                    key={
                                        // value (upar ke call / list ka hissa)
                                        value
                                    // JSX ke andar wale JS expression ka end
                                    }
                                    // value: input ki value (value)
                                    value={
                                        // value (upar ke call / list ka hissa)
                                        value
                                    // JSX ke andar wale JS expression ka end
                                    }
                                // tag ka end: <option> ke props yahan khatam
                                >
                                    {/* JSX me value dikhate hain: text */}
                                    {
                                        // text (upar ke call / list ka hissa)
                                        text
                                    // JSX ke andar wale JS expression ka end
                                    }
                                {/* </option>: ye element yahan band hota hai */}
                                </option>
                            // function ka end
                            ),
                        // call ka end: modes.map(...) ke arguments yahan khatam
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
                    <Search size={16} />{" "}
                    Get directions
                {/* </button>: ye element yahan band hota hai */}
                </button>
            {/* </form>: ye element yahan band hota hai */}
            </form>
            {/* ternary: loading ke hisaab se alag UI dikhta hai */}
            {loading ? (
                // <Loading> (self-closing) element: UI ka ek hissa
                <Loading text="Finding routes…" />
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
                data.routes.length ===
                // value: 0
                0 ? (
                    // <Empty> (self-closing) element: UI ka ek hissa
                    <Empty text="No route found between these places." />
                // JSX ke andar wale JS expression ka end
                ) : (
                    // <div> element: UI ka ek hissa, class "vx-routes"
                    <div className="vx-routes">
                        {/* .map: list ke har item ke liye ye UI banta hai */}
                        {data.routes.map(
                            // argument: ( route, i, ) => ( <article className...
                            (
                                // parameter: route
                                route,
                                // parameter: i
                                i,
                            // function ka end
                            ) => (
                                // <article> element: UI ka ek hissa, class "vx-route"
                                <article
                                    // className: is element par CSS class lagate hain ("vx-route")
                                    className="vx-route"
                                    // key: list ke har item ki alag pehchaan
                                    key={
                                        // i (upar ke call / list ka hissa)
                                        i
                                    // JSX ke andar wale JS expression ka end
                                    }
                                // tag ka end: <article> ke props yahan khatam
                                >
                                    {/* <div> element: UI ka ek hissa, class "vx-route-head" */}
                                    <div className="vx-route-head">
                                        {/* <b> element: UI ka ek hissa */}
                                        <b>
                                            {/* route.mode khali ho to dusri value (default) dikhate hain */}
                                            {route.mode ||
                                                // value: "Route"
                                                "Route"}
                                            {/* ternary: route.via ke hisaab se alag UI dikhta hai */}
                                            {route.via
                                                // ternary: shart sach ho to ye value / UI
                                                ? " via " +
                                                  // route (upar ke call / list ka hissa)
                                                  route.via
                                                // ternary: shart galat ho to ye value / UI
                                                : ""}
                                        {/* </b>: ye element yahan band hota hai */}
                                        </b>
                                        {/* <span> element: UI ka ek hissa */}
                                        <span>
                                            {/* JSX me value dikhate hain: route.duration */}
                                            {
                                                // route (upar ke call / list ka hissa)
                                                route.duration
                                            // JSX ke andar wale JS expression ka end
                                            }
                                            {/* ternary: route.distance ke hisaab se alag UI dikhta hai */}
                                            {route.distance
                                                // ternary: shart sach ho to ye value / UI
                                                ? " · " +
                                                  // route (upar ke call / list ka hissa)
                                                  route.distance
                                                // ternary: shart galat ho to ye value / UI
                                                : ""}
                                        {/* </span>: ye element yahan band hota hai */}
                                        </span>
                                    {/* </div>: ye element yahan band hota hai */}
                                    </div>
                                    {/* ternary: route .steps .length > 0 ke hisaab se alag UI dikhta hai */}
                                    {route
                                        // chain: pichle result par .steps call karte hain
                                        .steps
                                        // chain: pichle result par .length call karte hain
                                        .length >
                                    // value: 0
                                    0 ? (
                                        // <ol> element: UI ka ek hissa
                                        <ol>
                                            {/* .map: list ke har item ke liye ye UI banta hai */}
                                            {route.steps.map(
                                                // argument: ( step, j, ) => ( <li key={ j } > <b>...
                                                (
                                                    // parameter: step
                                                    step,
                                                    // parameter: j
                                                    j,
                                                // function ka end
                                                ) => (
                                                    // <li> element: UI ka ek hissa
                                                    <li
                                                        // key: list ke har item ki alag pehchaan
                                                        key={
                                                            // j (upar ke call / list ka hissa)
                                                            j
                                                        // JSX ke andar wale JS expression ka end
                                                        }
                                                    // tag ka end: <li> ke props yahan khatam
                                                    >
                                                        {/* <b> element: UI ka ek hissa */}
                                                        <b>
                                                            {/* JSX me value dikhate hain: step.title */}
                                                            {
                                                                // step (upar ke call / list ka hissa)
                                                                step.title
                                                            // JSX ke andar wale JS expression ka end
                                                            }
                                                        {/* </b>: ye element yahan band hota hai */}
                                                        </b>
                                                        {/* ternary: step.distance || step.duration ke hisaab se alag UI dikhta hai */}
                                                        {step.distance ||
                                                        // step (upar ke call / list ka hissa)
                                                        step.duration ? (
                                                            // <small> element: UI ka ek hissa
                                                            <small>
                                                                {/* JSX me value dikhate hain: " " */}
                                                                {" "}
                                                                {/* JSX me value dikhate hain: [ step.distance, step.duration, ] .fi... */}
                                                                {[
                                                                    // step (upar ke call / list ka hissa)
                                                                    step.distance,
                                                                    // step (upar ke call / list ka hissa)
                                                                    step.duration,
                                                                // list (array) ka end
                                                                ]
                                                                    // .filter: list ke items par kaam karta hai
                                                                    .filter(
                                                                        // argument: Boolean
                                                                        Boolean,
                                                                    // call ka end: .filter(...) ke arguments yahan khatam
                                                                    )
                                                                    // chain: pichle result par .join call karte hain
                                                                    .join(
                                                                        // argument: " · "
                                                                        " · ",
                                                                    // call ka end: .filter().join(...) ke arguments yahan khatam
                                                                    )}
                                                            {/* </small>: ye element yahan band hota hai */}
                                                            </small>
                                                        // JSX ke andar wale JS expression ka end
                                                        ) : null}
                                                        {/* ternary: step .details .length > 0 ke hisaab se alag UI dikhta hai */}
                                                        {step
                                                            // chain: pichle result par .details call karte hain
                                                            .details
                                                            // chain: pichle result par .length call karte hain
                                                            .length >
                                                        // value: 0
                                                        0 ? (
                                                            // <details> element: UI ka ek hissa
                                                            <details>
                                                                {/* <summary> element: UI ka ek hissa */}
                                                                <summary>
                                                                    Step-by-step
                                                                {/* </summary>: ye element yahan band hota hai */}
                                                                </summary>
                                                                {/* <ul> element: UI ka ek hissa */}
                                                                <ul>
                                                                    {/* .map: list ke har item ke liye ye UI banta hai */}
                                                                    {step.details.map(
                                                                        // argument: ( d, k, ) => ( <li key={ k } > { d } ...
                                                                        (
                                                                            // parameter: d
                                                                            d,
                                                                            // parameter: k
                                                                            k,
                                                                        // function ka end
                                                                        ) => (
                                                                            // <li> element: UI ka ek hissa
                                                                            <li
                                                                                // key: list ke har item ki alag pehchaan
                                                                                key={
                                                                                    // k (upar ke call / list ka hissa)
                                                                                    k
                                                                                // JSX ke andar wale JS expression ka end
                                                                                }
                                                                            // tag ka end: <li> ke props yahan khatam
                                                                            >
                                                                                {/* JSX me value dikhate hain: d */}
                                                                                {
                                                                                    // d (upar ke call / list ka hissa)
                                                                                    d
                                                                                // JSX ke andar wale JS expression ka end
                                                                                }
                                                                            {/* </li>: ye element yahan band hota hai */}
                                                                            </li>
                                                                        // function ka end
                                                                        ),
                                                                    // call ka end: step.details.map(...) ke arguments yahan khatam
                                                                    )}
                                                                {/* </ul>: ye element yahan band hota hai */}
                                                                </ul>
                                                            {/* </details>: ye element yahan band hota hai */}
                                                            </details>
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
                                    // JSX ke andar wale JS expression ka end
                                    ) : null}
                                {/* </article>: ye element yahan band hota hai */}
                                </article>
                            // function ka end
                            ),
                        // call ka end: data.routes.map(...) ke arguments yahan khatam
                        )}
                    {/* </div>: ye element yahan band hota hai */}
                    </div>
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
