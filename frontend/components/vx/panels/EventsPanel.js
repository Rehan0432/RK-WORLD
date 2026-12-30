"use client";
// File: frontend/components/vx/panels/EventsPanel.js
// Kaam: React component EventsPanel: screen ka ek hissa dikhata hai.
// Kahan call hoti hai: frontend/components/vx/LiveSearch.js
// Export: export default EventsPanel.

// import: useEffect, useState ko package "react" se laate hain
import {
    // useEffect (upar ke call / list ka hissa)
    useEffect,
    // useState (upar ke call / list ka hissa)
    useState,
// ye bracket upar ke block / call ko band karta hai
} from "react";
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
// import: EventCards ko project ki file "../Results" se laate hain
import { EventCards } from "../Results";

// Kahan call hota hai: EventsPanel: dusri files me call hota hai -> frontend/components/vx/LiveSearch.js; export hota hai aur frontend/components/vx/LiveSearch.js me import / require hota hai
// export default: dusri files isse import kar sakti hain
export default function EventsPanel({
    // initial ko object se nikal kar variable banate hain
    initial,
// object ka end
}) {
    // useState: city, setCity (state value aur use badalne wala function)
    const [city, setCity] = useState(
        // initial (upar ke call / list ka hissa)
        initial.city || "",
    // call ka end: useState(...) ke arguments yahan khatam
    );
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
        // if: agar !city.trim() to neeche ka kaam hota hai
        if (!city.trim()) return;
        // run ko call karte hain
        run("events", {
            // city = city.trim()
            city: city.trim(),
        // object ka end
        });
    // function ka end (yahan function band hota hai)
    }

    // useEffect: component dikhne par (ya dependency badalne par) ye code chalta hai
    useEffect(() => {
        // if: agar initial.city to neeche ka kaam hota hai
        if (initial.city) search();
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
                {/* <label> element: UI ka ek hissa, class "vx-field" */}
                <label className="vx-field">
                    {/* <span> element: UI ka ek hissa */}
                    <span>CITY</span>
                    {/* <input> (self-closing) element: UI ka ek hissa */}
                    <input
                        // value: input ki value (city)
                        value={city}
                        // prop onChange: ye event hone par ye function chalta hai
                        onChange={(e) =>
                            // setCity (upar ke call / list ka hissa)
                            setCity(
                                // e (upar ke call / list ka hissa)
                                e.target
                                    // chain: pichle result par .value call karte hain
                                    .value,
                            // call ka end: setCity(...) ke arguments yahan khatam
                            )
                        // JSX ke andar wale JS expression ka end
                        }
                        // placeholder: input khali ho to ye text dikhta hai
                        placeholder="e.g. Mumbai"
                    // tag ka end: <input> ke props yahan khatam
                    />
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
                    Find events
                {/* </button>: ye element yahan band hota hai */}
                </button>
            {/* </form>: ye element yahan band hota hai */}
            </form>
            {/* ternary: loading ke hisaab se alag UI dikhta hai */}
            {loading ? (
                // <Loading> (self-closing) element: UI ka ek hissa
                <Loading text="Finding events…" />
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
                data.events.length ===
                // value: 0
                0 ? (
                    // <Empty> (self-closing) element: UI ka ek hissa
                    <Empty text="No upcoming events found for this city." />
                // JSX ke andar wale JS expression ka end
                ) : (
                    // <EventCards> (self-closing) element: UI ka ek hissa
                    <EventCards
                        // props events = data.events dete hain
                        events={
                            // data (upar ke call / list ka hissa)
                            data.events
                        // JSX ke andar wale JS expression ka end
                        }
                    // tag ka end: <EventCards> ke props yahan khatam
                    />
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
