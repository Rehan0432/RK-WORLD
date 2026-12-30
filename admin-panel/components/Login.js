// File: admin-panel/components/Login.js
// Kaam: Admin ke sign in ka form dikhata hai aur email/password backend ko bhejta hai.
// Kahan call hoti hai: admin-panel/app/page.js isse import karta hai, jab admin login nahi hota.
// Kya export karti hai: Login (default export) component, jo app/page.js me <Login /> ki tarah use hota hai.

// use client: ye component browser me chalta hai
"use client";
// react se useState aa raha hai, form ki values yaad rakhne ke liye
import { useState } from "react";
// lib/api.js se api function aa raha hai, backend ko request bhejne ke liye
import { api } from "../lib/api";

// Kahan call hota hai: Login: dusri files me call hota hai -> admin-panel/app/page.js; export hota hai aur admin-panel/app/page.js me import / require hota hai
// Login: ye export hota hai, ab ise app/page.js me import kiya jata hai
// props: onLogin function parent (app/page.js) se aata hai
export default function Login(props) {
    // useState: email box ki value
    const [email, setEmail] =
        // useState (upar ke call / list ka hissa)
        useState("");
    // useState: password box ki value
    const [password, setPassword] =
        // useState (upar ke call / list ka hissa)
        useState("");
    // useState: error ya info message
    const [message, setMessage] =
        // useState (upar ke call / list ka hissa)
        useState("");
    // useState: request chal rahi hai ya nahi
    const [busy, setBusy] =
        // useState (upar ke call / list ka hissa)
        useState(false);

    // submit: async/await, form submit hone par chalta hai
    async function submit(event) {
        // page reload hone se roko
        event.preventDefault();
        // button ko busy karo
        setBusy(true);
        // purana message hatao
        setMessage("");

        // req.body: email aur password backend ko bhejte hain, await se jawab ka intezar
        const result = await api(
            // argument: "/api/admin/login"
            "/api/admin/login",
            // argument: "POST"
            "POST",
            // argument: { email: email, password: password, }
            {
                // email = email
                email: email,
                // password = password
                password: password,
            // object ka end
            },
        // call ka end: api(...) ke arguments yahan khatam
        );

        // busy khatam
        setBusy(false);

        // agar login sahi raha
        if (result.ok) {
            // props: admin ko parent ko de do
            props.onLogin(
                // result (upar ke call / list ka hissa)
                result.data.admin,
            // call ka end: props.onLogin(...) ke arguments yahan khatam
            );
        // else: agar upar ki shart galat ho to ye chalta hai
        } else {
            // nahi to json se aaya error message dikhao
            setMessage(
                // result (upar ke call / list ka hissa)
                result.data.message ||
                    // value: "Unable to sign in."
                    "Unable to sign in.",
            // call ka end: setMessage(...) ke arguments yahan khatam
            );
        // if block ka end
        }
    // function ka end (yahan function band hota hai)
    }

    // form ka layout return karo
    return (
        // poora login page
        <div className="ad-login">
            {/* left side: logo aur title */}
            <div className="ad-login-visual">
                {/* <img> (self-closing) element: UI ka ek hissa */}
                <img
                    // src: image / video ka path ("/logo-round.png")
                    src="/logo-round.png"
                    // alt: image ka naam (screen reader ke liye)
                    alt="RK World"
                // tag ka end: <img> ke props yahan khatam
                />
                {/* <span> element: UI ka ek hissa, class "ad-eyebrow" */}
                <span className="ad-eyebrow">
                    RK WORLD
                {/* </span>: ye element yahan band hota hai */}
                </span>
                {/* <h1> element: UI ka ek hissa */}
                <h1>
                    Admin{" "}
                    {/* <em> element: UI ka ek hissa */}
                    <em>Console</em>
                {/* </h1>: ye element yahan band hota hai */}
                </h1>
                {/* <p> element: UI ka ek hissa */}
                <p>
                    Manage members,
                    bookings, messages
                    and the SEO of every
                    page of your
                    website.
                {/* </p>: ye element yahan band hota hai */}
                </p>
            {/* </div>: ye element yahan band hota hai */}
            </div>

            {/* form: submit par submit function chalta hai */}
            <form
                // className: is element par CSS class lagate hain ("ad-login-form")
                className="ad-login-form"
                // prop onSubmit: ye event hone par ye function chalta hai
                onSubmit={submit}
            // tag ka end: <form> ke props yahan khatam
            >
                {/* <span> element: UI ka ek hissa, class "ad-eyebrow dark" */}
                <span className="ad-eyebrow dark">
                    ADMINISTRATOR SIGN
                    IN
                {/* </span>: ye element yahan band hota hai */}
                </span>
                {/* <h2> element: UI ka ek hissa */}
                <h2>Welcome back</h2>
                {/* email ka input */}
                <label>
                    Email
                    {/* input: UI ka ek hissa */}
                    <input
                        // type: element ka type ("email")
                        type="email"
                        // value: input ki value (email)
                        value={email}
                        // prop onChange: ye event hone par ye function chalta hai
                        onChange={(
                            // parameter: event
                            event,
                        // function ka end
                        ) =>
                            // setEmail (upar ke call / list ka hissa)
                            setEmail(
                                // event (upar ke call / list ka hissa)
                                event
                                    // chain: pichle result par .target call karte hain
                                    .target
                                    // chain: pichle result par .value call karte hain
                                    .value,
                            // call ka end: setEmail(...) ke arguments yahan khatam
                            )
                        // JSX ke andar wale JS expression ka end
                        }
                        // props required = true dete hain
                        required
                    // tag ka end: <input> ke props yahan khatam
                    />
                {/* </label>: ye element yahan band hota hai */}
                </label>
                {/* password ka input */}
                <label>
                    Password
                    {/* input: UI ka ek hissa */}
                    <input
                        // type: element ka type ("password")
                        type="password"
                        // value: input ki value (password)
                        value={password}
                        // prop onChange: ye event hone par ye function chalta hai
                        onChange={(
                            // parameter: event
                            event,
                        // function ka end
                        ) =>
                            // setPassword (upar ke call / list ka hissa)
                            setPassword(
                                // event (upar ke call / list ka hissa)
                                event
                                    // chain: pichle result par .target call karte hain
                                    .target
                                    // chain: pichle result par .value call karte hain
                                    .value,
                            // call ka end: setPassword(...) ke arguments yahan khatam
                            )
                        // JSX ke andar wale JS expression ka end
                        }
                        // props required = true dete hain
                        required
                    // tag ka end: <input> ke props yahan khatam
                    />
                {/* </label>: ye element yahan band hota hai */}
                </label>
                {/* sign in button */}
                <button
                    // className: is element par CSS class lagate hain ("ad-btn gold")
                    className="ad-btn gold"
                    // disabled: band hone ki shart (busy)
                    disabled={busy}
                // tag ka end: <button> ke props yahan khatam
                >
                    {/* ternary: busy ke hisaab se alag UI dikhta hai */}
                    {busy
                        // ternary: shart sach ho to ye value / UI
                        ? "Signing in..."
                        // ternary: shart galat ho to ye value / UI
                        : "Sign in"}
                {/* </button>: ye element yahan band hota hai */}
                </button>
                {/* error message, sirf tab jab message ho */}
                {message ? (
                    // <p> element: UI ka ek hissa, class "ad-error"
                    <p className="ad-error">
                        {/* JSX me value dikhate hain: message */}
                        {message}
                    {/* </p>: ye element yahan band hota hai */}
                    </p>
                // JSX ke andar wale JS expression ka end
                ) : null}
            {/* </form>: ye element yahan band hota hai */}
            </form>
        {/* </div>: ye element yahan band hota hai */}
        </div>
    // return ke UI / value ka end
    );
// function ka end (yahan function band hota hai)
}
