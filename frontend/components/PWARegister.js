"use client";
// File: frontend/components/PWARegister.js
// Kaam: React component PWARegister: screen ka ek hissa dikhata hai.
// Kahan call hoti hai: frontend/app/layout.js
// Export: export default PWARegister.


// import: useEffect ko package "react" se laate hain
import { useEffect } from "react";

// Kahan call hota hai: PWARegister: dusri files me call hota hai -> frontend/app/layout.js; export hota hai aur frontend/app/layout.js me import / require hota hai
// export default: dusri files isse import kar sakti hain
export default function PWARegister() {
    // useEffect: component dikhne par (ya dependency badalne par) ye code chalta hai
    useEffect(() => {
        // if: agar typeof window !== "undefined" && "serviceWorker" in navigator to neeche ka kaam hota hai
        if (
            // typeof window !==
            typeof window !==
                // value: "undefined"
                "undefined" &&
            // value: "serviceWorker"
            "serviceWorker" in navigator
        // if ka end
        ) {
            // .then: promise ka jawab aane par ye kaam chalta hai
            navigator.serviceWorker
                // chain: pichle result par .register call karte hain
                .register("/sw.js")
                // .catch: promise ka jawab aane par ye kaam chalta hai
                .catch((error) => {
                    // console: terminal / browser console me likhte hain
                    console.error(
                        // argument: "Service worker registration failed:"
                        "Service worker registration failed:",
                        // argument: error
                        error,
                    // call ka end: console.error(...) ke arguments yahan khatam
                    );
                // function ka end (yahan function band hota hai)
                });
        // if block ka end
        }
    // function ka end (yahan function band hota hai)
    }, []);

    // return: null wapas bhejte hain
    return null;
// function ka end (yahan function band hota hai)
}
