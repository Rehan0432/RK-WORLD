// File: frontend/components/MyBookings.js
// Kaam: User ki saari bookings: ticket/invoice download, date badalna (reschedule), cancel, refund status, review aur booking history.
// Kahan call hota hai: app/my-bookings/page.js aur app/booking/my-bookings/page.js.
// Export: default MyBookings component.
"use client";

// React hooks aur Link.
import { useEffect, useState } from "react";
import Link from "next/link";
// Page ka heading.
import PageHeader from "./PageHeader";
// Ticket download aur backend helper.
import { downloadTicket } from "./BookingCheckout";
import { api, downloadFile, money, when } from "../lib/api";
import "./booking.css";
import "./extras/extras.css";

// statusLabel: status ka padhne layak naam.
function statusLabel(status) {
    // Naam ki list.
    const labels = { confirmed: "Confirmed", cancelled: "Cancelled", awaiting_otp: "OTP pending", awaiting_payment: "Payment pending", failed: "Failed" };
    // Naam ya status hi.
    return labels[status] || status;
}

// refundLabel: refund status ka naam.
function refundLabel(status) {
    // Naam ki list.
    const labels = { refund_started: "Refund in progress (5-7 din)", refund_processed: "Refund completed", refund_failed: "Refund failed, support se baat karo", demo_refund: "Demo refund (koi asli paisa nahi)" };
    // Naam ya status hi.
    return labels[status] || status || "-";
}

// today: aaj ki date YYYY-MM-DD.
function today() {
    return new Date().toISOString().slice(0, 10);
}

export default function MyBookings() {
    // Bookings, page ki state, message.
    const [list, setList] = useState([]);
    const [state, setState] = useState("loading");
    const [message, setMessage] = useState("");
    // Kaunsi booking par kaunsa panel khula hai: { id, mode: reschedule | review | history }.
    const [panel, setPanel] = useState(null);
    // Reschedule ki nayi date aur review ka form.
    const [newDate, setNewDate] = useState("");
    const [review, setReview] = useState({ rating: 5, text: "" });

    // load: bookings laata hai.
    async function load() {
        // api call.
        const result = await api("/api/bookings/mine");
        // Login nahi hai.
        if (result.status === 401) {
            setState("signin");
            return;
        }
        // Server nahi mila.
        if (result.status === 0) {
            setState("error");
            return;
        }
        // Sahi.
        setList(result.data.bookings || []);
        setState("ready");
    }

    // Page khulte hi load.
    useEffect(() => {
        load();
    }, []);

    // cancel: booking cancel.
    async function cancel(item) {
        // Pakka karwao.
        if (!window.confirm("Ye booking cancel karni hai? Refund process shuru ho jayega.")) {
            return;
        }
        setMessage("");
        const result = await api("/api/bookings/" + item.id + "/cancel", "POST");
        setMessage(result.data.message || "");
        load();
    }

    // ticket: ticket PDF.
    async function ticket(item) {
        try {
            await downloadTicket(item.id, item.ticketNo);
        } catch (error) {
            setMessage(error.message);
        }
    }

    // invoice: GST invoice PDF.
    async function invoice(item) {
        try {
            await downloadFile("/api/bookings/" + item.id + "/invoice.pdf", "RK-World-Invoice-" + item.ticketNo + ".pdf");
        } catch (error) {
            setMessage(error.message);
        }
    }

    // reschedule: nayi date.
    async function reschedule(item) {
        setMessage("");
        const result = await api("/api/bookings/" + item.id + "/reschedule", "POST", { date: newDate });
        setMessage(result.data.message || "");
        if (result.ok) {
            setPanel(null);
            setNewDate("");
            load();
        }
    }

    // refreshRefund: Razorpay se refund ka latest status.
    async function refreshRefund(item) {
        const result = await api("/api/bookings/" + item.id + "/refund-status");
        setMessage(result.ok ? "Refund status: " + refundLabel(result.data.refund.status) : result.data.message);
        load();
    }

    // sendReview: review bhejna.
    async function sendReview(item) {
        const result = await api("/api/reviews", "POST", { bookingId: item.id, rating: review.rating, text: review.text });
        setMessage(result.data.message || "");
        if (result.ok) {
            setPanel(null);
            setReview({ rating: 5, text: "" });
            load();
        }
    }

    return (
        <div className="mb-wrap">
            <PageHeader eyebrow="YOUR JOURNEYS" title="My bookings" description="Tickets, seat numbers, invoice, date change, refund status aur review, sab ek jagah." />
            {state === "loading" && <p className="bk-muted">Loading...</p>}
            {state === "error" && <p className="bk-error">Server se connect nahi ho paya. Backend chalu hai?</p>}
            {state === "signin" && <p className="bk-muted">Bookings dekhne ke liye pehle <Link href="/login">sign in</Link> karo.</p>}
            {message && <div className="bk-notice">{message}</div>}
            {state === "ready" && list.length === 0 && (
                <p className="bk-muted">Abhi koi booking nahi hai. <Link href="/flights">Flight</Link>, <Link href="/bus">bus</Link> ya <Link href="/rental">car</Link> book karo.</p>
            )}
            <div className="mb-grid">
                {list.map((item) => {
                    // Reschedule ho sakta hai ya nahi.
                    const canMove = item.status === "confirmed" && item.travelDate > today() && (item.rescheduleCount || 0) < 2;
                    // Is card ka panel.
                    const mode = panel && panel.id === item.id ? panel.mode : "";
                    return (
                        <div className="mb-card" key={item.id}>
                            <div className="mb-head">
                                <span className="mb-kind">{item.kind}</span>
                                <span className={"mb-status " + item.status}>{statusLabel(item.status)}</span>
                            </div>
                            <h3>{item.route}</h3>
                            <div className="mb-meta">
                                <span>Date: {item.travelDate}</span>
                                {item.ticketNo && <span>ID: {item.ticketNo}</span>}
                                {item.pnr && <span>PNR: {item.pnr}</span>}
                                {item.seats && item.seats.length > 0 && <span>{item.kind === "hotel" ? "Room" : "Seat"}: {item.seats.join(", ")}</span>}
                                <span>Paid: {money(item.total)}</span>
                                {item.coupon && item.coupon.code && <span>Coupon {item.coupon.code}: saved {money(item.coupon.discount)}</span>}
                            </div>

                            {item.status === "cancelled" && item.refund && item.refund.status && (
                                <div className="mb-refund">
                                    <b>Refund:</b> {refundLabel(item.refund.status)}{item.refund.amount ? " · " + money(item.refund.amount) : ""}
                                    <div className="ex-muted">{item.refund.requestedAt ? "Requested " + when(item.refund.requestedAt) : ""}{item.refund.processedAt ? " · Completed " + when(item.refund.processedAt) : ""}</div>
                                    {item.refund.status === "refund_started" && <p style={{ margin: "8px 0 0" }}><button className="ex-btn alt sm" onClick={() => refreshRefund(item)}>Check refund status</button></p>}
                                </div>
                            )}

                            {(item.status === "confirmed" || item.status === "cancelled") && (
                                <div className="mb-actions">
                                    <button className="ex-btn sm" onClick={() => ticket(item)}>Ticket PDF</button>
                                    <button className="ex-btn alt sm" onClick={() => invoice(item)}>Invoice</button>
                                    {canMove && <button className="ex-btn alt sm" onClick={() => setPanel(mode === "reschedule" ? null : { id: item.id, mode: "reschedule" })}>Change date</button>}
                                    {item.status === "confirmed" && !item.reviewed && <button className="ex-btn alt sm" onClick={() => setPanel(mode === "review" ? null : { id: item.id, mode: "review" })}>Rate trip</button>}
                                    <button className="ex-btn alt sm" onClick={() => setPanel(mode === "history" ? null : { id: item.id, mode: "history" })}>History</button>
                                    {item.status === "confirmed" && <button className="ex-btn red sm" onClick={() => cancel(item)}>Cancel booking</button>}
                                </div>
                            )}

                            {mode === "reschedule" && (
                                <div className="mb-extra">
                                    <div className="ex-row">
                                        <div className="ex-field"><label>New date ({2 - (item.rescheduleCount || 0)} change left)</label><input type="date" min={today()} value={newDate} onChange={(e) => setNewDate(e.target.value)} /></div>
                                        <button className="ex-btn sm" disabled={!newDate} onClick={() => reschedule(item)}>Confirm new date</button>
                                    </div>
                                    <p className="ex-muted" style={{ margin: 0 }}>Seats wahi rehti hain agar khaali hon. Nayi ticket email par aa jayegi.</p>
                                </div>
                            )}
                            {mode === "review" && (
                                <div className="mb-extra">
                                    <div className="ex-star-pick">{[1, 2, 3, 4, 5].map((n) => <button type="button" key={n} className={n <= review.rating ? "on" : ""} onClick={() => setReview({ ...review, rating: n })}>★</button>)}</div>
                                    <div className="ex-field"><textarea maxLength={600} placeholder="Trip kaisa raha?" value={review.text} onChange={(e) => setReview({ ...review, text: e.target.value })} /></div>
                                    <p><button className="ex-btn sm" onClick={() => sendReview(item)}>Submit review</button></p>
                                </div>
                            )}
                            {mode === "history" && (
                                <div className="mb-extra">
                                    <ul className="mb-timeline">
                                        {(item.history || []).map((h, i) => <li key={i}><b>{h.event}</b> · {when(h.at)}<div>{h.note}</div></li>)}
                                    </ul>
                                    {(item.history || []).length === 0 && <span className="ex-muted">Koi history nahi.</span>}
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
