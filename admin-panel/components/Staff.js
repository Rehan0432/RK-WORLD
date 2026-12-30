// File: admin-panel/components/Staff.js
// Kaam: Owner yahan staff banata hai (support / content / finance), role badalta hai, band karta hai ya hata deta hai.
"use client";

import { useEffect, useState } from "react";
import { api, formatDate } from "../lib/api";

// roleInfo: har role kya kar sakta hai
const roleInfo = {
    support: "Users, bookings, messages, tickets, reviews",
    content: "Website content, places, fare rates, SEO",
    finance: "Bookings, revenue, coupons, refunds, export",
};

// Staff: koi prop nahi
export default function Staff() {
    // items: staff ki list
    const [items, setItems] = useState([]);
    // form: naya staff
    const [form, setForm] = useState({ name: "", email: "", password: "", role: "support" });
    // message: natija
    const [message, setMessage] = useState("");

    // load: list laata hai
    async function load() {
        const r = await api("/api/admin/staff");
        if (r.ok) setItems(r.data.items);
        else setMessage(r.data.message);
    }

    // useEffect: pehli baar load
    useEffect(() => {
        load();
    }, []);

    // create: naya staff banata hai
    async function create(event) {
        event.preventDefault();
        const r = await api("/api/admin/staff", "POST", form);
        setMessage(r.data.message);
        if (r.ok) {
            setForm({ name: "", email: "", password: "", role: "support" });
            load();
        }
    }

    // update: role / active / password badalta hai
    async function update(item, change) {
        const r = await api("/api/admin/staff/" + item._id, "PUT", change);
        setMessage(r.data.message);
        load();
    }

    // newPassword: staff ka password reset
    function resetPassword(item) {
        const p = window.prompt("Naya password (8+ characters) " + item.email + " ke liye:");
        if (p) update(item, { password: p });
    }

    // remove: staff hata deta hai
    async function remove(item) {
        if (!window.confirm(item.email + " ko hata dein?")) return;
        const r = await api("/api/admin/staff/" + item._id, "DELETE");
        setMessage(r.data.message);
        load();
    }

    // return: UI
    return (
        <div>
            {message ? <p className="ad-note">{message}</p> : null}
            <div className="ad-panel">
                <h3>Add staff</h3>
                <form className="ad-toolbar" onSubmit={create}>
                    <input placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                    <input placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                    <input placeholder="Password (8+)" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
                    <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
                        <option value="support">Support</option>
                        <option value="content">Content</option>
                        <option value="finance">Finance</option>
                    </select>
                    <button className="ad-btn gold">Create</button>
                </form>
                <p className="ad-muted">{roleInfo[form.role]}</p>
            </div>

            <div className="ad-table-wrap">
                <table className="ad-table">
                    <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Last login</th><th>Status</th><th>Actions</th></tr></thead>
                    <tbody>
                        {items.map((s) => (
                            <tr key={s._id}>
                                <td><b>{s.name}</b></td>
                                <td>{s.email}</td>
                                <td>
                                    <select value={s.role} onChange={(e) => update(s, { role: e.target.value })}>
                                        <option value="support">support</option>
                                        <option value="content">content</option>
                                        <option value="finance">finance</option>
                                    </select>
                                </td>
                                <td>{s.lastLogin ? formatDate(s.lastLogin) : "never"}</td>
                                <td><span className={"ad-tag " + (s.active ? "confirmed" : "failed")}>{s.active ? "active" : "disabled"}</span></td>
                                <td className="ad-actions">
                                    <button onClick={() => update(s, { active: !s.active })}>{s.active ? "Disable" : "Enable"}</button>
                                    <button onClick={() => resetPassword(s)}>Reset password</button>
                                    <button className="danger" onClick={() => remove(s)}>Delete</button>
                                </td>
                            </tr>
                        ))}
                        {items.length === 0 ? <tr><td colSpan="6" className="ad-muted">Koi staff nahi hai.</td></tr> : null}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
