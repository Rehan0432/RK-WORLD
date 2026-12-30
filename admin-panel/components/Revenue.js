// File: admin-panel/components/Revenue.js
// Kaam: Kamai ke charts (din / hafta / mahina), service-wise hissa, aur Bookings / Users ko CSV ya Excel me export karna.
"use client";

import { useEffect, useState } from "react";
import { api, API } from "../lib/api";

// rupees: "Rs 1,234"
function rupees(n) {
    return "Rs " + Number(n || 0).toLocaleString("en-IN");
}

// Revenue: koi prop nahi
export default function Revenue() {
    const [range, setRange] = useState("day");
    const [data, setData] = useState(null);
    const [message, setMessage] = useState("");

    // useEffect: range badalte hi chart dobara
    useEffect(() => {
        api("/api/admin/revenue?range=" + range).then((r) => {
            if (r.ok) setData(r.data);
            else setMessage(r.data.message);
        });
    }, [range]);

    // download: file ko blob banakar download karata hai (cookie ke saath)
    async function download(what, format) {
        try {
            const res = await fetch(API + "/api/admin/export/" + what + (format === "xls" ? "?format=xls" : ""), { credentials: "include" });
            if (!res.ok) {
                const j = await res.json().catch(() => ({}));
                setMessage(j.message || "Export nahi hua.");
                return;
            }
            const blob = await res.blob();
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = what + (format === "xls" ? ".xls" : ".csv");
            document.body.appendChild(a);
            a.click();
            a.remove();
            URL.revokeObjectURL(url);
        } catch (error) {
            setMessage("Export nahi hua.");
        }
    }

    // chart ke liye sabse bada value
    const max = data ? Math.max(1, ...data.series.map((x) => x.revenue)) : 1;
    // chart ka size
    const W = 720;
    const H = 220;
    const n = data ? data.series.length : 1;
    const bw = W / n;

    return (
        <div>
            {message ? <p className="ad-note">{message}</p> : null}
            <div className="ad-toolbar">
                {["day", "week", "month"].map((r) => (
                    <button key={r} className={"ad-btn " + (range === r ? "gold" : "")} onClick={() => setRange(r)}>
                        {r === "day" ? "Daily (30 days)" : r === "week" ? "Weekly (12 weeks)" : "Monthly (12 months)"}
                    </button>
                ))}
            </div>

            {data ? (
                <div>
                    <div className="ad-cards">
                        <div className="ad-card"><span>Revenue</span><b>{rupees(data.totals.revenue)}</b></div>
                        <div className="ad-card"><span>Refunds</span><b>{rupees(data.totals.refunds)}</b></div>
                        <div className="ad-card"><span>Net</span><b>{rupees(data.totals.net)}</b></div>
                        <div className="ad-card"><span>Paid bookings</span><b>{data.totals.bookings}</b></div>
                    </div>

                    <div className="ad-panel">
                        <h3>Revenue chart</h3>
                        <svg viewBox={"0 0 " + W + " " + (H + 30)} className="ad-chart" role="img" aria-label="Revenue chart">
                            {data.series.map((x, i) => {
                                const h = (x.revenue / max) * H;
                                return (
                                    <g key={x.label}>
                                        <rect x={i * bw + 3} y={H - h} width={Math.max(bw - 6, 2)} height={h} rx="3" fill="#b08d57">
                                            <title>{x.label + ": " + rupees(x.revenue) + " (" + x.bookings + " bookings)"}</title>
                                        </rect>
                                        {n <= 12 || i % 5 === 0 ? (
                                            <text x={i * bw + bw / 2} y={H + 16} textAnchor="middle" fontSize="10" fill="#6b6f64">{x.label.slice(-5)}</text>
                                        ) : null}
                                    </g>
                                );
                            })}
                            <line x1="0" y1={H} x2={W} y2={H} stroke="#e4dcc8" />
                        </svg>
                    </div>

                    <div className="ad-panel">
                        <h3>By service</h3>
                        {Object.keys(data.byKind).length === 0 ? <p className="ad-muted">Abhi koi paid booking nahi.</p> : null}
                        {Object.keys(data.byKind).map((k) => (
                            <div className="ad-bar-row" key={k}>
                                <span>{k}</span>
                                <div className="ad-bar"><i style={{ width: Math.round((data.byKind[k] / Math.max(1, ...Object.values(data.byKind))) * 100) + "%" }} /></div>
                                <b>{rupees(data.byKind[k])}</b>
                            </div>
                        ))}
                    </div>
                </div>
            ) : <p className="ad-muted">Loading...</p>}

            <div className="ad-panel">
                <h3>Export</h3>
                <div className="ad-actions">
                    <button className="ad-btn" onClick={() => download("bookings", "csv")}>Bookings CSV</button>
                    <button className="ad-btn" onClick={() => download("bookings", "xls")}>Bookings Excel</button>
                    <button className="ad-btn" onClick={() => download("users", "csv")}>Users CSV</button>
                    <button className="ad-btn" onClick={() => download("users", "xls")}>Users Excel</button>
                </div>
                <p className="ad-muted">Export sirf owner aur finance role ke liye hai.</p>
            </div>
        </div>
    );
}
