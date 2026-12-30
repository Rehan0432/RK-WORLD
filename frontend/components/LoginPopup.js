"use client";
// File: frontend/components/LoginPopup.js
// Kaam: React component LoginPopup: screen ka ek hissa dikhata hai.
// Kahan call hoti hai: frontend/components/AppShell.js
// Export: export default LoginPopup.

// import: useState ko package "react" se laate hain
import { useState } from "react";
// import: usePathname, useRouter ko package "next/navigation" se laate hain
import {
    // usePathname (upar ke call / list ka hissa)
    usePathname,
    // useRouter (upar ke call / list ka hissa)
    useRouter,
// ye bracket upar ke block / call ko band karta hai
} from "next/navigation";
// import: X ko package "lucide-react" se laate hain
import { X } from "lucide-react";
// import: SignInFlow ko project ki file "./SignInFlow" se laate hain
import SignInFlow from "./SignInFlow";
// import: useAuth ko project ki file "../context/AuthContext" se laate hain
import { useAuth } from "../context/AuthContext";
// import: useMedia ko project ki file "../context/MediaContext" se laate hain
import { useMedia } from "../context/MediaContext";

// In pages par popup nahi aayega
const hiddenPaths = [
    // list ka item: "/login"
    "/login",
    // list ka item: "/register"
    "/register",
    // list ka item: "/forgot-password"
    "/forgot-password",
    // list ka item: "/auth/forgot-password"
    "/auth/forgot-password",
// list (array) ka end
];

// Kahan call hota hai: LoginPopup: dusri files me call hota hai -> frontend/components/AppShell.js; export hota hai aur frontend/components/AppShell.js me import / require hota hai
// Website khulne ke 10 second baad login popup.
// 10 second ka intezaar CSS (animation-delay) karta hai, isliye timer ki zaroorat nahi.
export default function LoginPopup() {
    // useMedia: custom hook se data/function milta hai
    const media = useMedia();
    // useAuth: custom hook se data/function milta hai
    const auth = useAuth();
    // useRouter: page badalne (navigate) ke liye router
    const router = useRouter();
    // usePathname: custom hook se data/function milta hai
    const path = usePathname();
    // useState: closed, setClosed (state value aur use badalne wala function)
    const [closed, setClosed] =
        // useState (upar ke call / list ka hissa)
        useState(false);

    // hidden naam ka variable banate hain: hiddenPaths.includes(path)
    const hidden =
        // hiddenPaths (upar ke call / list ka hissa)
        hiddenPaths.includes(path);

    // if: agar closed || hidden || !auth.ready || auth.user to neeche ka kaam hota hai
    if (
        // closed (upar ke call / list ka hissa)
        closed ||
        // hidden (upar ke call / list ka hissa)
        hidden ||
        // !auth.ready ||
        !auth.ready ||
        // auth (upar ke call / list ka hissa)
        auth.user
    // if ka end
    ) {
        // return: null wapas bhejte hain
        return null;
    // if block ka end
    }

    // Function closePopup(): ye kaam karta hai
    function closePopup() {
        // setClosed: Closed state ki value badalte hain (screen dobara banti hai)
        setClosed(true);
    // function ka end (yahan function band hota hai)
    }

    // return: screen par ye UI (JSX) dikhate hain
    return (
        // <div> element: UI ka ek hissa, class "rk-popup-back"
        <div
            // className: is element par CSS class lagate hain ("rk-popup-back")
            className="rk-popup-back"
            // prop onClick: ye event hone par ye function chalta hai
            onClick={closePopup}
        // tag ka end: <div> ke props yahan khatam
        >
            {/* <div> element: UI ka ek hissa, class "rk-popup" */}
            <div
                // className: is element par CSS class lagate hain ("rk-popup")
                className="rk-popup"
                // props role = "dialog" dete hain
                role="dialog"
                // props aria-modal = "true" dete hain
                aria-modal="true"
                // props aria-label = "Sign in to RK World" dete hain
                aria-label="Sign in to RK World"
                // prop onClick: ye event hone par ye function chalta hai
                onClick={(event) =>
                    // event (upar ke call / list ka hissa)
                    event.stopPropagation()
                // JSX ke andar wale JS expression ka end
                }
            // tag ka end: <div> ke props yahan khatam
            >
                {/* <button> element: UI ka ek hissa, class "rk-popup-close" */}
                <button
                    // className: is element par CSS class lagate hain ("rk-popup-close")
                    className="rk-popup-close"
                    // prop onClick: ye event hone par ye function chalta hai
                    onClick={closePopup}
                    // props aria-label = "Close" dete hain
                    aria-label="Close"
                // tag ka end: <button> ke props yahan khatam
                >
                    {/* <X> (self-closing) element: UI ka ek hissa */}
                    <X size={18} />
                {/* </button>: ye element yahan band hota hai */}
                </button>

                {/* <div> element: UI ka ek hissa, class "rk-popup-side" */}
                <div className="rk-popup-side">
                    {/* <img> (self-closing) element: UI ka ek hissa */}
                    <img
                        // src: image / video ka path (media.logo)
                        src={media.logo}
                        // alt: image ka naam (screen reader ke liye)
                        alt="RK World"
                    // tag ka end: <img> ke props yahan khatam
                    />
                    {/* <span> element: UI ka ek hissa, class "eyebrow" */}
                    <span className="eyebrow">
                        RK WORLD CIRCLE
                    {/* </span>: ye element yahan band hota hai */}
                    </span>
                    {/* <h2> element: UI ka ek hissa */}
                    <h2>
                        Journeys,{" "}
                        {/* <em> element: UI ka ek hissa */}
                        <em>
                            remembered.
                        {/* </em>: ye element yahan band hota hai */}
                        </em>
                    {/* </h2>: ye element yahan band hota hai */}
                    </h2>
                    {/* <p> element: UI ka ek hissa */}
                    <p>
                        Sign in to save
                        trips, track
                        bookings and
                        unlock member
                        benefits.
                    {/* </p>: ye element yahan band hota hai */}
                    </p>
                {/* </div>: ye element yahan band hota hai */}
                </div>

                {/* <SignInFlow> element: UI ka ek hissa, class "rk-popup-form" */}
                <SignInFlow
                    // className: is element par CSS class lagate hain ("rk-popup-form")
                    className="rk-popup-form"
                    // prop onDone: ye event hone par ye function chalta hai
                    onDone={() => {
                        // closePopup ko call karte hain
                        closePopup();
                        // router.refresh ko call karte hain
                        router.refresh();
                    // function ka end (yahan function band hota hai)
                    }}
                    // prop onNavigate: ye event hone par ye function chalta hai
                    onNavigate={
                        // closePopup (upar ke call / list ka hissa)
                        closePopup
                    // JSX ke andar wale JS expression ka end
                    }
                // tag ka end: <SignInFlow> ke props yahan khatam
                >
                    {/* <h3> element: UI ka ek hissa */}
                    <h3>
                        Welcome back
                    {/* </h3>: ye element yahan band hota hai */}
                    </h3>
                {/* </SignInFlow>: ye element yahan band hota hai */}
                </SignInFlow>
            {/* </div>: ye element yahan band hota hai */}
            </div>
        {/* </div>: ye element yahan band hota hai */}
        </div>
    // return ke UI / value ka end
    );
// function ka end (yahan function band hota hai)
}
