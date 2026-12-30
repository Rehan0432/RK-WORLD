// File: frontend/components/extras/SupportCenter.js
// Kaam: Support tickets: naya ticket banana, admin ke saath replies (chat jaisa).
// Kahan call hota hai: app/support/page.js.
// Export: default SupportCenter component.
"use client";

import { useEffect, useState } from "react";
import PageHeader from "../PageHeader";
import NeedLogin from "./NeedLogin";
import { useAuth } from "../../context/AuthContext";
import { api, when } from "../../lib/api";
import "./extras.css";

export default function SupportCenter() {
    // Login user.
    const auth = useAuth();
    const user = auth && auth.user;
    // Tickets, chuna hua ticket, form aur message.
    const [tickets, setTickets] = useState([]);
    const [current, setCurrent] = useState(null);
    const [form, setForm] = useState({ subject: "", category: "booking", bookingRef: "", message: "" });
    const [reply, setReply] = useState("");
    const [msg, setMsg] = useState({ text: "", ok: true });

    // load: tickets ki list.
    async function load() {
        const result = await api("/api/support/tickets");
        if (result.ok) {
            setTickets(result.data.items || []);
        }
    }

    // open: ek ticket ki baatcheet.
    async function open(id) {
        const result = await api("/api/support/tickets/" + id);
        if (result.ok) {
            setCurrent(result.data.ticket);
        }
    }

    // User milte hi load.
    useEffect(() => {
        if (user) {
            load();
        }
    }, [user]);

    // create: naya ticket.
    async function create(event) {
        event.preventDefault();
        const result = await api("/api/support/tickets", "POST", form);
        setMsg({ text: result.data.message || "Ho gaya.", ok: result.ok });
        if (result.ok) {
            setForm({ subject: "", category: "booking", bookingRef: "", message: "" });
            load();
            setCurrent(result.data.ticket);
        }
    }

    // send: reply bhejna.
    async function send(event) {
        event.preventDefault();
        if (!reply.trim()) {
            return;
        }
        const result = await api("/api/support/tickets/" + current._id + "/reply", "POST", { message: reply });
        if (result.ok) {
            setCurrent(result.data.ticket);
            setReply("");
            load();
        } else {
            setMsg({ text: result.data.message, ok: false });
        }
    }

    return (
        <div className="ex-wrap">
            <PageHeader eyebrow="CUSTOMER SUPPORT" title="Travel support centre" description="Ticket banao, hamari team se baat karo. Jawab yahan, email aur bell notification me milega." />
            {!user && <NeedLogin what="Support" />}
            {user && (
                <div className="ex-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", alignItems: "start" }}>
                    <div>
                        <form className="ex-card" onSubmit={create}>
                            <h3>New ticket</h3>
                            {msg.text && <div className={"ex-msg" + (msg.ok ? "" : " err")}>{msg.text}</div>}
                            <div className="ex-field"><label>Subject</label><input required maxLength={120} value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} /></div>
                            <div className="ex-row" style={{ marginTop: 12 }}>
                                <div className="ex-field"><label>Category</label>
                                    <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                                        <option value="booking">Booking</option><option value="payment">Payment</option><option value="refund">Refund</option><option value="account">Account</option><option value="other">Other</option>
                                    </select></div>
                                <div className="ex-field"><label>PNR (optional)</label><input maxLength={20} value={form.bookingRef} onChange={(e) => setForm({ ...form, bookingRef: e.target.value })} /></div>
                            </div>
                            <div className="ex-field"><label>Message</label><textarea required maxLength={3000} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} /></div>
                            <p style={{ marginTop: 14 }}><button className="ex-btn" type="submit">Send ticket</button></p>
                        </form>
                        <div className="ex-card">
                            <h3>My tickets</h3>
                            {tickets.length === 0 && <p className="ex-muted">Abhi koi ticket nahi hai.</p>}
                            <ul className="ex-list">
                                {tickets.map((t) => (
                                    <li key={t._id} style={{ cursor: "pointer" }} onClick={() => open(t._id)}>
                                        <b>{t.subject}</b> <span className={"ex-pill " + t.status}>{t.status}</span>
                                        <div className="ex-muted">{t.ref} · {when(t.updatedAt)}</div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                    <div className="ex-card">
                        {!current && <p className="ex-muted">Baatcheet dekhne ke liye left se ticket chuno.</p>}
                        {current && (
                            <>
                                <h3>{current.subject}</h3>
                                <p className="ex-sub">{current.ref} · <span className={"ex-pill " + current.status}>{current.status}</span></p>
                                <div className="ex-chat">
                                    {current.messages.map((m, i) => (
                                        <div key={i} className={"ex-bubble" + (m.from === "user" ? " me" : "")}>
                                            {m.text}
                                            <small>{m.from === "admin" ? (m.name || "RK World Support") : "You"} · {when(m.at)}</small>
                                        </div>
                                    ))}
                                </div>
                                {current.status !== "closed" ? (
                                    <form onSubmit={send}>
                                        <div className="ex-field"><label>Your reply</label><textarea value={reply} maxLength={3000} onChange={(e) => setReply(e.target.value)} /></div>
                                        <p style={{ marginTop: 12 }}>
                                            <button className="ex-btn" type="submit">Send reply</button>{" "}
                                            <button className="ex-btn alt" type="button" onClick={async () => { const r = await api("/api/support/tickets/" + current._id + "/close", "POST"); if (r.ok) { setCurrent(r.data.ticket); load(); } }}>Close ticket</button>
                                        </p>
                                    </form>
                                ) : <p className="ex-muted">Ye ticket band hai. Zarurat ho to naya ticket banao.</p>}
                            </>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
