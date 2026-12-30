// File: frontend/components/extras/PriceAlerts.js
// Kaam: Flight price alert: route aur target daam do, daam kam hote hi email + bell aata hai.
// Kahan call hota hai: app/price-alerts/page.js.
// Export: default PriceAlerts component.
"use client";

import { useEffect, useState } from "react";
import PageHeader from "../PageHeader";
import NeedLogin from "./NeedLogin";
import { useAuth } from "../../context/AuthContext";
import { api, money, when } from "../../lib/api";
import "./extras.css";

export default function PriceAlerts() {
    // Login user.
    const auth = useAuth();
    const user = auth && auth.user;
    // Alerts, form, message.
    const [items, setItems] = useState([]);
    const [form, setForm] = useState({ from: "", to: "", classType: "economy", targetPrice: "" });
    const [msg, setMsg] = useState({ text: "", ok: true });

    // load.
    async function load() {
        const result = await api("/api/alerts");
        if (result.ok) {
            setItems(result.data.items || []);
        }
    }

    useEffect(() => {
        if (user) {
            load();
        }
    }, [user]);

    // create.
    async function create(event) {
        event.preventDefault();
        const result = await api("/api/alerts", "POST", { ...form, targetPrice: Number(form.targetPrice) });
        setMsg({ text: result.data.message, ok: result.ok });
        if (result.ok) {
            setForm({ from: "", to: "", classType: "economy", targetPrice: "" });
            load();
        }
    }

    return (
        <div className="ex-wrap">
            <PageHeader eyebrow="PRICE ALERTS" title="Daam girte hi khabar" description="Route aur apna target daam likho. Estimated fare us daam ya kam hote hi email aur bell notification milega." />
            {!user && <NeedLogin what="Price alerts" />}
            {user && (
                <>
                    <form className="ex-card" onSubmit={create}>
                        <h3>New alert</h3>
                        {msg.text && <div className={"ex-msg" + (msg.ok ? "" : " err")}>{msg.text}</div>}
                        <div className="ex-row">
                            <div className="ex-field"><label>From</label><input required value={form.from} onChange={(e) => setForm({ ...form, from: e.target.value })} placeholder="Jodhpur" /></div>
                            <div className="ex-field"><label>To</label><input required value={form.to} onChange={(e) => setForm({ ...form, to: e.target.value })} placeholder="Delhi" /></div>
                            <div className="ex-field"><label>Class</label><select value={form.classType} onChange={(e) => setForm({ ...form, classType: e.target.value })}><option value="economy">Economy</option><option value="premium economy">Premium economy</option><option value="business">Business</option></select></div>
                            <div className="ex-field"><label>Target price (Rs, 1 traveller)</label><input type="number" min="1" required value={form.targetPrice} onChange={(e) => setForm({ ...form, targetPrice: e.target.value })} /></div>
                        </div>
                        <button className="ex-btn" type="submit">Set alert</button>
                    </form>
                    <div className="ex-card">
                        <h3>My alerts</h3>
                        {items.length === 0 && <p className="ex-muted">Abhi koi alert nahi hai.</p>}
                        <ul className="ex-list">
                            {items.map((a) => (
                                <li key={a._id}>
                                    <b>{a.from} → {a.to}</b> <span className="ex-pill">{a.classType}</span> <span className={"ex-pill " + (a.active ? "open" : "answered")}>{a.active ? "watching" : "triggered"}</span>
                                    <div className="ex-muted">Target {money(a.targetPrice)} · Last checked price {money(a.lastPrice)}{a.notifiedAt ? " · Notified " + when(a.notifiedAt) : ""}</div>
                                    <button className="ex-btn alt sm" onClick={async () => { await api("/api/alerts/" + a._id, "DELETE"); load(); }}>Remove</button>
                                </li>
                            ))}
                        </ul>
                        <p className="ex-sub">Note: daam RK World ke fare rates se estimate hota hai, isliye alert tab chalta hai jab estimated fare aapke target tak aa jaye (jaise admin rates kam kare ya coupon na ho). Check har 6 ghante me hota hai.</p>
                    </div>
                </>
            )}
        </div>
    );
}
