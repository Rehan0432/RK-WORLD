"use client";
// File: frontend/components/motion/Cursor.js
// Kaam: React component Cursor: screen ka ek hissa dikhata hai.
// Kahan call hoti hai: frontend/components/AppShell.js
// Export: export default Cursor.

// import: useEffect, useState ko package "react" se laate hain
import {
    // useEffect (upar ke call / list ka hissa)
    useEffect,
    // useState (upar ke call / list ka hissa)
    useState,
// ye bracket upar ke block / call ko band karta hai
} from "react";

// Kahan call hota hai: Cursor: dusri files me call hota hai -> frontend/components/AppShell.js; export hota hai aur frontend/components/AppShell.js me import / require hota hai
// Sone ka custom cursor: link par bada ho jaata hai (sirf mouse wale computer par)
export default function Cursor() {
    // useState: dot, setDot (state value aur use badalne wala function)
    const [dot, setDot] =
        // useState (upar ke call / list ka hissa)
        useState(null);

    // useEffect: component dikhne par (ya dependency badalne par) ye code chalta hai
    useEffect(() => {
        // fine naam ka variable banate hain: window.matchMedia( "(hover: hover) and (pointer...
        const fine = window.matchMedia(
            // argument: "(hover: hover) and (pointer: fine)"
            "(hover: hover) and (pointer: fine)",
        // call ka end: window.matchMedia(...) ke arguments yahan khatam
        ).matches;

        // if: agar !dot || !fine to neeche ka kaam hota hai
        if (!dot || !fine) {
            // return: undefined wapas bhejte hain
            return undefined;
        // if block ka end
        }

        // stop naam ka variable banate hain: false
        let stop = false;
        // remove naam ka variable banate hain: null
        let remove = null;

        // .then: promise ka jawab aane par ye kaam chalta hai
        import("gsap").then(
            // argument: (loaded) => { if (stop) { return; } c...
            (loaded) => {
                // if: agar stop to neeche ka kaam hota hai
                if (stop) {
                    // return: function yahin rok dete hain
                    return;
                // if block ka end
                }

                // gsap naam ka variable banate hain: loaded.gsap || loaded.default
                const gsap =
                    // loaded (upar ke call / list ka hissa)
                    loaded.gsap ||
                    // loaded (upar ke call / list ka hissa)
                    loaded.default;
                // moveX naam ka variable banate hain: gsap.quickTo( dot, "x", { duration: 0.35, ease:...
                const moveX =
                    // gsap (upar ke call / list ka hissa)
                    gsap.quickTo(
                        // argument: dot
                        dot,
                        // argument: "x"
                        "x",
                        // argument: { duration: 0.35, ease: "power3", }
                        {
                            // duration = 0.35
                            duration: 0.35,
                            // ease = "power3"
                            ease: "power3",
                        // object ka end
                        },
                    // call ka end: gsap.quickTo(...) ke arguments yahan khatam
                    );
                // moveY naam ka variable banate hain: gsap.quickTo( dot, "y", { duration: 0.35, ease:...
                const moveY =
                    // gsap (upar ke call / list ka hissa)
                    gsap.quickTo(
                        // argument: dot
                        dot,
                        // argument: "y"
                        "y",
                        // argument: { duration: 0.35, ease: "power3", }
                        {
                            // duration = 0.35
                            duration: 0.35,
                            // ease = "power3"
                            ease: "power3",
                        // object ka end
                        },
                    // call ka end: gsap.quickTo(...) ke arguments yahan khatam
                    );

                // Function onMove(event): ye kaam karta hai
                function onMove(event) {
                    // dot.style.opacity me nayi value rakhte hain
                    dot.style.opacity =
                        // value: "1"
                        "1";
                    // moveX ko call karte hain
                    moveX(
                        // event (upar ke call / list ka hissa)
                        event.clientX,
                    // call ka end: moveX(...) ke arguments yahan khatam
                    );
                    // moveY ko call karte hain
                    moveY(
                        // event (upar ke call / list ka hissa)
                        event.clientY,
                    // call ka end: moveY(...) ke arguments yahan khatam
                    );

                    // target naam ka variable banate hain: event.target
                    const target =
                        // event (upar ke call / list ka hissa)
                        event.target;
                    // hot naam ka variable banate hain: target && target.closest ? target.closest( "a, ...
                    const hot =
                        // target (upar ke call / list ka hissa)
                        target &&
                        // target (upar ke call / list ka hissa)
                        target.closest
                            // ternary: shart sach ho to ye value / UI
                            ? target.closest(
                                  // argument: "a, button, input, select, textarea, ...
                                  "a, button, input, select, textarea, label, summary",
                              // call ka end: target.closest(...) ke arguments yahan khatam
                              )
                            // ternary: shart galat ho to ye value / UI
                            : null;
                    // dot.classList.toggle ko call karte hain
                    dot.classList.toggle(
                        // argument: "big"
                        "big",
                        // Boolean (upar ke call / list ka hissa)
                        Boolean(hot),
                    // call ka end: dot.classList.toggle(...) ke arguments yahan khatam
                    );
                // function ka end (yahan function band hota hai)
                }

                // window.addEventListener ko call karte hain
                window.addEventListener(
                    // argument: "pointermove"
                    "pointermove",
                    // argument: onMove
                    onMove,
                // call ka end: window.addEventListener(...) ke arguments yahan khatam
                );
                // remove me nayi value rakhte hain
                remove = () =>
                    // window (upar ke call / list ka hissa)
                    window.removeEventListener(
                        // argument: "pointermove"
                        "pointermove",
                        // argument: onMove
                        onMove,
                    // call ka end: window.removeEventListener(...) ke arguments yahan khatam
                    );
            // function ka end (yahan function band hota hai)
            },
        // call ka end: .then(...) ke arguments yahan khatam
        );

        // return: () => { stop = true; if (remove) { remove(); } } wapas bhejte hain
        return () => {
            // stop me nayi value rakhte hain
            stop = true;

            // if: agar remove to neeche ka kaam hota hai
            if (remove) {
                // remove ko call karte hain
                remove();
            // if block ka end
            }
        // function ka end (yahan function band hota hai)
        };
    // function ka end (yahan function band hota hai)
    }, [dot]);

    // return: screen par ye UI (JSX) dikhate hain
    return (
        // <div> (self-closing) element: UI ka ek hissa, class "rk-cursor"
        <div
            // className: is element par CSS class lagate hain ("rk-cursor")
            className="rk-cursor"
            // ref: is element ko code me pakadne ke liye ref
            ref={setDot}
            // props aria-hidden = "true" dete hain
            aria-hidden="true"
        // tag ka end: <div> ke props yahan khatam
        />
    // return ke UI / value ka end
    );
// function ka end (yahan function band hota hai)
}
