"use client";
// File: frontend/app/food/page.js
// Kaam: Next.js page: browser me /food URL kholne par ye page dikhta hai.
// Kahan call hoti hai: Next.js App Router isse /food URL par khud load karta hai (koi file isse import nahi karti).
// Export: export default Page.

// import: FeaturePage ko project ki file "../../components/FeaturePage" se laate hain
import FeaturePage from "../../components/FeaturePage";
// Kahan call hota hai: Page: sirf isi file ke andar call hota hai; export hota hai
// export default: dusri files isse import kar sakti hain
export default function Page() {
    // return: screen par ye UI (JSX) dikhate hain
    return <FeaturePage slug="food" />;
// function ka end (yahan function band hota hai)
}
