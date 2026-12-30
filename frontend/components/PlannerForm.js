"use client";
// File: frontend/components/PlannerForm.js
// Kaam: React component PlannerForm: screen ka ek hissa dikhata hai.
// Kahan call hoti hai: frontend/components/FeaturePage.js
// Export: export default PlannerForm.

// import: useState ko package "react" se laate hain
import { useState } from "react";
// import: MarkdownText ko project ki file "./MarkdownText" se laate hain
import MarkdownText from "./MarkdownText";
// API naam ka variable banate hain: process.env.NEXT_PUBLIC_API_URL || "http://loca...
const API =
    // process (upar ke call / list ka hissa)
    process.env.NEXT_PUBLIC_API_URL ||
    // value: "http://localhost:5000"
    "http://localhost:5000";
// Kahan call hota hai: PlannerForm: dusri files me call hota hai -> frontend/components/FeaturePage.js; export hota hai aur frontend/components/FeaturePage.js me import / require hota hai
// export default: dusri files isse import kar sakti hain
export default function PlannerForm() {
    // useState: form, setForm (state value aur use badalne wala function)
    const [form, setForm] = useState({
        // origin = ""
        origin: "",
        // destination = ""
        destination: "",
        // dates = ""
        dates: "",
        // travelers = "2"
        travelers: "2",
        // budget = ""
        budget: "",
        // currency = "INR"
        currency: "INR",
        // style = "Couple"
        style: "Couple",
        // transport = "Any"
        transport: "Any",
        // hotel = "Comfortable"
        hotel: "Comfortable",
        // food = "Any"
        food: "Any",
        // interests = "Culture, food, nature"
        interests:
            // value: "Culture, food, nature"
            "Culture, food, nature",
    // object ka end
    });
    // useState: result, setResult (state value aur use badalne wala function)
    const [result, setResult] =
        // useState (upar ke call / list ka hissa)
        useState("");
    // useState: busy, setBusy (state value aur use badalne wala function)
    const [busy, setBusy] =
        // useState (upar ke call / list ka hissa)
        useState(false);
    // Function change(e): ye kaam karta hai
    function change(e) {
        // setForm: Form state ki value badalte hain (screen dobara banti hai)
        setForm({
            // spread (...): purane data ko yahan phailate hain
            ...form,
            // undefined = e.target.value
            [e.target.name]:
                // e (upar ke call / list ka hissa)
                e.target.value,
        // object ka end
        });
    // function ka end (yahan function band hota hai)
    }
    // Function submit(e): async/await use karta hai, isliye jawab aane tak ruk jata hai
    async function submit(e) {
        // e.preventDefault ko call karte hain
        e.preventDefault();
        // setBusy: Busy state ki value badalte hain (screen dobara banti hai)
        setBusy(true);
        // setResult: Result state ki value badalte hain (screen dobara banti hai)
        setResult("");
        // try: yahan error aa sakta hai, isliye try me chalate hain
        try {
            // fetch: server (API) ko request bhejte hain (async/await: jawab aane tak ruk kar response me rakhte hain)
            const response =
                // await fetch( API + "/api/ai/plan", { ... ki value yahan se aati hai
                await fetch(
                    // API (upar ke call / list ka hissa)
                    API +
                        // value: "/api/ai/plan"
                        "/api/ai/plan",
                    // argument: { method: "POST", headers: { "Content...
                    {
                        // method = "POST"
                        method: "POST",
                        // headers: andar ka object shuru
                        headers: {
                            // Content-Type = "application/json"
                            "Content-Type":
                                // value: "application/json"
                                "application/json",
                        // object ka end
                        },
                        // body = JSON.stringify( form, )
                        body: JSON.stringify(
                            // argument: form
                            form,
                        // call ka end: JSON.stringify(...) ke arguments yahan khatam
                        ),
                    // object ka end
                    },
                // call ka end: fetch(...) ke arguments yahan khatam
                );
            // json: data ko JSON ki tarah bhejte / padhte hain (async/await: jawab aane tak ruk kar data me rakhte hain)
            const data =
                // await response.json() ki value yahan se aati hai
                await response.json();
            // setResult: Result state ki value badalte hain (screen dobara banti hai)
            setResult(
                // data (upar ke call / list ka hissa)
                data.itinerary ||
                    // data (upar ke call / list ka hissa)
                    data.message ||
                    // value: "No plan returned."
                    "No plan returned.",
            // call ka end: setResult(...) ke arguments yahan khatam
            );
        // catch: try me error aaye to yahan aata hai
        } catch (error) {
            // setResult: Result state ki value badalte hain (screen dobara banti hai)
            setResult(
                // argument: "Backend unavailable. Start the API s...
                "Backend unavailable. Start the API server and configure the AI provider.",
            // call ka end: setResult(...) ke arguments yahan khatam
            );
        // catch block ka end
        }
        // setBusy: Busy state ki value badalte hain (screen dobara banti hai)
        setBusy(false);
    // function ka end (yahan function band hota hai)
    }
    // return: screen par ye UI (JSX) dikhate hain
    return (
        // <div> element: UI ka ek hissa, class "planner-layout"
        <div className="planner-layout">
            {/* <form> element: UI ka ek hissa, class "planner-form" */}
            <form
                // className: is element par CSS class lagate hain ("planner-form")
                className="planner-form"
                // prop onSubmit: ye event hone par ye function chalta hai
                onSubmit={submit}
            // tag ka end: <form> ke props yahan khatam
            >
                {/* <div> element: UI ka ek hissa, class "form-section-title" */}
                <div className="form-section-title">
                    {/* <span> element: UI ka ek hissa */}
                    <span>01</span>
                    {/* <div> element: UI ka ek hissa */}
                    <div>
                        {/* <b> element: UI ka ek hissa */}
                        <b>
                            Where are
                            you going?
                        {/* </b>: ye element yahan band hota hai */}
                        </b>
                        {/* <small> element: UI ka ek hissa */}
                        <small>
                            Set the
                            starting
                            point and
                            destination
                        {/* </small>: ye element yahan band hota hai */}
                        </small>
                    {/* </div>: ye element yahan band hota hai */}
                    </div>
                {/* </div>: ye element yahan band hota hai */}
                </div>
                {/* <div> element: UI ka ek hissa, class "field-grid" */}
                <div className="field-grid">
                    {/* <label> element: UI ka ek hissa */}
                    <label>
                        Starting
                        location
                        {/* <input> (self-closing) element: UI ka ek hissa */}
                        <input
                            // props name = "origin" dete hain
                            name="origin"
                            // value: input ki value (form.origin)
                            value={
                                // form (upar ke call / list ka hissa)
                                form.origin
                            // JSX ke andar wale JS expression ka end
                            }
                            // prop onChange: ye event hone par ye function chalta hai
                            onChange={
                                // change (upar ke call / list ka hissa)
                                change
                            // JSX ke andar wale JS expression ka end
                            }
                            // placeholder: input khali ho to ye text dikhta hai
                            placeholder="e.g. Jaipur"
                            // props required = true dete hain
                            required
                        // tag ka end: <input> ke props yahan khatam
                        />
                    {/* </label>: ye element yahan band hota hai */}
                    </label>
                    {/* <label> element: UI ka ek hissa */}
                    <label>
                        Destination
                        {/* <input> (self-closing) element: UI ka ek hissa */}
                        <input
                            // props name = "destination" dete hain
                            name="destination"
                            // value: input ki value (form.destination)
                            value={
                                // form (upar ke call / list ka hissa)
                                form.destination
                            // JSX ke andar wale JS expression ka end
                            }
                            // prop onChange: ye event hone par ye function chalta hai
                            onChange={
                                // change (upar ke call / list ka hissa)
                                change
                            // JSX ke andar wale JS expression ka end
                            }
                            // placeholder: input khali ho to ye text dikhta hai
                            placeholder="e.g. Dubai"
                            // props required = true dete hain
                            required
                        // tag ka end: <input> ke props yahan khatam
                        />
                    {/* </label>: ye element yahan band hota hai */}
                    </label>
                    {/* <label> element: UI ka ek hissa */}
                    <label>
                        Travel dates
                        {/* <input> (self-closing) element: UI ka ek hissa */}
                        <input
                            // props name = "dates" dete hain
                            name="dates"
                            // value: input ki value (form.dates)
                            value={
                                // form (upar ke call / list ka hissa)
                                form.dates
                            // JSX ke andar wale JS expression ka end
                            }
                            // prop onChange: ye event hone par ye function chalta hai
                            onChange={
                                // change (upar ke call / list ka hissa)
                                change
                            // JSX ke andar wale JS expression ka end
                            }
                            // placeholder: input khali ho to ye text dikhta hai
                            placeholder="e.g. 12–17 March 2027"
                            // props required = true dete hain
                            required
                        // tag ka end: <input> ke props yahan khatam
                        />
                    {/* </label>: ye element yahan band hota hai */}
                    </label>
                    {/* <label> element: UI ka ek hissa */}
                    <label>
                        Number of
                        travelers
                        {/* <select> element: UI ka ek hissa */}
                        <select
                            // props name = "travelers" dete hain
                            name="travelers"
                            // value: input ki value (form.travelers)
                            value={
                                // form (upar ke call / list ka hissa)
                                form.travelers
                            // JSX ke andar wale JS expression ka end
                            }
                            // prop onChange: ye event hone par ye function chalta hai
                            onChange={
                                // change (upar ke call / list ka hissa)
                                change
                            // JSX ke andar wale JS expression ka end
                            }
                        // tag ka end: <select> ke props yahan khatam
                        >
                            {/* .map: list ke har item ke liye ye UI banta hai */}
                            {[
                                // list ka item: "1"
                                "1",
                                // list ka item: "2"
                                "2",
                                // list ka item: "3"
                                "3",
                                // list ka item: "4"
                                "4",
                                // list ka item: "5"
                                "5",
                                // list ka item: "6+"
                                "6+",
                            // list (array) ka end
                            ].map(
                                // argument: (v) => ( <option key={ v } > { v } </...
                                (v) => (
                                    // <option> element: UI ka ek hissa
                                    <option
                                        // key: list ke har item ki alag pehchaan
                                        key={
                                            // v (upar ke call / list ka hissa)
                                            v
                                        // JSX ke andar wale JS expression ka end
                                        }
                                    // tag ka end: <option> ke props yahan khatam
                                    >
                                        {/* JSX me value dikhate hain: v */}
                                        {
                                            // v (upar ke call / list ka hissa)
                                            v
                                        // JSX ke andar wale JS expression ka end
                                        }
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
                {/* </div>: ye element yahan band hota hai */}
                </div>
                {/* <div> element: UI ka ek hissa, class "form-section-title" */}
                <div className="form-section-title">
                    {/* <span> element: UI ka ek hissa */}
                    <span>02</span>
                    {/* <div> element: UI ka ek hissa */}
                    <div>
                        {/* <b> element: UI ka ek hissa */}
                        <b>
                            Make it
                            yours
                        {/* </b>: ye element yahan band hota hai */}
                        </b>
                        {/* <small> element: UI ka ek hissa */}
                        <small>
                            Tell AI what
                            matters to
                            you
                        {/* </small>: ye element yahan band hota hai */}
                        </small>
                    {/* </div>: ye element yahan band hota hai */}
                    </div>
                {/* </div>: ye element yahan band hota hai */}
                </div>
                {/* <div> element: UI ka ek hissa, class "field-grid" */}
                <div className="field-grid">
                    {/* <label> element: UI ka ek hissa */}
                    <label>
                        Total budget
                        {/* <input> (self-closing) element: UI ka ek hissa */}
                        <input
                            // props name = "budget" dete hain
                            name="budget"
                            // value: input ki value (form.budget)
                            value={
                                // form (upar ke call / list ka hissa)
                                form.budget
                            // JSX ke andar wale JS expression ka end
                            }
                            // prop onChange: ye event hone par ye function chalta hai
                            onChange={
                                // change (upar ke call / list ka hissa)
                                change
                            // JSX ke andar wale JS expression ka end
                            }
                            // placeholder: input khali ho to ye text dikhta hai
                            placeholder="e.g. 60000"
                            // props required = true dete hain
                            required
                        // tag ka end: <input> ke props yahan khatam
                        />
                    {/* </label>: ye element yahan band hota hai */}
                    </label>
                    {/* <label> element: UI ka ek hissa */}
                    <label>
                        Currency
                        {/* <select> element: UI ka ek hissa */}
                        <select
                            // props name = "currency" dete hain
                            name="currency"
                            // value: input ki value (form.currency)
                            value={
                                // form (upar ke call / list ka hissa)
                                form.currency
                            // JSX ke andar wale JS expression ka end
                            }
                            // prop onChange: ye event hone par ye function chalta hai
                            onChange={
                                // change (upar ke call / list ka hissa)
                                change
                            // JSX ke andar wale JS expression ka end
                            }
                        // tag ka end: <select> ke props yahan khatam
                        >
                            {/* <option> element: UI ka ek hissa */}
                            <option>
                                INR
                            {/* </option>: ye element yahan band hota hai */}
                            </option>
                            {/* <option> element: UI ka ek hissa */}
                            <option>
                                USD
                            {/* </option>: ye element yahan band hota hai */}
                            </option>
                            {/* <option> element: UI ka ek hissa */}
                            <option>
                                EUR
                            {/* </option>: ye element yahan band hota hai */}
                            </option>
                            {/* <option> element: UI ka ek hissa */}
                            <option>
                                GBP
                            {/* </option>: ye element yahan band hota hai */}
                            </option>
                        {/* </select>: ye element yahan band hota hai */}
                        </select>
                    {/* </label>: ye element yahan band hota hai */}
                    </label>
                    {/* <label> element: UI ka ek hissa */}
                    <label>
                        Travel style
                        {/* <select> element: UI ka ek hissa */}
                        <select
                            // props name = "style" dete hain
                            name="style"
                            // value: input ki value (form.style)
                            value={
                                // form (upar ke call / list ka hissa)
                                form.style
                            // JSX ke andar wale JS expression ka end
                            }
                            // prop onChange: ye event hone par ye function chalta hai
                            onChange={
                                // change (upar ke call / list ka hissa)
                                change
                            // JSX ke andar wale JS expression ka end
                            }
                        // tag ka end: <select> ke props yahan khatam
                        >
                            {/* .map: list ke har item ke liye ye UI banta hai */}
                            {[
                                // list ka item: "Solo"
                                "Solo",
                                // list ka item: "Couple"
                                "Couple",
                                // list ka item: "Family"
                                "Family",
                                // list ka item: "Friends"
                                "Friends",
                                // list ka item: "Group"
                                "Group",
                                // list ka item: "Business"
                                "Business",
                            // list (array) ka end
                            ].map(
                                // argument: (v) => ( <option key={ v } > { v } </...
                                (v) => (
                                    // <option> element: UI ka ek hissa
                                    <option
                                        // key: list ke har item ki alag pehchaan
                                        key={
                                            // v (upar ke call / list ka hissa)
                                            v
                                        // JSX ke andar wale JS expression ka end
                                        }
                                    // tag ka end: <option> ke props yahan khatam
                                    >
                                        {/* JSX me value dikhate hain: v */}
                                        {
                                            // v (upar ke call / list ka hissa)
                                            v
                                        // JSX ke andar wale JS expression ka end
                                        }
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
                    {/* <label> element: UI ka ek hissa */}
                    <label>
                        Hotel preference
                        {/* <select> element: UI ka ek hissa */}
                        <select
                            // props name = "hotel" dete hain
                            name="hotel"
                            // value: input ki value (form.hotel)
                            value={
                                // form (upar ke call / list ka hissa)
                                form.hotel
                            // JSX ke andar wale JS expression ka end
                            }
                            // prop onChange: ye event hone par ye function chalta hai
                            onChange={
                                // change (upar ke call / list ka hissa)
                                change
                            // JSX ke andar wale JS expression ka end
                            }
                        // tag ka end: <select> ke props yahan khatam
                        >
                            {/* .map: list ke har item ke liye ye UI banta hai */}
                            {[
                                // list ka item: "Budget"
                                "Budget",
                                // list ka item: "Comfortable"
                                "Comfortable",
                                // list ka item: "Luxury"
                                "Luxury",
                                // list ka item: "Hostel"
                                "Hostel",
                                // list ka item: "Apartment"
                                "Apartment",
                            // list (array) ka end
                            ].map(
                                // argument: (v) => ( <option key={ v } > { v } </...
                                (v) => (
                                    // <option> element: UI ka ek hissa
                                    <option
                                        // key: list ke har item ki alag pehchaan
                                        key={
                                            // v (upar ke call / list ka hissa)
                                            v
                                        // JSX ke andar wale JS expression ka end
                                        }
                                    // tag ka end: <option> ke props yahan khatam
                                    >
                                        {/* JSX me value dikhate hain: v */}
                                        {
                                            // v (upar ke call / list ka hissa)
                                            v
                                        // JSX ke andar wale JS expression ka end
                                        }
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
                    {/* <label> element: UI ka ek hissa */}
                    <label>
                        Transport
                        preference
                        {/* <select> element: UI ka ek hissa */}
                        <select
                            // props name = "transport" dete hain
                            name="transport"
                            // value: input ki value (form.transport)
                            value={
                                // form (upar ke call / list ka hissa)
                                form.transport
                            // JSX ke andar wale JS expression ka end
                            }
                            // prop onChange: ye event hone par ye function chalta hai
                            onChange={
                                // change (upar ke call / list ka hissa)
                                change
                            // JSX ke andar wale JS expression ka end
                            }
                        // tag ka end: <select> ke props yahan khatam
                        >
                            {/* .map: list ke har item ke liye ye UI banta hai */}
                            {[
                                // list ka item: "Any"
                                "Any",
                                // list ka item: "Flight"
                                "Flight",
                                // list ka item: "Train"
                                "Train",
                                // list ka item: "Car"
                                "Car",
                                // list ka item: "Public transport"
                                "Public transport",
                            // list (array) ka end
                            ].map(
                                // argument: (v) => ( <option key={ v } > { v } </...
                                (v) => (
                                    // <option> element: UI ka ek hissa
                                    <option
                                        // key: list ke har item ki alag pehchaan
                                        key={
                                            // v (upar ke call / list ka hissa)
                                            v
                                        // JSX ke andar wale JS expression ka end
                                        }
                                    // tag ka end: <option> ke props yahan khatam
                                    >
                                        {/* JSX me value dikhate hain: v */}
                                        {
                                            // v (upar ke call / list ka hissa)
                                            v
                                        // JSX ke andar wale JS expression ka end
                                        }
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
                    {/* <label> element: UI ka ek hissa */}
                    <label>
                        Food preference
                        {/* <select> element: UI ka ek hissa */}
                        <select
                            // props name = "food" dete hain
                            name="food"
                            // value: input ki value (form.food)
                            value={
                                // form (upar ke call / list ka hissa)
                                form.food
                            // JSX ke andar wale JS expression ka end
                            }
                            // prop onChange: ye event hone par ye function chalta hai
                            onChange={
                                // change (upar ke call / list ka hissa)
                                change
                            // JSX ke andar wale JS expression ka end
                            }
                        // tag ka end: <select> ke props yahan khatam
                        >
                            {/* .map: list ke har item ke liye ye UI banta hai */}
                            {[
                                // list ka item: "Any"
                                "Any",
                                // list ka item: "Vegetarian"
                                "Vegetarian",
                                // list ka item: "Vegan"
                                "Vegan",
                                // list ka item: "Halal"
                                "Halal",
                                // list ka item: "Local cuisine"
                                "Local cuisine",
                            // list (array) ka end
                            ].map(
                                // argument: (v) => ( <option key={ v } > { v } </...
                                (v) => (
                                    // <option> element: UI ka ek hissa
                                    <option
                                        // key: list ke har item ki alag pehchaan
                                        key={
                                            // v (upar ke call / list ka hissa)
                                            v
                                        // JSX ke andar wale JS expression ka end
                                        }
                                    // tag ka end: <option> ke props yahan khatam
                                    >
                                        {/* JSX me value dikhate hain: v */}
                                        {
                                            // v (upar ke call / list ka hissa)
                                            v
                                        // JSX ke andar wale JS expression ka end
                                        }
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
                {/* </div>: ye element yahan band hota hai */}
                </div>
                {/* <label> element: UI ka ek hissa, class "full-field" */}
                <label className="full-field">
                    Interests
                    {/* <input> (self-closing) element: UI ka ek hissa */}
                    <input
                        // props name = "interests" dete hain
                        name="interests"
                        // value: input ki value (form.interests)
                        value={
                            // form (upar ke call / list ka hissa)
                            form.interests
                        // JSX ke andar wale JS expression ka end
                        }
                        // prop onChange: ye event hone par ye function chalta hai
                        onChange={
                            // change (upar ke call / list ka hissa)
                            change
                        // JSX ke andar wale JS expression ka end
                        }
                    // tag ka end: <input> ke props yahan khatam
                    />
                {/* </label>: ye element yahan band hota hai */}
                </label>
                {/* <button> element: UI ka ek hissa, class "primary-btn full-button" */}
                <button
                    // className: is element par CSS class lagate hain ("primary-btn full-button")
                    className="primary-btn full-button"
                    // disabled: band hone ki shart (busy)
                    disabled={busy}
                // tag ka end: <button> ke props yahan khatam
                >
                    {/* ternary: busy ke hisaab se alag UI dikhta hai */}
                    {busy
                        // ternary: shart sach ho to ye value / UI
                        ? "Designing your itinerary…"
                        // ternary: shart galat ho to ye value / UI
                        : "Generate my itinerary ✦"}
                {/* </button>: ye element yahan band hota hai */}
                </button>
            {/* </form>: ye element yahan band hota hai */}
            </form>
            {/* <aside> element: UI ka ek hissa, class "planner-result" */}
            <aside className="planner-result">
                {/* <div> element: UI ka ek hissa, class "result-icon" */}
                <div className="result-icon">
                    ✦
                {/* </div>: ye element yahan band hota hai */}
                </div>
                {/* <span> element: UI ka ek hissa, class "eyebrow" */}
                <span className="eyebrow">
                    YOUR JOURNEY
                    BLUEPRINT
                {/* </span>: ye element yahan band hota hai */}
                </span>
                {/* <h2> element: UI ka ek hissa */}
                <h2>
                    {/* ternary: result ke hisaab se alag UI dikhta hai */}
                    {result
                        // ternary: shart sach ho to ye value / UI
                        ? "Your AI itinerary"
                        // ternary: shart galat ho to ye value / UI
                        : "A trip that feels like you."}
                {/* </h2>: ye element yahan band hota hai */}
                </h2>
                {/* ternary: result ke hisaab se alag UI dikhta hai */}
                {result ? (
                    // <div> element: UI ka ek hissa, class "result-text"
                    <div className="result-text">
                        {/* <MarkdownText> (self-closing) element: UI ka ek hissa */}
                        <MarkdownText
                            // props text = result dete hain
                            text={
                                // result (upar ke call / list ka hissa)
                                result
                            // JSX ke andar wale JS expression ka end
                            }
                        // tag ka end: <MarkdownText> ke props yahan khatam
                        />
                    {/* </div>: ye element yahan band hota hai */}
                    </div>
                // JSX ke andar wale JS expression ka end
                ) : (
                    // <p> element: UI ka ek hissa
                    <p>
                        Your day-wise
                        plan, estimated
                        budget, travel
                        tips and packing
                        checklist will
                        appear here
                        after you
                        generate a plan.
                    {/* </p>: ye element yahan band hota hai */}
                    </p>
                // ye bracket upar ke block / call ko band karta hai
                )}
                {/* <small> element: UI ka ek hissa */}
                <small>
                    AI-generated
                    estimates are not
                    confirmed bookings
                    or live
                    availability.
                {/* </small>: ye element yahan band hota hai */}
                </small>
            {/* </aside>: ye element yahan band hota hai */}
            </aside>
        {/* </div>: ye element yahan band hota hai */}
        </div>
    // return ke UI / value ka end
    );
// function ka end (yahan function band hota hai)
}
