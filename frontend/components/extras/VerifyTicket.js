// File: frontend/components/extras/VerifyTicket.js
// Kaam: Ticket ke QR code ko scan karne par khulne wala page: ticket sahi hai ya nahi batata (login zaruri nahi).
// Kahan call hota hai: app/verify/[pnr]/page.js.
// Export: default VerifyTicket component.
"use client";

import { useEffect, useState } from "react";
import { api } from "../../lib/api";
import "./extras.css";

export default function VerifyTicket({ pnr }) {
    // Result.
    const [data, setData] = useState(null);

    // Backend se check.
    useEffect(() => {
        api("/api/bookings/verify/" + encodeURIComponent(pnr)).then((r) => setData(r.data));
    }, [pnr]);

    // Loading.
    if (!data) {
        return <div className="vf-box"><p className="ex-muted">Checking ticket...</p></div>;
    }

    // Ticket nahi mila.
    if (data.valid === false && !data.status) {
        return <div className="vf-box bad"><div className="vf-tick" style={{ color: "#c0392b" }}>✕</div><h2>Ticket not found</h2><p className="ex-muted">{data.message || "Ye PNR humare records me nahi hai."}</p></div>;
    }

    return (
        <div className={"vf-box " + (data.valid ? "good" : "bad")}>
            <div className="vf-tick" style={{ color: data.valid ? "#2e7d32" : "#c0392b" }}>{data.valid ? "✓" : "✕"}</div>
            <h2 style={{ fontFamily: "Georgia, serif", color: "#17301f" }}>{data.valid ? "Valid ticket" : "Ticket " + data.status}</h2>
            <p><b>{data.kind}</b>: {data.route}</p>
            <p className="ex-muted">Travel date: {data.travelDate}</p>
            <p className="ex-muted">PNR {data.pnr} · {data.ticketNo}</p>
            <p>{(data.passengers || []).join(", ")}</p>
            {data.seats && data.seats.length > 0 && <p className="ex-muted">Seats: {data.seats.join(", ")}</p>}
            {!data.valid && <p className="ex-msg err">Ye ticket ab valid nahi hai (cancel ho chuka hai).</p>}
        </div>
    );
}
