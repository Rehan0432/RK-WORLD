// File: admin-panel/components/Bookings.js
// Kaam: Travel booking requests ki table dikhata hai. Admin search/filter kar sakta hai, ek ya kai bookings ka status badal sakta hai.
// Kahan call hoti hai: admin-panel/app/page.js isse import karta hai ("Bookings" section me).
// Kya export karti hai: Bookings (default export) component, jo app/page.js me <Bookings /> ki tarah use hota hai.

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
// components/Pager.js se Pager aa raha hai, page 1, 2, 3 ke buttons ke liye
import Pager from "./Pager";
// BookingDetail: booking ki poori detail + status + refund ka popup
import BookingDetail from "./BookingDetail";

// statuses: booking ke saare possible status (enum jaisi list)
const statuses = [
    // list ka item: "requested"
    "requested",
    // list ka item: "pending_provider"
    "pending_provider",
    // list ka item: "confirmed"
    "confirmed",
    // list ka item: "cancelled"
    "cancelled",
    // list ka item: "failed"
    "failed",
// list (array) ka end
];

// Kahan call hota hai: Bookings: dusri files me call hota hai -> admin-panel/app/page.js; export hota hai aur admin-panel/app/page.js me import / require hota hai
// Bookings: ye export hota hai, ab ise app/page.js me import kiya jata hai
export default function Bookings() {
    // detailId: jis booking ki detail khuli hai
    const [detailId, setDetailId] = useState(null);
    // useState: abhi ke page ki bookings
    const [bookings, setBookings] =
        // useState (upar ke call / list ka hissa)
        useState([]);
    // useState: search box ka text
    const [search, setSearch] =
        // useState (upar ke call / list ka hissa)
        useState("");
    // useState: status filter (khali matlab sab)
    const [status, setStatus] =
        // useState (upar ke call / list ka hissa)
        useState("");
    // useState: service type filter (flight, hotel, etc.)
    const [kind, setKind] =
        // useState (upar ke call / list ka hissa)
        useState("");
    // useState: abhi kaun sa page hai
    const [page, setPage] = useState(1);
    // useState: kul kitne pages hain
    const [pages, setPages] =
        // useState (upar ke call / list ka hissa)
        useState(1);
    // useState: kul kitni bookings hain
    const [total, setTotal] =
        // useState (upar ke call / list ka hissa)
        useState(0);
    // useState: checkbox se chuni hui bookings ki ids
    const [picked, setPicked] =
        // useState (upar ke call / list ka hissa)
        useState([]);
    // useState: bulk update ke liye chuna hua status
    const [bulkStatus, setBulkStatus] =
        // useState (upar ke call / list ka hissa)
        useState("confirmed");
    // useState: info ya error message
    const [message, setMessage] =
        // useState (upar ke call / list ka hissa)
        useState("");

    // load: async/await, page aur filters ke hisaab se bookings laata hai
    async function load(
        // parameter: pageNumber
        pageNumber,
        // parameter: searchText
        searchText,
        // parameter: statusText
        statusText,
        // parameter: kindText
        kindText,
    // function ka end
    ) {
        // query: URL ke saath jaane wala query string
        const query =
            // value: "?page="
            "?page=" +
            // pageNumber (upar ke call / list ka hissa)
            pageNumber +
            // value: "&search="
            "&search=" +
            // encodeURIComponent (upar ke call / list ka hissa)
            encodeURIComponent(
                // argument: searchText
                searchText,
            // call ka end: encodeURIComponent(...) ke arguments yahan khatam
            ) +
            // value: "&status="
            "&status=" +
            // statusText (upar ke call / list ka hissa)
            statusText +
            // value: "&kind="
            "&kind=" +
            // kindText (upar ke call / list ka hissa)
            kindText;
        // await: bookings aane tak ruko
        const result = await api(
            // value: "/api/admin/bookings"
            "/api/admin/bookings" +
                // query (upar ke call / list ka hissa)
                query,
        // call ka end: api(...) ke arguments yahan khatam
        );

        // agar sab sahi raha
        if (result.ok) {
            // json se aayi bookings state me rakho
            setBookings(
                // result (upar ke call / list ka hissa)
                result.data.bookings,
            // call ka end: setBookings(...) ke arguments yahan khatam
            );
            // kul pages rakho
            setPages(result.data.pages);
            // kul bookings rakho
            setTotal(result.data.total);
            // abhi ka page rakho
            setPage(result.data.page);
            // chuni hui bookings saaf karo
            setPicked([]);
        // else: agar upar ki shart galat ho to ye chalta hai
        } else {
            // nahi to error message dikhao
            setMessage(
                // result (upar ke call / list ka hissa)
                result.data.message,
            // call ka end: setMessage(...) ke arguments yahan khatam
            );
        // if block ka end
        }
    // function ka end (yahan function band hota hai)
    }

    // useEffect: component khulte hi pehla page laao
    useEffect(() => {
        // load ko call karte hain
        load(1, "", "", "");
    // function ka end (yahan function band hota hai)
    }, []);

    // onSearch: filter form submit hone par chalta hai
    function onSearch(event) {
        // page reload hone se roko
        event.preventDefault();
        // pehle page se filter karo
        load(1, search, status, kind);
    // function ka end (yahan function band hota hai)
    }

    // changeOne: async/await, ek booking ka status badalta hai
    async function changeOne(
        // parameter: booking
        booking,
        // parameter: newStatus
        newStatus,
    // function ka end
    ) {
        // req.body: naya status PATCH request me bhejte hain
        const result = await api(
            // value: "/api/admin/bookings/"
            "/api/admin/bookings/" +
                // booking (upar ke call / list ka hissa)
                booking._id,
            // argument: "PATCH"
            "PATCH",
            // argument: { status: newStatus, }
            {
                // status = newStatus
                status: newStatus,
            // object ka end
            },
        // call ka end: api(...) ke arguments yahan khatam
        );
        // backend ka message dikhao
        setMessage(result.data.message);
        // list dobara laao
        load(
            // argument: page
            page,
            // argument: search
            search,
            // argument: status
            status,
            // argument: kind
            kind,
        // call ka end: load(...) ke arguments yahan khatam
        );
    // function ka end (yahan function band hota hai)
    }

    // togglePick: checkbox dabane par booking ko chuni hui list me daalta ya hatata hai
    function togglePick(id) {
        // agar pehle se chuni hai
        if (picked.includes(id)) {
            // list se hata do
            setPicked(
                // picked (upar ke call / list ka hissa)
                picked.filter(
                    // argument: (item) => item !== id
                    (item) =>
                        // item (upar ke call / list ka hissa)
                        item !== id,
                // call ka end: picked.filter(...) ke arguments yahan khatam
                ),
            // call ka end: setPicked(...) ke arguments yahan khatam
            );
        // else: agar upar ki shart galat ho to ye chalta hai
        } else {
            // nahi to list me jod do
            setPicked([...picked, id]);
        // if block ka end
        }
    // function ka end (yahan function band hota hai)
    }

    // applyBulk: async/await, chuni hui sab bookings ka status ek saath badalta hai
    async function applyBulk() {
        // agar kuch chuna hi nahi
        if (picked.length === 0) {
            // message dikhao
            setMessage(
                // argument: "Select some bookings first."
                "Select some bookings first.",
            // call ka end: setMessage(...) ke arguments yahan khatam
            );
            // aur ruk jao
            return;
        // if block ka end
        }

        // req.body: ids aur naya status bhejte hain
        const result = await api(
            // argument: "/api/admin/bookings"
            "/api/admin/bookings",
            // argument: "PATCH"
            "PATCH",
            // argument: { ids: picked, status: bulkStatus, }
            {
                // ids = picked
                ids: picked,
                // status = bulkStatus
                status: bulkStatus,
            // object ka end
            },
        // call ka end: api(...) ke arguments yahan khatam
        );
        // backend ka message dikhao
        setMessage(result.data.message);
        // list dobara laao
        load(
            // argument: page
            page,
            // argument: search
            search,
            // argument: status
            status,
            // argument: kind
            kind,
        // call ka end: load(...) ke arguments yahan khatam
        );
    // function ka end (yahan function band hota hai)
    }

    // page ka layout return karo
    return (
        // <div> element: UI ka ek hissa
        <div>
            {/* booking ki detail ka popup */}
            {detailId ? <BookingDetail bookingId={detailId} onClose={() => setDetailId(null)} onChanged={() => load(page, search, status, kind)} /> : null}
            {/* toolbar: search, service filter, status filter */}
            <form
                // className: is element par CSS class lagate hain ("ad-toolbar")
                className="ad-toolbar"
                // prop onSubmit: ye event hone par ye function chalta hai
                onSubmit={onSearch}
            // tag ka end: <form> ke props yahan khatam
            >
                {/* input: UI ka ek hissa */}
                <input
                    // placeholder: input khali ho to ye text dikhta hai
                    placeholder="Search name, email or destination"
                    // value: input ki value (search)
                    value={search}
                    // prop onChange: ye event hone par ye function chalta hai
                    onChange={(event) =>
                        // setSearch (upar ke call / list ka hissa)
                        setSearch(
                            // event (upar ke call / list ka hissa)
                            event.target
                                // chain: pichle result par .value call karte hain
                                .value,
                        // call ka end: setSearch(...) ke arguments yahan khatam
                        )
                    // JSX ke andar wale JS expression ka end
                    }
                // tag ka end: <input> ke props yahan khatam
                />
                {/* select: UI ka ek hissa */}
                <select
                    // value: input ki value (kind)
                    value={kind}
                    // prop onChange: ye event hone par ye function chalta hai
                    onChange={(event) =>
                        // setKind (upar ke call / list ka hissa)
                        setKind(
                            // event (upar ke call / list ka hissa)
                            event.target
                                // chain: pichle result par .value call karte hain
                                .value,
                        // call ka end: setKind(...) ke arguments yahan khatam
                        )
                    // JSX ke andar wale JS expression ka end
                    }
                // tag ka end: <select> ke props yahan khatam
                >
                    {/* <option> element: UI ka ek hissa */}
                    <option value="">
                        All services
                    {/* </option>: ye element yahan band hota hai */}
                    </option>
                    {/* <option> element: UI ka ek hissa */}
                    <option value="flight">
                        Flight
                    {/* </option>: ye element yahan band hota hai */}
                    </option>
                    {/* <option> element: UI ka ek hissa */}
                    <option value="hotel">
                        Hotel
                    {/* </option>: ye element yahan band hota hai */}
                    </option>
                    {/* <option> element: UI ka ek hissa */}
                    <option value="activity">
                        Activity
                    {/* </option>: ye element yahan band hota hai */}
                    </option>
                    {/* <option> element: UI ka ek hissa */}
                    <option value="custom">
                        Custom
                    {/* </option>: ye element yahan band hota hai */}
                    </option>
                {/* </select>: ye element yahan band hota hai */}
                </select>
                {/* select: UI ka ek hissa */}
                <select
                    // value: input ki value (status)
                    value={status}
                    // prop onChange: ye event hone par ye function chalta hai
                    onChange={(event) =>
                        // setStatus (upar ke call / list ka hissa)
                        setStatus(
                            // event (upar ke call / list ka hissa)
                            event.target
                                // chain: pichle result par .value call karte hain
                                .value,
                        // call ka end: setStatus(...) ke arguments yahan khatam
                        )
                    // JSX ke andar wale JS expression ka end
                    }
                // tag ka end: <select> ke props yahan khatam
                >
                    {/* <option> element: UI ka ek hissa */}
                    <option value="">
                        All statuses
                    {/* </option>: ye element yahan band hota hai */}
                    </option>
                    {/* har status ka ek option */}
                    {statuses.map(
                        // argument: (item) => ( <option key={ item } valu...
                        (item) => (
                            // <option> element: UI ka ek hissa
                            <option
                                // key: list ke har item ki alag pehchaan
                                key={
                                    // item (upar ke call / list ka hissa)
                                    item
                                // JSX ke andar wale JS expression ka end
                                }
                                // value: input ki value (item)
                                value={
                                    // item (upar ke call / list ka hissa)
                                    item
                                // JSX ke andar wale JS expression ka end
                                }
                            // tag ka end: <option> ke props yahan khatam
                            >
                                {/* JSX me value dikhate hain: item.replace( "_", " ", ) */}
                                {item.replace(
                                    // argument: "_"
                                    "_",
                                    // argument: " "
                                    " ",
                                // call ka end: item.replace(...) ke arguments yahan khatam
                                )}
                            {/* </option>: ye element yahan band hota hai */}
                            </option>
                        // function ka end
                        ),
                    // call ka end: statuses.map(...) ke arguments yahan khatam
                    )}
                {/* </select>: ye element yahan band hota hai */}
                </select>
                {/* <button> element: UI ka ek hissa, class "ad-btn gold" */}
                <button className="ad-btn gold">
                    Filter
                {/* </button>: ye element yahan band hota hai */}
                </button>
                {/* <span> element: UI ka ek hissa, class "ad-muted" */}
                <span className="ad-muted">
                    {/* JSX me value dikhate hain: total */}
                    {total} bookings
                {/* </span>: ye element yahan band hota hai */}
                </span>
            {/* </form>: ye element yahan band hota hai */}
            </form>

            {/* bulk toolbar: chuni hui bookings ka status ek saath badalne ke liye */}
            <div className="ad-toolbar">
                {/* <span> element: UI ka ek hissa, class "ad-muted" */}
                <span className="ad-muted">
                    {/* JSX me value dikhate hain: picked.length */}
                    {picked.length}{" "}
                    selected
                {/* </span>: ye element yahan band hota hai */}
                </span>
                {/* select: UI ka ek hissa */}
                <select
                    // value: input ki value (bulkStatus)
                    value={bulkStatus}
                    // prop onChange: ye event hone par ye function chalta hai
                    onChange={(event) =>
                        // setBulkStatus (upar ke call / list ka hissa)
                        setBulkStatus(
                            // event (upar ke call / list ka hissa)
                            event.target
                                // chain: pichle result par .value call karte hain
                                .value,
                        // call ka end: setBulkStatus(...) ke arguments yahan khatam
                        )
                    // JSX ke andar wale JS expression ka end
                    }
                // tag ka end: <select> ke props yahan khatam
                >
                    {/* har status ka ek option */}
                    {statuses.map(
                        // argument: (item) => ( <option key={ item } valu...
                        (item) => (
                            // <option> element: UI ka ek hissa
                            <option
                                // key: list ke har item ki alag pehchaan
                                key={
                                    // item (upar ke call / list ka hissa)
                                    item
                                // JSX ke andar wale JS expression ka end
                                }
                                // value: input ki value (item)
                                value={
                                    // item (upar ke call / list ka hissa)
                                    item
                                // JSX ke andar wale JS expression ka end
                                }
                            // tag ka end: <option> ke props yahan khatam
                            >
                                {/* JSX me value dikhate hain: item.replace( "_", " ", ) */}
                                {item.replace(
                                    // argument: "_"
                                    "_",
                                    // argument: " "
                                    " ",
                                // call ka end: item.replace(...) ke arguments yahan khatam
                                )}
                            {/* </option>: ye element yahan band hota hai */}
                            </option>
                        // function ka end
                        ),
                    // call ka end: statuses.map(...) ke arguments yahan khatam
                    )}
                {/* </select>: ye element yahan band hota hai */}
                </select>
                {/* <button> element: UI ka ek hissa, class "ad-btn" */}
                <button
                    // className: is element par CSS class lagate hain ("ad-btn")
                    className="ad-btn"
                    // prop onClick: ye event hone par ye function chalta hai
                    onClick={applyBulk}
                // tag ka end: <button> ke props yahan khatam
                >
                    Apply to selected
                {/* </button>: ye element yahan band hota hai */}
                </button>
            {/* </div>: ye element yahan band hota hai */}
            </div>

            {/* message, sirf tab jab ho */}
            {message ? (
                // <p> element: UI ka ek hissa, class "ad-note"
                <p className="ad-note">
                    {/* JSX me value dikhate hain: message */}
                    {message}
                {/* </p>: ye element yahan band hota hai */}
                </p>
            // JSX ke andar wale JS expression ka end
            ) : null}

            {/* bookings ki table */}
            <div className="ad-table-wrap">
                {/* table (class: ad-table): UI ka ek hissa */}
                <table className="ad-table">
                    {/* table ka header */}
                    <thead>
                        {/* tr: UI ka ek hissa */}
                        <tr>
                            {/* <th> element: UI ka ek hissa */}
                            <th></th>
                            {/* <th> element: UI ka ek hissa */}
                            <th>
                                Service
                            {/* </th>: ye element yahan band hota hai */}
                            </th>
                            {/* <th> element: UI ka ek hissa */}
                            <th>
                                Traveler
                            {/* </th>: ye element yahan band hota hai */}
                            </th>
                            {/* <th> element: UI ka ek hissa */}
                            <th>
                                Destination
                            {/* </th>: ye element yahan band hota hai */}
                            </th>
                            {/* <th> element: UI ka ek hissa */}
                            <th>
                                Account
                            {/* </th>: ye element yahan band hota hai */}
                            </th>
                            {/* <th> element: UI ka ek hissa */}
                            <th>
                                Date
                            {/* </th>: ye element yahan band hota hai */}
                            </th>
                            {/* <th> element: UI ka ek hissa */}
                            <th>
                                Status
                            {/* </th>: ye element yahan band hota hai */}
                            </th>
                        {/* </tr>: ye element yahan band hota hai */}
                        </tr>
                    {/* </thead>: ye element yahan band hota hai */}
                    </thead>
                    {/* tbody: UI ka ek hissa */}
                    <tbody>
                        {/* har booking ke liye ek row */}
                        {bookings.map(
                            // argument: ( booking, ) => ( <tr key={ booking._...
                            (
                                // parameter: booking
                                booking,
                            // function ka end
                            ) => (
                                // <tr> element: UI ka ek hissa
                                <tr
                                    // key: list ke har item ki alag pehchaan
                                    key={
                                        // booking (upar ke call / list ka hissa)
                                        booking._id
                                    // JSX ke andar wale JS expression ka end
                                    }
                                // tag ka end: <tr> ke props yahan khatam
                                >
                                    {/* checkbox: booking chunne ke liye */}
                                    <td>
                                        {/* input: UI ka ek hissa */}
                                        <input
                                            // type: element ka type ("checkbox")
                                            type="checkbox"
                                            // props checked = picked.includes( booking._id, ) dete hain
                                            checked={picked.includes(
                                                // booking (upar ke call / list ka hissa)
                                                booking._id,
                                            // call ka end: picked.includes(...) ke arguments yahan khatam
                                            )}
                                            // prop onChange: ye event hone par ye function chalta hai
                                            onChange={() =>
                                                // togglePick (upar ke call / list ka hissa)
                                                togglePick(
                                                    // booking (upar ke call / list ka hissa)
                                                    booking._id,
                                                // call ka end: togglePick(...) ke arguments yahan khatam
                                                )
                                            // JSX ke andar wale JS expression ka end
                                            }
                                        // tag ka end: <input> ke props yahan khatam
                                        />
                                    {/* </td>: ye element yahan band hota hai */}
                                    </td>
                                    {/* <td> element: UI ka ek hissa */}
                                    <td>
                                        <b className="ad-link" onClick={() => setDetailId(booking._id)} title="Detail, status aur refund">
                                            {booking.kind}
                                        </b>
                                    {/* </td>: ye element yahan band hota hai */}
                                    </td>
                                    {/* td: UI ka ek hissa */}
                                    <td>
                                        {/* <b> element: UI ka ek hissa */}
                                        <b>
                                            {/* booking.name khali ho to dusri value (default) dikhate hain */}
                                            {booking.name ||
                                                // value: "-"
                                                "-"}
                                        {/* </b>: ye element yahan band hota hai */}
                                        </b>
                                        {/* <small> element: UI ka ek hissa */}
                                        <small>
                                            {/* JSX me value dikhate hain: booking.email */}
                                            {
                                                // booking (upar ke call / list ka hissa)
                                                booking.email
                                            // JSX ke andar wale JS expression ka end
                                            }
                                        {/* </small>: ye element yahan band hota hai */}
                                        </small>
                                    {/* </td>: ye element yahan band hota hai */}
                                    </td>
                                    {/* <td> element: UI ka ek hissa */}
                                    <td>
                                        {/* booking.destination khali ho to dusri value (default) dikhate hain */}
                                        {booking.destination ||
                                            // value: "-"
                                            "-"}
                                    {/* </td>: ye element yahan band hota hai */}
                                    </td>
                                    {/* populate: backend se booking.user ki details populate hokar aati hain */}
                                    <td>
                                        {/* ternary: booking.user ke hisaab se alag UI dikhta hai */}
                                        {booking.user
                                            // ternary: shart sach ho to ye value / UI
                                            ? booking
                                                  // chain: pichle result par .user call karte hain
                                                  .user
                                                  // chain: pichle result par .email call karte hain
                                                  .email
                                            // ternary: shart galat ho to ye value / UI
                                            : "Guest"}
                                    {/* </td>: ye element yahan band hota hai */}
                                    </td>
                                    {/* <td> element: UI ka ek hissa */}
                                    <td>
                                        {/* JSX me value dikhate hain: formatDate( booking.createdAt, ) */}
                                        {formatDate(
                                            // booking (upar ke call / list ka hissa)
                                            booking.createdAt,
                                        // call ka end: formatDate(...) ke arguments yahan khatam
                                        )}
                                    {/* </td>: ye element yahan band hota hai */}
                                    </td>
                                    {/* status dropdown: badalte hi changeOne chalta hai */}
                                    <td>
                                        {/* select: UI ka ek hissa */}
                                        <select
                                            // className: is element par CSS class lagate hain ("ad-status " + booking.status)
                                            className={
                                                // value: "ad-status "
                                                "ad-status " +
                                                // booking (upar ke call / list ka hissa)
                                                booking.status
                                            // JSX ke andar wale JS expression ka end
                                            }
                                            // value: input ki value (booking.status)
                                            value={
                                                // booking (upar ke call / list ka hissa)
                                                booking.status
                                            // JSX ke andar wale JS expression ka end
                                            }
                                            // prop onChange: ye event hone par ye function chalta hai
                                            onChange={(
                                                // parameter: event
                                                event,
                                            // function ka end
                                            ) =>
                                                // changeOne (upar ke call / list ka hissa)
                                                changeOne(
                                                    // argument: booking
                                                    booking,
                                                    // event (upar ke call / list ka hissa)
                                                    event
                                                        // chain: pichle result par .target call karte hain
                                                        .target
                                                        // chain: pichle result par .value call karte hain
                                                        .value,
                                                // call ka end: changeOne(...) ke arguments yahan khatam
                                                )
                                            // JSX ke andar wale JS expression ka end
                                            }
                                        // tag ka end: <select> ke props yahan khatam
                                        >
                                            {/* .map: list ke har item ke liye ye UI banta hai */}
                                            {statuses.map(
                                                // argument: ( item, ) => ( <option key={ item } v...
                                                (
                                                    // parameter: item
                                                    item,
                                                // function ka end
                                                ) => (
                                                    // <option> element: UI ka ek hissa
                                                    <option
                                                        // key: list ke har item ki alag pehchaan
                                                        key={
                                                            // item (upar ke call / list ka hissa)
                                                            item
                                                        // JSX ke andar wale JS expression ka end
                                                        }
                                                        // value: input ki value (item)
                                                        value={
                                                            // item (upar ke call / list ka hissa)
                                                            item
                                                        // JSX ke andar wale JS expression ka end
                                                        }
                                                    // tag ka end: <option> ke props yahan khatam
                                                    >
                                                        {/* JSX me value dikhate hain: item.replace( "_", " ", ) */}
                                                        {item.replace(
                                                            // argument: "_"
                                                            "_",
                                                            // argument: " "
                                                            " ",
                                                        // call ka end: item.replace(...) ke arguments yahan khatam
                                                        )}
                                                    {/* </option>: ye element yahan band hota hai */}
                                                    </option>
                                                // function ka end
                                                ),
                                            // call ka end: statuses.map(...) ke arguments yahan khatam
                                            )}
                                        {/* </select>: ye element yahan band hota hai */}
                                        </select>
                                    {/* </td>: ye element yahan band hota hai */}
                                    </td>
                                {/* </tr>: ye element yahan band hota hai */}
                                </tr>
                            // function ka end
                            ),
                        // call ka end: bookings.map(...) ke arguments yahan khatam
                        )}
                        {/* agar koi booking nahi mili to ye row dikhao */}
                        {bookings.length ===
                        // value: 0
                        0 ? (
                            // <tr> element: UI ka ek hissa
                            <tr>
                                {/* <td> element: UI ka ek hissa, class "ad-muted" */}
                                <td
                                    // props colSpan = "7" dete hain
                                    colSpan="7"
                                    // className: is element par CSS class lagate hain ("ad-muted")
                                    className="ad-muted"
                                // tag ka end: <td> ke props yahan khatam
                                >
                                    No
                                    bookings
                                    found.
                                {/* </td>: ye element yahan band hota hai */}
                                </td>
                            {/* </tr>: ye element yahan band hota hai */}
                            </tr>
                        // JSX ke andar wale JS expression ka end
                        ) : null}
                    {/* </tbody>: ye element yahan band hota hai */}
                    </tbody>
                {/* </table>: ye element yahan band hota hai */}
                </table>
            {/* </div>: ye element yahan band hota hai */}
            </div>

            {/* Pager: props page, pages, onChange bhejte hain */}
            <Pager
                // props page = page dete hain
                page={page}
                // props pages = pages dete hain
                pages={pages}
                // prop onChange: ye event hone par ye function chalta hai
                onChange={(value) =>
                    // load (upar ke call / list ka hissa)
                    load(
                        // argument: value
                        value,
                        // argument: search
                        search,
                        // argument: status
                        status,
                        // argument: kind
                        kind,
                    // call ka end: load(...) ke arguments yahan khatam
                    )
                // JSX ke andar wale JS expression ka end
                }
            // tag ka end: <Pager> ke props yahan khatam
            />
        {/* </div>: ye element yahan band hota hai */}
        </div>
    // return ke UI / value ka end
    );
// function ka end (yahan function band hota hai)
}
