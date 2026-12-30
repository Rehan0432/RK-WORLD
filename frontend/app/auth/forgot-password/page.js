"use client";
// File: frontend/app/auth/forgot-password/page.js
// Kaam: Next.js page: browser me /auth/forgot-password URL kholne par ye page dikhta hai.
// Kahan call hoti hai: Next.js App Router isse /auth/forgot-password URL par khud load karta hai (koi file isse import nahi karti).
// Export: export default Page.

// import: ForgotPassword ko project ki file "../../../components/ForgotPassword" se laate hain
import ForgotPassword from "../../../components/ForgotPassword";

// Kahan call hota hai: Page: sirf isi file ke andar call hota hai; export hota hai
// export default: dusri files isse import kar sakti hain
export default function Page() {
    // return: screen par ye UI (JSX) dikhate hain
    return <ForgotPassword />;
// function ka end (yahan function band hota hai)
}
