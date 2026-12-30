// File: frontend/components/extras/SosButton.js
// Kaam: Floating SOS button: dabane par location ke saath alert support aur emergency contacts ko jata hai.
// Kahan call hota hai: components/AppShell.js (poori site par neeche-left me dikhta hai).
// Export: default SosButton component.
"use client";

// React hooks.
import { useState } from "react";
// Login user aur backend helper.
import { useAuth } from "../../context/AuthContext";
import { api } from "../../lib/api";
import "./extras.css";

export default function SosButton() {
    // Login hai ya nahi.
    const auth = useAuth();
    const user = auth && auth.user;
    // Popup, note, status.
    const [open, setOpen] = useState(false);
    const [note, setNote] = useState("");
    const [busy, setBusy] = useState(false);
    const [result, setResult] = useState(null);

    // getLocation: browser se location maangta hai (na mile to null).
    function getLocation() {
        // Promise: 8 second tak wait.
        return new Promise((resolve) => {
            // Browser me location nahi hai.
            if (!navigator.geolocation) {
                resolve(null);
                return;
            }
            // Location maango.
            navigator.geolocation.getCurrentPosition(
                (pos) => resolve({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
                () => resolve(null),
                { enableHighAccuracy: true, timeout: 8000 },
            );
        });
    }

    // send: SOS bhejta hai.
    async function send() {
        setBusy(true);
        setResult(null);
        // Location lo.
        const where = await getLocation();
        // Backend ko bhejo.
        const response = await api("/api/safety/sos", "POST", { lat: where ? where.lat : null, lng: where ? where.lng : null, note: note });
        // Result dikhao.
        setResult({ ok: response.ok, text: response.data.message || "SOS nahi ja paya. Turant 112 par call karo." });
        setBusy(false);
    }

    return (
        <>
            <button className="sos-fab" aria-label="SOS emergency" title="SOS" onClick={() => { setOpen(true); setResult(null); }}>SOS</button>
            {open && (
                <div className="sos-back" onClick={(e) => { if (e.target === e.currentTarget) { setOpen(false); } }}>
                    <div className="sos-box">
                        <h3>Emergency help</h3>
                        <p className="ex-muted">Jaan ko khatra ho to pehle seedha call karo:</p>
                        <p>
                            <a className="call" href="tel:112">112 Emergency</a>
                            <a className="call" href="tel:100">100 Police</a>
                            <a className="call" href="tel:108">108 Ambulance</a>
                        </p>
                        {!user && <p className="ex-msg err">SOS alert bhejne ke liye pehle <a href="/login">sign in</a> karo. Tab tak upar ke numbers par call karo.</p>}
                        {user && (
                            <>
                                <p className="ex-muted">Neeche button dabane par aapki location (agar allow ki) RK World support aur aapke emergency contacts ko email se chali jayegi.</p>
                                <div className="ex-field"><label>Short message (optional)</label><input value={note} maxLength={300} onChange={(e) => setNote(e.target.value)} placeholder="Jaise: mera accident ho gaya" /></div>
                                {result && <p className={"ex-msg" + (result.ok ? "" : " err")} style={{ marginTop: 12 }}>{result.text}</p>}
                                <p style={{ marginTop: 14 }}>
                                    <button className="ex-btn red" disabled={busy || (result && result.ok)} onClick={send}>{busy ? "Sending..." : "Send SOS alert"}</button>{" "}
                                    <a className="ex-btn alt" style={{ textDecoration: "none", display: "inline-block" }} href="/safety">Emergency contacts</a>
                                </p>
                            </>
                        )}
                        <p style={{ marginTop: 14 }}><button className="ex-btn alt sm" onClick={() => setOpen(false)}>Close</button></p>
                    </div>
                </div>
            )}
        </>
    );
}
