// File: admin-panel/components/Reviews.js
// Kaam: Users ke reviews dekhna, chhupana (hide) ya hata dena.
"use client";

import { useEffect, useState } from "react";
import { api, formatDate } from "../lib/api";

// Reviews: koi prop nahi
export default function Reviews() {
    const [items, setItems] = useState([]);
    const [message, setMessage] = useState("");

    // load: reviews laata hai
    async function load() {
        const r = await api("/api/admin/reviews");
        if (r.ok) setItems(r.data.items);
        else setMessage(r.data.message);
    }

    useEffect(() => {
        load();
    }, []);

    // toggle: visible / hidden
    async function toggle(item) {
        const r = await api("/api/admin/reviews/" + item._id, "PUT", { visible: !item.visible });
        setMessage(r.data.message);
        load();
    }

    // remove: hamesha ke liye hatao
    async function remove(item) {
        if (!window.confirm("Review hata dein?")) return;
        const r = await api("/api/admin/reviews/" + item._id, "DELETE");
        setMessage(r.data.message);
        load();
    }

    return (
        <div>
            {message ? <p className="ad-note">{message}</p> : null}
            <div className="ad-table-wrap">
                <table className="ad-table">
                    <thead><tr><th>User</th><th>Rating</th><th>Trip</th><th>Review</th><th>Date</th><th>Status</th><th>Actions</th></tr></thead>
                    <tbody>
                        {items.map((r) => (
                            <tr key={r._id}>
                                <td><b>{r.name || "User"}</b></td>
                                <td>{"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)}</td>
                                <td>{r.place || r.kind}</td>
                                <td>{r.text || "-"}</td>
                                <td>{formatDate(r.createdAt)}</td>
                                <td><span className={"ad-tag " + (r.visible ? "confirmed" : "cancelled")}>{r.visible ? "visible" : "hidden"}</span></td>
                                <td className="ad-actions">
                                    <button onClick={() => toggle(r)}>{r.visible ? "Hide" : "Show"}</button>
                                    <button className="danger" onClick={() => remove(r)}>Delete</button>
                                </td>
                            </tr>
                        ))}
                        {items.length === 0 ? <tr><td colSpan="7" className="ad-muted">Abhi koi review nahi.</td></tr> : null}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
