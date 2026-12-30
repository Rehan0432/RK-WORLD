"use client";
// File: frontend/components/vx/DealsStrip.js
// Kaam: React component DealsStrip: screen ka ek hissa dikhata hai.
// Kahan call hoti hai: frontend/app/page.js
// Export: export default DealsStrip.

// import: useEffect, useState ko package "react" se laate hain
import {
    // useEffect (upar ke call / list ka hissa)
    useEffect,
    // useState (upar ke call / list ka hissa)
    useState,
// ye bracket upar ke block / call ko band karta hai
} from "react";
// import: NavLink ko project ki file "../NavLink" se laate hain
import NavLink from "../NavLink";
// import: ArrowUpRight, Plane ko package "lucide-react" se laate hain
import {
    // ArrowUpRight (upar ke call / list ka hissa)
    ArrowUpRight,
    // Plane (upar ke call / list ka hissa)
    Plane,
// ye bracket upar ke block / call ko band karta hai
} from "lucide-react";
// import: serpGet, currencyFormat ko project ki file "../../lib/serp" se laate hain
import {
    // serpGet (upar ke call / list ka hissa)
    serpGet,
    // currencyFormat (upar ke call / list ka hissa)
    currencyFormat,
// ye bracket upar ke block / call ko band karta hai
} from "../../lib/serp";

// Kahan call hota hai: DealsStrip: dusri files me call hota hai -> frontend/app/page.js; export hota hai aur frontend/app/page.js me import / require hota hai
// Live flight deals (Google Flights Deals). Key nahi hai ya error aaye to poora section chhupa rehta hai.
export default function DealsStrip({
    // from ko object se nikal kar variable banate hain
    from,
    // title ko object se nikal kar variable banate hain
    title,
    // subtitle ko object se nikal kar variable banate hain
    subtitle,
// object ka end
}) {
    // useState: state, setState (state value aur use badalne wala function)
    const [state, setState] = useState({
        // deals: list (array) shuru
        deals: [],
        // currency = "INR"
        currency: "INR",
        // ready = false
        ready: false,
    // object ka end
    });

    // useEffect: component dikhne par (ya dependency badalne par) ye code chalta hai
    useEffect(() => {
        // cancelled naam ka variable banate hain: false
        let cancelled = false;
        // .then: promise ka jawab aane par ye kaam chalta hai
        serpGet("flight-deals", {
            // from = from || "DEL"
            from: from || "DEL",
        // object ka end
        })
            // .then: promise ka jawab aane par ye kaam chalta hai
            .then((data) => {
                // if: agar !cancelled to neeche ka kaam hota hai
                if (!cancelled)
                    // setState: State state ki value badalte hain (screen dobara banti hai)
                    setState({
                        // deals = data.deals || []
                        deals:
                            // data (upar ke call / list ka hissa)
                            data.deals ||
                            // [],
                            [],
                        // currency = data.currency || "INR"
                        currency:
                            // data (upar ke call / list ka hissa)
                            data.currency ||
                            // value: "INR"
                            "INR",
                        // ready = true
                        ready: true,
                    // object ka end
                    });
            // function ka end (yahan function band hota hai)
            })
            // .catch: promise ka jawab aane par ye kaam chalta hai
            .catch(() => {
                // if: agar !cancelled to neeche ka kaam hota hai
                if (!cancelled)
                    // setState: State state ki value badalte hain (screen dobara banti hai)
                    setState({
                        // deals: list (array) shuru
                        deals: [],
                        // currency = "INR"
                        currency: "INR",
                        // ready = true
                        ready: true,
                    // object ka end
                    });
            // function ka end (yahan function band hota hai)
            });
        // return: () => { cancelled = true; } wapas bhejte hain
        return () => {
            // cancelled me nayi value rakhte hain
            cancelled = true;
        // function ka end (yahan function band hota hai)
        };
    // function ka end (yahan function band hota hai)
    }, [from]);

    // if: agar !state.ready || state.deals.length === 0 to neeche ka kaam hota hai
    if (
        // !state.ready ||
        !state.ready ||
        // state (upar ke call / list ka hissa)
        state.deals.length === 0
    // if ka end
    )
        // return: null wapas bhejte hain
        return null;

    // return: screen par ye UI (JSX) dikhate hain
    return (
        // <section> element: UI ka ek hissa, class "vx-section vx-section-alt"
        <section className="vx-section vx-section-alt">
            {/* <div> element: UI ka ek hissa, class "vx-container" */}
            <div className="vx-container">
                {/* <div> element: UI ka ek hissa, class "vx-section-head" */}
                <div className="vx-section-head">
                    {/* <div> element: UI ka ek hissa */}
                    <div>
                        {/* <span> element: UI ka ek hissa, class "vx-eyebrow" */}
                        <span className="vx-eyebrow">
                            LIVE FLIGHT
                            DEALS
                        {/* </span>: ye element yahan band hota hai */}
                        </span>
                        {/* <h2> element: UI ka ek hissa */}
                        <h2>
                            {/* title khali ho to dusri value (default) dikhate hain */}
                            {title ||
                                // value: "Fares worth booking now."
                                "Fares worth booking now."}
                        {/* </h2>: ye element yahan band hota hai */}
                        </h2>
                        {/* <p> element: UI ka ek hissa */}
                        <p>
                            {/* subtitle khali ho to dusri value (default) dikhate hain */}
                            {subtitle ||
                                // value: "Deals from Delhi, updated from Googl...
                                "Deals from Delhi, updated from Google Flights. Prices change quickly, so confirm before you book."}
                        {/* </p>: ye element yahan band hota hai */}
                        </p>
                    {/* </div>: ye element yahan band hota hai */}
                    </div>
                    {/* <NavLink> element: UI ka ek hissa, class "vx-link" */}
                    <NavLink
                        // href: link ka address ("/live-search?tab=deals")
                        href="/live-search?tab=deals"
                        // className: is element par CSS class lagate hain ("vx-link")
                        className="vx-link"
                    // tag ka end: <NavLink> ke props yahan khatam
                    >
                        All deals{" "}
                        {/* <ArrowUpRight> (self-closing) element: UI ka ek hissa */}
                        <ArrowUpRight
                            // props size = 15 dete hain
                            size={15}
                        // tag ka end: <ArrowUpRight> ke props yahan khatam
                        />
                    {/* </NavLink>: ye element yahan band hota hai */}
                    </NavLink>
                {/* </div>: ye element yahan band hota hai */}
                </div>
                {/* <div> element: UI ka ek hissa, class "vx-deals" */}
                <div className="vx-deals">
                    {/* .map: list ke har item ke liye ye UI banta hai */}
                    {state.deals
                        // .slice: list ke items par kaam karta hai
                        .slice(0, 4)
                        // .map: list ke items par kaam karta hai
                        .map(
                            // argument: ( deal, i, ) => ( <NavLink className=...
                            (
                                // parameter: deal
                                deal,
                                // parameter: i
                                i,
                            // function ka end
                            ) => (
                                // <NavLink> element: UI ka ek hissa, class "vx-deal"
                                <NavLink
                                    // className: is element par CSS class lagate hain ("vx-deal")
                                    className="vx-deal"
                                    // key: list ke har item ki alag pehchaan
                                    key={
                                        // (deal.id ||
                                        (deal.id ||
                                            // deal (upar ke call / list ka hissa)
                                            deal.name) +
                                        // i (upar ke call / list ka hissa)
                                        i
                                    // JSX ke andar wale JS expression ka end
                                    }
                                    // href: link ka address ("/live-search?tab=flights&from="...)
                                    href={
                                        // value: "/live-search?tab=flights&from="
                                        "/live-search?tab=flights&from=" +
                                        // (deal.from ||
                                        (deal.from ||
                                            // from (upar ke call / list ka hissa)
                                            from ||
                                            // value: "DEL"
                                            "DEL") +
                                        // value: "&to="
                                        "&to=" +
                                        // (deal.to ||
                                        (deal.to ||
                                            // value: ""
                                            "") +
                                        // value: "&date="
                                        "&date=" +
                                        // (deal.outbound ||
                                        (deal.outbound ||
                                            // value: ""
                                            "") +
                                        // value: "&returnDate="
                                        "&returnDate=" +
                                        // (deal.returnDate ||
                                        (deal.returnDate ||
                                            // value: ""
                                            "")
                                    // JSX ke andar wale JS expression ka end
                                    }
                                // tag ka end: <NavLink> ke props yahan khatam
                                >
                                    {/* ternary: deal.thumbnail ke hisaab se alag UI dikhta hai */}
                                    {deal.thumbnail ? (
                                        // <img> (self-closing) element: UI ka ek hissa
                                        <img
                                            // src: image / video ka path (deal.thumbnail)
                                            src={
                                                // deal (upar ke call / list ka hissa)
                                                deal.thumbnail
                                            // JSX ke andar wale JS expression ka end
                                            }
                                            // alt: image ka naam (screen reader ke liye)
                                            alt={
                                                // deal (upar ke call / list ka hissa)
                                                deal.name
                                            // JSX ke andar wale JS expression ka end
                                            }
                                            // props loading = "lazy" dete hain
                                            loading="lazy"
                                        // tag ka end: <img> ke props yahan khatam
                                        />
                                    // JSX ke andar wale JS expression ka end
                                    ) : (
                                        // <div> element: UI ka ek hissa, class "vx-deal-noimg"
                                        <div className="vx-deal-noimg">
                                            {/* <Plane> (self-closing) element: UI ka ek hissa */}
                                            <Plane
                                                // props size = 26 dete hain
                                                size={
                                                    // value: 26
                                                    26
                                                // JSX ke andar wale JS expression ka end
                                                }
                                            // tag ka end: <Plane> ke props yahan khatam
                                            />
                                        {/* </div>: ye element yahan band hota hai */}
                                        </div>
                                    // ye bracket upar ke block / call ko band karta hai
                                    )}
                                    {/* <div> element: UI ka ek hissa, class "vx-deal-body" */}
                                    <div className="vx-deal-body">
                                        {/* <small> element: UI ka ek hissa */}
                                        <small>
                                            {/* JSX me value dikhate hain: deal.country */}
                                            {
                                                // deal (upar ke call / list ka hissa)
                                                deal.country
                                            // JSX ke andar wale JS expression ka end
                                            }
                                        {/* </small>: ye element yahan band hota hai */}
                                        </small>
                                        {/* <h3> element: UI ka ek hissa */}
                                        <h3>
                                            {/* JSX me value dikhate hain: deal.name */}
                                            {
                                                // deal (upar ke call / list ka hissa)
                                                deal.name
                                            // JSX ke andar wale JS expression ka end
                                            }
                                        {/* </h3>: ye element yahan band hota hai */}
                                        </h3>
                                        {/* <div> element: UI ka ek hissa, class "vx-deal-price" */}
                                        <div className="vx-deal-price">
                                            {/* <b> element: UI ka ek hissa */}
                                            <b>
                                                {/* JSX me value dikhate hain: currencyFormat( deal.price, state.cur... */}
                                                {currencyFormat(
                                                    // deal (upar ke call / list ka hissa)
                                                    deal.price,
                                                    // state (upar ke call / list ka hissa)
                                                    state.currency,
                                                // call ka end: currencyFormat(...) ke arguments yahan khatam
                                                )}
                                            {/* </b>: ye element yahan band hota hai */}
                                            </b>
                                            {/* ternary: deal.discount ke hisaab se alag UI dikhta hai */}
                                            {deal.discount ? (
                                                // <span> element: UI ka ek hissa
                                                <span>
                                                    {/* JSX me value dikhate hain: deal.discount */}
                                                    {
                                                        // deal (upar ke call / list ka hissa)
                                                        deal.discount
                                                    // JSX ke andar wale JS expression ka end
                                                    }
                                                    %
                                                    below
                                                    usual
                                                {/* </span>: ye element yahan band hota hai */}
                                                </span>
                                            // JSX ke andar wale JS expression ka end
                                            ) : null}
                                        {/* </div>: ye element yahan band hota hai */}
                                        </div>
                                        {/* <div> element: UI ka ek hissa, class "vx-deal-meta" */}
                                        <div className="vx-deal-meta">
                                            {/* JSX me value dikhate hain: [ deal.outbound, deal.airline, deal.s... */}
                                            {[
                                                // deal (upar ke call / list ka hissa)
                                                deal.outbound,
                                                // deal (upar ke call / list ka hissa)
                                                deal.airline,
                                                // deal (upar ke call / list ka hissa)
                                                deal.stops ===
                                                // value: 0
                                                0
                                                    // ternary: shart sach ho to ye value / UI
                                                    ? "Non-stop"
                                                    // ternary: shart galat ho to ye value / UI
                                                    : deal.stops
                                                      // ternary: shart sach ho to ye value / UI
                                                      ? deal.stops +
                                                        // value: " stop"
                                                        " stop"
                                                      // ternary: shart galat ho to ye value / UI
                                                      : "",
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
                                        {/* </div>: ye element yahan band hota hai */}
                                        </div>
                                    {/* </div>: ye element yahan band hota hai */}
                                    </div>
                                {/* </NavLink>: ye element yahan band hota hai */}
                                </NavLink>
                            // function ka end
                            ),
                        // call ka end: state.deals.slice().map(...) ke arguments yahan khatam
                        )}
                {/* </div>: ye element yahan band hota hai */}
                </div>
            {/* </div>: ye element yahan band hota hai */}
            </div>
        {/* </section>: ye element yahan band hota hai */}
        </section>
    // return ke UI / value ka end
    );
// function ka end (yahan function band hota hai)
}
