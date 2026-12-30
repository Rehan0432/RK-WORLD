"use client";
// File: frontend/app/register/page.js
// Kaam: Next.js page: browser me /register URL kholne par ye page dikhta hai.
// Kahan call hoti hai: Next.js App Router isse /register URL par khud load karta hai (koi file isse import nahi karti).
// Export: export default Register.

// import: useState ko package "react" se laate hain
import { useState } from "react";
// import: useRouter ko package "next/navigation" se laate hain
import { useRouter } from "next/navigation";
// import: AmbientScene ko project ki file "../../components/motion/AmbientScene" se laate hain
import AmbientScene from "../../components/motion/AmbientScene";
// import: NavLink ko project ki file "../../components/NavLink" se laate hain
import NavLink from "../../components/NavLink";
// import: Check ko package "lucide-react" se laate hain
import { Check } from "lucide-react";
// import: useAuth ko project ki file "../../context/AuthContext" se laate hain
import { useAuth } from "../../context/AuthContext";
// import: useMedia ko project ki file "../../context/MediaContext" se laate hain
import { useMedia } from "../../context/MediaContext";
// import: perks ko project ki file "../../data/membership" se laate hain
import { perks } from "../../data/membership";
// import: PhoneField ko project ki file "../../components/PhoneField" se laate hain
import PhoneField from "../../components/PhoneField";

// Kahan call hota hai: Register: sirf isi file ke andar call hota hai; export hota hai
// export default: dusri files isse import kar sakti hain
export default function Register() {
    // useMedia: custom hook se data/function milta hai
    const media = useMedia();
    // useAuth: custom hook se data/function milta hai
    const auth = useAuth();
    // useRouter: page badalne (navigate) ke liye router
    const router = useRouter();
    // useState: name, setName (state value aur use badalne wala function)
    const [name, setName] =
        // useState (upar ke call / list ka hissa)
        useState("");
    // useState: email, setEmail (state value aur use badalne wala function)
    const [email, setEmail] =
        // useState (upar ke call / list ka hissa)
        useState("");
    // useState: password, setPassword (state value aur use badalne wala function)
    const [password, setPassword] =
        // useState (upar ke call / list ka hissa)
        useState("");
    // useState: phone, setPhone (state value aur use badalne wala function)
    const [phone, setPhone] =
        // useState (upar ke call / list ka hissa)
        useState("");
    // useState: countryCode, setCountryCode (state value aur use badalne wala function)
    const [
        // countryCode (upar ke call / list ka hissa)
        countryCode,
        // setCountryCode (upar ke call / list ka hissa)
        setCountryCode,
    // list (array) ka end
    ] = useState("");
    // useState: message, setMessage (state value aur use badalne wala function)
    const [message, setMessage] =
        // useState (upar ke call / list ka hissa)
        useState("");
    // useState: step, setStep (state value aur use badalne wala function)
    const [step, setStep] =
        // useState (upar ke call / list ka hissa)
        useState("form");
    // useState: otp, setOtp (state value aur use badalne wala function)
    const [otp, setOtp] = useState("");
    // useState: busy, setBusy (state value aur use badalne wala function)
    const [busy, setBusy] =
        // useState (upar ke call / list ka hissa)
        useState(false);

    // Step 1: account banao, email par OTP jaata hai
    async function submit(e) {
        // e.preventDefault ko call karte hain
        e.preventDefault();
        // setBusy: Busy state ki value badalte hain (screen dobara banti hai)
        setBusy(true);
        // async/await: jawab aane tak ruk kar data me rakhte hain
        const data =
            // await auth.register( name, email, pas... ki value yahan se aati hai
            await auth.register(
                // argument: name
                name,
                // argument: email
                email,
                // argument: password
                password,
                // argument: phone
                phone,
                // argument: countryCode
                countryCode,
            // call ka end: auth.register(...) ke arguments yahan khatam
            );
        // setBusy: Busy state ki value badalte hain (screen dobara banti hai)
        setBusy(false);
        // setMessage: Message state ki value badalte hain (screen dobara banti hai)
        setMessage(
            // data (upar ke call / list ka hissa)
            data.message ||
                // value: "Unable to register."
                "Unable to register.",
        // call ka end: setMessage(...) ke arguments yahan khatam
        );
        // if: agar data.otpRequired to neeche ka kaam hota hai
        if (data.otpRequired) {
            // setStep: Step state ki value badalte hain (screen dobara banti hai)
            setStep("otp");
            // setOtp: Otp state ki value badalte hain (screen dobara banti hai)
            setOtp("");
        // if block ka end
        }
    // function ka end (yahan function band hota hai)
    }

    // Step 2: OTP daalo, tabhi login hoga
    async function verify(e) {
        // e.preventDefault ko call karte hain
        e.preventDefault();
        // setBusy: Busy state ki value badalte hain (screen dobara banti hai)
        setBusy(true);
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
            // useRouter: dusre page par bhejte hain
            router.push("/trips");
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

    // return: screen par ye UI (JSX) dikhate hain
    return (
        // <div> element: UI ka ek hissa, class "rk-auth"
        <div className="rk-auth">
            {/* <aside> element: UI ka ek hissa, class "rk-auth-visual" */}
            <aside
                // className: is element par CSS class lagate hain ("rk-auth-visual")
                className="rk-auth-visual"
                // style: seedha CSS style dete hain
                style={
                    // media (upar ke call / list ka hissa)
                    media.authImage
                        // ternary: shart sach ho to ye value / UI
                        ? {
                              // backgroundImage = "linear-gradient(rgba(15,32,22,.72),r...
                              backgroundImage:
                                  // value: "linear-gradient(rgba(15,32,22,.72),r...
                                  "linear-gradient(rgba(15,32,22,.72),rgba(15,32,22,.85)),url(" +
                                  // media (upar ke call / list ka hissa)
                                  media.authImage +
                                  // value: ")"
                                  ")",
                          // object ka end
                          }
                        // ternary: shart galat ho to ye value / UI
                        : undefined
                // JSX ke andar wale JS expression ka end
                }
            // tag ka end: <aside> ke props yahan khatam
            >
                {/* <AmbientScene> (self-closing) element: UI ka ek hissa */}
                <AmbientScene />
                {/* <div> element: UI ka ek hissa */}
                <div>
                    {/* <span> element: UI ka ek hissa, class "eyebrow" */}
                    <span className="eyebrow">
                        RK WORLD CIRCLE
                    {/* </span>: ye element yahan band hota hai */}
                    </span>
                    {/* <h2> element: UI ka ek hissa */}
                    <h2>
                        Join free.{" "}
                        {/* <em> element: UI ka ek hissa */}
                        <em>
                            Travel
                            better.
                        {/* </em>: ye element yahan band hota hai */}
                        </em>
                    {/* </h2>: ye element yahan band hota hai */}
                    </h2>
                    {/* <ul> element: UI ka ek hissa */}
                    <ul>
                        {/* .map: list ke har item ke liye ye UI banta hai */}
                        {perks.map(
                            // argument: (perk) => ( <li key={ perk } > <Check...
                            (perk) => (
                                // <li> element: UI ka ek hissa
                                <li
                                    // key: list ke har item ki alag pehchaan
                                    key={
                                        // perk (upar ke call / list ka hissa)
                                        perk
                                    // JSX ke andar wale JS expression ka end
                                    }
                                // tag ka end: <li> ke props yahan khatam
                                >
                                    {/* <Check> (self-closing) element: UI ka ek hissa */}
                                    <Check
                                        // props size = 15 dete hain
                                        size={
                                            // value: 15
                                            15
                                        // JSX ke andar wale JS expression ka end
                                        }
                                    // tag ka end: <Check> ke props yahan khatam
                                    />
                                    {/* JSX me value dikhate hain: perk */}
                                    {
                                        // perk (upar ke call / list ka hissa)
                                        perk
                                    // JSX ke andar wale JS expression ka end
                                    }
                                {/* </li>: ye element yahan band hota hai */}
                                </li>
                            // function ka end
                            ),
                        // call ka end: perks.map(...) ke arguments yahan khatam
                        )}
                    {/* </ul>: ye element yahan band hota hai */}
                    </ul>
                    {/* <NavLink> element: UI ka ek hissa, class "rk-auth-link" */}
                    <NavLink
                        // href: link ka address ("/membership")
                        href="/membership"
                        // className: is element par CSS class lagate hain ("rk-auth-link")
                        className="rk-auth-link"
                    // tag ka end: <NavLink> ke props yahan khatam
                    >
                        See all plans →
                    {/* </NavLink>: ye element yahan band hota hai */}
                    </NavLink>
                {/* </div>: ye element yahan band hota hai */}
                </div>
            {/* </aside>: ye element yahan band hota hai */}
            </aside>
            {/* ternary: step === "otp" ke hisaab se alag UI dikhta hai */}
            {step === "otp" ? (
                // <form> element: UI ka ek hissa, class "rk-auth-form"
                <form
                    // className: is element par CSS class lagate hain ("rk-auth-form")
                    className="rk-auth-form"
                    // prop onSubmit: ye event hone par ye function chalta hai
                    onSubmit={verify}
                // tag ka end: <form> ke props yahan khatam
                >
                    {/* <span> element: UI ka ek hissa, class "eyebrow" */}
                    <span className="eyebrow">
                        VERIFY YOUR
                        EMAIL
                    {/* </span>: ye element yahan band hota hai */}
                    </span>
                    {/* <h1> element: UI ka ek hissa */}
                    <h1>
                        Enter the{" "}
                        {/* <em> element: UI ka ek hissa */}
                        <em>code.</em>
                    {/* </h1>: ye element yahan band hota hai */}
                    </h1>
                    {/* <p> element: UI ka ek hissa, class "rk-otp-note" */}
                    <p className="rk-otp-note">
                        We sent a 6
                        digit code to{" "}
                        {/* <b> element: UI ka ek hissa */}
                        <b>{email}</b>
                    {/* </p>: ye element yahan band hota hai */}
                    </p>
                    {/* <label> element: UI ka ek hissa */}
                    <label>
                        Verification
                        code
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
                            // placeholder: input khali ho to ye text dikhta hai
                            placeholder="000000"
                            // props required = true dete hain
                            required
                            // prop onChange: ye event hone par ye function chalta hai
                            onChange={(
                                // parameter: e
                                e,
                            // function ka end
                            ) =>
                                // setOtp (upar ke call / list ka hissa)
                                setOtp(
                                    // e (upar ke call / list ka hissa)
                                    e.target.value
                                        // chain: pichle result par .split call karte hain
                                        .split(
                                            // argument: ""
                                            "",
                                        // call ka end: e.target.value.split(...) ke arguments yahan khatam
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
                                        // call ka end: e.target.value.split().filter(...) ke arguments yahan khatam
                                        )
                                        // chain: pichle result par .join call karte hain
                                        .join(
                                            // argument: ""
                                            "",
                                        // call ka end: e.target.value.split().filt...(...) ke arguments yahan khatam
                                        ),
                                // call ka end: setOtp(...) ke arguments yahan khatam
                                )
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
                            ? "Checking..."
                            // ternary: shart galat ho to ye value / UI
                            : "Verify and continue"}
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
                        Code nahi mila?{" "}
                        {/* <NavLink> element: UI ka ek hissa */}
                        <NavLink href="/login">
                            Sign in
                        {/* </NavLink>: ye element yahan band hota hai */}
                        </NavLink>{" "}
                        par jao, wahan
                        naya code mil
                        jayega.
                    {/* </p>: ye element yahan band hota hai */}
                    </p>
                {/* </form>: ye element yahan band hota hai */}
                </form>
            // JSX ke andar wale JS expression ka end
            ) : (
                // <form> element: UI ka ek hissa, class "rk-auth-form"
                <form
                    // className: is element par CSS class lagate hain ("rk-auth-form")
                    className="rk-auth-form"
                    // prop onSubmit: ye event hone par ye function chalta hai
                    onSubmit={submit}
                // tag ka end: <form> ke props yahan khatam
                >
                    {/* <span> element: UI ka ek hissa, class "eyebrow" */}
                    <span className="eyebrow">
                        START YOUR NEXT
                        CHAPTER
                    {/* </span>: ye element yahan band hota hai */}
                    </span>
                    {/* <h1> element: UI ka ek hissa */}
                    <h1>
                        Create your{" "}
                        {/* <em> element: UI ka ek hissa */}
                        <em>
                            account.
                        {/* </em>: ye element yahan band hota hai */}
                        </em>
                    {/* </h1>: ye element yahan band hota hai */}
                    </h1>
                    {/* <label> element: UI ka ek hissa */}
                    <label>
                        Full name
                        {/* <input> (self-closing) element: UI ka ek hissa */}
                        <input
                            // value: input ki value (name)
                            value={name}
                            // prop onChange: ye event hone par ye function chalta hai
                            onChange={(
                                // parameter: e
                                e,
                            // function ka end
                            ) =>
                                // setName (upar ke call / list ka hissa)
                                setName(
                                    // e (upar ke call / list ka hissa)
                                    e
                                        // chain: pichle result par .target call karte hain
                                        .target
                                        // chain: pichle result par .value call karte hain
                                        .value,
                                // call ka end: setName(...) ke arguments yahan khatam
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
                                // parameter: e
                                e,
                            // function ka end
                            ) =>
                                // setEmail (upar ke call / list ka hissa)
                                setEmail(
                                    // e (upar ke call / list ka hissa)
                                    e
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
                    {/* <PhoneField> (self-closing) element: UI ka ek hissa */}
                    <PhoneField
                        // props label = "Mobile number" dete hain
                        label="Mobile number"
                        // props phone = phone dete hain
                        phone={phone}
                        // props countryCode = countryCode dete hain
                        countryCode={
                            // countryCode (upar ke call / list ka hissa)
                            countryCode
                        // JSX ke andar wale JS expression ka end
                        }
                        // prop onPhone: ye event hone par ye function chalta hai
                        onPhone={
                            // setPhone (upar ke call / list ka hissa)
                            setPhone
                        // JSX ke andar wale JS expression ka end
                        }
                        // prop onCode: ye event hone par ye function chalta hai
                        onCode={
                            // setCountryCode (upar ke call / list ka hissa)
                            setCountryCode
                        // JSX ke andar wale JS expression ka end
                        }
                        // props required = true dete hain
                        required
                    // tag ka end: <PhoneField> ke props yahan khatam
                    />
                    {/* <label> element: UI ka ek hissa */}
                    <label>
                        Password
                        {/* <input> (self-closing) element: UI ka ek hissa */}
                        <input
                            // type: element ka type ("password")
                            type="password"
                            // value: input ki value (password)
                            value={
                                // password (upar ke call / list ka hissa)
                                password
                            // JSX ke andar wale JS expression ka end
                            }
                            // prop onChange: ye event hone par ye function chalta hai
                            onChange={(
                                // parameter: e
                                e,
                            // function ka end
                            ) =>
                                // setPassword (upar ke call / list ka hissa)
                                setPassword(
                                    // e (upar ke call / list ka hissa)
                                    e
                                        // chain: pichle result par .target call karte hain
                                        .target
                                        // chain: pichle result par .value call karte hain
                                        .value,
                                // call ka end: setPassword(...) ke arguments yahan khatam
                                )
                            // JSX ke andar wale JS expression ka end
                            }
                            // props minLength = "8" dete hain
                            minLength="8"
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
                            ? "Creating..."
                            // ternary: shart galat ho to ye value / UI
                            : "Create account"}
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
                        Already
                        registered?{" "}
                        {/* <NavLink> element: UI ka ek hissa */}
                        <NavLink href="/login">
                            Sign in
                        {/* </NavLink>: ye element yahan band hota hai */}
                        </NavLink>
                    {/* </p>: ye element yahan band hota hai */}
                    </p>
                {/* </form>: ye element yahan band hota hai */}
                </form>
            // ye bracket upar ke block / call ko band karta hai
            )}
        {/* </div>: ye element yahan band hota hai */}
        </div>
    // return ke UI / value ka end
    );
// function ka end (yahan function band hota hai)
}
