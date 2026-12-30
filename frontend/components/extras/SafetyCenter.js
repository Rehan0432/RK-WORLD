// File: frontend/components/extras/SafetyCenter.js
// Kaam: Safety page: emergency numbers, emergency contacts (SOS par inhe email jati hai) aur SOS button.
// Kahan call hota hai: app/safety/page.js.
// Export: default SafetyCenter component.
"use client";

import { useEffect, useState } from "react";
import PageHeader from "../PageHeader";
import NeedLogin from "./NeedLogin";
import { useAuth } from "../../context/AuthContext";
import { api } from "../../lib/api";
import "./extras.css";

// Zaroori numbers (India).
const NUMBERS = [
    ["112", "All emergencies"], ["100", "Police"], ["108", "Ambulance"], ["101", "Fire"],
    ["1091", "Women helpline"], ["1098", "Child helpline"], ["1363", "Tourist helpline (India)"], ["139", "Railway enquiry / help"],
];

export default function SafetyCenter() {
    // Login user.
    const auth = useAuth();
    const user = auth && auth.user;
    // Contacts aur message.
    const [contacts, setContacts] = useState([]);
    const [msg, setMsg] = useState({ text: "", ok: true });

    // Contacts load.
    useEffect(() => {
        if (user) {
            api("/api/safety/contacts").then((r) => {
                if (r.ok) {
                    setContacts(r.data.contacts || []);
                }
            });
        }
    }, [user]);

    // change: ek contact ki field badalna.
    function change(i, key, value) {
        setContacts(contacts.map((c, n) => (n === i ? { ...c, [key]: value } : c)));
    }

    // save: sab contacts save.
    async function save() {
        const result = await api("/api/safety/contacts", "PUT", { contacts: contacts });
        setMsg({ text: result.data.message, ok: result.ok });
        if (result.ok) {
            setContacts(result.data.contacts);
        }
    }

    return (
        <div className="ex-wrap">
            <PageHeader eyebrow="SAFETY & SOS" title="Your safety comes first" description="Emergency numbers, aapke apne emergency contacts aur ek tap ka SOS alert." />
            <div className="ex-card">
                <h3>Emergency numbers</h3>
                <div className="ex-grid">
                    {NUMBERS.map((n) => <a key={n[0]} href={"tel:" + n[0]} style={{ textDecoration: "none", color: "inherit", border: "1px solid #eee6d2", padding: "12px 14px" }}><b style={{ fontSize: 22, color: "#9b2c2c" }}>{n[0]}</b><div className="ex-muted">{n[1]}</div></a>)}
                </div>
            </div>
            {!user && <NeedLogin what="Emergency contacts" />}
            {user && (
                <div className="ex-card">
                    <h3>My emergency contacts</h3>
                    <p className="ex-sub">SOS button dabane par inhe aapki location ke saath email jati hai (email zaruri hai). Zyada se zyada 5.</p>
                    {msg.text && <div className={"ex-msg" + (msg.ok ? "" : " err")}>{msg.text}</div>}
                    {contacts.map((c, i) => (
                        <div className="ex-row" key={i}>
                            <div className="ex-field"><label>Name</label><input value={c.name || ""} onChange={(e) => change(i, "name", e.target.value)} /></div>
                            <div className="ex-field"><label>Relation</label><input value={c.relation || ""} onChange={(e) => change(i, "relation", e.target.value)} /></div>
                            <div className="ex-field"><label>Phone</label><input value={c.phone || ""} onChange={(e) => change(i, "phone", e.target.value)} /></div>
                            <div className="ex-field"><label>Email</label><input value={c.email || ""} onChange={(e) => change(i, "email", e.target.value)} /></div>
                            <button className="ex-btn alt sm" onClick={() => setContacts(contacts.filter((x, n) => n !== i))}>Remove</button>
                        </div>
                    ))}
                    <p>
                        {contacts.length < 5 && <button className="ex-btn alt" onClick={() => setContacts([...contacts, { name: "", phone: "", email: "", relation: "" }])}>+ Add contact</button>}{" "}
                        <button className="ex-btn" onClick={save}>Save contacts</button>
                    </p>
                    <p className="ex-sub" style={{ marginTop: 14 }}>SOS bhejne ke liye kisi bhi page par neeche-left wala laal <b>SOS</b> button dabao.</p>
                </div>
            )}
        </div>
    );
}
