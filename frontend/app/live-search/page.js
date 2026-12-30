"use client";
// File: frontend/app/live-search/page.js
// Kaam: Next.js page: browser me /live-search URL kholne par ye page dikhta hai.
// Kahan call hoti hai: Next.js App Router isse /live-search URL par khud load karta hai (koi file isse import nahi karti).
// Export: export default Page.

// import: Suspense ko package "react" se laate hain
import { Suspense } from "react";
// import: LiveSearch ko project ki file "../../components/vx/LiveSearch" se laate hain
import LiveSearch from "../../components/vx/LiveSearch";

// Kahan call hota hai: Page: sirf isi file ke andar call hota hai; export hota hai
// export default: dusri files isse import kar sakti hain
export default function Page() {
    // return: screen par ye UI (JSX) dikhate hain
    return (
        // <Suspense> element: UI ka ek hissa
        <Suspense
            // props fallback = <div style={{ padding: "80px 24px", t... dete hain
            fallback={
                // <div> element: UI ka ek hissa
                <div
                    // style: seedha CSS style dete hain
                    style={{
                        // padding = "80px 24px"
                        padding:
                            // value: "80px 24px"
                            "80px 24px",
                        // textAlign = "center"
                        textAlign:
                            // value: "center"
                            "center",
                    // object ka end
                    }}
                // tag ka end: <div> ke props yahan khatam
                >
                    Loading…
                {/* </div>: ye element yahan band hota hai */}
                </div>
            // JSX ke andar wale JS expression ka end
            }
        // tag ka end: <Suspense> ke props yahan khatam
        >
            {/* <LiveSearch> (self-closing) element: UI ka ek hissa */}
            <LiveSearch />
        {/* </Suspense>: ye element yahan band hota hai */}
        </Suspense>
    // return ke UI / value ka end
    );
// function ka end (yahan function band hota hai)
}
