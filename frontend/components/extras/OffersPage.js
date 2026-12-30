// File: frontend/components/extras/OffersPage.js
// Kaam: Admin ke banaye coupons / offers website par dikhata hai (code copy kar sakte ho).
// Kahan call hota hai: app/offers/page.js.
// Export: default OffersPage component.
"use client";

import { useEffect, useState } from "react";
import PageHeader from "../PageHeader";
import { api, money } from "../../lib/api";
import "./extras.css";

// offerText: coupon kya deta hai uska text.
export function offerText(o) {
    // Percent ya flat.
    let text = o.type === "percent" ? o.value + "% off" : money(o.value) + " off";
    // Max limit.
    if (o.type === "percent" && o.maxDiscount) {
        text += " (up to " + money(o.maxDiscount) + ")";
    }
    // Wapas.
    return text;
}

export default function OffersPage() {
    // Offers aur copy ka status.
    const [offers, setOffers] = useState(null);
    const [copied, setCopied] = useState("");

    // Offers load.
    useEffect(() => {
        api("/api/offers").then((r) => setOffers(r.ok ? r.data.offers : []));
    }, []);

    // copy: code clipboard me.
    function copy(code) {
        try {
            navigator.clipboard.writeText(code);
        } catch (error) {
            // clipboard na mile to chhod do.
        }
        setCopied(code);
        setTimeout(() => setCopied(""), 1800);
    }

    return (
        <div className="ex-wrap">
            <PageHeader eyebrow="OFFERS & COUPONS" title="Save on every journey" description="Booking ke waqt coupon code likho aur discount pao." />
            {offers === null && <p className="ex-muted">Loading...</p>}
            {offers && offers.length === 0 && <div className="ex-card"><p className="ex-muted">Abhi koi offer chalu nahi hai. Jaldi wapas aana!</p></div>}
            <div className="ex-grid">
                {(offers || []).map((o) => (
                    <div className="ex-offer" key={o.code}>
                        <h4>{o.title || offerText(o)}</h4>
                        <b className="code">{o.code}</b>
                        <div><b>{offerText(o)}</b></div>
                        {o.description && <p className="ex-muted" style={{ margin: "6px 0" }}>{o.description}</p>}
                        <small className="ex-muted">
                            {o.kinds && o.kinds.length ? "Valid on: " + o.kinds.join(", ") : "Valid on all bookings"}
                            {o.minAmount ? " · Min " + money(o.minAmount) : ""}
                            {o.expiresAt ? " · Till " + new Date(o.expiresAt).toLocaleDateString("en-IN") : ""}
                        </small>
                        <p style={{ marginTop: 10 }}><button className="ex-btn sm" onClick={() => copy(o.code)}>{copied === o.code ? "Copied!" : "Copy code"}</button></p>
                    </div>
                ))}
            </div>
        </div>
    );
}
