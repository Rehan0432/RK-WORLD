// File: frontend/components/extras/AccountSettings.js
// Kaam: Account settings: password badalna, email badalna (OTP se), account delete karna.
// Kahan call hota hai: app/account/page.js.
// Export: default AccountSettings component.
"use client";

import { useState } from "react";
import PageHeader from "../PageHeader";
import NeedLogin from "./NeedLogin";
import { useAuth } from "../../context/AuthContext";
import { api } from "../../lib/api";
import "./extras.css";

// Note: ek chhota message box.
function Note({ note }) {
    // Khaali ho to kuch nahi.
    if (!note || !note.text) {
        return null;
    }
    return <div className={"ex-msg" + (note.ok ? "" : " err")}>{note.text}</div>;
}

export default function AccountSettings() {
    // Login user.
    const auth = useAuth();
    const user = auth && auth.user;
    // Password form.
    const [pw, setPw] = useState({ currentPassword: "", newPassword: "", again: "" });
    const [pwNote, setPwNote] = useState(null);
    // Email form (step 1: email+password, step 2: OTP).
    const [em, setEm] = useState({ newEmail: "", password: "", otp: "" });
    const [emStep, setEmStep] = useState(1);
    const [emNote, setEmNote] = useState(null);
    // Delete form.
    const [del, setDel] = useState({ password: "", confirm: "" });
    const [delNote, setDelNote] = useState(null);

    // changePassword.
    async function changePassword(event) {
        event.preventDefault();
        if (pw.newPassword !== pw.again) {
            setPwNote({ text: "Dono naye password same nahi hain.", ok: false });
            return;
        }
        const result = await api("/api/auth/password", "PUT", { currentPassword: pw.currentPassword, newPassword: pw.newPassword });
        setPwNote({ text: result.data.message, ok: result.ok });
        if (result.ok) {
            setPw({ currentPassword: "", newPassword: "", again: "" });
        }
    }

    // requestEmail: naye email par OTP.
    async function requestEmail(event) {
        event.preventDefault();
        const result = await api("/api/auth/email/request", "POST", { newEmail: em.newEmail, password: em.password });
        setEmNote({ text: result.data.message, ok: result.ok });
        if (result.ok) {
            setEmStep(2);
        }
    }

    // verifyEmail: OTP se email badalna.
    async function verifyEmail(event) {
        event.preventDefault();
        const result = await api("/api/auth/email/verify", "POST", { newEmail: em.newEmail, otp: em.otp });
        setEmNote({ text: result.data.message, ok: result.ok });
        if (result.ok) {
            setEmStep(1);
            setEm({ newEmail: "", password: "", otp: "" });
            auth.refreshUser();
        }
    }

    // deleteAccount.
    async function deleteAccount(event) {
        event.preventDefault();
        if (!window.confirm("Account hamesha ke liye delete ho jayega. Pakka?")) {
            return;
        }
        const result = await api("/api/auth/account", "DELETE", del);
        setDelNote({ text: result.data.message, ok: result.ok });
        if (result.ok) {
            window.location.href = "/";
        }
    }

    return (
        <div className="ex-wrap">
            <PageHeader eyebrow="ACCOUNT" title="Account settings" description="Password, email aur account ki suraksha yahan se sambhalo." />
            {!user && <NeedLogin what="Account settings" />}
            {user && (
                <>
                    <form className="ex-card" onSubmit={changePassword}>
                        <h3>Change password</h3>
                        <Note note={pwNote} />
                        <div className="ex-row">
                            <div className="ex-field"><label>Current password</label><input type="password" required value={pw.currentPassword} onChange={(e) => setPw({ ...pw, currentPassword: e.target.value })} /></div>
                            <div className="ex-field"><label>New password (8+ characters)</label><input type="password" required minLength={8} value={pw.newPassword} onChange={(e) => setPw({ ...pw, newPassword: e.target.value })} /></div>
                            <div className="ex-field"><label>New password again</label><input type="password" required minLength={8} value={pw.again} onChange={(e) => setPw({ ...pw, again: e.target.value })} /></div>
                        </div>
                        <button className="ex-btn" type="submit">Update password</button>
                    </form>

                    <form className="ex-card" onSubmit={emStep === 1 ? requestEmail : verifyEmail}>
                        <h3>Change email</h3>
                        <p className="ex-sub">Abhi ka email: <b>{user.email}</b>. Naye email par 6 digit code jayega.</p>
                        <Note note={emNote} />
                        {emStep === 1 ? (
                            <div className="ex-row">
                                <div className="ex-field"><label>New email</label><input type="email" required value={em.newEmail} onChange={(e) => setEm({ ...em, newEmail: e.target.value })} /></div>
                                <div className="ex-field"><label>Your password</label><input type="password" required value={em.password} onChange={(e) => setEm({ ...em, password: e.target.value })} /></div>
                            </div>
                        ) : (
                            <div className="ex-row">
                                <div className="ex-field"><label>6 digit code sent to {em.newEmail}</label><input inputMode="numeric" maxLength={6} required value={em.otp} onChange={(e) => setEm({ ...em, otp: e.target.value })} /></div>
                            </div>
                        )}
                        <button className="ex-btn" type="submit">{emStep === 1 ? "Send code" : "Confirm email"}</button>{" "}
                        {emStep === 2 && <button className="ex-btn alt" type="button" onClick={() => setEmStep(1)}>Back</button>}
                    </form>

                    <form className="ex-card" onSubmit={deleteAccount} style={{ borderTopColor: "#9b2c2c" }}>
                        <h3 style={{ color: "#9b2c2c" }}>Delete account</h3>
                        <p className="ex-sub">Aapka profile, documents, trips, kharche aur notifications hamesha ke liye hat jayenge. Paise ke records (bookings) accounts ke liye rakhe jate hain.</p>
                        <Note note={delNote} />
                        <div className="ex-row">
                            <div className="ex-field"><label>Password</label><input type="password" required value={del.password} onChange={(e) => setDel({ ...del, password: e.target.value })} /></div>
                            <div className="ex-field"><label>Type DELETE to confirm</label><input required value={del.confirm} onChange={(e) => setDel({ ...del, confirm: e.target.value })} /></div>
                        </div>
                        <button className="ex-btn red" type="submit">Delete my account</button>
                    </form>
                </>
            )}
        </div>
    );
}
