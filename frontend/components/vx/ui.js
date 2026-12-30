"use client";
// File: frontend/components/vx/ui.js
// Kaam: React component ui: screen ka ek hissa dikhata hai.
// Kahan call hoti hai: frontend/components/vx/DestinationModal.js, frontend/components/vx/Results.js, frontend/components/vx/panels/DealsPanel.js, frontend/components/vx/panels/DirectionsPanel.js, frontend/components/vx/panels/EventsPanel.js, frontend/components/vx/panels/FlightsPanel.js aur 5 files
// Export: named exports: useSerp, Loading, ErrorNotice, Empty, Rating.

// import: useCallback, useState ko package "react" se laate hain
import {
    // useCallback (upar ke call / list ka hissa)
    useCallback,
    // useState (upar ke call / list ka hissa)
    useState,
// ye bracket upar ke block / call ko band karta hai
} from "react";
// import: serpGet ko project ki file "../../lib/serp" se laate hain
import { serpGet } from "../../lib/serp";

// Kahan call hota hai: useSerp: dusri files me call hota hai -> frontend/components/vx/DestinationModal.js, frontend/components/vx/panels/DealsPanel.js, frontend/components/vx/panels/DirectionsPanel.js, frontend/components/vx/panels/EventsPanel.js aur 6 files; export hota hai aur frontend/components/vx/DestinationModal.js, frontend/components/vx/Results.js, frontend/components/vx/panels/DealsPanel.js ... me import / require hota hai
// Ek request ka loading / error / data state sambhalta hai
export function useSerp() {
    // useState: state, setState (state value aur use badalne wala function)
    const [state, setState] = useState({
        // data = null
        data: null,
        // loading = false
        loading: false,
        // error = null
        error: null,
    // object ka end
    });
    // useCallback: custom hook se data/function milta hai
    const run = useCallback(
        // argument: async (path, params) => { setState({ ...
        async (path, params) => {
            // setState: State state ki value badalte hain (screen dobara banti hai)
            setState({
                // data = null
                data: null,
                // loading = true
                loading: true,
                // error = null
                error: null,
            // object ka end
            });
            // try: yahan error aa sakta hai, isliye try me chalate hain
            try {
                // async/await: jawab aane tak ruk kar data me rakhte hain
                const data =
                    // await serpGet( path, params, ) ki value yahan se aati hai
                    await serpGet(
                        // argument: path
                        path,
                        // argument: params
                        params,
                    // call ka end: serpGet(...) ke arguments yahan khatam
                    );
                // setState: State state ki value badalte hain (screen dobara banti hai)
                setState({
                    // data = data
                    data,
                    // loading = false
                    loading: false,
                    // error = null
                    error: null,
                // object ka end
                });
                // return: data wapas bhejte hain
                return data;
            // catch: try me error aaye to yahan aata hai
            } catch (error) {
                // setState: State state ki value badalte hain (screen dobara banti hai)
                setState({
                    // data = null
                    data: null,
                    // loading = false
                    loading: false,
                    // error = error
                    error,
                // object ka end
                });
                // return: null wapas bhejte hain
                return null;
            // catch block ka end
            }
        // function ka end (yahan function band hota hai)
        },
        // argument: []
        [],
    // call ka end: useCallback(...) ke arguments yahan khatam
    );
    // return: { ...state, run } wapas bhejte hain
    return { ...state, run };
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: Loading: dusri files me call hota hai -> frontend/components/vx/DestinationModal.js, frontend/components/vx/panels/DealsPanel.js, frontend/components/vx/panels/DirectionsPanel.js, frontend/components/vx/panels/EventsPanel.js aur 6 files; export hota hai aur frontend/components/vx/DestinationModal.js, frontend/components/vx/Results.js, frontend/components/vx/panels/DealsPanel.js ... me import / require hota hai
// export: ye dusri files me import ho sakta hai
export function Loading({ text }) {
    // return: screen par ye UI (JSX) dikhate hain
    return (
        // <div> element: UI ka ek hissa, class "vx-loading"
        <div className="vx-loading">
            {/* <span> (self-closing) element: UI ka ek hissa, class "vx-spinner" */}
            <span className="vx-spinner" />
            {/* text khali ho to dusri value (default) dikhate hain */}
            {text || "Searching…"}
        {/* </div>: ye element yahan band hota hai */}
        </div>
    // return ke UI / value ka end
    );
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: ErrorNotice: dusri files me call hota hai -> frontend/components/vx/DestinationModal.js, frontend/components/vx/panels/DealsPanel.js, frontend/components/vx/panels/DirectionsPanel.js, frontend/components/vx/panels/EventsPanel.js aur 6 files; export hota hai aur frontend/components/vx/DestinationModal.js, frontend/components/vx/Results.js, frontend/components/vx/panels/DealsPanel.js ... me import / require hota hai
// export: ye dusri files me import ho sakta hai
export function ErrorNotice({ error }) {
    // if: agar !error to neeche ka kaam hota hai
    if (!error) return null;
    // return: screen par ye UI (JSX) dikhate hain
    return (
        // <div> element: UI ka ek hissa
        <div
            // className: is element par CSS class lagate hain (error.notConfigured ? "vx-notice...)
            className={
                // error (upar ke call / list ka hissa)
                error.notConfigured
                    // ternary: shart sach ho to ye value / UI
                    ? "vx-notice setup"
                    // ternary: shart galat ho to ye value / UI
                    : "vx-notice"
            // JSX ke andar wale JS expression ka end
            }
        // tag ka end: <div> ke props yahan khatam
        >
            {/* <b> element: UI ka ek hissa */}
            <b>
                {/* ternary: error.notConfigured ke hisaab se alag UI dikhta hai */}
                {error.notConfigured
                    // ternary: shart sach ho to ye value / UI
                    ? "Live data is not enabled yet"
                    // ternary: shart galat ho to ye value / UI
                    : "Something went wrong"}
            {/* </b>: ye element yahan band hota hai */}
            </b>
            {/* <span> element: UI ka ek hissa */}
            <span>{error.message}</span>
        {/* </div>: ye element yahan band hota hai */}
        </div>
    // return ke UI / value ka end
    );
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: Empty: dusri files me call hota hai -> frontend/components/vx/DestinationModal.js, frontend/components/vx/panels/DealsPanel.js, frontend/components/vx/panels/DirectionsPanel.js, frontend/components/vx/panels/EventsPanel.js aur 6 files; export hota hai aur frontend/components/vx/DestinationModal.js, frontend/components/vx/Results.js, frontend/components/vx/panels/DealsPanel.js ... me import / require hota hai
// export: ye dusri files me import ho sakta hai
export function Empty({ text }) {
    // return: screen par ye UI (JSX) dikhate hain
    return (
        // <div> element: UI ka ek hissa, class "vx-empty"
        <div className="vx-empty">
            {/* text khali ho to dusri value (default) dikhate hain */}
            {text ||
                // value: "No results found. Try a different se...
                "No results found. Try a different search."}
        {/* </div>: ye element yahan band hota hai */}
        </div>
    // return ke UI / value ka end
    );
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: Rating: dusri files me call hota hai -> frontend/components/vx/Results.js, frontend/components/vx/panels/HotelsPanel.js; export hota hai aur frontend/components/vx/DestinationModal.js, frontend/components/vx/Results.js, frontend/components/vx/panels/DealsPanel.js ... me import / require hota hai
// export: ye dusri files me import ho sakta hai
export function Rating({
    // value ko object se nikal kar variable banate hain
    value,
    // count ko object se nikal kar variable banate hain
    count,
// object ka end
}) {
    // if: agar !value to neeche ka kaam hota hai
    if (!value) return null;
    // return: screen par ye UI (JSX) dikhate hain
    return (
        // <span> element: UI ka ek hissa, class "vx-rating"
        <span className="vx-rating">
            ★ {value}
            {/* ternary: count ke hisaab se alag UI dikhta hai */}
            {count ? (
                // <small> element: UI ka ek hissa
                <small>
                    {/* JSX me value dikhate hain: " " */}
                    {" "}
                    (
                    {/* JSX me value dikhate hain: Number( count, ).toLocaleString( "en-... */}
                    {Number(
                        // argument: count
                        count,
                    // call ka end: Number(...) ke arguments yahan khatam
                    ).toLocaleString(
                        // argument: "en-IN"
                        "en-IN",
                    // call ka end: Number().toLocaleString(...) ke arguments yahan khatam
                    )}
                    )
                {/* </small>: ye element yahan band hota hai */}
                </small>
            // JSX ke andar wale JS expression ka end
            ) : null}
        {/* </span>: ye element yahan band hota hai */}
        </span>
    // return ke UI / value ka end
    );
// function ka end (yahan function band hota hai)
}
