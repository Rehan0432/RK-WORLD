// File: admin-panel/components/Profile.js
// Kaam: Admin ki apni profile: naam, phone, photo, aur (staff ke liye) password badalna.
"use client";

import { useEffect, useState } from "react";
import { api, formatDate } from "../lib/api";

// Profile: koi prop nahi
export default function Profile({ onSaved }) {
    // profile: server se aayi profile
    const [profile, setProfile] = useState(null);
    // name, phone, photo: form ki values
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [photo, setPhoto] = useState("");
    // password form
    const [oldPass, setOldPass] = useState("");
    const [newPass, setNewPass] = useState("");
    // message: natija
    const [message, setMessage] = useState("");

    // useEffect: pehli baar profile lao
    useEffect(() => {
        api("/api/admin/profile").then((r) => {
            if (r.ok) {
                setProfile(r.data.profile);
                setName(r.data.profile.name || "");
                setPhone(r.data.profile.phone || "");
                setPhoto(r.data.profile.photo || "");
            } else {
                setMessage(r.data.message);
            }
        });
    }, []);

    // pickPhoto: photo ko chhota karke (200px) data URL banata hai
    function pickPhoto(event) {
        const file = event.target.files && event.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
            const img = new Image();
            img.onload = () => {
                const size = 200;
                const canvas = document.createElement("canvas");
                canvas.width = size;
                canvas.height = size;
                const ctx = canvas.getContext("2d");
                const min = Math.min(img.width, img.height);
                ctx.drawImage(img, (img.width - min) / 2, (img.height - min) / 2, min, min, 0, 0, size, size);
                setPhoto(canvas.toDataURL("image/jpeg", 0.8));
            };
            img.src = reader.result;
        };
        reader.readAsDataURL(file);
    }

    // save: profile save karta hai
    async function save(event) {
        event.preventDefault();
        const r = await api("/api/admin/profile", "PUT", { name: name, phone: phone, photo: photo });
        setMessage(r.data.message);
        if (r.ok) {
            setProfile(r.data.profile);
            if (onSaved) onSaved(r.data.profile);
        }
    }

    // changePassword: sirf staff ke liye
    async function changePassword(event) {
        event.preventDefault();
        const r = await api("/api/admin/profile/password", "PUT", { currentPassword: oldPass, newPassword: newPass });
        setMessage(r.data.message);
        if (r.ok) {
            setOldPass("");
            setNewPass("");
        }
    }

    // load nahi hua
    if (!profile) return <p className="ad-muted">{message || "Loading..."}</p>;

    // return: UI
    return (
        <div className="ad-two">
            <div className="ad-panel">
                <h3>My profile</h3>
                {message ? <p className="ad-note">{message}</p> : null}
                <form className="ad-grid-form" onSubmit={save}>
                    <div className="ad-profile-photo">
                        {photo ? <img src={photo.startsWith("/uploads/") ? (process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000") + photo : photo} alt="Admin" /> : <span>{(name || "A").slice(0, 1).toUpperCase()}</span>}
                        <input type="file" accept="image/*" onChange={pickPhoto} />
                    </div>
                    <label>Name<input value={name} onChange={(e) => setName(e.target.value)} /></label>
                    <label>Phone<input value={phone} onChange={(e) => setPhone(e.target.value)} /></label>
                    <label>Email<input value={profile.email} disabled /></label>
                    <label>Role<input value={profile.role} disabled /></label>
                    <button className="ad-btn gold">Save profile</button>
                </form>
                {profile.lastLogin ? <p className="ad-muted">Last login: {formatDate(profile.lastLogin)}</p> : null}
            </div>

            <div className="ad-panel">
                <h3>Password</h3>
                {profile.role === "owner" ? (
                    <p className="ad-muted">Owner ka password backend/.env me ADMIN_PASSWORD se badalta hai (badalne ke baad backend restart karo).</p>
                ) : (
                    <form className="ad-grid-form" onSubmit={changePassword}>
                        <label>Old password<input type="password" value={oldPass} onChange={(e) => setOldPass(e.target.value)} /></label>
                        <label>New password (8+ characters)<input type="password" value={newPass} onChange={(e) => setNewPass(e.target.value)} /></label>
                        <button className="ad-btn gold">Change password</button>
                    </form>
                )}
            </div>
        </div>
    );
}
