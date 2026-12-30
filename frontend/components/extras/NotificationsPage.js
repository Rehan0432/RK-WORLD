// File: frontend/components/extras/NotificationsPage.js
// Kaam: Poori notifications ki list (bell ka "view all" page).
// Kahan call hota hai: app/notifications/page.js.
// Export: default NotificationsPage component.
"use client";

import { useEffect, useState } from "react";
import PageHeader from "../PageHeader";
import NeedLogin from "./NeedLogin";
import { useAuth } from "../../context/AuthContext";
import { api, when } from "../../lib/api";
import "./extras.css";

export default function NotificationsPage() {
    // Login user.
    const auth = useAuth();
    const user = auth && auth.user;
    // List aur status.
    const [items, setItems] = useState([]);
    const [state, setState] = useState("loading");

    // load: list laata hai.
    async function load() {
        const result = await api("/api/notifications");
        if (result.ok) {
            setItems(result.data.items || []);
        }
        setState("ready");
    }

    // User milte hi load.
    useEffect(() => {
        if (user) {
            load();
        } else if (auth && auth.ready) {
            setState("signin");
        }
    }, [user, auth && auth.ready]);

    // remove: ek notification hatao.
    async function remove(id) {
        await api("/api/notifications/" + id, "DELETE");
        load();
    }

    return (
        <div className="ex-wrap">
            <PageHeader eyebrow="STAY UPDATED" title="Notifications" description="Booking, refund, reminder, price alert aur support ke updates yahan milte hain." />
            {state === "signin" && <NeedLogin what="Notifications" />}
            {user && (
                <div className="ex-card">
                    <div className="ex-row" style={{ justifyContent: "space-between" }}>
                        <h3 style={{ margin: 0 }}>Latest</h3>
                        <button className="ex-btn alt sm" onClick={async () => { await api("/api/notifications/read-all", "POST"); load(); }}>Mark all read</button>
                    </div>
                    {state === "ready" && items.length === 0 && <p className="ex-muted">Abhi koi notification nahi hai.</p>}
                    <ul className="ex-list">
                        {items.map((n) => (
                            <li key={n._id} style={{ background: n.read ? "transparent" : "#f6f0de", padding: "12px 10px" }}>
                                <b>{n.title}</b> <span className="ex-pill">{n.kind}</span>
                                <div className="ex-muted">{n.body}</div>
                                <small className="ex-muted">{when(n.createdAt)}</small>{" "}
                                {n.link && <a href={n.link} style={{ fontSize: 13 }}>Open</a>}{" "}
                                <button className="ex-btn alt sm" onClick={() => remove(n._id)}>Delete</button>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
}
