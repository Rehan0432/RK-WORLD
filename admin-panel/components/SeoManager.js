// File: admin-panel/components/SeoManager.js
// Kaam: Website ke har page ka meta title aur meta description yaha se dekha, badla, add aur remove kiya jata hai.
// Kahan call hoti hai: admin-panel/app/page.js isse import karta hai ("SEO Manager" section me).
// Kya export karti hai: SeoManager (default export) component, jo app/page.js me <SeoManager /> ki tarah use hota hai.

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
// lib/api.js se api function aa raha hai, backend ko request bhejne ke liye
import { api } from "../lib/api";

// Kahan call hota hai: SeoManager: dusri files me call hota hai -> admin-panel/app/page.js; export hota hai aur admin-panel/app/page.js me import / require hota hai
// Har page ka meta title aur meta description yahin se badalta hai
// SeoManager: ye export hota hai, ab ise app/page.js me import kiya jata hai
export default function SeoManager() {
    // useState: saare SEO pages ki list
    const [pages, setPages] = useState(
        // argument: []
        [],
    // call ka end: useState(...) ke arguments yahan khatam
    );
    // useState: search box ka text
    const [search, setSearch] =
        // useState (upar ke call / list ka hissa)
        useState("");
    // useState: jo page abhi khula (edit ho raha) hai uski id
    const [openId, setOpenId] =
        // useState (upar ke call / list ka hissa)
        useState("");
    // useState: edit ho raha meta title
    const [title, setTitle] =
        // useState (upar ke call / list ka hissa)
        useState("");
    // useState: edit ho raha meta description
    const [
        // description (upar ke call / list ka hissa)
        description,
        // setDescription (upar ke call / list ka hissa)
        setDescription,
    // list (array) ka end
    ] = useState("");
    // useState: naya page add karne ka path
    const [newPath, setNewPath] =
        // useState (upar ke call / list ka hissa)
        useState("");
    // useState: info ya error message
    const [message, setMessage] =
        // useState (upar ke call / list ka hissa)
        useState("");

    // load: async/await, saare SEO pages backend se laata hai
    async function load() {
        // await: pages aane tak ruko
        const result = await api(
            // argument: "/api/admin/seo"
            "/api/admin/seo",
        // call ka end: api(...) ke arguments yahan khatam
        );

        // agar sab sahi raha
        if (result.ok) {
            // json se aaye pages state me rakho
            setPages(result.data.pages);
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

    // useEffect: component khulte hi pages laao
    useEffect(() => {
        // load ko call karte hain
        load();
    // function ka end (yahan function band hota hai)
    }, []);

    // syncPages: async/await, website ke saare pages SEO list me load karta hai
    async function syncPages() {
        // await: sync request ka jawab
        const result = await api(
            // argument: "/api/admin/seo/sync"
            "/api/admin/seo/sync",
            // argument: "POST"
            "POST",
        // call ka end: api(...) ke arguments yahan khatam
        );
        // backend ka message dikhao
        setMessage(result.data.message);
        // list dobara laao
        load();
    // function ka end (yahan function band hota hai)
    }

    // openPage: page ka edit box kholta ya band karta hai
    function openPage(page) {
        // agar ye page pehle se khula hai
        if (openId === page._id) {
            // band karo
            setOpenId("");
            // aur ruk jao
            return;
        // if block ka end
        }

        // is page ko khola hua mark karo
        setOpenId(page._id);
        // uska meta title box me bharo
        setTitle(page.metaTitle);
        // uska meta description box me bharo
        setDescription(
            // page (upar ke call / list ka hissa)
            page.metaDescription,
        // call ka end: setDescription(...) ke arguments yahan khatam
        );
    // function ka end (yahan function band hota hai)
    }

    // save: async/await, meta title aur meta description save karta hai
    async function save(page) {
        // req.body: naya meta title aur meta description PUT request me bhejte hain
        const result = await api(
            // value: "/api/admin/seo/"
            "/api/admin/seo/" +
                // page (upar ke call / list ka hissa)
                page._id,
            // argument: "PUT"
            "PUT",
            // argument: { metaTitle: title, metaDescription: ...
            {
                // metaTitle = title
                metaTitle: title,
                // metaDescription = description
                metaDescription:
                    // description (upar ke call / list ka hissa)
                    description,
            // object ka end
            },
        // call ka end: api(...) ke arguments yahan khatam
        );

        // save hua to success message, nahi to backend ka error
        setMessage(
            // result (upar ke call / list ka hissa)
            result.ok
                // ternary: shart sach ho to ye value / UI
                ? "Saved: " +
                      // page (upar ke call / list ka hissa)
                      page.path +
                      // value: " (website par 30 second me update ho...
                      " (website par 30 second me update ho jayega)"
                // ternary: shart galat ho to ye value / UI
                : result.data.message,
        // call ka end: setMessage(...) ke arguments yahan khatam
        );
        // list dobara laao
        load();
    // function ka end (yahan function band hota hai)
    }

    // addPage: async/await, naya path SEO list me jodta hai
    async function addPage(event) {
        // page reload hone se roko
        event.preventDefault();

        // req.body: naya path aur khali meta title/description bhejte hain
        const result = await api(
            // argument: "/api/admin/seo"
            "/api/admin/seo",
            // argument: "POST"
            "POST",
            // argument: { path: newPath, label: newPath, meta...
            {
                // path = newPath
                path: newPath,
                // label = newPath
                label: newPath,
                // metaTitle = ""
                metaTitle: "",
                // metaDescription = ""
                metaDescription: "",
            // object ka end
            },
        // call ka end: api(...) ke arguments yahan khatam
        );

        // backend ka message dikhao
        setMessage(result.data.message);

        // agar add ho gaya
        if (result.ok) {
            // input khali karo
            setNewPath("");
            // list dobara laao
            load();
        // if block ka end
        }
    // function ka end (yahan function band hota hai)
    }

    // remove: async/await, page ko SEO list se hatata hai
    async function remove(page) {
        // pehle confirm pucho, na bole to ruk jao
        if (
            // !window.confirm(
            !window.confirm(
                // value: "Remove "
                "Remove " +
                    // page (upar ke call / list ka hissa)
                    page.path +
                    // value: " from the SEO list?"
                    " from the SEO list?",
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
            // value: "/api/admin/seo/"
            "/api/admin/seo/" +
                // page (upar ke call / list ka hissa)
                page._id,
            // argument: "DELETE"
            "DELETE",
        // call ka end: api(...) ke arguments yahan khatam
        );
        // backend ka message dikhao
        setMessage(result.data.message);
        // list dobara laao
        load();
    // function ka end (yahan function band hota hai)
    }

    // shown: search ke hisaab se filter hui pages ki list
    const shown = pages.filter(
        // argument: (page) => { // text: path, label aur ...
        (page) => {
            // text: path, label aur meta title ko jodkar chhote letters me
            const text = (
                // page (upar ke call / list ka hissa)
                page.path +
                // value: " "
                " " +
                // page (upar ke call / list ka hissa)
                page.label +
                // value: " "
                " " +
                // page (upar ke call / list ka hissa)
                page.metaTitle
            // call ka end: .toLowerCase(...) ke arguments yahan khatam
            ).toLowerCase();
            // search wala text isme hai ya nahi
            return text.includes(
                // search (upar ke call / list ka hissa)
                search.toLowerCase(),
            // call ka end: text.includes(...) ke arguments yahan khatam
            );
        // function ka end (yahan function band hota hai)
        },
    // call ka end: pages.filter(...) ke arguments yahan khatam
    );

    // page ka layout return karo
    return (
        // <div> element: UI ka ek hissa
        <div>
            {/* upar ka intro aur "Load all website pages" button */}
            <div className="ad-panel ad-seo-intro">
                {/* div: UI ka ek hissa */}
                <div>
                    {/* <h3> element: UI ka ek hissa */}
                    <h3>
                        Meta title and
                        meta description
                    {/* </h3>: ye element yahan band hota hai */}
                    </h3>
                    {/* p (class: ad-muted): UI ka ek hissa */}
                    <p className="ad-muted">
                        Yahan se website
                        ke har page ka
                        meta title aur
                        meta description
                        badlo. Google
                        search me yahi
                        dikhta hai.
                        Title 60
                        characters tak
                        aur description
                        160 characters
                        tak rakho.
                    {/* </p>: ye element yahan band hota hai */}
                    </p>
                {/* </div>: ye element yahan band hota hai */}
                </div>
                {/* <button> element: UI ka ek hissa, class "ad-btn gold" */}
                <button
                    // className: is element par CSS class lagate hain ("ad-btn gold")
                    className="ad-btn gold"
                    // prop onClick: ye event hone par ye function chalta hai
                    onClick={syncPages}
                // tag ka end: <button> ke props yahan khatam
                >
                    Load all website
                    pages
                {/* </button>: ye element yahan band hota hai */}
                </button>
            {/* </div>: ye element yahan band hota hai */}
            </div>

            {/* toolbar: search aur naya page add karne ka form */}
            <div className="ad-toolbar">
                {/* input: UI ka ek hissa */}
                <input
                    // placeholder: input khali ho to ye text dikhta hai
                    placeholder="Search a page"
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
                {/* form (class: ad-inline-form): UI ka ek hissa */}
                <form
                    // className: is element par CSS class lagate hain ("ad-inline-form")
                    className="ad-inline-form"
                    // prop onSubmit: ye event hone par ye function chalta hai
                    onSubmit={addPage}
                // tag ka end: <form> ke props yahan khatam
                >
                    {/* input: UI ka ek hissa */}
                    <input
                        // placeholder: input khali ho to ye text dikhta hai
                        placeholder="Add page, e.g. /new-page"
                        // value: input ki value (newPath)
                        value={newPath}
                        // prop onChange: ye event hone par ye function chalta hai
                        onChange={(
                            // parameter: event
                            event,
                        // function ka end
                        ) =>
                            // setNewPath (upar ke call / list ka hissa)
                            setNewPath(
                                // event (upar ke call / list ka hissa)
                                event
                                    // chain: pichle result par .target call karte hain
                                    .target
                                    // chain: pichle result par .value call karte hain
                                    .value,
                            // call ka end: setNewPath(...) ke arguments yahan khatam
                            )
                        // JSX ke andar wale JS expression ka end
                        }
                    // tag ka end: <input> ke props yahan khatam
                    />
                    {/* <button> element: UI ka ek hissa, class "ad-btn" */}
                    <button className="ad-btn">
                        Add
                    {/* </button>: ye element yahan band hota hai */}
                    </button>
                {/* </form>: ye element yahan band hota hai */}
                </form>
                {/* <span> element: UI ka ek hissa, class "ad-muted" */}
                <span className="ad-muted">
                    {/* JSX me value dikhate hain: pages.length */}
                    {pages.length} pages
                {/* </span>: ye element yahan band hota hai */}
                </span>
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

            {/* agar abhi koi page load nahi hua */}
            {pages.length === 0 ? (
                // <p> element: UI ka ek hissa, class "ad-muted"
                <p className="ad-muted">
                    Pehle upar
                    &quot;Load all
                    website pages&quot;
                    button dabao.
                {/* </p>: ye element yahan band hota hai */}
                </p>
            // JSX ke andar wale JS expression ka end
            ) : null}

            {/* har page ka ek card */}
            {shown.map((page) => (
                // <article> element: UI ka ek hissa, class "ad-seo-item"
                <article
                    // className: is element par CSS class lagate hain ("ad-seo-item")
                    className="ad-seo-item"
                    // key: list ke har item ki alag pehchaan
                    key={page._id}
                // tag ka end: <article> ke props yahan khatam
                >
                    {/* card ka header: click par edit box khulta hai */}
                    <div
                        // className: is element par CSS class lagate hain ("ad-seo-head")
                        className="ad-seo-head"
                        // prop onClick: ye event hone par ye function chalta hai
                        onClick={() =>
                            // openPage (upar ke call / list ka hissa)
                            openPage(
                                // argument: page
                                page,
                            // call ka end: openPage(...) ke arguments yahan khatam
                            )
                        // JSX ke andar wale JS expression ka end
                        }
                    // tag ka end: <div> ke props yahan khatam
                    >
                        {/* div: UI ka ek hissa */}
                        <div>
                            {/* <b> element: UI ka ek hissa */}
                            <b>
                                {/* page.label khali ho to dusri value (default) dikhate hain */}
                                {page.label ||
                                    // page (upar ke call / list ka hissa)
                                    page.path}
                            {/* </b>: ye element yahan band hota hai */}
                            </b>
                            {/* <small> element: UI ka ek hissa */}
                            <small>
                                {/* JSX me value dikhate hain: page.path */}
                                {
                                    // page (upar ke call / list ka hissa)
                                    page.path
                                // JSX ke andar wale JS expression ka end
                                }
                            {/* </small>: ye element yahan band hota hai */}
                            </small>
                        {/* </div>: ye element yahan band hota hai */}
                        </div>
                        {/* <p> element: UI ka ek hissa */}
                        <p>
                            {/* page.metaTitle khali ho to dusri value (default) dikhate hain */}
                            {page.metaTitle ||
                                // value: "No title yet"
                                "No title yet"}
                        {/* </p>: ye element yahan band hota hai */}
                        </p>
                        {/* <span> element: UI ka ek hissa */}
                        <span>
                            {/* ternary: openId === page._id ke hisaab se alag UI dikhta hai */}
                            {openId ===
                            // page (upar ke call / list ka hissa)
                            page._id
                                // ternary: shart sach ho to ye value / UI
                                ? "Close"
                                // ternary: shart galat ho to ye value / UI
                                : "Edit"}
                        {/* </span>: ye element yahan band hota hai */}
                        </span>
                    {/* </div>: ye element yahan band hota hai */}
                    </div>

                    {/* edit box, sirf us page ke liye jo khula hai */}
                    {openId ===
                    // page (upar ke call / list ka hissa)
                    page._id ? (
                        // <div> element: UI ka ek hissa, class "ad-seo-edit"
                        <div className="ad-seo-edit">
                            {/* meta title ka input */}
                            <label>
                                Meta
                                title{" "}
                                {/* <em> element: UI ka ek hissa */}
                                <em
                                    // className: is element par CSS class lagate hain (title.length > 60 ? "over" : "")
                                    className={
                                        // title (upar ke call / list ka hissa)
                                        title.length >
                                        // value: 60
                                        60
                                            // ternary: shart sach ho to ye value / UI
                                            ? "over"
                                            // ternary: shart galat ho to ye value / UI
                                            : ""
                                    // JSX ke andar wale JS expression ka end
                                    }
                                // tag ka end: <em> ke props yahan khatam
                                >
                                    {/* JSX me value dikhate hain: title.length */}
                                    {
                                        // title (upar ke call / list ka hissa)
                                        title.length
                                    // JSX ke andar wale JS expression ka end
                                    }
                                    /60
                                {/* </em>: ye element yahan band hota hai */}
                                </em>
                                {/* input: UI ka ek hissa */}
                                <input
                                    // value: input ki value (title)
                                    value={
                                        // title (upar ke call / list ka hissa)
                                        title
                                    // JSX ke andar wale JS expression ka end
                                    }
                                    // props maxLength = 120 dete hain
                                    maxLength={
                                        // value: 120
                                        120
                                    // JSX ke andar wale JS expression ka end
                                    }
                                    // prop onChange: ye event hone par ye function chalta hai
                                    onChange={(
                                        // parameter: event
                                        event,
                                    // function ka end
                                    ) =>
                                        // setTitle (upar ke call / list ka hissa)
                                        setTitle(
                                            // event (upar ke call / list ka hissa)
                                            event
                                                // chain: pichle result par .target call karte hain
                                                .target
                                                // chain: pichle result par .value call karte hain
                                                .value,
                                        // call ka end: setTitle(...) ke arguments yahan khatam
                                        )
                                    // JSX ke andar wale JS expression ka end
                                    }
                                // tag ka end: <input> ke props yahan khatam
                                />
                            {/* </label>: ye element yahan band hota hai */}
                            </label>
                            {/* meta description ka input */}
                            <label>
                                Meta
                                description{" "}
                                {/* <em> element: UI ka ek hissa */}
                                <em
                                    // className: is element par CSS class lagate hain (description.length > 160 ? "over...)
                                    className={
                                        // description (upar ke call / list ka hissa)
                                        description.length >
                                        // value: 160
                                        160
                                            // ternary: shart sach ho to ye value / UI
                                            ? "over"
                                            // ternary: shart galat ho to ye value / UI
                                            : ""
                                    // JSX ke andar wale JS expression ka end
                                    }
                                // tag ka end: <em> ke props yahan khatam
                                >
                                    {/* JSX me value dikhate hain: description.length */}
                                    {
                                        // description (upar ke call / list ka hissa)
                                        description.length
                                    // JSX ke andar wale JS expression ka end
                                    }
                                    /160
                                {/* </em>: ye element yahan band hota hai */}
                                </em>
                                {/* textarea: UI ka ek hissa */}
                                <textarea
                                    // props rows = "3" dete hain
                                    rows="3"
                                    // value: input ki value (description)
                                    value={
                                        // description (upar ke call / list ka hissa)
                                        description
                                    // JSX ke andar wale JS expression ka end
                                    }
                                    // props maxLength = 320 dete hain
                                    maxLength={
                                        // value: 320
                                        320
                                    // JSX ke andar wale JS expression ka end
                                    }
                                    // prop onChange: ye event hone par ye function chalta hai
                                    onChange={(
                                        // parameter: event
                                        event,
                                    // function ka end
                                    ) =>
                                        // setDescription (upar ke call / list ka hissa)
                                        setDescription(
                                            // event (upar ke call / list ka hissa)
                                            event
                                                // chain: pichle result par .target call karte hain
                                                .target
                                                // chain: pichle result par .value call karte hain
                                                .value,
                                        // call ka end: setDescription(...) ke arguments yahan khatam
                                        )
                                    // JSX ke andar wale JS expression ka end
                                    }
                                // tag ka end: <textarea> ke props yahan khatam
                                />
                            {/* </label>: ye element yahan band hota hai */}
                            </label>

                            {/* Google preview: search me aise dikhega */}
                            <div className="ad-google">
                                {/* <small> element: UI ka ek hissa */}
                                <small>
                                    Google
                                    preview
                                {/* </small>: ye element yahan band hota hai */}
                                </small>
                                {/* <span> element: UI ka ek hissa, class "g-url" */}
                                <span className="g-url">
                                    rkworld.travel
                                    {/* JSX me value dikhate hain: page.path */}
                                    {
                                        // page (upar ke call / list ka hissa)
                                        page.path
                                    // JSX ke andar wale JS expression ka end
                                    }
                                {/* </span>: ye element yahan band hota hai */}
                                </span>
                                {/* <span> element: UI ka ek hissa, class "g-title" */}
                                <span className="g-title">
                                    {/* title khali ho to dusri value (default) dikhate hain */}
                                    {title ||
                                        // value: "Meta title"
                                        "Meta title"}
                                {/* </span>: ye element yahan band hota hai */}
                                </span>
                                {/* <span> element: UI ka ek hissa, class "g-desc" */}
                                <span className="g-desc">
                                    {/* description khali ho to dusri value (default) dikhate hain */}
                                    {description ||
                                        // value: "Meta description will appear here."
                                        "Meta description will appear here."}
                                {/* </span>: ye element yahan band hota hai */}
                                </span>
                            {/* </div>: ye element yahan band hota hai */}
                            </div>

                            {/* Save aur Remove ke buttons */}
                            <div className="ad-seo-buttons">
                                {/* <button> element: UI ka ek hissa, class "ad-btn gold" */}
                                <button
                                    // className: is element par CSS class lagate hain ("ad-btn gold")
                                    className="ad-btn gold"
                                    // prop onClick: ye event hone par ye function chalta hai
                                    onClick={() =>
                                        // save (upar ke call / list ka hissa)
                                        save(
                                            // argument: page
                                            page,
                                        // call ka end: save(...) ke arguments yahan khatam
                                        )
                                    // JSX ke andar wale JS expression ka end
                                    }
                                // tag ka end: <button> ke props yahan khatam
                                >
                                    Save
                                {/* </button>: ye element yahan band hota hai */}
                                </button>
                                {/* <button> element: UI ka ek hissa, class "ad-btn danger" */}
                                <button
                                    // className: is element par CSS class lagate hain ("ad-btn danger")
                                    className="ad-btn danger"
                                    // prop onClick: ye event hone par ye function chalta hai
                                    onClick={() =>
                                        // remove (upar ke call / list ka hissa)
                                        remove(
                                            // argument: page
                                            page,
                                        // call ka end: remove(...) ke arguments yahan khatam
                                        )
                                    // JSX ke andar wale JS expression ka end
                                    }
                                // tag ka end: <button> ke props yahan khatam
                                >
                                    Remove
                                    page
                                {/* </button>: ye element yahan band hota hai */}
                                </button>
                            {/* </div>: ye element yahan band hota hai */}
                            </div>
                        {/* </div>: ye element yahan band hota hai */}
                        </div>
                    // JSX ke andar wale JS expression ka end
                    ) : null}
                {/* </article>: ye element yahan band hota hai */}
                </article>
            // function ka end
            ))}
        {/* </div>: ye element yahan band hota hai */}
        </div>
    // return ke UI / value ka end
    );
// function ka end (yahan function band hota hai)
}
