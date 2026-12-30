// File: frontend/app/account/page.js
// Kaam: /account page, AccountSettings component dikhata hai.
// Kahan call hota hai: Next.js apne aap (route /account).
// Export: default Page.
"use client";

import AccountSettings from "../../components/extras/AccountSettings";

export default function Page() {
    return <AccountSettings />;
}
