// File: admin-panel/components/Activity.js
// Kaam: Admin ne kya kya badla uska log (kab, kisne, kya) table me dikhata hai.
// Kahan call hoti hai: admin-panel/app/page.js isse import karta hai ("Activity log" section me).
// Kya export karti hai: Activity (default export) component, jo app/page.js me <Activity /> ki tarah use hota hai.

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

// Kahan call hota hai: Activity: dusri files me call hota hai -> admin-panel/app/page.js; export hota hai aur admin-panel/app/page.js me import / require hota hai
// Activity: ye export hota hai, ab ise app/page.js me import kiya jata hai
export default function Activity() {
    // useState: abhi ke page ke logs
    const [logs, setLogs] = useState(
        // argument: []
        [],
    // call ka end: useState(...) ke arguments yahan khatam
    );
    // useState: abhi kaun sa page hai
    const [page, setPage] = useState(1);
    // useState: kul kitne pages hain
    const [pages, setPages] =
        // useState (upar ke call / list ka hissa)
        useState(1);

    // load: async/await, diye gaye page ke logs backend se laata hai
    async function load(pageNumber) {
        // await: logs aane tak ruko
        const result = await api(
            // value: "/api/admin/activity?page="
            "/api/admin/activity?page=" +
                // pageNumber (upar ke call / list ka hissa)
                pageNumber,
        // call ka end: api(...) ke arguments yahan khatam
        );

        // agar sab sahi raha
        if (result.ok) {
            // json se aaye logs state me rakho
            setLogs(result.data.logs);
            // kul pages rakho
            setPages(result.data.pages);
            // abhi ka page rakho
            setPage(result.data.page);
        // if block ka end
        }
    // function ka end (yahan function band hota hai)
    }

    // useEffect: component khulte hi pehla page laao
    useEffect(() => {
        // load ko call karte hain
        load(1);
    // function ka end (yahan function band hota hai)
    }, []);

    // table ka layout return karo
    return (
        // <div> element: UI ka ek hissa
        <div>
            {/* table ka dabba */}
            <div className="ad-table-wrap">
                {/* table (class: ad-table): UI ka ek hissa */}
                <table className="ad-table">
                    {/* table ka header */}
                    <thead>
                        {/* tr: UI ka ek hissa */}
                        <tr>
                            {/* <th> element: UI ka ek hissa */}
                            <th>
                                When
                            {/* </th>: ye element yahan band hota hai */}
                            </th>
                            {/* <th> element: UI ka ek hissa */}
                            <th>
                                Admin
                            {/* </th>: ye element yahan band hota hai */}
                            </th>
                            {/* <th> element: UI ka ek hissa */}
                            <th>
                                Action
                            {/* </th>: ye element yahan band hota hai */}
                            </th>
                            {/* <th> element: UI ka ek hissa */}
                            <th>
                                Detail
                            {/* </th>: ye element yahan band hota hai */}
                            </th>
                        {/* </tr>: ye element yahan band hota hai */}
                        </tr>
                    {/* </thead>: ye element yahan band hota hai */}
                    </thead>
                    {/* tbody: UI ka ek hissa */}
                    <tbody>
                        {/* har log ke liye ek row */}
                        {logs.map(
                            // argument: (log) => ( <tr key={ log._id } > <td>...
                            (log) => (
                                // <tr> element: UI ka ek hissa
                                <tr
                                    // key: list ke har item ki alag pehchaan
                                    key={
                                        // log (upar ke call / list ka hissa)
                                        log._id
                                    // JSX ke andar wale JS expression ka end
                                    }
                                // tag ka end: <tr> ke props yahan khatam
                                >
                                    {/* <td> element: UI ka ek hissa */}
                                    <td>
                                        {/* JSX me value dikhate hain: formatDate( log.createdAt, ) */}
                                        {formatDate(
                                            // log (upar ke call / list ka hissa)
                                            log.createdAt,
                                        // call ka end: formatDate(...) ke arguments yahan khatam
                                        )}
                                    {/* </td>: ye element yahan band hota hai */}
                                    </td>
                                    {/* <td> element: UI ka ek hissa */}
                                    <td>
                                        {/* JSX me value dikhate hain: log.adminEmail */}
                                        {
                                            // log (upar ke call / list ka hissa)
                                            log.adminEmail
                                        // JSX ke andar wale JS expression ka end
                                        }
                                    {/* </td>: ye element yahan band hota hai */}
                                    </td>
                                    {/* <td> element: UI ka ek hissa */}
                                    <td>
                                        {/* <b> element: UI ka ek hissa */}
                                        <b>
                                            {/* JSX me value dikhate hain: log.action */}
                                            {
                                                // log (upar ke call / list ka hissa)
                                                log.action
                                            // JSX ke andar wale JS expression ka end
                                            }
                                        {/* </b>: ye element yahan band hota hai */}
                                        </b>
                                    {/* </td>: ye element yahan band hota hai */}
                                    </td>
                                    {/* <td> element: UI ka ek hissa */}
                                    <td>
                                        {/* JSX me value dikhate hain: log.detail */}
                                        {
                                            // log (upar ke call / list ka hissa)
                                            log.detail
                                        // JSX ke andar wale JS expression ka end
                                        }
                                    {/* </td>: ye element yahan band hota hai */}
                                    </td>
                                {/* </tr>: ye element yahan band hota hai */}
                                </tr>
                            // function ka end
                            ),
                        // call ka end: logs.map(...) ke arguments yahan khatam
                        )}
                        {/* agar koi log nahi hai to ye row dikhao */}
                        {logs.length ===
                        // value: 0
                        0 ? (
                            // <tr> element: UI ka ek hissa
                            <tr>
                                {/* <td> element: UI ka ek hissa, class "ad-muted" */}
                                <td
                                    // props colSpan = "4" dete hain
                                    colSpan="4"
                                    // className: is element par CSS class lagate hain ("ad-muted")
                                    className="ad-muted"
                                // tag ka end: <td> ke props yahan khatam
                                >
                                    No
                                    activity
                                    yet.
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
                onChange={load}
            // tag ka end: <Pager> ke props yahan khatam
            />
        {/* </div>: ye element yahan band hota hai */}
        </div>
    // return ke UI / value ka end
    );
// function ka end (yahan function band hota hai)
}
