// File: admin-panel/components/ErrorLog.js
// Kaam: Server ke errors (5xx) ki list (owner only). 60 din baad apne aap hat jaate hain.
"use client";

import { useEffect, useState } from "react";
import { api, formatDate } from "../lib/api";
import Pager from "./Pager";

// ErrorLog: koi prop nahi
export default function ErrorLog() {
    const [items, setItems] = useState([]);
    const [page, setPage] = useState(1);
    const [pages, setPages] = useState(1);
    const [total, setTotal] = useState(0);
    const [message, setMessage] = useState("");

    // load: page ke hisaab se errors
    async function load(p) {
        const r = await api("/api/admin/errors?page=" + p);
        if (r.ok) {
            setItems(r.data.items);
            setPages(r.data.pages || 1);
            setTotal(r.data.total);
            setPage(r.data.page);
        } else {
            setMessage(r.data.message);
        }
    }

    useEffect(() => {
        load(1);
    }, []);

    // clearAll: sab saaf
    async function clearAll() {
        if (!window.confirm("Poora error log saaf karein?")) return;
        const r = await api("/api/admin/errors", "DELETE");
        setMessage(r.data.message);
        load(1);
    }

    return (
        <div>
            {message ? <p className="ad-note">{message}</p> : null}
            <div className="ad-toolbar">
                <span className="ad-muted">{total} errors</span>
                <button className="ad-btn danger" onClick={clearAll}>Clear log</button>
            </div>
            <div className="ad-table-wrap">
                <table className="ad-table">
                    <thead><tr><th>Time</th><th>Source</th><th>Request</th><th>Status</th><th>Message</th></tr></thead>
                    <tbody>
                        {items.map((e) => (
                            <tr key={e._id}>
                                <td>{formatDate(e.createdAt)}</td>
                                <td>{e.source}</td>
                                <td>{e.method} {e.path}{e.user ? <small>{e.user}</small> : null}</td>
                                <td>{e.status || "-"}</td>
                                <td>{e.message}{e.stack ? <details><summary>stack</summary><pre className="ad-pre">{e.stack}</pre></details> : null}</td>
                            </tr>
                        ))}
                        {items.length === 0 ? <tr><td colSpan="5" className="ad-muted">Koi error nahi. 🎉</td></tr> : null}
                    </tbody>
                </table>
            </div>
            <Pager page={page} pages={pages} onChange={load} />
        </div>
    );
}
