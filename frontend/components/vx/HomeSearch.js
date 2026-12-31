"use client";
// File: frontend/components/vx/HomeSearch.js
// Elevated floating search dock for Flights & Hotels with quick concierge shortcuts.

import { useState } from "react";
import { useRouter } from "next/navigation";
import NavLink from "../NavLink";
import {
    Plane,
    Hotel,
    Search,
    ArrowLeftRight,
    Sparkles,
    Compass,
} from "lucide-react";
import Autocomplete, { airportItems, hotelItems } from "./Autocomplete";
import { resolveCode, today } from "../../lib/serp";

export default function HomeSearch() {
    const router = useRouter();
    const [tab, setTab] = useState("flights");
    const [error, setError] = useState("");
    const [from, setFrom] = useState({
        text: "Delhi (DEL)",
        code: "DEL",
    });
    const [to, setTo] = useState({
        text: "",
        code: "",
    });
    const [date, setDate] = useState(today(14));
    const [returnDate, setReturnDate] = useState("");
    const [adults, setAdults] = useState("1");
    const [place, setPlace] = useState("");
    const [checkIn, setCheckIn] = useState(today(14));
    const [checkOut, setCheckOut] = useState(today(16));
    const [guests, setGuests] = useState("2");

    function swap() {
        setFrom(to.text ? to : from);
        setTo(from);
    }

    function submit(event) {
        event.preventDefault();
        setError("");
        if (tab === "flights") {
            const fromCode = resolveCode(from.text, from.code);
            const toCode = resolveCode(to.text, to.code);
            if (!fromCode || !toCode) {
                setError(
                    "Choose airports from the suggestions, or type a 3-letter code like DEL.",
                );
                return;
            }
            const params = new URLSearchParams({
                tab: "flights",
                from: fromCode,
                to: toCode,
                date,
                adults,
            });
            if (returnDate) params.set("returnDate", returnDate);
            router.push("/live-search?" + params.toString());
        } else {
            if (!place.trim()) {
                setError("Enter a city or hotel name.");
                return;
            }
            router.push(
                "/live-search?" +
                    new URLSearchParams({
                        tab: "hotels",
                        q: place.trim(),
                        checkIn,
                        checkOut,
                        adults: guests,
                    }).toString(),
            );
        }
    }

    return (
        <form className="vx-search" onSubmit={submit}>
            <div className="vx-search-bar-top">
                <div className="vx-search-tabs" role="tablist">
                    <button
                        type="button"
                        role="tab"
                        aria-selected={tab === "flights"}
                        className={tab === "flights" ? "active" : ""}
                        onClick={() => setTab("flights")}
                    >
                        <Plane size={15} /> Flights
                    </button>
                    <button
                        type="button"
                        role="tab"
                        aria-selected={tab === "hotels"}
                        className={tab === "hotels" ? "active" : ""}
                        onClick={() => setTab("hotels")}
                    >
                        <Hotel size={15} /> Hotels &amp; Stays
                    </button>
                </div>
                <div className="vx-search-shortcuts">
                    <NavLink href="/packages">
                        <Compass size={13} /> Packages
                    </NavLink>
                    <NavLink href="/planner">
                        <Sparkles size={13} /> AI Planner
                    </NavLink>
                </div>
            </div>

            {tab === "flights" ? (
                <div className="vx-search-grid flights">
                    <Autocomplete
                        label="FROM"
                        value={from.text}
                        placeholder="City or airport"
                        path="flight-autocomplete"
                        toItems={airportItems}
                        onChange={(text) => setFrom({ text, code: "" })}
                        onPick={(item) => setFrom({ text: item.label, code: item.code })}
                    />
                    <button
                        type="button"
                        className="vx-swap"
                        onClick={swap}
                        aria-label="Swap airports"
                    >
                        <ArrowLeftRight size={16} />
                    </button>
                    <Autocomplete
                        label="TO"
                        value={to.text}
                        placeholder="Where to?"
                        path="flight-autocomplete"
                        toItems={airportItems}
                        onChange={(text) => setTo({ text, code: "" })}
                        onPick={(item) => setTo({ text: item.label, code: item.code })}
                    />
                    <label className="vx-field">
                        <span>DEPART</span>
                        <input
                            type="date"
                            value={date}
                            min={today(0)}
                            onChange={(e) => setDate(e.target.value)}
                        />
                    </label>
                    <label className="vx-field">
                        <span>RETURN</span>
                        <input
                            type="date"
                            value={returnDate}
                            min={date}
                            onChange={(e) => setReturnDate(e.target.value)}
                        />
                    </label>
                    <label className="vx-field">
                        <span>TRAVELLERS</span>
                        <select
                            value={adults}
                            onChange={(e) => setAdults(e.target.value)}
                        >
                            {[1, 2, 3, 4, 5, 6].map((n) => (
                                <option key={n} value={n}>
                                    {n} {n === 1 ? "Adult" : "Adults"}
                                </option>
                            ))}
                        </select>
                    </label>
                    <button className="vx-submit" type="submit">
                        <Search size={16} /> Search
                    </button>
                </div>
            ) : (
                <div className="vx-search-grid hotels">
                    <Autocomplete
                        label="DESTINATION OR HOTEL"
                        value={place}
                        placeholder="City, area or hotel name"
                        path="hotel-autocomplete"
                        toItems={hotelItems}
                        onChange={setPlace}
                        onPick={(item) => setPlace(item.label)}
                    />
                    <label className="vx-field">
                        <span>CHECK-IN</span>
                        <input
                            type="date"
                            value={checkIn}
                            min={today(0)}
                            onChange={(e) => setCheckIn(e.target.value)}
                        />
                    </label>
                    <label className="vx-field">
                        <span>CHECK-OUT</span>
                        <input
                            type="date"
                            value={checkOut}
                            min={checkIn}
                            onChange={(e) => setCheckOut(e.target.value)}
                        />
                    </label>
                    <label className="vx-field">
                        <span>GUESTS</span>
                        <select
                            value={guests}
                            onChange={(e) => setGuests(e.target.value)}
                        >
                            {[1, 2, 3, 4, 5, 6].map((n) => (
                                <option key={n} value={n}>
                                    {n} {n === 1 ? "Guest" : "Guests"}
                                </option>
                            ))}
                        </select>
                    </label>
                    <button className="vx-submit" type="submit">
                        <Search size={16} /> Search
                    </button>
                </div>
            )}

            {error ? <p className="vx-form-error">{error}</p> : null}
        </form>
    );
}
