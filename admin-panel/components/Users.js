// File: admin-panel/components/Users.js
// Kaam: Saare users ki table dikhata hai. Admin search kar sakta hai, status filter kar sakta hai, user ko block/unblock ya delete kar sakta hai.
// Kahan call hoti hai: admin-panel/app/page.js isse import karta hai ("Users" section me).
// Kya export karti hai: Users (default export) component, jo app/page.js me <Users /> ki tarah use hota hai.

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
// UserDetail: user par click karne par poori jaankari ka popup
import UserDetail from "./UserDetail";

// Kahan call hota hai: Users: dusri files me call hota hai -> admin-panel/app/page.js; export hota hai aur admin-panel/app/page.js me import / require hota hai
// Users: ye export hota hai, ab ise app/page.js me import kiya jata hai
export default function Users() {
    // detailId: jis user ki detail khuli hai (null = band)
    const [detailId, setDetailId] = useState(null);
    // useState: abhi ke page ke users
    const [users, setUsers] = useState(
        // argument: []
        [],
    // call ka end: useState(...) ke arguments yahan khatam
    );
    // useState: search box ka text
    const [search, setSearch] =
        // useState (upar ke call / list ka hissa)
        useState("");
    // useState: status filter (khali matlab sab)
    const [status, setStatus] =
        // useState (upar ke call / list ka hissa)
        useState("");
    // useState: abhi kaun sa page hai
    const [page, setPage] = useState(1);
    // useState: kul kitne pages hain
    const [pages, setPages] =
        // useState (upar ke call / list ka hissa)
        useState(1);
    // useState: kul kitne users hain
    const [total, setTotal] =
        // useState (upar ke call / list ka hissa)
        useState(0);
    // useState: info ya error message
    const [message, setMessage] =
        // useState (upar ke call / list ka hissa)
        useState("");

    // load: async/await, page, search aur status ke hisaab se users laata hai
    async function load(
        // parameter: pageNumber
        pageNumber,
        // parameter: searchText
        searchText,
        // parameter: statusText
        statusText,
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
            statusText;
        // await: users aane tak ruko
        const result = await api(
            // value: "/api/admin/users"
            "/api/admin/users" + query,
        // call ka end: api(...) ke arguments yahan khatam
        );

        // agar sab sahi raha
        if (result.ok) {
            // json se aaye users state me rakho
            setUsers(result.data.users);
            // kul pages rakho
            setPages(result.data.pages);
            // kul users rakho
            setTotal(result.data.total);
            // abhi ka page rakho
            setPage(result.data.page);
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
        load(1, "", "");
    // function ka end (yahan function band hota hai)
    }, []);

    // onSearch: search form submit hone par chalta hai
    function onSearch(event) {
        // page reload hone se roko
        event.preventDefault();
        // pehle page se search karo
        load(1, search, status);
    // function ka end (yahan function band hota hai)
    }

    // changeStatus: async/await, user ko block ya unblock karta hai
    async function changeStatus(
        // parameter: user
        user,
        // parameter: newStatus
        newStatus,
    // function ka end
    ) {
        // req.body: naya status PATCH request me bhejte hain
        const result = await api(
            // value: "/api/admin/users/"
            "/api/admin/users/" +
                // user (upar ke call / list ka hissa)
                user._id,
            // argument: "PATCH"
            "PATCH",
            // argument: { status: newStatus }
            { status: newStatus },
        // call ka end: api(...) ke arguments yahan khatam
        );
        // backend ka message dikhao
        setMessage(result.data.message);
        // list dobara laao
        load(page, search, status);
    // function ka end (yahan function band hota hai)
    }

    // removeUser: async/await, user ko hamesha ke liye delete karta hai
    async function removeUser(user) {
        // pehle confirm pucho, na bole to ruk jao
        if (
            // !window.confirm(
            !window.confirm(
                // value: "Delete "
                "Delete " +
                    // user (upar ke call / list ka hissa)
                    user.email +
                    // value: " permanently?"
                    " permanently?",
            // call ka end: window.confirm(...) ke arguments yahan khatam
            )
        // if ka end
        ) {
            // return: function yahin rok dete hain
            return;
        // if block ka end
        }

        // await: delete request ka jawab
        const result = await api(
            // value: "/api/admin/users/"
            "/api/admin/users/" +
                // user (upar ke call / list ka hissa)
                user._id,
            // argument: "DELETE"
            "DELETE",
        // call ka end: api(...) ke arguments yahan khatam
        );
        // backend ka message dikhao
        setMessage(result.data.message);
        // list dobara laao
        load(page, search, status);
    // function ka end (yahan function band hota hai)
    }

    // page ka layout return karo
    return (
        // <div> element: UI ka ek hissa
        <div>
            {/* user ki poori detail ka popup */}
            {detailId ? <UserDetail userId={detailId} onClose={() => setDetailId(null)} /> : null}
            {/* toolbar: search box, status filter aur total */}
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
                    placeholder="Search name, email or phone"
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
                    // value: input ki value (status)
                    value={status}
                    // prop onChange: ye event hone par ye function chalta hai
                    onChange={(
                        // parameter: event
                        event,
                    // function ka end
                    ) => {
                        // setStatus: Status state ki value badalte hain (screen dobara banti hai)
                        setStatus(
                            // event (upar ke call / list ka hissa)
                            event.target
                                // chain: pichle result par .value call karte hain
                                .value,
                        // call ka end: setStatus(...) ke arguments yahan khatam
                        );

                        // load ko call karte hain
                        load(
                            // argument: 1
                            1,
                            // argument: search
                            search,
                            // event (upar ke call / list ka hissa)
                            event.target
                                // chain: pichle result par .value call karte hain
                                .value,
                        // call ka end: load(...) ke arguments yahan khatam
                        );
                    // function ka end (yahan function band hota hai)
                    }}
                // tag ka end: <select> ke props yahan khatam
                >
                    {/* <option> element: UI ka ek hissa */}
                    <option value="">
                        All users
                    {/* </option>: ye element yahan band hota hai */}
                    </option>
                    {/* <option> element: UI ka ek hissa */}
                    <option value="active">
                        Active
                    {/* </option>: ye element yahan band hota hai */}
                    </option>
                    {/* <option> element: UI ka ek hissa */}
                    <option value="blocked">
                        Blocked
                    {/* </option>: ye element yahan band hota hai */}
                    </option>
                {/* </select>: ye element yahan band hota hai */}
                </select>
                {/* <button> element: UI ka ek hissa, class "ad-btn gold" */}
                <button className="ad-btn gold">
                    Search
                {/* </button>: ye element yahan band hota hai */}
                </button>
                {/* <span> element: UI ka ek hissa, class "ad-muted" */}
                <span className="ad-muted">
                    {/* JSX me value dikhate hain: total */}
                    {total} users
                {/* </span>: ye element yahan band hota hai */}
                </span>
            {/* </form>: ye element yahan band hota hai */}
            </form>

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

            {/* users ki table */}
            <div className="ad-table-wrap">
                {/* table (class: ad-table): UI ka ek hissa */}
                <table className="ad-table">
                    {/* table ka header */}
                    <thead>
                        {/* tr: UI ka ek hissa */}
                        <tr>
                            {/* <th> element: UI ka ek hissa */}
                            <th>
                                Name
                            {/* </th>: ye element yahan band hota hai */}
                            </th>
                            {/* <th> element: UI ka ek hissa */}
                            <th>
                                Email
                            {/* </th>: ye element yahan band hota hai */}
                            </th>
                            {/* <th> element: UI ka ek hissa */}
                            <th>
                                Phone
                            {/* </th>: ye element yahan band hota hai */}
                            </th>
                            {/* <th> element: UI ka ek hissa */}
                            <th>
                                Plan
                            {/* </th>: ye element yahan band hota hai */}
                            </th>
                            {/* <th> element: UI ka ek hissa */}
                            <th>
                                Joined
                            {/* </th>: ye element yahan band hota hai */}
                            </th>
                            {/* <th> element: UI ka ek hissa */}
                            <th>
                                Status
                            {/* </th>: ye element yahan band hota hai */}
                            </th>
                            {/* <th> element: UI ka ek hissa */}
                            <th>
                                Actions
                            {/* </th>: ye element yahan band hota hai */}
                            </th>
                        {/* </tr>: ye element yahan band hota hai */}
                        </tr>
                    {/* </thead>: ye element yahan band hota hai */}
                    </thead>
                    {/* tbody: UI ka ek hissa */}
                    <tbody>
                        {/* har user ke liye ek row */}
                        {users.map(
                            // argument: (user) => ( <tr key={ user._id } > {/...
                            (user) => (
                                // <tr> element: UI ka ek hissa
                                <tr
                                    // key: list ke har item ki alag pehchaan
                                    key={
                                        // user (upar ke call / list ka hissa)
                                        user._id
                                    // JSX ke andar wale JS expression ka end
                                    }
                                // tag ka end: <tr> ke props yahan khatam
                                >
                                    {/* td: UI ka ek hissa */}
                                    <td>
                                        {/* <b> element: UI ka ek hissa */}
                                        <b className="ad-link" onClick={() => setDetailId(user._id)} title="Poori jaankari dekho">
                                            {user.name}
                                        </b>
                                        {/* ternary: user.role === "admin" ke hisaab se alag UI dikhta hai */}
                                        {user.role ===
                                        // value: "admin"
                                        "admin" ? (
                                            // <span> element: UI ka ek hissa, class "ad-tag confirmed"
                                            <span className="ad-tag confirmed">
                                                {/* JSX me value dikhate hain: " " */}
                                                {" "}
                                                admin
                                            {/* </span>: ye element yahan band hota hai */}
                                            </span>
                                        // JSX ke andar wale JS expression ka end
                                        ) : null}
                                    {/* </td>: ye element yahan band hota hai */}
                                    </td>
                                    {/* <td> element: UI ka ek hissa */}
                                    <td>
                                        {/* JSX me value dikhate hain: user.email */}
                                        {
                                            // user (upar ke call / list ka hissa)
                                            user.email
                                        // JSX ke andar wale JS expression ka end
                                        }
                                    {/* </td>: ye element yahan band hota hai */}
                                    </td>
                                    {/* <td> element: UI ka ek hissa */}
                                    <td>
                                        {/* ternary: user.phone ke hisaab se alag UI dikhta hai */}
                                        {user.phone
                                            // ternary: shart sach ho to ye value / UI
                                            ? user.countryCode +
                                              // value: " "
                                              " " +
                                              // user (upar ke call / list ka hissa)
                                              user.phone
                                            // ternary: shart galat ho to ye value / UI
                                            : "-"}
                                    {/* </td>: ye element yahan band hota hai */}
                                    </td>
                                    {/* td: UI ka ek hissa */}
                                    <td>
                                        {/* ternary: user.subscription && user .subsc... ke hisaab se alag UI dikhta hai */}
                                        {user.subscription &&
                                        // user (upar ke call / list ka hissa)
                                        user
                                            // chain: pichle result par .subscription call karte hain
                                            .subscription
                                            // chain: pichle result par .plan call karte hain
                                            .plan
                                            // ternary: shart sach ho to ye value / UI
                                            ? user
                                                  // chain: pichle result par .subscription call karte hain
                                                  .subscription
                                                  // chain: pichle result par .plan call karte hain
                                                  .plan
                                            // ternary: shart galat ho to ye value / UI
                                            : "free"}
                                    {/* </td>: ye element yahan band hota hai */}
                                    </td>
                                    {/* <td> element: UI ka ek hissa */}
                                    <td>
                                        {/* JSX me value dikhate hain: formatDate( user.createdAt, ) */}
                                        {formatDate(
                                            // user (upar ke call / list ka hissa)
                                            user.createdAt,
                                        // call ka end: formatDate(...) ke arguments yahan khatam
                                        )}
                                    {/* </td>: ye element yahan band hota hai */}
                                    </td>
                                    {/* td: UI ka ek hissa */}
                                    <td>
                                        {/* span: UI ka ek hissa */}
                                        <span
                                            // className: is element par CSS class lagate hain ("ad-tag " + (user.status === "bl...)
                                            className={
                                                // value: "ad-tag "
                                                "ad-tag " +
                                                // (user.status ===
                                                (user.status ===
                                                // value: "blocked"
                                                "blocked"
                                                    // ternary: shart sach ho to ye value / UI
                                                    ? "failed"
                                                    // ternary: shart galat ho to ye value / UI
                                                    : "confirmed")
                                            // JSX ke andar wale JS expression ka end
                                            }
                                        // tag ka end: <span> ke props yahan khatam
                                        >
                                            {/* user.status khali ho to dusri value (default) dikhate hain */}
                                            {user.status ||
                                                // value: "active"
                                                "active"}
                                        {/* </span>: ye element yahan band hota hai */}
                                        </span>
                                    {/* </td>: ye element yahan band hota hai */}
                                    </td>
                                    {/* block/unblock aur delete ke buttons */}
                                    <td className="ad-actions">
                                        {/* ternary: user.status === "blocked" ke hisaab se alag UI dikhta hai */}
                                        {user.status ===
                                        // value: "blocked"
                                        "blocked" ? (
                                            // <button> element: UI ka ek hissa
                                            <button
                                                // prop onClick: ye event hone par ye function chalta hai
                                                onClick={() =>
                                                    // changeStatus (upar ke call / list ka hissa)
                                                    changeStatus(
                                                        // argument: user
                                                        user,
                                                        // argument: "active"
                                                        "active",
                                                    // call ka end: changeStatus(...) ke arguments yahan khatam
                                                    )
                                                // JSX ke andar wale JS expression ka end
                                                }
                                            // tag ka end: <button> ke props yahan khatam
                                            >
                                                Unblock
                                            {/* </button>: ye element yahan band hota hai */}
                                            </button>
                                        // JSX ke andar wale JS expression ka end
                                        ) : (
                                            // <button> element: UI ka ek hissa
                                            <button
                                                // prop onClick: ye event hone par ye function chalta hai
                                                onClick={() =>
                                                    // changeStatus (upar ke call / list ka hissa)
                                                    changeStatus(
                                                        // argument: user
                                                        user,
                                                        // argument: "blocked"
                                                        "blocked",
                                                    // call ka end: changeStatus(...) ke arguments yahan khatam
                                                    )
                                                // JSX ke andar wale JS expression ka end
                                                }
                                            // tag ka end: <button> ke props yahan khatam
                                            >
                                                Block
                                            {/* </button>: ye element yahan band hota hai */}
                                            </button>
                                        // ye bracket upar ke block / call ko band karta hai
                                        )}
                                        {/* <button> element: UI ka ek hissa, class "danger" */}
                                        <button
                                            // className: is element par CSS class lagate hain ("danger")
                                            className="danger"
                                            // prop onClick: ye event hone par ye function chalta hai
                                            onClick={() =>
                                                // removeUser (upar ke call / list ka hissa)
                                                removeUser(
                                                    // argument: user
                                                    user,
                                                // call ka end: removeUser(...) ke arguments yahan khatam
                                                )
                                            // JSX ke andar wale JS expression ka end
                                            }
                                        // tag ka end: <button> ke props yahan khatam
                                        >
                                            Delete
                                        {/* </button>: ye element yahan band hota hai */}
                                        </button>
                                    {/* </td>: ye element yahan band hota hai */}
                                    </td>
                                {/* </tr>: ye element yahan band hota hai */}
                                </tr>
                            // function ka end
                            ),
                        // call ka end: users.map(...) ke arguments yahan khatam
                        )}
                        {/* agar koi user nahi mila to ye row dikhao */}
                        {users.length ===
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
                                    users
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
