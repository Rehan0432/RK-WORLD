// File: frontend/components/extras/NotificationBell.js
// Kaam: Header me bell icon: unread ginti aur notifications ki list dikhata hai.
// Kahan call hota hai: components/AppShell.js (header me).
// Export: default NotificationBell component.
"use client";

// React hooks.
import { useEffect, useRef, useState } from "react";
// Bell icon.
import { Bell } from "lucide-react";
// Login user aur backend helper.
import { useAuth } from "../../context/AuthContext";
import { api, when } from "../../lib/api";
import "./extras.css";

export default function NotificationBell() {
    // Login hai ya nahi.
    const auth = useAuth();
    const user = auth && auth.user;
    // Notifications, unread ginti aur popup khula hai ya nahi.
    const [items, setItems] = useState([]);
    const [unread, setUnread] = useState(0);
    const [open, setOpen] = useState(false);
    // Popup ke bahar click pakadne ke liye.
    const box = useRef(null);

    // load: backend se notifications laata hai.
    async function load() {
        // api call.
        const result = await api("/api/notifications");
        // Sahi aaya to state me rakho.
        if (result.ok) {
            setItems(result.data.items || []);
            setUnread(result.data.unread || 0);
        }
    }

    // Login hone par aur har 45 second me refresh.
    useEffect(() => {
        // User nahi hai to kuch nahi.
        if (!user) {
            return undefined;
        }
        load();
        const timer = setInterval(load, 45000);
        return () => clearInterval(timer);
    }, [user]);

    // Bahar click karne par popup band.
    useEffect(() => {
        // Click handler.
        function away(event) {
            if (box.current && !box.current.contains(event.target)) {
                setOpen(false);
            }
        }
        document.addEventListener("mousedown", away);
        return () => document.removeEventListener("mousedown", away);
    }, []);

    // markAll: sab padhe hue.
    async function markAll() {
        await api("/api/notifications/read-all", "POST");
        load();
    }

    // Login nahi to bell nahi dikhegi.
    if (!user) {
        return null;
    }

    return (
        <div className="nb-wrap" ref={box}>
            <button className="nb-btn" aria-label="Notifications" onClick={() => { setOpen(!open); if (!open) { load(); } }}>
                <Bell size={20} />
                {unread > 0 && <span className="nb-badge">{unread > 9 ? "9+" : unread}</span>}
            </button>
            {open && (
                <div className="nb-pop">
                    <div className="nb-head">
                        <span>Notifications</span>
                        {unread > 0 && <button onClick={markAll}>Mark all read</button>}
                    </div>
                    {items.length === 0 && <div className="nb-empty">Abhi koi notification nahi hai.</div>}
                    {items.slice(0, 8).map((n) => (
                        <a key={n._id} className={"nb-item" + (n.read ? "" : " unread")} href={n.link || "/notifications"} onClick={() => api("/api/notifications/" + n._id + "/read", "POST")}>
                            <b>{n.title}</b>
                            <span>{n.body}</span>
                            <small>{when(n.createdAt)}</small>
                        </a>
                    ))}
                    <a className="nb-item" href="/notifications" style={{ textAlign: "center", color: "#17301f" }}>View all notifications</a>
                </div>
            )}
        </div>
    );
}
