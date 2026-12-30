// File: frontend/components/extras/CheckoutExtras.js
// Kaam: Checkout me (1) seat chunne ka naksha (flight/bus/train) aur (2) coupon code box, admin ke offers ke saath.
// Kahan call hota hai: components/BookingCheckout.js ke "Traveller details" step me.
// Export: default CheckoutExtras component.
"use client";

import { useEffect, useState } from "react";
import { api } from "../../lib/api";
import "./extras.css";

// Seat ki list (har service ka nakasha).
function seatsFor(kind, tab) {
    // Flight: 6-33 rows, A-F.
    if (kind === "flight") {
        const out = [];
        for (let r = 6; r <= 33; r++) {
            ["A", "B", "C", "D", "E", "F"].forEach((l) => out.push(r + l));
        }
        return { list: out, columns: 6, gapAfter: 3 };
    }
    // Bus: L ya U deck, 1-18.
    if (kind === "bus") {
        const out = [];
        for (let n = 1; n <= 18; n++) {
            out.push(tab + n);
        }
        return { list: out, columns: 6, gapAfter: 0 };
    }
    // Train: coach tab, 1-72.
    const out = [];
    for (let n = 1; n <= 72; n++) {
        out.push(tab + "/" + n);
    }
    return { list: out, columns: 8, gapAfter: 0 };
}

export default function CheckoutExtras({ kind, form, count, picks, setPicks, coupon, setCoupon }) {
    // Seat chunna sirf in services me hota hai.
    const canPick = kind === "flight" || kind === "bus" || kind === "train";
    // Bhari hui seats, tab (deck / coach), offers aur coupon ka message.
    const [taken, setTaken] = useState([]);
    const [tab, setTab] = useState(kind === "bus" ? "L" : "B1");
    const [offers, setOffers] = useState([]);
    const [note, setNote] = useState(null);

    // Bhari hui seats lao.
    useEffect(() => {
        if (!canPick) {
            return;
        }
        const q = "?service=" + kind + "&from=" + encodeURIComponent(form.from || "") + "&to=" + encodeURIComponent(form.to || "") + "&date=" + encodeURIComponent(form.date || "");
        api("/api/bookings/seats" + q).then((r) => setTaken(r.data.taken || []));
    }, [kind, form.from, form.to, form.date]);

    // Offers lao (website wale coupons).
    useEffect(() => {
        api("/api/offers").then((r) => {
            // Is service par chalne wale hi.
            const map = kind === "rental" ? "car" : kind;
            setOffers((r.data.offers || []).filter((o) => !o.kinds || o.kinds.length === 0 || o.kinds.includes(map)));
        });
    }, [kind]);

    // toggle: seat chuno ya hatao.
    function toggle(seat) {
        // Pehle se chuni hai to hatao.
        if (picks.includes(seat)) {
            setPicks(picks.filter((s) => s !== seat));
            return;
        }
        // Jitne log utni hi seat.
        if (picks.length >= count) {
            setNote({ text: "Sirf " + count + " seat chun sakte ho. Pehle koi seat hatao.", ok: false });
            return;
        }
        setNote(null);
        setPicks([...picks, seat]);
    }

    // applyCheck: coupon sahi hai ya nahi (amount ke bina eligibility).
    async function applyCheck(code) {
        const text = (code || coupon).trim();
        if (!text) {
            return;
        }
        const result = await api("/api/offers/check", "POST", { code: text, service: kind, amount: 0 });
        setCoupon(text.toUpperCase());
        setNote({ text: result.ok ? "Coupon " + text.toUpperCase() + " lag jayega, discount payment se pehle total me dikhega." : result.data.message, ok: result.ok });
    }

    // Seat ka nakasha.
    const layout = canPick ? seatsFor(kind, tab) : null;

    return (
        <div>
            {canPick && (
                <div className="st-wrap">
                    <div className="bk-muted" style={{ marginBottom: 6 }}>Seat chuno ({picks.length}/{count}) - optional. Na chuno to hum seat de denge.</div>
                    {kind === "bus" && <div className="st-tabs">{["L", "U"].map((t) => <button type="button" key={t} className={tab === t ? "on" : ""} onClick={() => setTab(t)}>{t === "L" ? "Lower deck" : "Upper deck"}</button>)}</div>}
                    {kind === "train" && <div className="st-tabs">{["B1", "B2", "B3", "A1"].map((t) => <button type="button" key={t} className={tab === t ? "on" : ""} onClick={() => setTab(t)}>{t}</button>)}</div>}
                    <div className="st-legend"><span><i style={{ background: "#fff" }} />Free</span><span><i style={{ background: "#e6e1d3" }} />Taken</span><span><i style={{ background: "#17301f" }} />Yours</span></div>
                    <div className="st-grid" data-lenis-prevent style={{ gridTemplateColumns: "repeat(" + layout.columns + ", 1fr)" }}>
                        {layout.list.map((seat) => {
                            const isTaken = taken.includes(seat);
                            const mine = picks.includes(seat);
                            return <button type="button" key={seat} className={"st-seat" + (isTaken ? " taken" : "") + (mine ? " mine" : "")} disabled={isTaken} onClick={() => toggle(seat)}>{seat}</button>;
                        })}
                    </div>
                    {picks.length > 0 && <div className="bk-muted" style={{ marginTop: 6 }}>Chuni hui: <b>{picks.join(", ")}</b></div>}
                </div>
            )}
            <div className="st-wrap">
                <div className="bk-muted">Coupon code (optional)</div>
                <div className="cp-row">
                    <input value={coupon} maxLength={30} placeholder="SAVE10" onChange={(e) => setCoupon(e.target.value.toUpperCase())} />
                    <button type="button" className="ex-btn sm" onClick={() => applyCheck()}>Check</button>
                </div>
                {offers.length > 0 && <div className="cp-chips">{offers.slice(0, 6).map((o) => <span key={o.code} className="cp-chip" title={o.description} onClick={() => applyCheck(o.code)}>{o.code}{o.type === "percent" ? " - " + o.value + "% off" : " - Rs " + o.value + " off"}</span>)}</div>}
                {note && <div className={"ex-msg" + (note.ok ? "" : " err")} style={{ marginTop: 6 }}>{note.text}</div>}
            </div>
        </div>
    );
}
