// File: admin-panel/components/Messages.js
// Kaam: Contact form se aaye messages dikhata hai. Admin status badal sakta hai (read, replied, archived) ya message delete kar sakta hai.
// Kahan call hoti hai: admin-panel/app/page.js isse import karta hai ("Messages" section me).
// Kya export karti hai: Messages (default export) component, jo app/page.js me <Messages /> ki tarah use hota hai.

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

// Kahan call hota hai: Messages: dusri files me call hota hai -> admin-panel/app/page.js; export hota hai aur admin-panel/app/page.js me import / require hota hai
// Messages: ye export hota hai, ab ise app/page.js me import kiya jata hai
export default function Messages() {
    // useState: abhi ke page ke messages
    const [messages, setMessages] =
        // useState (upar ke call / list ka hissa)
        useState([]);
    // useState: filter ka status (khali matlab sab)
    const [status, setStatus] =
        // useState (upar ke call / list ka hissa)
        useState("");
    // useState: abhi kaun sa page hai
    const [page, setPage] = useState(1);
    // useState: kul kitne pages hain
    const [pages, setPages] =
        // useState (upar ke call / list ka hissa)
        useState(1);
    // useState: info ya error note
    const [note, setNote] =
        // useState (upar ke call / list ka hissa)
        useState("");

    // load: async/await, page aur status ke hisaab se messages laata hai
    async function load(
        // parameter: pageNumber
        pageNumber,
        // parameter: statusText
        statusText,
    // function ka end
    ) {
        // await: messages aane tak ruko
        const result = await api(
            // value: "/api/admin/messages?page="
            "/api/admin/messages?page=" +
                // pageNumber (upar ke call / list ka hissa)
                pageNumber +
                // value: "&status="
                "&status=" +
                // statusText (upar ke call / list ka hissa)
                statusText,
        // call ka end: api(...) ke arguments yahan khatam
        );

        // agar sab sahi raha
        if (result.ok) {
            // json se aaye messages state me rakho
            setMessages(
                // result (upar ke call / list ka hissa)
                result.data.messages,
            // call ka end: setMessages(...) ke arguments yahan khatam
            );
            // kul pages rakho
            setPages(result.data.pages);
            // abhi ka page rakho
            setPage(result.data.page);
        // else: agar upar ki shart galat ho to ye chalta hai
        } else {
            // nahi to error note dikhao
            setNote(
                // result (upar ke call / list ka hissa)
                result.data.message,
            // call ka end: setNote(...) ke arguments yahan khatam
            );
        // if block ka end
        }
    // function ka end (yahan function band hota hai)
    }

    // useEffect: component khulte hi pehla page laao
    useEffect(() => {
        // load ko call karte hain
        load(1, "");
    // function ka end (yahan function band hota hai)
    }, []);

    // changeStatus: async/await, message ka status badalta hai
    async function changeStatus(
        // parameter: item
        item,
        // parameter: newStatus
        newStatus,
    // function ka end
    ) {
        // req.body: naya status PATCH request me bhejte hain
        await api(
            // value: "/api/admin/messages/"
            "/api/admin/messages/" +
                // item (upar ke call / list ka hissa)
                item._id,
            // argument: "PATCH"
            "PATCH",
            // argument: { status: newStatus }
            { status: newStatus },
        // call ka end: api(...) ke arguments yahan khatam
        );
        // list dobara laao
        load(page, status);
    // function ka end (yahan function band hota hai)
    }

    // remove: async/await, message delete karta hai
    async function remove(item) {
        // pehle confirm pucho, na bole to ruk jao
        if (
            // !window.confirm(
            !window.confirm(
                // argument: "Delete this message?"
                "Delete this message?",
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
            // value: "/api/admin/messages/"
            "/api/admin/messages/" +
                // item (upar ke call / list ka hissa)
                item._id,
            // argument: "DELETE"
            "DELETE",
        // call ka end: api(...) ke arguments yahan khatam
        );
        // backend ka message dikhao
        setNote(result.data.message);
        // list dobara laao
        load(page, status);
    // function ka end (yahan function band hota hai)
    }

    // page ka layout return karo
    return (
        // <div> element: UI ka ek hissa
        <div>
            {/* toolbar: status filter */}
            <div className="ad-toolbar">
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
                        All messages
                    {/* </option>: ye element yahan band hota hai */}
                    </option>
                    {/* <option> element: UI ka ek hissa */}
                    <option value="new">
                        New
                    {/* </option>: ye element yahan band hota hai */}
                    </option>
                    {/* <option> element: UI ka ek hissa */}
                    <option value="read">
                        Read
                    {/* </option>: ye element yahan band hota hai */}
                    </option>
                    {/* <option> element: UI ka ek hissa */}
                    <option value="replied">
                        Replied
                    {/* </option>: ye element yahan band hota hai */}
                    </option>
                    {/* <option> element: UI ka ek hissa */}
                    <option value="archived">
                        Archived
                    {/* </option>: ye element yahan band hota hai */}
                    </option>
                {/* </select>: ye element yahan band hota hai */}
                </select>
            {/* </div>: ye element yahan band hota hai */}
            </div>

            {/* note, sirf tab jab ho */}
            {note ? (
                // <p> element: UI ka ek hissa, class "ad-note"
                <p className="ad-note">
                    {/* JSX me value dikhate hain: note */}
                    {note}
                {/* </p>: ye element yahan band hota hai */}
                </p>
            // JSX ke andar wale JS expression ka end
            ) : null}

            {/* agar koi message nahi hai */}
            {messages.length === 0 ? (
                // <p> element: UI ka ek hissa, class "ad-muted"
                <p className="ad-muted">
                    No messages yet.
                    Contact form
                    messages will appear
                    here.
                {/* </p>: ye element yahan band hota hai */}
                </p>
            // JSX ke andar wale JS expression ka end
            ) : null}

            {/* har message ka ek card */}
            {messages.map((item) => (
                // <article> element: UI ka ek hissa, class "ad-message"
                <article
                    // className: is element par CSS class lagate hain ("ad-message")
                    className="ad-message"
                    // key: list ke har item ki alag pehchaan
                    key={item._id}
                // tag ka end: <article> ke props yahan khatam
                >
                    {/* card ka header: naam, email, status, date */}
                    <header>
                        {/* div: UI ka ek hissa */}
                        <div>
                            {/* <b> element: UI ka ek hissa */}
                            <b>
                                {/* item.name khali ho to dusri value (default) dikhate hain */}
                                {item.name ||
                                    // value: "Visitor"
                                    "Visitor"}
                            {/* </b>: ye element yahan band hota hai */}
                            </b>
                            {/* small: UI ka ek hissa */}
                            <small>
                                {/* JSX me value dikhate hain: item.email */}
                                {
                                    // item (upar ke call / list ka hissa)
                                    item.email
                                // JSX ke andar wale JS expression ka end
                                }
                                {/* ternary: item.phone ke hisaab se alag UI dikhta hai */}
                                {item.phone
                                    // ternary: shart sach ho to ye value / UI
                                    ? " · " +
                                      // item (upar ke call / list ka hissa)
                                      item.countryCode +
                                      // value: " "
                                      " " +
                                      // item (upar ke call / list ka hissa)
                                      item.phone
                                    // ternary: shart galat ho to ye value / UI
                                    : ""}
                            {/* </small>: ye element yahan band hota hai */}
                            </small>
                        {/* </div>: ye element yahan band hota hai */}
                        </div>
                        {/* div (class: ad-message-meta): UI ka ek hissa */}
                        <div className="ad-message-meta">
                            {/* <span> element: UI ka ek hissa */}
                            <span
                                // className: is element par CSS class lagate hain ("ad-tag " + item.status)
                                className={
                                    // value: "ad-tag "
                                    "ad-tag " +
                                    // item (upar ke call / list ka hissa)
                                    item.status
                                // JSX ke andar wale JS expression ka end
                                }
                            // tag ka end: <span> ke props yahan khatam
                            >
                                {/* JSX me value dikhate hain: item.status */}
                                {
                                    // item (upar ke call / list ka hissa)
                                    item.status
                                // JSX ke andar wale JS expression ka end
                                }
                            {/* </span>: ye element yahan band hota hai */}
                            </span>
                            {/* <small> element: UI ka ek hissa */}
                            <small>
                                {/* JSX me value dikhate hain: formatDate( item.createdAt, ) */}
                                {formatDate(
                                    // item (upar ke call / list ka hissa)
                                    item.createdAt,
                                // call ka end: formatDate(...) ke arguments yahan khatam
                                )}
                            {/* </small>: ye element yahan band hota hai */}
                            </small>
                        {/* </div>: ye element yahan band hota hai */}
                        </div>
                    {/* </header>: ye element yahan band hota hai */}
                    </header>
                    {/* message ka text */}
                    <p>
                        {/* JSX me value dikhate hain: item.message */}
                        {item.message}
                    {/* </p>: ye element yahan band hota hai */}
                    </p>
                    {/* card ke buttons */}
                    <footer>
                        {/* a (class: ad-btn small): UI ka ek hissa */}
                        <a
                            // className: is element par CSS class lagate hain ("ad-btn small")
                            className="ad-btn small"
                            // href: link ka address ("mailto:" + item.email)
                            href={
                                // value: "mailto:"
                                "mailto:" +
                                // item (upar ke call / list ka hissa)
                                item.email
                            // JSX ke andar wale JS expression ka end
                            }
                            // prop onClick: ye event hone par ye function chalta hai
                            onClick={() =>
                                // changeStatus (upar ke call / list ka hissa)
                                changeStatus(
                                    // argument: item
                                    item,
                                    // argument: "replied"
                                    "replied",
                                // call ka end: changeStatus(...) ke arguments yahan khatam
                                )
                            // JSX ke andar wale JS expression ka end
                            }
                        // tag ka end: <a> ke props yahan khatam
                        >
                            Reply by
                            email
                        {/* </a>: ye element yahan band hota hai */}
                        </a>
                        {/* <button> element: UI ka ek hissa, class "ad-btn small" */}
                        <button
                            // className: is element par CSS class lagate hain ("ad-btn small")
                            className="ad-btn small"
                            // prop onClick: ye event hone par ye function chalta hai
                            onClick={() =>
                                // changeStatus (upar ke call / list ka hissa)
                                changeStatus(
                                    // argument: item
                                    item,
                                    // argument: "read"
                                    "read",
                                // call ka end: changeStatus(...) ke arguments yahan khatam
                                )
                            // JSX ke andar wale JS expression ka end
                            }
                        // tag ka end: <button> ke props yahan khatam
                        >
                            Mark read
                        {/* </button>: ye element yahan band hota hai */}
                        </button>
                        {/* <button> element: UI ka ek hissa, class "ad-btn small" */}
                        <button
                            // className: is element par CSS class lagate hain ("ad-btn small")
                            className="ad-btn small"
                            // prop onClick: ye event hone par ye function chalta hai
                            onClick={() =>
                                // changeStatus (upar ke call / list ka hissa)
                                changeStatus(
                                    // argument: item
                                    item,
                                    // argument: "archived"
                                    "archived",
                                // call ka end: changeStatus(...) ke arguments yahan khatam
                                )
                            // JSX ke andar wale JS expression ka end
                            }
                        // tag ka end: <button> ke props yahan khatam
                        >
                            Archive
                        {/* </button>: ye element yahan band hota hai */}
                        </button>
                        {/* <button> element: UI ka ek hissa, class "ad-btn small danger" */}
                        <button
                            // className: is element par CSS class lagate hain ("ad-btn small danger")
                            className="ad-btn small danger"
                            // prop onClick: ye event hone par ye function chalta hai
                            onClick={() =>
                                // remove (upar ke call / list ka hissa)
                                remove(
                                    // argument: item
                                    item,
                                // call ka end: remove(...) ke arguments yahan khatam
                                )
                            // JSX ke andar wale JS expression ka end
                            }
                        // tag ka end: <button> ke props yahan khatam
                        >
                            Delete
                        {/* </button>: ye element yahan band hota hai */}
                        </button>
                    {/* </footer>: ye element yahan band hota hai */}
                    </footer>
                {/* </article>: ye element yahan band hota hai */}
                </article>
            // function ka end
            ))}

            {/* Pager: props page, pages, onChange bhejte hain */}
            <Pager
                // props page = page dete hain
                page={page}
                // props pages = pages dete hain
                pages={pages}
                // prop onChange: ye event hone par ye function chalta hai
                onChange={(value) =>
                    // load (upar ke call / list ka hissa)
                    load(value, status)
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
