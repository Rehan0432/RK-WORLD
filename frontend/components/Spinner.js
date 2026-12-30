"use client";
// File: frontend/components/Spinner.js
// Kaam: React component Spinner: screen ka ek hissa dikhata hai.
// Kahan call hoti hai: frontend/app/destinations/[slug]/page.js, frontend/components/DirectionsPanel.js, frontend/components/PlacesFinder.js, frontend/components/RouteMap.js
// Export: export default Spinner.


// Kahan call hota hai: Spinner: dusri files me call hota hai -> frontend/app/destinations/[slug]/page.js, frontend/components/DirectionsPanel.js, frontend/components/PlacesFinder.js, frontend/components/RouteMap.js; export hota hai aur frontend/app/destinations/[slug]/page.js, frontend/components/DirectionsPanel.js, frontend/components/PlacesFinder.js ... me import / require hota hai
// Load hote waqt ghoomta hua buffering circle
export default function Spinner(props) {
    // return: screen par ye UI (JSX) dikhate hain
    return (
        // <div> element: UI ka ek hissa, class "rk-loading"
        <div className="rk-loading">
            {/* <span> (self-closing) element: UI ka ek hissa, class "rk-spinner" */}
            <span className="rk-spinner" />
            {/* <span> element: UI ka ek hissa */}
            <span>
                {/* props.text khali ho to dusri value (default) dikhate hain */}
                {props.text ||
                    // value: "Loading..."
                    "Loading..."}
            {/* </span>: ye element yahan band hota hai */}
            </span>
        {/* </div>: ye element yahan band hota hai */}
        </div>
    // return ke UI / value ka end
    );
// function ka end (yahan function band hota hai)
}
