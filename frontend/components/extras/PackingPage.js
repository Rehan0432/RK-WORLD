// File: frontend/components/extras/PackingPage.js
// Kaam: Packing checklist: trip ke hisaab se saman ki list banana, tick karna, item jodna, save karna.
// Kahan call hota hai: app/packing/page.js.
// Export: default PackingPage component.
"use client";

import { useEffect, useState } from "react";
import PageHeader from "../PageHeader";
import NeedLogin from "./NeedLogin";
import { useAuth } from "../../context/AuthContext";
import { api } from "../../lib/api";
import "./extras.css";

export default function PackingPage() {
    // Login user.
    const auth = useAuth();
    const user = auth && auth.user;
    // Lists, chuni hui list, naya form, naya item.
    const [lists, setLists] = useState([]);
    const [current, setCurrent] = useState(null);
    const [form, setForm] = useState({ title: "", days: 4, climate: "mixed", type: "city", international: false });
    const [extra, setExtra] = useState("");
    const [msg, setMsg] = useState("");

    // load: sab lists.
    async function load(selectId) {
        const result = await api("/api/packing");
        if (result.ok) {
            const items = result.data.items || [];
            setLists(items);
            const pick = selectId ? items.find((l) => l._id === selectId) : current && items.find((l) => l._id === current._id);
            setCurrent(pick || (selectId ? null : items[0]) || null);
        }
    }

    useEffect(() => {
        if (user) {
            load();
        }
    }, [user]);

    // generate: nayi list.
    async function generate(event) {
        event.preventDefault();
        const result = await api("/api/packing/generate", "POST", form);
        setMsg(result.ok ? "" : result.data.message);
        if (result.ok) {
            load(result.data.list._id);
        }
    }

    // save: items ko save karta hai (current ko bhi turant badalta hai).
    async function save(items) {
        setCurrent({ ...current, items: items });
        await api("/api/packing/" + current._id, "PUT", { title: current.title, items: items });
    }

    // Kitna pack ho gaya.
    const done = current ? current.items.filter((i) => i.done).length : 0;
    const total = current ? current.items.length : 0;
    // Groups ki list.
    const groups = current ? [...new Set(current.items.map((i) => i.group || "Other"))] : [];

    return (
        <div className="ex-wrap">
            <PageHeader eyebrow="PACK SMART" title="Packing checklist" description="Trip ke din, mausam aur type ke hisaab se saman ki list banao. Tick karte jao, kuch nahi bhoologe." />
            {!user && <NeedLogin what="Packing checklist" />}
            {user && (
                <div className="ex-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", alignItems: "start" }}>
                    <div>
                        <form className="ex-card" onSubmit={generate}>
                            <h3>New list</h3>
                            {msg && <div className="ex-msg err">{msg}</div>}
                            <div className="ex-field"><label>Trip name</label><input required maxLength={60} value={form.title} placeholder="Goa weekend" onChange={(e) => setForm({ ...form, title: e.target.value })} /></div>
                            <div className="ex-row" style={{ marginTop: 12 }}>
                                <div className="ex-field"><label>Days</label><input type="number" min="1" max="30" value={form.days} onChange={(e) => setForm({ ...form, days: e.target.value })} /></div>
                                <div className="ex-field"><label>Weather</label><select value={form.climate} onChange={(e) => setForm({ ...form, climate: e.target.value })}><option value="hot">Hot</option><option value="cold">Cold</option><option value="rain">Rainy</option><option value="mixed">Mixed</option></select></div>
                            </div>
                            <div className="ex-row">
                                <div className="ex-field"><label>Trip type</label><select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}><option value="city">City / sightseeing</option><option value="beach">Beach</option><option value="trek">Trek / adventure</option><option value="business">Business</option></select></div>
                                <div className="ex-field" style={{ justifyContent: "end" }}><label><input type="checkbox" style={{ width: "auto" }} checked={form.international} onChange={(e) => setForm({ ...form, international: e.target.checked })} /> International trip</label></div>
                            </div>
                            <p><button className="ex-btn" type="submit">Create list</button></p>
                        </form>
                        <div className="ex-card">
                            <h3>My lists</h3>
                            {lists.length === 0 && <p className="ex-muted">Abhi koi list nahi hai.</p>}
                            <ul className="ex-list">
                                {lists.map((l) => <li key={l._id} style={{ cursor: "pointer", fontWeight: current && current._id === l._id ? 700 : 400 }} onClick={() => setCurrent(l)}>{l.title} <span className="ex-muted">({l.items.filter((i) => i.done).length}/{l.items.length})</span></li>)}
                            </ul>
                        </div>
                    </div>
                    <div className="ex-card">
                        {!current && <p className="ex-muted">Left se list banao ya chuno.</p>}
                        {current && (
                            <>
                                <h3>{current.title}</h3>
                                <p className="ex-sub">{done} of {total} packed</p>
                                <div className="pk-bar"><i style={{ width: (total ? (done / total) * 100 : 0) + "%" }} /></div>
                                {groups.map((g) => (
                                    <div key={g}>
                                        <div className="pk-group">{g}</div>
                                        {current.items.map((item, index) => (item.group || "Other") === g && (
                                            <label key={index} className={"pk-item" + (item.done ? " done" : "")}>
                                                <input type="checkbox" checked={item.done} onChange={() => save(current.items.map((x, n) => (n === index ? { ...x, done: !x.done } : x)))} />
                                                <span style={{ flex: 1 }}>{item.text}</span>
                                                <button type="button" className="ex-btn alt sm" onClick={() => save(current.items.filter((x, n) => n !== index))}>x</button>
                                            </label>
                                        ))}
                                    </div>
                                ))}
                                <div className="ex-row" style={{ marginTop: 14 }}>
                                    <div className="ex-field"><label>Add item</label><input value={extra} maxLength={100} onChange={(e) => setExtra(e.target.value)} placeholder="Jaise: camera lens" /></div>
                                    <button className="ex-btn" onClick={() => { if (extra.trim()) { save([...current.items, { text: extra.trim(), done: false, group: "My items" }]); setExtra(""); } }}>Add</button>
                                </div>
                                <p><button className="ex-btn red sm" onClick={async () => { if (window.confirm("Ye list hata di jaye?")) { await api("/api/packing/" + current._id, "DELETE"); setCurrent(null); load(); } }}>Delete list</button></p>
                            </>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
