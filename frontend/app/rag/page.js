"use client";
// File: frontend/app/rag/page.js
// Kaam: Next.js page: browser me /rag URL kholne par ye page dikhta hai.
// Kahan call hoti hai: Next.js App Router isse /rag URL par khud load karta hai (koi file isse import nahi karti).
// Export: export default Page.

// import: RagWorkspace ko project ki file "../../components/RagWorkspace" se laate hain
import RagWorkspace from "../../components/RagWorkspace";
// Kahan call hota hai: Page: sirf isi file ke andar call hota hai; export hota hai
// export default: dusri files isse import kar sakti hain
export default function Page() {
    // return: screen par ye UI (JSX) dikhate hain
    return <RagWorkspace />;
// function ka end (yahan function band hota hai)
}
