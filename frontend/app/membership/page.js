"use client";
// File: frontend/app/membership/page.js
// Kaam: Next.js page: browser me /membership URL kholne par ye page dikhta hai.
// Kahan call hoti hai: Next.js App Router isse /membership URL par khud load karta hai (koi file isse import nahi karti).
// Export: export default Page.

// import: MembershipPage ko project ki file "../../components/MembershipPage" se laate hain
import MembershipPage from "../../components/MembershipPage";
// Kahan call hota hai: Page: sirf isi file ke andar call hota hai; export hota hai
// export default: dusri files isse import kar sakti hain
export default function Page() {
    // return: screen par ye UI (JSX) dikhate hain
    return <MembershipPage />;
// function ka end (yahan function band hota hai)
}
