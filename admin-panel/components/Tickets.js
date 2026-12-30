// File: admin-panel/components/Tickets.js
// Kaam: Support tickets (SOS sabse upar). Ticket kholo, user ko jawab do, status badlo.
"use client";

import { useEffect, useState } from "react";
import { api, formatDate } from "../lib/api";
import Modal from "./Modal";

// Tickets: onChanged (badge refresh ke liye)
export default function Tickets({ onChanged }) {
    const [items, setItems] = useState([]);
    const [status, setStatus] = useState("");
    // open: khula hua ticket
    const [open, setOpen] = useState(null);
    const [reply, setReply] = useState("");
    const [message, setMessage] = useState("");

    // load: list laata hai
    async function load(s) {
        const r = await api("/api/admin/tickets" + (s ? "?status=" + s : ""));
        if (r.ok) setItems(r.data.items);
        else setMessage(r.data.message);
    }

    useEffect(() => {
        load(status);
    }, [status]);

    // openTicket: poori baat-cheet laata hai
    async function openTicket(id) {
        const r = await api("/api/admin/tickets/" + id);
        if (r.ok) setOpen(r.data.ticket);
        else setMessage(r.data.message);
    }

    // send: jawab bhejta hai
    async function send(event) {
        event.preventDefault();
        const r = await api("/api/admin/tickets/" + open._id + "/reply", "POST", { message: reply });
        if (r.ok) {
            setOpen(r.data.ticket);
            setReply("");
            load(status);
            if (onChanged) onChanged();
        } else {
            setMessage(r.data.message);
        }
    }

    // changeStatus: open / answered / closed
    async function changeStatus(next) {
        const r = await api("/api/admin/tickets/" + open._id + "/status", "PUT", { status: next });
        if (r.ok) {
            setOpen(r.data.ticket);
            load(status);
            if (onChanged) onChanged();
        }
    }

    return (
        <div>
            {message ? <p className="ad-note">{message}</p> : null}
            <div className="ad-toolbar">
                <select value={status} onChange={(e) => setStatus(e.target.value)}>
                    <option value="">All tickets</option>
                    <option value="open">Open</option>
                    <option value="answered">Answered</option>
                    <option value="closed">Closed</option>
                </select>
                <span className="ad-muted">{items.length} tickets</span>
            </div>
            <div className="ad-table-wrap">
                <table className="ad-table">
                    <thead><tr><th>Ref</th><th>User</th><th>Subject</th><th>Category</th><th>Status</th><th>Updated</th><th></th></tr></thead>
                    <tbody>
                        {items.map((t) => (
                            <tr key={t._id} className={t.priority === "high" ? "ad-sos-row" : ""}>
                                <td>{t.ref}</td>
                                <td>{t.user ? <span><b>{t.user.name}</b><small>{t.user.email}</small></span> : "-"}</td>
                                <td>{t.priority === "high" ? <span className="ad-tag failed">SOS </span> : null}{t.subject}</td>
                                <td>{t.category}</td>
                                <td><span className={"ad-tag " + (t.status === "open" ? "requested" : t.status === "answered" ? "confirmed" : "cancelled")}>{t.status}</span></td>
                                <td>{formatDate(t.updatedAt)}</td>
                                <td><button className="ad-btn small" onClick={() => openTicket(t._id)}>Open</button></td>
                            </tr>
                        ))}
                        {items.length === 0 ? <tr><td colSpan="7" className="ad-muted">Koi ticket nahi.</td></tr> : null}
                    </tbody>
                </table>
            </div>

            {open ? (
                <Modal title={open.ref + " - " + open.subject} onClose={() => setOpen(null)} wide>
                    <p className="ad-muted">Category: {open.category} | Booking: {open.bookingRef || "-"} | Status: {open.status}</p>
                    <div className="ad-chat">
                        {open.messages.map((m, i) => (
                            <div key={i} className={"ad-msg " + m.from}>
                                <small>{m.name || m.from} - {formatDate(m.at)}</small>
                                <p>{m.text}</p>
                            </div>
                        ))}
                    </div>
                    <form className="ad-toolbar" onSubmit={send}>
                        <textarea rows="3" value={reply} onChange={(e) => setReply(e.target.value)} placeholder="Jawab likho..." />
                        <button className="ad-btn gold">Send reply</button>
                    </form>
                    <div className="ad-actions">
                        <button onClick={() => changeStatus("closed")}>Close ticket</button>
                        <button onClick={() => changeStatus("open")}>Re-open</button>
                    </div>
                </Modal>
            ) : null}
        </div>
    );
}
