// File: frontend/components/extras/NeedLogin.js
// Kaam: Login ke bina khule page par "pehle sign in karo" message dikhata hai.
// Kahan call hota hai: extras ke saare pages (Support, Account, Packing, Alerts, Safety, Notifications).
// Export: default NeedLogin component.
"use client";

// Link.
import Link from "next/link";

export default function NeedLogin({ what }) {
    return (
        <div className="ex-card">
            <p className="ex-muted">{what || "Ye page"} dekhne ke liye pehle <Link href="/login">sign in</Link> karo.</p>
        </div>
    );
}
