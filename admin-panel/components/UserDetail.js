// File: admin-panel/components/UserDetail.js
// Kaam: Admin kisi user par click kare to uski SAARI jaankari ek jagah: profile, trips, bookings, kharch, documents (masked), tickets, reviews, alerts, emergency contacts.
"use client";

import { useEffect, useState } from "react";
import { api, formatDate } from "../lib/api";
import Modal from "./Modal";

// rupees: paise ko "Rs 1,234" me badalta hai
function rupees(n) {
    return "Rs " + Number(n || 0).toLocaleString("en-IN");
}

// UserDetail: userId aur onClose leta hai
export default function UserDetail({ userId, onClose }) {
    // data: server se aaya poora user ka data
    const [data, setData] = useState(null);
    // error: koi galti ho to message
    const [error, setError] = useState("");
    // tab: abhi kaunsa hissa khula hai
    const [tab, setTab] = useState("trips");

    // useEffect: popup khulte hi user ka data mangwate hain
    useEffect(() => {
        // api call: /users/:id/full
        api("/api/admin/users/" + userId + "/full").then((r) => {
            // ok ho to data rakho, warna error
            if (r.ok) setData(r.data);
            else setError(r.data.message || "Load nahi hua.");
        });
    }, [userId]);

    // load ho raha ho to ye
    if (!data) {
        return (
            <Modal title="User details" onClose={onClose}>
                <p className="ad-muted">{error || "Loading..."}</p>
            </Modal>
        );
    }

    // user aur summary alag nikaalte hain
    const u = data.user;
    const s = data.summary;
    // tabs ki list: [key, label, ginti]
    const tabs = [
        ["trips", "Trips", data.trips.length],
        ["bookings", "Bookings", data.bookings.length],
        ["expenses", "Expenses", data.expenses.length],
        ["documents", "Documents", data.documents.length],
        ["tickets", "Tickets", data.tickets.length],
        ["reviews", "Reviews", data.reviews.length],
        ["alerts", "Price alerts", data.alerts.length],
        ["contacts", "Emergency", data.emergencyContacts.length],
    ];

    // return: popup ka UI
    return (
        <Modal title={u.name} onClose={onClose} wide>
            {/* upar: user ki basic jaankari */}
            <div className="ad-ud-head">
                <div>
                    <p><b>Email:</b> {u.email}</p>
                    <p><b>Phone:</b> {u.phone ? (u.countryCode || "") + " " + u.phone : "-"}</p>
                    <p><b>Joined:</b> {formatDate(u.createdAt)}</p>
                </div>
                <div>
                    <p><b>Status:</b> {u.status || "active"}</p>
                    <p><b>Plan:</b> {u.subscription && u.subscription.plan ? u.subscription.plan : "free"}</p>
                    <p><b>Role:</b> {u.role || "user"}</p>
                </div>
            </div>

            {/* summary ke chhote cards */}
            <div className="ad-ud-stats">
                <div><span>Trips</span><b>{s.trips}</b></div>
                <div><span>Bookings</span><b>{s.bookings}</b></div>
                <div><span>Confirmed</span><b>{s.confirmed}</b></div>
                <div><span>Total paid</span><b>{rupees(s.paid)}</b></div>
                <div><span>Expenses</span><b>{rupees(s.spent)}</b></div>
                <div><span>Journals</span><b>{s.journals}</b></div>
                <div><span>Tickets</span><b>{s.tickets}</b></div>
            </div>

            {/* tabs ke buttons */}
            <div className="ad-ud-tabs">
                {tabs.map((t) => (
                    <button key={t[0]} className={tab === t[0] ? "active" : ""} onClick={() => setTab(t[0])}>
                        {t[1]} ({t[2]})
                    </button>
                ))}
            </div>

            {/* chune hue tab ka content */}
            <div className="ad-table-wrap">
                {tab === "trips" ? (
                    <table className="ad-table">
                        <thead><tr><th>Trip</th><th>Destination</th><th>Dates</th><th>Created</th></tr></thead>
                        <tbody>
                            {data.trips.map((t) => (
                                <tr key={t._id}>
                                    <td>{t.title || t.name || "Trip"}</td>
                                    <td>{t.destination || t.to || "-"}</td>
                                    <td>{(t.startDate ? new Date(t.startDate).toLocaleDateString("en-IN") : "-") + (t.endDate ? " to " + new Date(t.endDate).toLocaleDateString("en-IN") : "")}</td>
                                    <td>{formatDate(t.createdAt)}</td>
                                </tr>
                            ))}
                            {data.trips.length === 0 ? <tr><td colSpan="4" className="ad-muted">No trips.</td></tr> : null}
                        </tbody>
                    </table>
                ) : null}

                {tab === "bookings" ? (
                    <table className="ad-table">
                        <thead><tr><th>PNR</th><th>Type</th><th>Route</th><th>Travel</th><th>Total</th><th>Status</th><th>Refund</th></tr></thead>
                        <tbody>
                            {data.bookings.map((b) => (
                                <tr key={b._id}>
                                    <td>{b.pnr || "-"}</td>
                                    <td>{b.kind}</td>
                                    <td>{b.route}{b.seats && b.seats.length ? <small> Seats: {b.seats.join(", ")}</small> : null}</td>
                                    <td>{b.travelDate || "-"}</td>
                                    <td>{rupees(b.total)}{b.coupon && b.coupon.code ? <small> Coupon {b.coupon.code}</small> : null}</td>
                                    <td><span className={"ad-tag " + b.status}>{b.status}</span></td>
                                    <td>{b.refund && b.refund.status ? b.refund.status + " (" + rupees(b.refund.amount) + ")" : "-"}</td>
                                </tr>
                            ))}
                            {data.bookings.length === 0 ? <tr><td colSpan="7" className="ad-muted">No bookings.</td></tr> : null}
                        </tbody>
                    </table>
                ) : null}

                {tab === "expenses" ? (
                    <table className="ad-table">
                        <thead><tr><th>Title</th><th>Category</th><th>Amount</th><th>Date</th></tr></thead>
                        <tbody>
                            {data.expenses.map((e) => (
                                <tr key={e._id}>
                                    <td>{e.title || e.note || "-"}</td>
                                    <td>{e.category || "-"}</td>
                                    <td>{rupees(e.amount)}</td>
                                    <td>{formatDate(e.spentAt)}</td>
                                </tr>
                            ))}
                            {data.expenses.length === 0 ? <tr><td colSpan="4" className="ad-muted">No expenses.</td></tr> : null}
                        </tbody>
                    </table>
                ) : null}

                {tab === "documents" ? (
                    <table className="ad-table">
                        <thead><tr><th>Type</th><th>Holder</th><th>Number</th><th>Country</th><th>Expiry</th></tr></thead>
                        <tbody>
                            {data.documents.map((d) => (
                                <tr key={d._id}>
                                    <td>{d.type}</td>
                                    <td>{d.holderName || "-"}</td>
                                    <td>{d.masked}</td>
                                    <td>{d.country || "-"}</td>
                                    <td>{d.expiryDate ? formatDate(d.expiryDate) : "-"}</td>
                                </tr>
                            ))}
                            {data.documents.length === 0 ? <tr><td colSpan="5" className="ad-muted">No documents (numbers are always masked).</td></tr> : null}
                        </tbody>
                    </table>
                ) : null}

                {tab === "tickets" ? (
                    <table className="ad-table">
                        <thead><tr><th>Ref</th><th>Subject</th><th>Category</th><th>Status</th><th>Updated</th></tr></thead>
                        <tbody>
                            {data.tickets.map((t) => (
                                <tr key={t._id}>
                                    <td>{t.ref}</td>
                                    <td>{t.subject}{t.priority === "high" ? <span className="ad-tag failed"> SOS/high</span> : null}</td>
                                    <td>{t.category}</td>
                                    <td>{t.status}</td>
                                    <td>{formatDate(t.updatedAt)}</td>
                                </tr>
                            ))}
                            {data.tickets.length === 0 ? <tr><td colSpan="5" className="ad-muted">No tickets.</td></tr> : null}
                        </tbody>
                    </table>
                ) : null}

                {tab === "reviews" ? (
                    <table className="ad-table">
                        <thead><tr><th>Rating</th><th>Trip</th><th>Review</th><th>Date</th></tr></thead>
                        <tbody>
                            {data.reviews.map((r) => (
                                <tr key={r._id}>
                                    <td>{"★".repeat(r.rating)}</td>
                                    <td>{r.place || r.kind}</td>
                                    <td>{r.text || "-"}</td>
                                    <td>{formatDate(r.createdAt)}</td>
                                </tr>
                            ))}
                            {data.reviews.length === 0 ? <tr><td colSpan="4" className="ad-muted">No reviews.</td></tr> : null}
                        </tbody>
                    </table>
                ) : null}

                {tab === "alerts" ? (
                    <table className="ad-table">
                        <thead><tr><th>Route</th><th>Target</th><th>Status</th><th>Created</th></tr></thead>
                        <tbody>
                            {data.alerts.map((a) => (
                                <tr key={a._id}>
                                    <td>{(a.from || "") + " to " + (a.to || "") + (a.date ? " (" + a.date + ")" : "")}</td>
                                    <td>{rupees(a.targetPrice)}</td>
                                    <td>{a.active === false ? "done" : "watching"}</td>
                                    <td>{formatDate(a.createdAt)}</td>
                                </tr>
                            ))}
                            {data.alerts.length === 0 ? <tr><td colSpan="4" className="ad-muted">No alerts.</td></tr> : null}
                        </tbody>
                    </table>
                ) : null}

                {tab === "contacts" ? (
                    <table className="ad-table">
                        <thead><tr><th>Name</th><th>Phone</th><th>Email</th><th>Relation</th></tr></thead>
                        <tbody>
                            {data.emergencyContacts.map((c, i) => (
                                <tr key={i}>
                                    <td>{c.name}</td><td>{c.phone || "-"}</td><td>{c.email || "-"}</td><td>{c.relation || "-"}</td>
                                </tr>
                            ))}
                            {data.emergencyContacts.length === 0 ? <tr><td colSpan="4" className="ad-muted">No emergency contacts.</td></tr> : null}
                        </tbody>
                    </table>
                ) : null}
            </div>
        </Modal>
    );
}
