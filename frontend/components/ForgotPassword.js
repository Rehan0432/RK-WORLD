"use client";
// File: frontend/components/ForgotPassword.js
// Kaam: React component ForgotPassword: screen ka ek hissa dikhata hai.
// Kahan call hoti hai: frontend/app/auth/forgot-password/page.js, frontend/app/forgot-password/page.js
// Export: export default ForgotPassword.

// import: useState ko package "react" se laate hain
import { useState } from "react";
// import: NavLink ko project ki file "./NavLink" se laate hain
import NavLink from "./NavLink";

// API naam ka variable banate hain: process.env.NEXT_PUBLIC_API_URL || "http://loca...
const API =
    // process (upar ke call / list ka hissa)
    process.env.NEXT_PUBLIC_API_URL ||
    // value: "http://localhost:5000"
    "http://localhost:5000";

// Kahan call hota hai: post: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// Function post(path, body): async/await use karta hai, isliye jawab aane tak ruk jata hai
async function post(path, body) {
    // fetch: server (API) ko request bhejte hain (async/await: jawab aane tak ruk kar response me rakhte hain)
    const response = await fetch(
        // API (upar ke call / list ka hissa)
        API + path,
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
            // body = JSON.stringify(body)
            body: JSON.stringify(body),
        // object ka end
        },
    // call ka end: fetch(...) ke arguments yahan khatam
    );
    // json: data ko JSON ki tarah bhejte / padhte hain (async/await: jawab aane tak ruk kar data me rakhte hain)
    const data = await response.json();

    // return: { ok: response.ok, data: data, } wapas bhejte hain
    return {
        // ok = response.ok
        ok: response.ok,
        // data = data
        data: data,
    // object ka end
    };
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: ForgotPassword: dusri files me call hota hai -> frontend/app/auth/forgot-password/page.js, frontend/app/forgot-password/page.js; export hota hai aur frontend/app/auth/forgot-password/page.js, frontend/app/forgot-password/page.js me import / require hota hai
// Forgot password: (1) email  (2) OTP + naya password  (3) done
export default function ForgotPassword() {
    // useState: step, setStep (state value aur use badalne wala function)
    const [step, setStep] =
        // useState (upar ke call / list ka hissa)
        useState("email");
    // useState: email, setEmail (state value aur use badalne wala function)
    const [email, setEmail] =
        // useState (upar ke call / list ka hissa)
        useState("");
    // useState: otp, setOtp (state value aur use badalne wala function)
    const [otp, setOtp] = useState("");
    // useState: password, setPassword (state value aur use badalne wala function)
    const [password, setPassword] =
        // useState (upar ke call / list ka hissa)
        useState("");
    // useState: again, setAgain (state value aur use badalne wala function)
    const [again, setAgain] =
        // useState (upar ke call / list ka hissa)
        useState("");
    // useState: message, setMessage (state value aur use badalne wala function)
    const [message, setMessage] =
        // useState (upar ke call / list ka hissa)
        useState("");
    // useState: busy, setBusy (state value aur use badalne wala function)
    const [busy, setBusy] =
        // useState (upar ke call / list ka hissa)
        useState(false);

    // Function sendCode(event): async/await use karta hai, isliye jawab aane tak ruk jata hai
    async function sendCode(event) {
        // if: agar event to neeche ka kaam hota hai
        if (event) {
            // event.preventDefault ko call karte hain
            event.preventDefault();
        // if block ka end
        }

        // setBusy: Busy state ki value badalte hain (screen dobara banti hai)
        setBusy(true);
        // setMessage: Message state ki value badalte hain (screen dobara banti hai)
        setMessage("");

        // try: yahan error aa sakta hai, isliye try me chalate hain
        try {
            // async/await: jawab aane tak ruk kar result me rakhte hain
            const result = await post(
                // argument: "/api/auth/forgot"
                "/api/auth/forgot",
                // argument: { email: email }
                { email: email },
            // call ka end: post(...) ke arguments yahan khatam
            );

            // if: agar result.ok to neeche ka kaam hota hai
            if (result.ok) {
                // setStep: Step state ki value badalte hain (screen dobara banti hai)
                setStep("reset");
                // setMessage: Message state ki value badalte hain (screen dobara banti hai)
                setMessage(
                    // result (upar ke call / list ka hissa)
                    result.data.devMode
                        // ternary: shart sach ho to ye value / UI
                        ? "Email is not set up on the server. The code is printed in the backend terminal."
                        // ternary: shart galat ho to ye value / UI
                        : result.data
                              // chain: pichle result par .message call karte hain
                              .message,
                // call ka end: setMessage(...) ke arguments yahan khatam
                );
            // else: agar upar ki shart galat ho to ye chalta hai
            } else {
                // setMessage: Message state ki value badalte hain (screen dobara banti hai)
                setMessage(
                    // result (upar ke call / list ka hissa)
                    result.data.message,
                // call ka end: setMessage(...) ke arguments yahan khatam
                );
            // if block ka end
            }
        // catch: try me error aaye to yahan aata hai
        } catch (error) {
            // setMessage: Message state ki value badalte hain (screen dobara banti hai)
            setMessage(
                // argument: "Server not reachable. Please start t...
                "Server not reachable. Please start the backend.",
            // call ka end: setMessage(...) ke arguments yahan khatam
            );
        // catch block ka end
        }

        // setBusy: Busy state ki value badalte hain (screen dobara banti hai)
        setBusy(false);
    // function ka end (yahan function band hota hai)
    }

    // Function resetPassword(event): async/await use karta hai, isliye jawab aane tak ruk jata hai
    async function resetPassword(
        // parameter: event
        event,
    // function ka end
    ) {
        // event.preventDefault ko call karte hain
        event.preventDefault();
        // setMessage: Message state ki value badalte hain (screen dobara banti hai)
        setMessage("");

        // if: agar password !== again to neeche ka kaam hota hai
        if (password !== again) {
            // setMessage: Message state ki value badalte hain (screen dobara banti hai)
            setMessage(
                // argument: "The two passwords do not match."
                "The two passwords do not match.",
            // call ka end: setMessage(...) ke arguments yahan khatam
            );
            // return: function yahin rok dete hain
            return;
        // if block ka end
        }

        // setBusy: Busy state ki value badalte hain (screen dobara banti hai)
        setBusy(true);

        // try: yahan error aa sakta hai, isliye try me chalate hain
        try {
            // async/await: jawab aane tak ruk kar result me rakhte hain
            const result = await post(
                // argument: "/api/auth/reset"
                "/api/auth/reset",
                // argument: { email: email, otp: otp, password: p...
                {
                    // email = email
                    email: email,
                    // otp = otp
                    otp: otp,
                    // password = password
                    password: password,
                // object ka end
                },
            // call ka end: post(...) ke arguments yahan khatam
            );

            // if: agar result.ok to neeche ka kaam hota hai
            if (result.ok) {
                // setStep: Step state ki value badalte hain (screen dobara banti hai)
                setStep("done");
                // setMessage: Message state ki value badalte hain (screen dobara banti hai)
                setMessage(
                    // result (upar ke call / list ka hissa)
                    result.data.message,
                // call ka end: setMessage(...) ke arguments yahan khatam
                );
            // else: agar upar ki shart galat ho to ye chalta hai
            } else {
                // setMessage: Message state ki value badalte hain (screen dobara banti hai)
                setMessage(
                    // result (upar ke call / list ka hissa)
                    result.data.message,
                // call ka end: setMessage(...) ke arguments yahan khatam
                );
            // if block ka end
            }
        // catch: try me error aaye to yahan aata hai
        } catch (error) {
            // setMessage: Message state ki value badalte hain (screen dobara banti hai)
            setMessage(
                // argument: "Server not reachable. Please start t...
                "Server not reachable. Please start the backend.",
            // call ka end: setMessage(...) ke arguments yahan khatam
            );
        // catch block ka end
        }

        // setBusy: Busy state ki value badalte hain (screen dobara banti hai)
        setBusy(false);
    // function ka end (yahan function band hota hai)
    }

    // return: screen par ye UI (JSX) dikhate hain
    return (
        // <div> element: UI ka ek hissa, class "rk-auth single"
        <div className="rk-auth single">
            {/* ternary: step === "email" ke hisaab se alag UI dikhta hai */}
            {step === "email" ? (
                // <form> element: UI ka ek hissa, class "rk-auth-form"
                <form
                    // className: is element par CSS class lagate hain ("rk-auth-form")
                    className="rk-auth-form"
                    // prop onSubmit: ye event hone par ye function chalta hai
                    onSubmit={sendCode}
                // tag ka end: <form> ke props yahan khatam
                >
                    {/* <span> element: UI ka ek hissa, class "eyebrow" */}
                    <span className="eyebrow">
                        ACCOUNT HELP
                    {/* </span>: ye element yahan band hota hai */}
                    </span>
                    {/* <h1> element: UI ka ek hissa */}
                    <h1>
                        Forgot your{" "}
                        {/* <em> element: UI ka ek hissa */}
                        <em>
                            password?
                        {/* </em>: ye element yahan band hota hai */}
                        </em>
                    {/* </h1>: ye element yahan band hota hai */}
                    </h1>
                    {/* <p> element: UI ka ek hissa, class "muted" */}
                    <p className="muted">
                        Enter your
                        email. We will
                        send a 6 digit
                        code to reset
                        your password.
                    {/* </p>: ye element yahan band hota hai */}
                    </p>
                    {/* <label> element: UI ka ek hissa */}
                    <label>
                        Email
                        {/* <input> (self-closing) element: UI ka ek hissa */}
                        <input
                            // type: element ka type ("email")
                            type="email"
                            // value: input ki value (email)
                            value={
                                // email (upar ke call / list ka hissa)
                                email
                            // JSX ke andar wale JS expression ka end
                            }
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
                            ? "Sending..."
                            // ternary: shart galat ho to ye value / UI
                            : "Send code"}
                    {/* </button>: ye element yahan band hota hai */}
                    </button>
                    {/* ternary: message ke hisaab se alag UI dikhta hai */}
                    {message ? (
                        // <p> element: UI ka ek hissa, class "inline-status"
                        <p className="inline-status">
                            {/* JSX me value dikhate hain: message */}
                            {message}
                        {/* </p>: ye element yahan band hota hai */}
                        </p>
                    // JSX ke andar wale JS expression ka end
                    ) : null}
                    {/* <p> element: UI ka ek hissa, class "muted" */}
                    <p className="muted">
                        {/* <NavLink> element: UI ka ek hissa */}
                        <NavLink href="/login">
                            Back to sign
                            in
                        {/* </NavLink>: ye element yahan band hota hai */}
                        </NavLink>
                    {/* </p>: ye element yahan band hota hai */}
                    </p>
                {/* </form>: ye element yahan band hota hai */}
                </form>
            // JSX ke andar wale JS expression ka end
            ) : null}

            {/* ternary: step === "reset" ke hisaab se alag UI dikhta hai */}
            {step === "reset" ? (
                // <form> element: UI ka ek hissa, class "rk-auth-form"
                <form
                    // className: is element par CSS class lagate hain ("rk-auth-form")
                    className="rk-auth-form"
                    // prop onSubmit: ye event hone par ye function chalta hai
                    onSubmit={
                        // resetPassword (upar ke call / list ka hissa)
                        resetPassword
                    // JSX ke andar wale JS expression ka end
                    }
                // tag ka end: <form> ke props yahan khatam
                >
                    {/* <span> element: UI ka ek hissa, class "eyebrow" */}
                    <span className="eyebrow">
                        CHECK YOUR EMAIL
                    {/* </span>: ye element yahan band hota hai */}
                    </span>
                    {/* <h1> element: UI ka ek hissa */}
                    <h1>
                        Set a new{" "}
                        {/* <em> element: UI ka ek hissa */}
                        <em>
                            password.
                        {/* </em>: ye element yahan band hota hai */}
                        </em>
                    {/* </h1>: ye element yahan band hota hai */}
                    </h1>
                    {/* <label> element: UI ka ek hissa */}
                    <label>
                        6 digit code
                        {/* <input> (self-closing) element: UI ka ek hissa, class "rk-otp-input" */}
                        <input
                            // className: is element par CSS class lagate hain ("rk-otp-input")
                            className="rk-otp-input"
                            // props inputMode = "numeric" dete hain
                            inputMode="numeric"
                            // props maxLength = 6 dete hain
                            maxLength={
                                // value: 6
                                6
                            // JSX ke andar wale JS expression ka end
                            }
                            // value: input ki value (otp)
                            value={otp}
                            // prop onChange: ye event hone par ye function chalta hai
                            onChange={(
                                // parameter: event
                                event,
                            // function ka end
                            ) =>
                                // setOtp (upar ke call / list ka hissa)
                                setOtp(
                                    // event (upar ke call / list ka hissa)
                                    event.target.value
                                        // chain: pichle result par .split call karte hain
                                        .split(
                                            // argument: ""
                                            "",
                                        // call ka end: event.target.value.split(...) ke arguments yahan khatam
                                        )
                                        // .filter: list ke items par kaam karta hai
                                        .filter(
                                            // argument: ( letter, ) => "0123456789".includes(...
                                            (
                                                // parameter: letter
                                                letter,
                                            // function ka end
                                            ) =>
                                                // value: "0123456789"
                                                "0123456789".includes(
                                                    // argument: letter
                                                    letter,
                                                // call ka end: .includes(...) ke arguments yahan khatam
                                                ),
                                        // call ka end: event.target.value.split()....(...) ke arguments yahan khatam
                                        )
                                        // chain: pichle result par .join call karte hain
                                        .join(
                                            // argument: ""
                                            "",
                                        // call ka end: event.target.value.split()....(...) ke arguments yahan khatam
                                        ),
                                // call ka end: setOtp(...) ke arguments yahan khatam
                                )
                            // JSX ke andar wale JS expression ka end
                            }
                            // placeholder: input khali ho to ye text dikhta hai
                            placeholder="000000"
                            // props required = true dete hain
                            required
                        // tag ka end: <input> ke props yahan khatam
                        />
                    {/* </label>: ye element yahan band hota hai */}
                    </label>
                    {/* <label> element: UI ka ek hissa */}
                    <label>
                        New password
                        {/* <input> (self-closing) element: UI ka ek hissa */}
                        <input
                            // type: element ka type ("password")
                            type="password"
                            // props minLength = 8 dete hain
                            minLength={
                                // value: 8
                                8
                            // JSX ke andar wale JS expression ka end
                            }
                            // value: input ki value (password)
                            value={
                                // password (upar ke call / list ka hissa)
                                password
                            // JSX ke andar wale JS expression ka end
                            }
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
                    {/* <label> element: UI ka ek hissa */}
                    <label>
                        Confirm new
                        password
                        {/* <input> (self-closing) element: UI ka ek hissa */}
                        <input
                            // type: element ka type ("password")
                            type="password"
                            // props minLength = 8 dete hain
                            minLength={
                                // value: 8
                                8
                            // JSX ke andar wale JS expression ka end
                            }
                            // value: input ki value (again)
                            value={
                                // again (upar ke call / list ka hissa)
                                again
                            // JSX ke andar wale JS expression ka end
                            }
                            // prop onChange: ye event hone par ye function chalta hai
                            onChange={(
                                // parameter: event
                                event,
                            // function ka end
                            ) =>
                                // setAgain (upar ke call / list ka hissa)
                                setAgain(
                                    // event (upar ke call / list ka hissa)
                                    event
                                        // chain: pichle result par .target call karte hain
                                        .target
                                        // chain: pichle result par .value call karte hain
                                        .value,
                                // call ka end: setAgain(...) ke arguments yahan khatam
                                )
                            // JSX ke andar wale JS expression ka end
                            }
                            // props required = true dete hain
                            required
                        // tag ka end: <input> ke props yahan khatam
                        />
                    {/* </label>: ye element yahan band hota hai */}
                    </label>
                    {/* <button> element: UI ka ek hissa, class "primary-btn full-button" */}
                    <button
                        // className: is element par CSS class lagate hain ("primary-btn full-button")
                        className="primary-btn full-button"
                        // disabled: band hone ki shart (busy || otp.length !== 6)
                        disabled={
                            // busy (upar ke call / list ka hissa)
                            busy ||
                            // otp (upar ke call / list ka hissa)
                            otp.length !==
                                // value: 6
                                6
                        // JSX ke andar wale JS expression ka end
                        }
                    // tag ka end: <button> ke props yahan khatam
                    >
                        {/* ternary: busy ke hisaab se alag UI dikhta hai */}
                        {busy
                            // ternary: shart sach ho to ye value / UI
                            ? "Saving..."
                            // ternary: shart galat ho to ye value / UI
                            : "Change password"}
                    {/* </button>: ye element yahan band hota hai */}
                    </button>
                    {/* ternary: message ke hisaab se alag UI dikhta hai */}
                    {message ? (
                        // <p> element: UI ka ek hissa, class "inline-status"
                        <p className="inline-status">
                            {/* JSX me value dikhate hain: message */}
                            {message}
                        {/* </p>: ye element yahan band hota hai */}
                        </p>
                    // JSX ke andar wale JS expression ka end
                    ) : null}
                    {/* <p> element: UI ka ek hissa, class "muted" */}
                    <p className="muted">
                        {/* <button> element: UI ka ek hissa, class "rk-link-btn" */}
                        <button
                            // type: element ka type ("button")
                            type="button"
                            // className: is element par CSS class lagate hain ("rk-link-btn")
                            className="rk-link-btn"
                            // prop onClick: ye event hone par ye function chalta hai
                            onClick={
                                // sendCode (upar ke call / list ka hissa)
                                sendCode
                            // JSX ke andar wale JS expression ka end
                            }
                        // tag ka end: <button> ke props yahan khatam
                        >
                            Send a new
                            code
                        {/* </button>: ye element yahan band hota hai */}
                        </button>
                    {/* </p>: ye element yahan band hota hai */}
                    </p>
                {/* </form>: ye element yahan band hota hai */}
                </form>
            // JSX ke andar wale JS expression ka end
            ) : null}

            {/* ternary: step === "done" ke hisaab se alag UI dikhta hai */}
            {step === "done" ? (
                // <div> element: UI ka ek hissa, class "rk-auth-form"
                <div className="rk-auth-form">
                    {/* <span> element: UI ka ek hissa, class "eyebrow" */}
                    <span className="eyebrow">
                        ALL DONE
                    {/* </span>: ye element yahan band hota hai */}
                    </span>
                    {/* <h1> element: UI ka ek hissa */}
                    <h1>
                        Password{" "}
                        {/* <em> element: UI ka ek hissa */}
                        <em>
                            changed.
                        {/* </em>: ye element yahan band hota hai */}
                        </em>
                    {/* </h1>: ye element yahan band hota hai */}
                    </h1>
                    {/* <p> element: UI ka ek hissa, class "muted" */}
                    <p className="muted">
                        {/* JSX me value dikhate hain: message */}
                        {message}
                    {/* </p>: ye element yahan band hota hai */}
                    </p>
                    {/* <NavLink> element: UI ka ek hissa, class "primary-btn full-button" */}
                    <NavLink
                        // href: link ka address ("/login")
                        href="/login"
                        // className: is element par CSS class lagate hain ("primary-btn full-button")
                        className="primary-btn full-button"
                    // tag ka end: <NavLink> ke props yahan khatam
                    >
                        Sign in
                    {/* </NavLink>: ye element yahan band hota hai */}
                    </NavLink>
                {/* </div>: ye element yahan band hota hai */}
                </div>
            // JSX ke andar wale JS expression ka end
            ) : null}
        {/* </div>: ye element yahan band hota hai */}
        </div>
    // return ke UI / value ka end
    );
// function ka end (yahan function band hota hai)
}
