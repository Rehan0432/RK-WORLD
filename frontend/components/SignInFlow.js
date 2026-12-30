"use client";
// File: frontend/components/SignInFlow.js
// Kaam: React component SignInFlow: screen ka ek hissa dikhata hai.
// Kahan call hoti hai: frontend/app/login/page.js, frontend/components/LoginPopup.js
// Export: export default SignInFlow.

// import: useEffect, useState ko package "react" se laate hain
import {
    // useEffect (upar ke call / list ka hissa)
    useEffect,
    // useState (upar ke call / list ka hissa)
    useState,
// ye bracket upar ke block / call ko band karta hai
} from "react";
// import: NavLink ko project ki file "./NavLink" se laate hain
import NavLink from "./NavLink";
// import: useAuth ko project ki file "../context/AuthContext" se laate hain
import { useAuth } from "../context/AuthContext";

// Kahan call hota hai: SignInFlow: dusri files me call hota hai -> frontend/app/login/page.js, frontend/components/LoginPopup.js; export hota hai aur frontend/app/login/page.js, frontend/components/LoginPopup.js me import / require hota hai
// Sign in ke 2 step: (1) email + password  (2) email par aaya 6 digit OTP
export default function SignInFlow(
    // parameter: props
    props,
// function ka end
) {
    // useAuth: custom hook se data/function milta hai
    const auth = useAuth();
    // useState: step, setStep (state value aur use badalne wala function)
    const [step, setStep] =
        // useState (upar ke call / list ka hissa)
        useState("password");
    // useState: email, setEmail (state value aur use badalne wala function)
    const [email, setEmail] =
        // useState (upar ke call / list ka hissa)
        useState("");
    // useState: password, setPassword (state value aur use badalne wala function)
    const [password, setPassword] =
        // useState (upar ke call / list ka hissa)
        useState("");
    // useState: otp, setOtp (state value aur use badalne wala function)
    const [otp, setOtp] = useState("");
    // useState: message, setMessage (state value aur use badalne wala function)
    const [message, setMessage] =
        // useState (upar ke call / list ka hissa)
        useState("");
    // useState: busy, setBusy (state value aur use badalne wala function)
    const [busy, setBusy] =
        // useState (upar ke call / list ka hissa)
        useState(false);
    // useState: wait, setWait (state value aur use badalne wala function)
    const [wait, setWait] = useState(0);

    // Resend ke liye 30 second ka countdown
    useEffect(() => {
        // if: agar wait <= 0 to neeche ka kaam hota hai
        if (wait <= 0) {
            // return: undefined wapas bhejte hain
            return undefined;
        // if block ka end
        }

        // timer naam ka variable banate hain: setTimeout( () => setWait(wait - 1), 1000, )
        const timer = setTimeout(
            // argument: () => setWait(wait - 1)
            () => setWait(wait - 1),
            // argument: 1000
            1000,
        // call ka end: setTimeout(...) ke arguments yahan khatam
        );

        // return: () => clearTimeout(timer) wapas bhejte hain
        return () =>
            // clearTimeout (upar ke call / list ka hissa)
            clearTimeout(timer);
    // function ka end (yahan function band hota hai)
    }, [wait]);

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

        // async/await: jawab aane tak ruk kar data me rakhte hain
        const data = await auth.login(
            // argument: email
            email,
            // argument: password
            password,
        // call ka end: auth.login(...) ke arguments yahan khatam
        );

        // setBusy: Busy state ki value badalte hain (screen dobara banti hai)
        setBusy(false);

        // if: agar data.otpRequired to neeche ka kaam hota hai
        if (data.otpRequired) {
            // setStep: Step state ki value badalte hain (screen dobara banti hai)
            setStep("otp");
            // setOtp: Otp state ki value badalte hain (screen dobara banti hai)
            setOtp("");
            // setWait: Wait state ki value badalte hain (screen dobara banti hai)
            setWait(30);
            // setMessage: Message state ki value badalte hain (screen dobara banti hai)
            setMessage(data.message);
        // else: agar upar ki shart galat ho to ye chalta hai
        } else {
            // setMessage: Message state ki value badalte hain (screen dobara banti hai)
            setMessage(
                // data (upar ke call / list ka hissa)
                data.message ||
                    // value: "Unable to sign in."
                    "Unable to sign in.",
            // call ka end: setMessage(...) ke arguments yahan khatam
            );
        // if block ka end
        }
    // function ka end (yahan function band hota hai)
    }

    // Function checkCode(event): async/await use karta hai, isliye jawab aane tak ruk jata hai
    async function checkCode(event) {
        // event.preventDefault ko call karte hain
        event.preventDefault();
        // setBusy: Busy state ki value badalte hain (screen dobara banti hai)
        setBusy(true);
        // setMessage: Message state ki value badalte hain (screen dobara banti hai)
        setMessage("");

        // async/await: jawab aane tak ruk kar data me rakhte hain
        const data =
            // await auth.verifyOtp( email, otp, ) ki value yahan se aati hai
            await auth.verifyOtp(
                // argument: email
                email,
                // argument: otp
                otp,
            // call ka end: auth.verifyOtp(...) ke arguments yahan khatam
            );

        // setBusy: Busy state ki value badalte hain (screen dobara banti hai)
        setBusy(false);

        // if: agar data.user to neeche ka kaam hota hai
        if (data.user) {
            // props.onDone ko call karte hain
            props.onDone(data.user);
        // else: agar upar ki shart galat ho to ye chalta hai
        } else {
            // setMessage: Message state ki value badalte hain (screen dobara banti hai)
            setMessage(
                // data (upar ke call / list ka hissa)
                data.message ||
                    // value: "Wrong code."
                    "Wrong code.",
            // call ka end: setMessage(...) ke arguments yahan khatam
            );
        // if block ka end
        }
    // function ka end (yahan function band hota hai)
    }

    // if: agar step === "otp" to neeche ka kaam hota hai
    if (step === "otp") {
        // return: screen par ye UI (JSX) dikhate hain
        return (
            // <form> element: UI ka ek hissa
            <form
                // className: is element par CSS class lagate hain (props.className)
                className={
                    // props (upar ke call / list ka hissa)
                    props.className
                // JSX ke andar wale JS expression ka end
                }
                // prop onSubmit: ye event hone par ye function chalta hai
                onSubmit={checkCode}
            // tag ka end: <form> ke props yahan khatam
            >
                {/* JSX me value dikhate hain: props.children */}
                {props.children}
                {/* <p> element: UI ka ek hissa, class "rk-otp-note" */}
                <p className="rk-otp-note">
                    Enter the 6 digit
                    code sent to{" "}
                    {/* <b> element: UI ka ek hissa */}
                    <b>{email}</b>
                {/* </p>: ye element yahan band hota hai */}
                </p>
                {/* <label> element: UI ka ek hissa */}
                <label>
                    Verification code
                    {/* <input> (self-closing) element: UI ka ek hissa, class "rk-otp-input" */}
                    <input
                        // className: is element par CSS class lagate hain ("rk-otp-input")
                        className="rk-otp-input"
                        // props inputMode = "numeric" dete hain
                        inputMode="numeric"
                        // props maxLength = 6 dete hain
                        maxLength={6}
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
                {/* <button> element: UI ka ek hissa, class "primary-btn full-button" */}
                <button
                    // className: is element par CSS class lagate hain ("primary-btn full-button")
                    className="primary-btn full-button"
                    // disabled: band hone ki shart (busy || otp.length !== 6)
                    disabled={
                        // busy (upar ke call / list ka hissa)
                        busy ||
                        // otp (upar ke call / list ka hissa)
                        otp.length !== 6
                    // JSX ke andar wale JS expression ka end
                    }
                // tag ka end: <button> ke props yahan khatam
                >
                    {/* ternary: busy ke hisaab se alag UI dikhta hai */}
                    {busy
                        // ternary: shart sach ho to ye value / UI
                        ? "Checking..."
                        // ternary: shart galat ho to ye value / UI
                        : "Verify and sign in"}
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
                    {/* ternary: wait > 0 ke hisaab se alag UI dikhta hai */}
                    {wait > 0 ? (
                        // value: "You can ask for a new code in "
                        "You can ask for a new code in " +
                        // wait (upar ke call / list ka hissa)
                        wait +
                        // value: " seconds"
                        " seconds"
                    // JSX ke andar wale JS expression ka end
                    ) : (
                        // <button> element: UI ka ek hissa, class "rk-link-btn"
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
                    // ye bracket upar ke block / call ko band karta hai
                    )}
                    {/* JSX me value dikhate hain: " · " */}
                    {" · "}
                    {/* <button> element: UI ka ek hissa, class "rk-link-btn" */}
                    <button
                        // type: element ka type ("button")
                        type="button"
                        // className: is element par CSS class lagate hain ("rk-link-btn")
                        className="rk-link-btn"
                        // prop onClick: ye event hone par ye function chalta hai
                        onClick={() =>
                            // setStep (upar ke call / list ka hissa)
                            setStep(
                                // argument: "password"
                                "password",
                            // call ka end: setStep(...) ke arguments yahan khatam
                            )
                        // JSX ke andar wale JS expression ka end
                        }
                    // tag ka end: <button> ke props yahan khatam
                    >
                        Change email
                    {/* </button>: ye element yahan band hota hai */}
                    </button>
                {/* </p>: ye element yahan band hota hai */}
                </p>
            {/* </form>: ye element yahan band hota hai */}
            </form>
        // return ke UI / value ka end
        );
    // if block ka end
    }

    // return: screen par ye UI (JSX) dikhate hain
    return (
        // <form> element: UI ka ek hissa
        <form
            // className: is element par CSS class lagate hain (props.className)
            className={props.className}
            // prop onSubmit: ye event hone par ye function chalta hai
            onSubmit={sendCode}
        // tag ka end: <form> ke props yahan khatam
        >
            {/* JSX me value dikhate hain: props.children */}
            {props.children}
            {/* <label> element: UI ka ek hissa */}
            <label>
                Email
                {/* <input> (self-closing) element: UI ka ek hissa */}
                <input
                    // type: element ka type ("email")
                    type="email"
                    // value: input ki value (email)
                    value={email}
                    // prop onChange: ye event hone par ye function chalta hai
                    onChange={(event) =>
                        // setEmail (upar ke call / list ka hissa)
                        setEmail(
                            // event (upar ke call / list ka hissa)
                            event.target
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
            {/* <label> element: UI ka ek hissa */}
            <label>
                Password
                {/* <input> (self-closing) element: UI ka ek hissa */}
                <input
                    // type: element ka type ("password")
                    type="password"
                    // value: input ki value (password)
                    value={password}
                    // prop onChange: ye event hone par ye function chalta hai
                    onChange={(event) =>
                        // setPassword (upar ke call / list ka hissa)
                        setPassword(
                            // event (upar ke call / list ka hissa)
                            event.target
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
                    ? "Sending code..."
                    // ternary: shart galat ho to ye value / UI
                    : "Continue"}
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
                <NavLink
                    // href: link ka address ("/auth/forgot-password")
                    href="/auth/forgot-password"
                    // prop onClick: ye event hone par ye function chalta hai
                    onClick={
                        // props (upar ke call / list ka hissa)
                        props.onNavigate
                    // JSX ke andar wale JS expression ka end
                    }
                // tag ka end: <NavLink> ke props yahan khatam
                >
                    Forgot password?
                {/* </NavLink>: ye element yahan band hota hai */}
                </NavLink>
            {/* </p>: ye element yahan band hota hai */}
            </p>
            {/* <p> element: UI ka ek hissa, class "muted" */}
            <p className="muted">
                New here?{" "}
                {/* <NavLink> element: UI ka ek hissa */}
                <NavLink
                    // href: link ka address ("/register")
                    href="/register"
                    // prop onClick: ye event hone par ye function chalta hai
                    onClick={
                        // props (upar ke call / list ka hissa)
                        props.onNavigate
                    // JSX ke andar wale JS expression ka end
                    }
                // tag ka end: <NavLink> ke props yahan khatam
                >
                    Create an account
                {/* </NavLink>: ye element yahan band hota hai */}
                </NavLink>
            {/* </p>: ye element yahan band hota hai */}
            </p>
        {/* </form>: ye element yahan band hota hai */}
        </form>
    // return ke UI / value ka end
    );
// function ka end (yahan function band hota hai)
}
