"use client";
// File: frontend/app/booking-confirmation/page.js
// Kaam: Next.js page: browser me /booking-confirmation URL kholne par ye page dikhta hai.
// Kahan call hoti hai: Next.js App Router isse /booking-confirmation URL par khud load karta hai (koi file isse import nahi karti).
// Export: export default Page.

// import: FeaturePage ko project ki file "../../components/FeaturePage" se laate hain
import FeaturePage from "../../components/FeaturePage";
// Kahan call hota hai: Page: sirf isi file ke andar call hota hai; export hota hai
// export default: dusri files isse import kar sakti hain
export default function Page() {
    // return: screen par ye UI (JSX) dikhate hain
    return (
        // <FeaturePage> (self-closing) element: UI ka ek hissa
        <FeaturePage slug="booking-confirmation" />
    // return ke UI / value ka end
    );
// function ka end (yahan function band hota hai)
}
