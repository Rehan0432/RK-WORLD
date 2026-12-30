"use client";
// File: frontend/components/vx/panels/DealsPanel.js
// Kaam: React component DealsPanel: screen ka ek hissa dikhata hai.
// Kahan call hoti hai: frontend/components/vx/LiveSearch.js
// Export: export default DealsPanel.

// import: useEffect, useState ko package "react" se laate hain
import {
    // useEffect (upar ke call / list ka hissa)
    useEffect,
    // useState (upar ke call / list ka hissa)
    useState,
// ye bracket upar ke block / call ko band karta hai
} from "react";
// import: NavLink ko project ki file "../../NavLink" se laate hain
import NavLink from "../../NavLink";
// import: Search, Plane ko package "lucide-react" se laate hain
import {
    // Search (upar ke call / list ka hissa)
    Search,
    // Plane (upar ke call / list ka hissa)
    Plane,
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
// import: resolveCode, currencyFormat ko project ki file "../../../lib/serp" se laate hain
import {
    // resolveCode (upar ke call / list ka hissa)
    resolveCode,
    // currencyFormat (upar ke call / list ka hissa)
    currencyFormat,
// ye bracket upar ke block / call ko band karta hai
} from "../../../lib/serp";

// Kahan call hota hai: DealsPanel: dusri files me call hota hai -> frontend/components/vx/LiveSearch.js; export hota hai aur frontend/components/vx/LiveSearch.js me import / require hota hai
// export default: dusri files isse import kar sakti hain
export default function DealsPanel() {
    // useState: from, setFrom (state value aur use badalne wala function)
    const [from, setFrom] = useState({
        // text = "Delhi (DEL)"
        text: "Delhi (DEL)",
        // code = "DEL"
        code: "DEL",
    // object ka end
    });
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
        // code naam ka variable banate hain: resolveCode( from.text, from.code, )
        const code = resolveCode(
            // from (upar ke call / list ka hissa)
            from.text,
            // from (upar ke call / list ka hissa)
            from.code,
        // call ka end: resolveCode(...) ke arguments yahan khatam
        );
        // if: agar !code to neeche ka kaam hota hai
        if (!code) {
            // setFormError: FormError state ki value badalte hain (screen dobara banti hai)
            setFormError(
                // argument: "Choose an airport from the suggestio...
                "Choose an airport from the suggestions or type a code like DEL.",
            // call ka end: setFormError(...) ke arguments yahan khatam
            );
            // return: function yahin rok dete hain
            return;
        // if block ka end
        }
        // run ko call karte hain
        run("flight-deals", {
            // from = code
            from: code,
        // object ka end
        });
    // function ka end (yahan function band hota hai)
    }

    // useEffect: component dikhne par (ya dependency badalne par) ye code chalta hai
    useEffect(() => {
        // search ko call karte hain
        search();
    // function ka end (yahan function band hota hai)
    }, []);

    // return: screen par ye UI (JSX) dikhate hain
    return (
        // <div> element: UI ka ek hissa
        <div>
            {/* <form> element: UI ka ek hissa, class "vx-form single" */}
            <form
                // className: is element par CSS class lagate hain ("vx-form single")
                className="vx-form single"
                // prop onSubmit: ye event hone par ye function chalta hai
                onSubmit={search}
            // tag ka end: <form> ke props yahan khatam
            >
                {/* <Autocomplete> (self-closing) element: UI ka ek hissa */}
                <Autocomplete
                    // props label = "DEPARTING FROM" dete hain
                    label="DEPARTING FROM"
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
                    Find deals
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
                <Loading text="Finding deals…" />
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
                data.deals.length ===
                // value: 0
                0 ? (
                    // <Empty> (self-closing) element: UI ka ek hissa
                    <Empty text="No deals found right now." />
                // JSX ke andar wale JS expression ka end
                ) : (
                    // <div> element: UI ka ek hissa, class "vx-deals wide"
                    <div className="vx-deals wide">
                        {/* .map: list ke har item ke liye ye UI banta hai */}
                        {data.deals.map(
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
                                            // value: ""
                                            "") +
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
                                                {/* JSX me value dikhate hain: currencyFormat( deal.price, data.curr... */}
                                                {currencyFormat(
                                                    // deal (upar ke call / list ka hissa)
                                                    deal.price,
                                                    // data (upar ke call / list ka hissa)
                                                    data.currency,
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
                                            {/* JSX me value dikhate hain: [ deal.outbound, deal.returnDate, dea... */}
                                            {[
                                                // deal (upar ke call / list ka hissa)
                                                deal.outbound,
                                                // deal (upar ke call / list ka hissa)
                                                deal.returnDate,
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
                        // call ka end: data.deals.map(...) ke arguments yahan khatam
                        )}
                    {/* </div>: ye element yahan band hota hai */}
                    </div>
                // ye bracket upar ke block / call ko band karta hai
                )
            // JSX ke andar wale JS expression ka end
            ) : null}
            {/* <p> element: UI ka ek hissa, class "vx-note" */}
            <p className="vx-note">
                Deals are from Google
                Flights and change
                quickly. Open a deal to
                search exact flights.
            {/* </p>: ye element yahan band hota hai */}
            </p>
        {/* </div>: ye element yahan band hota hai */}
        </div>
    // return ke UI / value ka end
    );
// function ka end (yahan function band hota hai)
}
