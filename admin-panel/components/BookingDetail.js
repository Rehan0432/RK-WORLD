// File: admin-panel/components/BookingDetail.js
// Kaam: Ek booking ki poori detail + status badalna + refund dena (admin).
"use client";

import { useEffect, useState } from "react";
import { api, formatDate } from "../lib/api";
import Modal from "./Modal";

// rupees: number ko "Rs 1,234" banata hai
function rupees(n) {
    return "Rs " + Number(n || 0).toLocaleString("en-IN");
}

// BookingDetail: bookingId, onClose, onChanged leta hai
export default function BookingDetail({ bookingId, onClose, onChanged }) {
    // booking: server se aayi booking
    const [booking, setBooking] = useState(null);
    // route: "Delhi to Goa" jaisa text
    const [route, setRoute] = useState("");
    // message: kaam ka natija
    const [message, setMessage] = useState("");
    // amount: refund ki raashi
    const [amount, setAmount] = useState("");
    // busy: kaam chal raha hai to buttons band
    const [busy, setBusy] = useState(false);

    // load: booking ka data laata hai
    async function load() {
        const r = await api("/api/admin/bookings/" + bookingId);
        if (r.ok) {
            setBooking(r.data.booking);
            setRoute(r.data.route);
            setAmount(String(r.data.booking.total || ""));
        } else {
            setMessage(r.data.message);
        }
    }

    // useEffect: popup khulte hi load
    useEffect(() => {
        load();
    }, [bookingId]);

    // setStatus: confirmed / cancelled / failed
    async function setStatus(next) {
        if (!window.confirm("Status " + next + " karna hai?")) return;
        setBusy(true);
        const r = await api("/api/admin/bookings/" + bookingId + "/status", "PUT", { status: next });
        setMessage(r.data.message);
        setBusy(false);
        if (r.ok) {
            await load();
            if (onChanged) onChanged();
        }
    }

    // doRefund: refund shuru karta hai
    async function doRefund() {
        if (!window.confirm("Rs " + amount + " refund karna hai?")) return;
        setBusy(true);
        const r = await api("/api/admin/bookings/" + bookingId + "/refund", "POST", { amount: Number(amount) });
        setMessage(r.data.message);
        setBusy(false);
        if (r.ok) {
            await load();
            if (onChanged) onChanged();
        }
    }

    // load nahi hua
    if (!booking) {
        return (
            <Modal title="Booking" onClose={onClose}>
                <p className="ad-muted">{message || "Loading..."}</p>
            </Modal>
        );
    }

    // refund aur payment chhote naam se
    const refund = booking.refund || {};
    const pay = booking.payment || {};
    const canRefund = pay.status === "paid" && !refund.status;

    // return: popup ka UI
    return (
        <Modal title={"Booking " + (booking.pnr || "")} onClose={onClose} wide>
            {message ? <p className="ad-note">{message}</p> : null}

            <div className="ad-ud-head">
                <div>
                    <p><b>Type:</b> {booking.kind}</p>
                    <p><b>Route:</b> {route}</p>
                    <p><b>Travel date:</b> {booking.travelDate || "-"}</p>
                    <p><b>Ticket no:</b> {booking.ticketNo || "-"}</p>
                    <p><b>Seats:</b> {booking.seats && booking.seats.length ? booking.seats.join(", ") : "-"}</p>
                </div>
                <div>
                    <p><b>User:</b> {booking.user ? booking.user.name + " (" + booking.user.email + ")" : booking.name}</p>
                    <p><b>Phone:</b> {booking.user && booking.user.phone ? booking.user.phone : "-"}</p>
                    <p><b>Status:</b> <span className={"ad-tag " + booking.status}>{booking.status}</span></p>
                    <p><b>Payment:</b> {pay.status || "-"}</p>
                    <p><b>Total:</b> {rupees(booking.total)}{booking.coupon && booking.coupon.code ? " (coupon " + booking.coupon.code + ")" : ""}</p>
                </div>
            </div>

            {/* passengers */}
            <h4>Passengers</h4>
            <ul className="ad-ud-list">
                {(booking.passengers || []).map((p, i) => (
                    <li key={i}>{(p.name || "-") + (p.age ? ", " + p.age + " yrs" : "") + (p.gender ? ", " + p.gender : "")}</li>
                ))}
                {(booking.passengers || []).length === 0 ? <li className="ad-muted">No passenger list.</li> : null}
            </ul>

            {/* refund ki sthiti */}
            {refund.status ? (
                <p className="ad-note">Refund: {refund.status} | {rupees(refund.amount)} | {formatDate(refund.requestedAt)}</p>
            ) : null}

            {/* admin ke kaam: status badlo */}
            <div className="ad-toolbar">
                <button className="ad-btn gold" disabled={busy} onClick={() => setStatus("confirmed")}>Mark confirmed</button>
                <button className="ad-btn" disabled={busy} onClick={() => setStatus("failed")}>Mark failed</button>
                <button className="ad-btn danger" disabled={busy} onClick={() => setStatus("cancelled")}>Cancel</button>
            </div>

            {/* refund dena */}
            {canRefund ? (
                <div className="ad-toolbar">
                    <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="Refund amount" />
                    <button className="ad-btn danger" disabled={busy} onClick={doRefund}>Give refund</button>
                </div>
            ) : (
                <p className="ad-muted">{refund.status ? "Refund pehle hi ho chuka hai." : "Refund tabhi ho sakta hai jab payment paid ho."}</p>
            )}

            {/* history */}
            <h4>History</h4>
            <ul className="ad-ud-list">
                {(booking.history || []).map((h, i) => (
                    <li key={i}>{formatDate(h.at)} - {h.event}{h.note ? ": " + h.note : ""}</li>
                ))}
                {(booking.history || []).length === 0 ? <li className="ad-muted">No history.</li> : null}
            </ul>
        </Modal>
    );
}
