"use client";
// File: frontend/app/admin/page.js
// Kaam: Next.js page: browser me /admin URL kholne par ye page dikhta hai.
// Kahan call hoti hai: Next.js App Router isse /admin URL par khud load karta hai (koi file isse import nahi karti).
// Export: export default AdminRedirect.

// import: useEffect ko package "react" se laate hain
import { useEffect } from "react";

const ADMIN_URL = process.env.NEXT_PUBLIC_ADMIN_URL || "http://localhost:3001";

// Kahan call hota hai: AdminRedirect: sirf isi file ke andar call hota hai; export hota hai
// export default: dusri files isse import kar sakti hain
export default function AdminRedirect() {
    // useEffect: component dikhne par (ya dependency badalne par) ye code chalta hai
    useEffect(() => {
        // window.location.href me nayi value rakhte hain
        window.location.href = ADMIN_URL;
    // function ka end (yahan function band hota hai)
    }, []);
    // return: screen par ye UI (JSX) dikhate hain
    return (
        // <div> element: UI ka ek hissa, class "content-wrap"
        <div className="content-wrap">
            {/* <h1> element: UI ka ek hissa */}
            <h1>
                Opening the separate
                admin console…
            {/* </h1>: ye element yahan band hota hai */}
            </h1>
            {/* <p> element: UI ka ek hissa */}
            <p>
                If it does not open, use the link below to open the admin console.
            {/* </p>: ye element yahan band hota hai */}
            </p>
            {/* <a> element: UI ka ek hissa */}
            <a href={ADMIN_URL}>
                Open admin console ↗
            {/* </a>: ye element yahan band hota hai */}
            </a>
        {/* </div>: ye element yahan band hota hai */}
        </div>
    // return ke UI / value ka end
    );
// function ka end (yahan function band hota hai)
}
