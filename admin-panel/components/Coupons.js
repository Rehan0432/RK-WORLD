// File: admin-panel/components/Coupons.js
// Kaam: Coupon / promo code banana, badalna, band karna. "Show on website" ON ho to coupon website ke Offers page par dikhta hai.
"use client";

import { useEffect, useState } from "react";
import { api, formatDate } from "../lib/api";

// empty: khali form
const empty = { code: "", title: "", description: "", type: "percent", value: 10, maxDiscount: 0, minAmount: 0, kinds: [], expiresAt: "", usageLimit: 0, perUserLimit: 1, active: true, showOnSite: true };
// allKinds: coupon kin services par chalega
const allKinds = ["flight", "hotel", "bus", "train", "car"];

// Coupons: koi prop nahi
export default function Coupons() {
    const [items, setItems] = useState([]);
    const [form, setForm] = useState(empty);
    // editId: edit ho raha coupon ka id (null = naya)
    const [editId, setEditId] = useState(null);
    const [message, setMessage] = useState("");

    // load: list laata hai
    async function load() {
        const r = await api("/api/admin/coupons");
        if (r.ok) setItems(r.data.items);
        else setMessage(r.data.message);
    }

    useEffect(() => {
        load();
    }, []);

    // toggleKind: service chuni / hata di
    function toggleKind(k) {
        const has = form.kinds.includes(k);
        setForm({ ...form, kinds: has ? form.kinds.filter((x) => x !== k) : form.kinds.concat([k]) });
    }

    // save: naya ya purana coupon save
    async function save(event) {
        event.preventDefault();
        const body = { ...form, value: Number(form.value), maxDiscount: Number(form.maxDiscount), minAmount: Number(form.minAmount), usageLimit: Number(form.usageLimit), perUserLimit: Number(form.perUserLimit), expiresAt: form.expiresAt || null };
        const r = editId ? await api("/api/admin/coupons/" + editId, "PUT", body) : await api("/api/admin/coupons", "POST", body);
        setMessage(r.data.message);
        if (r.ok) {
            setForm(empty);
            setEditId(null);
            load();
        }
    }

    // edit: coupon ko form me bharta hai
    function edit(c) {
        setEditId(c._id);
        setForm({ code: c.code, title: c.title || "", description: c.description || "", type: c.type, value: c.value, maxDiscount: c.maxDiscount || 0, minAmount: c.minAmount || 0, kinds: c.kinds || [], expiresAt: c.expiresAt ? String(c.expiresAt).slice(0, 10) : "", usageLimit: c.usageLimit || 0, perUserLimit: c.perUserLimit, active: c.active, showOnSite: c.showOnSite });
        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    // quick: active / showOnSite turant badlo
    async function quick(c, change) {
        const r = await api("/api/admin/coupons/" + c._id, "PUT", { ...c, ...change, expiresAt: c.expiresAt || null });
        setMessage(r.data.message);
        load();
    }

    // remove: coupon hata do
    async function remove(c) {
        if (!window.confirm(c.code + " hata dein?")) return;
        const r = await api("/api/admin/coupons/" + c._id, "DELETE");
        setMessage(r.data.message);
        load();
    }

    // return: UI
    return (
        <div>
            {message ? <p className="ad-note">{message}</p> : null}
            <div className="ad-panel">
                <h3>{editId ? "Edit coupon" : "New coupon"}</h3>
                <form className="ad-grid-form" onSubmit={save}>
                    <label>Code<input value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value.toUpperCase() })} placeholder="WELCOME10" /></label>
                    <label>Title<input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Welcome offer" /></label>
                    <label>Description<input value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></label>
                    <label>Type
                        <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
                            <option value="percent">Percent (%)</option>
                            <option value="flat">Flat (Rs)</option>
                        </select>
                    </label>
                    <label>Value<input type="number" value={form.value} onChange={(e) => setForm({ ...form, value: e.target.value })} /></label>
                    <label>Max discount (Rs, 0 = no limit)<input type="number" value={form.maxDiscount} onChange={(e) => setForm({ ...form, maxDiscount: e.target.value })} /></label>
                    <label>Minimum order (Rs)<input type="number" value={form.minAmount} onChange={(e) => setForm({ ...form, minAmount: e.target.value })} /></label>
                    <label>Expiry date<input type="date" value={form.expiresAt} onChange={(e) => setForm({ ...form, expiresAt: e.target.value })} /></label>
                    <label>Total uses (0 = unlimited)<input type="number" value={form.usageLimit} onChange={(e) => setForm({ ...form, usageLimit: e.target.value })} /></label>
                    <label>Uses per user<input type="number" value={form.perUserLimit} onChange={(e) => setForm({ ...form, perUserLimit: e.target.value })} /></label>
                    <div className="ad-check-row">
                        <span>Services (khali = sab):</span>
                        {allKinds.map((k) => (
                            <label key={k} className="ad-check"><input type="checkbox" checked={form.kinds.includes(k)} onChange={() => toggleKind(k)} /> {k}</label>
                        ))}
                    </div>
                    <label className="ad-check"><input type="checkbox" checked={form.active} onChange={(e) => setForm({ ...form, active: e.target.checked })} /> Active</label>
                    <label className="ad-check"><input type="checkbox" checked={form.showOnSite} onChange={(e) => setForm({ ...form, showOnSite: e.target.checked })} /> Show on website (Offers page)</label>
                    <div className="ad-actions">
                        <button className="ad-btn gold">{editId ? "Update coupon" : "Create coupon"}</button>
                        {editId ? <button type="button" className="ad-btn" onClick={() => { setEditId(null); setForm(empty); }}>Cancel edit</button> : null}
                    </div>
                </form>
            </div>

            <div className="ad-table-wrap">
                <table className="ad-table">
                    <thead><tr><th>Code</th><th>Offer</th><th>Rules</th><th>Used</th><th>Expiry</th><th>Website</th><th>Status</th><th>Actions</th></tr></thead>
                    <tbody>
                        {items.map((c) => (
                            <tr key={c._id}>
                                <td><b>{c.code}</b><small>{c.title}</small></td>
                                <td>{c.type === "percent" ? c.value + "%" : "Rs " + c.value}{c.maxDiscount ? <small>max Rs {c.maxDiscount}</small> : null}</td>
                                <td><small>Min Rs {c.minAmount || 0}; {c.kinds && c.kinds.length ? c.kinds.join(", ") : "all services"}; {c.perUserLimit}/user</small></td>
                                <td>{c.usedCount}{c.usageLimit ? " / " + c.usageLimit : ""}</td>
                                <td>{c.expiresAt ? formatDate(c.expiresAt) : "never"}</td>
                                <td><span className={"ad-tag " + (c.showOnSite ? "confirmed" : "cancelled")}>{c.showOnSite ? "shown" : "hidden"}</span></td>
                                <td><span className={"ad-tag " + (c.active ? "confirmed" : "failed")}>{c.active ? "active" : "off"}</span></td>
                                <td className="ad-actions">
                                    <button onClick={() => edit(c)}>Edit</button>
                                    <button onClick={() => quick(c, { active: !c.active })}>{c.active ? "Turn off" : "Turn on"}</button>
                                    <button onClick={() => quick(c, { showOnSite: !c.showOnSite })}>{c.showOnSite ? "Hide" : "Show"}</button>
                                    <button className="danger" onClick={() => remove(c)}>Delete</button>
                                </td>
                            </tr>
                        ))}
                        {items.length === 0 ? <tr><td colSpan="8" className="ad-muted">Koi coupon nahi.</td></tr> : null}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
