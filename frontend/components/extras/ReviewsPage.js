// File: frontend/components/extras/ReviewsPage.js
// Kaam: Sabke reviews aur average rating dikhata hai; login user apni completed booking par review likh sakta hai.
// Kahan call hota hai: app/reviews/page.js.
// Export: default ReviewsPage component (aur Stars helper bhi).
"use client";

import { useEffect, useState } from "react";
import PageHeader from "../PageHeader";
import { useAuth } from "../../context/AuthContext";
import { api, when } from "../../lib/api";
import "./extras.css";

// Stars: rating ko sitaron me dikhata hai.
export function Stars({ value }) {
    return <span className="ex-stars">{"★".repeat(value) + "☆".repeat(5 - value)}</span>;
}

export default function ReviewsPage() {
    // Login user.
    const auth = useAuth();
    const user = auth && auth.user;
    // Public reviews, meri bookings jinko review dena baaki hai, form.
    const [data, setData] = useState({ average: 0, count: 0, items: [] });
    const [todo, setTodo] = useState([]);
    const [form, setForm] = useState({ bookingId: "", rating: 5, text: "" });
    const [msg, setMsg] = useState({ text: "", ok: true });

    // load: reviews aur pending bookings.
    async function load() {
        const result = await api("/api/public/reviews");
        if (result.ok) {
            setData(result.data);
        }
        if (user) {
            const mine = await api("/api/bookings/mine");
            if (mine.ok) {
                const list = (mine.data.bookings || []).filter((b) => b.status === "confirmed" && !b.reviewed);
                setTodo(list);
                if (list.length && !form.bookingId) {
                    setForm((f) => ({ ...f, bookingId: list[0].id }));
                }
            }
        }
    }

    useEffect(() => {
        load();
    }, [user]);

    // submit: review bhejna.
    async function submit(event) {
        event.preventDefault();
        const result = await api("/api/reviews", "POST", form);
        setMsg({ text: result.data.message || "Ho gaya.", ok: result.ok });
        if (result.ok) {
            setForm({ bookingId: "", rating: 5, text: "" });
            load();
        }
    }

    return (
        <div className="ex-wrap">
            <PageHeader eyebrow="REVIEWS & RATINGS" title="Traveller reviews" description="Sirf wahi log review de sakte hain jinki booking confirm ho chuki hai." />
            <div className="ex-card" style={{ textAlign: "center" }}>
                <div style={{ fontSize: 44, fontFamily: "Georgia, serif", color: "#17301f" }}>{data.count ? data.average.toFixed(1) : "-"}</div>
                <Stars value={Math.round(data.average)} />
                <p className="ex-muted">{data.count} review{data.count === 1 ? "" : "s"}</p>
            </div>
            {user && todo.length > 0 && (
                <form className="ex-card" onSubmit={submit}>
                    <h3>Write a review</h3>
                    {msg.text && <div className={"ex-msg" + (msg.ok ? "" : " err")}>{msg.text}</div>}
                    <div className="ex-field"><label>Booking</label>
                        <select value={form.bookingId} onChange={(e) => setForm({ ...form, bookingId: e.target.value })}>
                            {todo.map((b) => <option key={b.id} value={b.id}>{b.kind}: {b.route} ({b.travelDate})</option>)}
                        </select></div>
                    <div className="ex-star-pick" style={{ margin: "10px 0" }}>
                        {[1, 2, 3, 4, 5].map((n) => <button type="button" key={n} className={n <= form.rating ? "on" : ""} onClick={() => setForm({ ...form, rating: n })}>★</button>)}
                    </div>
                    <div className="ex-field"><label>Your experience</label><textarea maxLength={600} value={form.text} onChange={(e) => setForm({ ...form, text: e.target.value })} /></div>
                    <p style={{ marginTop: 12 }}><button className="ex-btn" type="submit">Submit review</button></p>
                </form>
            )}
            {user && todo.length === 0 && <p className="ex-muted" style={{ marginBottom: 16 }}>Review dene ke liye koi confirmed booking baaki nahi hai.</p>}
            <div className="ex-grid">
                {data.items.map((r) => (
                    <div className="ex-card" key={r.id}>
                        <Stars value={r.rating} />
                        <p style={{ margin: "8px 0", lineHeight: 1.7 }}>{r.text || "(No written comment)"}</p>
                        <small className="ex-muted"><b>{r.name}</b> · {r.kind}: {r.place} · {when(r.createdAt)}</small>
                    </div>
                ))}
            </div>
            {data.items.length === 0 && <p className="ex-muted">Abhi koi review nahi hai. Pehla review aap likho!</p>}
        </div>
    );
}
