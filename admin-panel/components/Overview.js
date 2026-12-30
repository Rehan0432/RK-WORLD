// File: admin-panel/components/Overview.js
// Kaam: Business ka summary dikhata hai: total users, bookings, messages, bookings by status, newest users aur latest bookings.
// Kahan call hoti hai: admin-panel/app/page.js isse import karta hai ("Overview" section me).
// Kya export karti hai: Overview (default export) component, jo app/page.js me <Overview /> ki tarah use hota hai.

// use client: ye component browser me chalta hai
"use client";
// react se useEffect aur useState aa rahe hain, data laane aur yaad rakhne ke liye
import {
    // useEffect (upar ke call / list ka hissa)
    useEffect,
    // useState (upar ke call / list ka hissa)
    useState,
// ye bracket upar ke block / call ko band karta hai
} from "react";
// lib/api.js se api (backend call) aur formatDate (date sundar dikhane) aa rahe hain
import {
    // api (upar ke call / list ka hissa)
    api,
    // formatDate (upar ke call / list ka hissa)
    formatDate,
// ye bracket upar ke block / call ko band karta hai
} from "../lib/api";

// Kahan call hota hai: Overview: dusri files me call hota hai -> admin-panel/app/page.js; export hota hai aur admin-panel/app/page.js me import / require hota hai
// Overview: ye export hota hai, ab ise app/page.js me import kiya jata hai
export default function Overview() {
    // useState: backend se aaya poora summary data
    const [data, setData] =
        // useState (upar ke call / list ka hissa)
        useState(null);
    // useState: error message
    const [message, setMessage] =
        // useState (upar ke call / list ka hissa)
        useState("");

    // useEffect: component khulte hi ek baar summary laao
    useEffect(() => {
        // .then: backend ka jawab aane ke baad ye chalta hai
        api("/api/admin/overview").then(
            // argument: (result) => { // agar sab sahi raha i...
            (result) => {
                // agar sab sahi raha
                if (result.ok) {
                    // json data state me rakho
                    setData(
                        // result (upar ke call / list ka hissa)
                        result.data,
                    // call ka end: setData(...) ke arguments yahan khatam
                    );
                // else: agar upar ki shart galat ho to ye chalta hai
                } else {
                    // nahi to error message rakho
                    setMessage(
                        // result (upar ke call / list ka hissa)
                        result.data
                            // chain: pichle result par .message call karte hain
                            .message ||
                            // value: "Could not load overview."
                            "Could not load overview.",
                    // call ka end: setMessage(...) ke arguments yahan khatam
                    );
                // if block ka end
                }
            // function ka end (yahan function band hota hai)
            },
        // call ka end: api().then(...) ke arguments yahan khatam
        );
    // function ka end (yahan function band hota hai)
    }, []);

    // agar error hai to wahi dikhao
    if (message) {
        // return: screen par ye UI (JSX) dikhate hain
        return (
            // <p> element: UI ka ek hissa, class "ad-error"
            <p className="ad-error">
                {/* JSX me value dikhate hain: message */}
                {message}
            {/* </p>: ye element yahan band hota hai */}
            </p>
        // return ke UI / value ka end
        );
    // if block ka end
    }

    // jab tak data nahi aaya
    if (!data) {
        // return: screen par ye UI (JSX) dikhate hain
        return (
            // <p> element: UI ka ek hissa, class "ad-muted"
            <p className="ad-muted">
                Loading...
            {/* </p>: ye element yahan band hota hai */}
            </p>
        // return ke UI / value ka end
        );
    // if block ka end
    }

    // cards: upar ke chhote count wale dabbe [naam, value]
    const cards = [
        // list ka item: ["Total users", data.users]
        ["Total users", data.users],
        // list ka item: [ "Active members", data.members, ]
        [
            // list ka item: "Active members"
            "Active members",
            // data (upar ke call / list ka hissa)
            data.members,
        // list (array) ka end
        ],
        // list ka item: [ "Blocked users", data.blockedUsers, ]
        [
            // list ka item: "Blocked users"
            "Blocked users",
            // data (upar ke call / list ka hissa)
            data.blockedUsers,
        // list (array) ka end
        ],
        // list ka item: ["Trips planned", data.trips]
        ["Trips planned", data.trips],
        // list ka item: [ "Booking requests", data.bookings, ]
        [
            // list ka item: "Booking requests"
            "Booking requests",
            // data (upar ke call / list ka hissa)
            data.bookings,
        // list (array) ka end
        ],
        // list ka item: [ "New messages", data.newMessages, ]
        [
            // list ka item: "New messages"
            "New messages",
            // data (upar ke call / list ka hissa)
            data.newMessages,
        // list (array) ka end
        ],
        // list ka item: ["SEO pages", data.seoPages]
        ["SEO pages", data.seoPages],
    // list (array) ka end
    ];

    // statusNames: booking status [key, dikhne wala naam]
    const statusNames = [
        // list ka item: ["requested", "Requested"]
        ["requested", "Requested"],
        // list ka item: [ "pending_provider", "Pending provid...
        [
            // list ka item: "pending_provider"
            "pending_provider",
            // list ka item: "Pending provider"
            "Pending provider",
        // list (array) ka end
        ],
        // list ka item: ["confirmed", "Confirmed"]
        ["confirmed", "Confirmed"],
        // list ka item: ["cancelled", "Cancelled"]
        ["cancelled", "Cancelled"],
        // list ka item: ["failed", "Failed"]
        ["failed", "Failed"],
    // list (array) ka end
    ];

    // biggest: sabse bada count, bar ki lambai nikalne ke liye (kam se kam 1)
    const biggest = Math.max(
        // argument: 1
        1,
        // spread (...): purane data ko yahan phailate hain
        ...statusNames.map(
            // argument: (item) => data.bookingStatus[ item[0] ]
            (item) =>
                // data (upar ke call / list ka hissa)
                data.bookingStatus[
                    // item (upar ke call / list ka hissa)
                    item[0]
                // ye bracket upar ke block / call ko band karta hai
                ],
        // call ka end: statusNames.map(...) ke arguments yahan khatam
        ),
    // call ka end: Math.max(...) ke arguments yahan khatam
    );

    // page ka layout return karo
    return (
        // <div> element: UI ka ek hissa
        <div>
            {/* upar ke count cards */}
            <div className="ad-cards">
                {/* .map: list ke har item ke liye ye UI banta hai */}
                {cards.map((card) => (
                    // <div> element: UI ka ek hissa, class "ad-card"
                    <div
                        // className: is element par CSS class lagate hain ("ad-card")
                        className="ad-card"
                        // key: list ke har item ki alag pehchaan
                        key={card[0]}
                    // tag ka end: <div> ke props yahan khatam
                    >
                        {/* <span> element: UI ka ek hissa */}
                        <span>
                            {/* JSX me value dikhate hain: card[0] */}
                            {card[0]}
                        {/* </span>: ye element yahan band hota hai */}
                        </span>
                        {/* <b> element: UI ka ek hissa */}
                        <b>{card[1]}</b>
                    {/* </div>: ye element yahan band hota hai */}
                    </div>
                // function ka end
                ))}
            {/* </div>: ye element yahan band hota hai */}
            </div>

            {/* do column: bookings by status aur newest users */}
            <div className="ad-two">
                {/* bookings by status ke bars */}
                <section className="ad-panel">
                    {/* <h3> element: UI ka ek hissa */}
                    <h3>
                        Bookings by
                        status
                    {/* </h3>: ye element yahan band hota hai */}
                    </h3>
                    {/* .map: list ke har item ke liye ye UI banta hai */}
                    {statusNames.map(
                        // argument: (item) => ( <div className="ad-bar-ro...
                        (item) => (
                            // <div> element: UI ka ek hissa, class "ad-bar-row"
                            <div
                                // className: is element par CSS class lagate hain ("ad-bar-row")
                                className="ad-bar-row"
                                // key: list ke har item ki alag pehchaan
                                key={
                                    // item (upar ke call / list ka hissa)
                                    item[0]
                                // JSX ke andar wale JS expression ka end
                                }
                            // tag ka end: <div> ke props yahan khatam
                            >
                                {/* <span> element: UI ka ek hissa */}
                                <span>
                                    {/* JSX me value dikhate hain: item[1] */}
                                    {
                                        // item (upar ke call / list ka hissa)
                                        item[1]
                                    // JSX ke andar wale JS expression ka end
                                    }
                                {/* </span>: ye element yahan band hota hai */}
                                </span>
                                {/* div (class: ad-bar): UI ka ek hissa */}
                                <div className="ad-bar">
                                    {/* i: UI ka ek hissa */}
                                    <i
                                        // style: seedha CSS style dete hain
                                        style={{
                                            // width = (data .bookingStatus[ item[0] ] / big...
                                            width:
                                                // (data
                                                (data
                                                    // chain: pichle result par .bookingStatus call karte hain
                                                    .bookingStatus[
                                                    // item (upar ke call / list ka hissa)
                                                    item[0]
                                                // ye bracket upar ke block / call ko band karta hai
                                                ] /
                                                    // biggest (upar ke call / list ka hissa)
                                                    biggest) *
                                                    // value: 100
                                                    100 +
                                                // value: "%"
                                                "%",
                                        // object ka end
                                        }}
                                    // tag ka end: <i> ke props yahan khatam
                                    />
                                {/* </div>: ye element yahan band hota hai */}
                                </div>
                                {/* <b> element: UI ka ek hissa */}
                                <b>
                                    {/* JSX me value dikhate hain: data .bookingStatus[ item[0] ] */}
                                    {
                                        // data (upar ke call / list ka hissa)
                                        data
                                            // chain: pichle result par .bookingStatus call karte hain
                                            .bookingStatus[
                                            // item (upar ke call / list ka hissa)
                                            item[0]
                                        // ye bracket upar ke block / call ko band karta hai
                                        ]
                                    // JSX ke andar wale JS expression ka end
                                    }
                                {/* </b>: ye element yahan band hota hai */}
                                </b>
                            {/* </div>: ye element yahan band hota hai */}
                            </div>
                        // function ka end
                        ),
                    // call ka end: statusNames.map(...) ke arguments yahan khatam
                    )}
                {/* </section>: ye element yahan band hota hai */}
                </section>

                {/* newest users ki list */}
                <section className="ad-panel">
                    {/* <h3> element: UI ka ek hissa */}
                    <h3>
                        Newest users
                    {/* </h3>: ye element yahan band hota hai */}
                    </h3>
                    {/* agar koi user nahi hai */}
                    {data.recentUsers
                        // chain: pichle result par .length call karte hain
                        .length ===
                    // value: 0
                    0 ? (
                        // <p> element: UI ka ek hissa, class "ad-muted"
                        <p className="ad-muted">
                            No users
                            yet.
                        {/* </p>: ye element yahan band hota hai */}
                        </p>
                    // JSX ke andar wale JS expression ka end
                    ) : null}
                    {/* .map: list ke har item ke liye ye UI banta hai */}
                    {data.recentUsers.map(
                        // argument: (user) => ( <div className="ad-line" ...
                        (user) => (
                            // <div> element: UI ka ek hissa, class "ad-line"
                            <div
                                // className: is element par CSS class lagate hain ("ad-line")
                                className="ad-line"
                                // key: list ke har item ki alag pehchaan
                                key={
                                    // user (upar ke call / list ka hissa)
                                    user._id
                                // JSX ke andar wale JS expression ka end
                                }
                            // tag ka end: <div> ke props yahan khatam
                            >
                                {/* div: UI ka ek hissa */}
                                <div>
                                    {/* <b> element: UI ka ek hissa */}
                                    <b>
                                        {/* JSX me value dikhate hain: user.name */}
                                        {
                                            // user (upar ke call / list ka hissa)
                                            user.name
                                        // JSX ke andar wale JS expression ka end
                                        }
                                    {/* </b>: ye element yahan band hota hai */}
                                    </b>
                                    {/* <small> element: UI ka ek hissa */}
                                    <small>
                                        {/* JSX me value dikhate hain: user.email */}
                                        {
                                            // user (upar ke call / list ka hissa)
                                            user.email
                                        // JSX ke andar wale JS expression ka end
                                        }
                                    {/* </small>: ye element yahan band hota hai */}
                                    </small>
                                {/* </div>: ye element yahan band hota hai */}
                                </div>
                                {/* <small> element: UI ka ek hissa */}
                                <small>
                                    {/* JSX me value dikhate hain: formatDate( user.createdAt, ) */}
                                    {formatDate(
                                        // user (upar ke call / list ka hissa)
                                        user.createdAt,
                                    // call ka end: formatDate(...) ke arguments yahan khatam
                                    )}
                                {/* </small>: ye element yahan band hota hai */}
                                </small>
                            {/* </div>: ye element yahan band hota hai */}
                            </div>
                        // function ka end
                        ),
                    // call ka end: data.recentUsers.map(...) ke arguments yahan khatam
                    )}
                {/* </section>: ye element yahan band hota hai */}
                </section>
            {/* </div>: ye element yahan band hota hai */}
            </div>

            {/* latest booking requests ki list */}
            <section className="ad-panel">
                {/* <h3> element: UI ka ek hissa */}
                <h3>
                    Latest booking
                    requests
                {/* </h3>: ye element yahan band hota hai */}
                </h3>
                {/* agar koi booking nahi hai */}
                {data.recentBookings
                    // chain: pichle result par .length call karte hain
                    .length === 0 ? (
                    // <p> element: UI ka ek hissa, class "ad-muted"
                    <p className="ad-muted">
                        No bookings yet.
                    {/* </p>: ye element yahan band hota hai */}
                    </p>
                // JSX ke andar wale JS expression ka end
                ) : null}
                {/* .map: list ke har item ke liye ye UI banta hai */}
                {data.recentBookings.map(
                    // argument: (booking) => ( <div className="ad-lin...
                    (booking) => (
                        // <div> element: UI ka ek hissa, class "ad-line"
                        <div
                            // className: is element par CSS class lagate hain ("ad-line")
                            className="ad-line"
                            // key: list ke har item ki alag pehchaan
                            key={
                                // booking (upar ke call / list ka hissa)
                                booking._id
                            // JSX ke andar wale JS expression ka end
                            }
                        // tag ka end: <div> ke props yahan khatam
                        >
                            {/* div: UI ka ek hissa */}
                            <div>
                                {/* <b> element: UI ka ek hissa */}
                                <b>
                                    {/* JSX me value dikhate hain: booking.kind */}
                                    {
                                        // booking (upar ke call / list ka hissa)
                                        booking.kind
                                    // JSX ke andar wale JS expression ka end
                                    }{" "}
                                    ·{" "}
                                    {/* booking.destination khali ho to dusri value (default) dikhate hain */}
                                    {booking.destination ||
                                        // value: "Not specified"
                                        "Not specified"}
                                {/* </b>: ye element yahan band hota hai */}
                                </b>
                                {/* <small> element: UI ka ek hissa */}
                                <small>
                                    {/* booking.name khali ho to dusri value (default) dikhate hain */}
                                    {booking.name ||
                                        // booking (upar ke call / list ka hissa)
                                        booking.email}
                                {/* </small>: ye element yahan band hota hai */}
                                </small>
                            {/* </div>: ye element yahan band hota hai */}
                            </div>
                            {/* <span> element: UI ka ek hissa */}
                            <span
                                // className: is element par CSS class lagate hain ("ad-tag " + booking.status)
                                className={
                                    // value: "ad-tag "
                                    "ad-tag " +
                                    // booking (upar ke call / list ka hissa)
                                    booking.status
                                // JSX ke andar wale JS expression ka end
                                }
                            // tag ka end: <span> ke props yahan khatam
                            >
                                {/* JSX me value dikhate hain: booking.status.replace( "_", " ", ) */}
                                {booking.status.replace(
                                    // argument: "_"
                                    "_",
                                    // argument: " "
                                    " ",
                                // call ka end: booking.status.replace(...) ke arguments yahan khatam
                                )}
                            {/* </span>: ye element yahan band hota hai */}
                            </span>
                        {/* </div>: ye element yahan band hota hai */}
                        </div>
                    // function ka end
                    ),
                // call ka end: data.recentBookings.map(...) ke arguments yahan khatam
                )}
            {/* </section>: ye element yahan band hota hai */}
            </section>
        {/* </div>: ye element yahan band hota hai */}
        </div>
    // return ke UI / value ka end
    );
// function ka end (yahan function band hota hai)
}
