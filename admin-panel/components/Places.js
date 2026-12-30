// File: admin-panel/components/Places.js
// Kaam: Admin yaha se naya place (destination) add, edit, hide/show ya delete karta hai.
// Kahan call hoti hai: admin-panel/app/page.js isse import karta hai ("Places" section me).
// Kya export karti hai: Places (default export) component, jo app/page.js me <Places /> ki tarah use hota hai.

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

// empty: khali form ki shuruaati values
const empty = {
    // name = ""
    name: "",
    // slug = ""
    slug: "",
    // country = ""
    country: "",
    // region = ""
    region: "",
    // tagline = ""
    tagline: "",
    // description = ""
    description: "",
    // image = ""
    image: "",
    // categories = ""
    categories: "",
    // bestTime = ""
    bestTime: "",
    // lat = ""
    lat: "",
    // lon = ""
    lon: "",
    // published = true
    published: true,
    // metaTitle = ""
    metaTitle: "",
    // metaDescription = ""
    metaDescription: "",
// object ka end
};

// Kahan call hota hai: Places: dusri files me call hota hai -> admin-panel/app/page.js; export hota hai aur admin-panel/app/page.js me import / require hota hai
// Admin yahan se naya place add / edit / hide / delete karta hai
// Places: ye export hota hai, ab ise app/page.js me import kiya jata hai
export default function Places() {
    // useState: backend se aaye saare places
    const [places, setPlaces] =
        // useState (upar ke call / list ka hissa)
        useState([]);
    // useState: search box ka text
    const [search, setSearch] =
        // useState (upar ke call / list ka hissa)
        useState("");
    // useState: form ki saari values
    const [form, setForm] =
        // useState (upar ke call / list ka hissa)
        useState(empty);
    // useState: jis place ko edit kar rahe hain uski id (khali matlab naya place)
    const [editId, setEditId] =
        // useState (upar ke call / list ka hissa)
        useState("");
    // useState: info ya error message
    const [message, setMessage] =
        // useState (upar ke call / list ka hissa)
        useState("");

    // load: async/await, search ke hisaab se places laata hai
    async function load() {
        // await: places aane tak ruko
        const result = await api(
            // value: "/api/admin/places?limit=50&search="
            "/api/admin/places?limit=50&search=" +
                // encodeURIComponent (upar ke call / list ka hissa)
                encodeURIComponent(
                    // argument: search
                    search,
                // call ka end: encodeURIComponent(...) ke arguments yahan khatam
                ),
        // call ka end: api(...) ke arguments yahan khatam
        );

        // agar sab sahi raha
        if (result.ok) {
            // json se aaye places state me rakho
            setPlaces(
                // result (upar ke call / list ka hissa)
                result.data.places,
            // call ka end: setPlaces(...) ke arguments yahan khatam
            );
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

    // useEffect: component khulte hi places laao
    useEffect(() => {
        // load ko call karte hain
        load();
    // function ka end (yahan function band hota hai)
    }, []);

    // change: form ki ek field badalta hai
    function change(name, value) {
        // purani values rakho aur ek field naya karo
        setForm({
            // spread (...): purane data ko yahan phailate hain
            ...form,
            // name = value
            [name]: value,
        // object ka end
        });
    // function ka end (yahan function band hota hai)
    }

    // startEdit: Edit dabane par place ki values form me bharta hai
    function startEdit(place) {
        // is place ki id yaad rakho
        setEditId(place._id);
        // form me place ki values bharo
        setForm({
            // spread (...): purane data ko yahan phailate hain
            ...empty,
            // spread (...): purane data ko yahan phailate hain
            ...place,
            // categories = ( place.categories || [] ).join(", ")
            categories: (
                // place (upar ke call / list ka hissa)
                place.categories || []
            // call ka end: .join(...) ke arguments yahan khatam
            ).join(", "),
            // lat = place.lat === undefined ? "" : place.lat
            lat:
                // place (upar ke call / list ka hissa)
                place.lat === undefined
                    // ternary: shart sach ho to ye value / UI
                    ? ""
                    // ternary: shart galat ho to ye value / UI
                    : place.lat,
            // lon = place.lon === undefined ? "" : place.lon
            lon:
                // place (upar ke call / list ka hissa)
                place.lon === undefined
                    // ternary: shart sach ho to ye value / UI
                    ? ""
                    // ternary: shart galat ho to ye value / UI
                    : place.lon,
        // object ka end
        });
        // page ko upar scroll karo taaki form dikhe
        window.scrollTo({
            // top = 0
            top: 0,
            // behavior = "smooth"
            behavior: "smooth",
        // object ka end
        });
    // function ka end (yahan function band hota hai)
    }

    // reset: form ko khali karta hai
    function reset() {
        // edit mode band
        setEditId("");
        // form khali
        setForm(empty);
    // function ka end (yahan function band hota hai)
    }

    // save: async/await, form submit par place add ya update karta hai
    async function save(event) {
        // page reload hone se roko
        event.preventDefault();

        // agar editId hai to PUT (update), nahi to POST (naya place)
        const result = editId
            // ternary: shart sach ho to ye value / UI
            ? await api(
                  // value: "/api/admin/places/"
                  "/api/admin/places/" +
                      // editId (upar ke call / list ka hissa)
                      editId,
                  // argument: "PUT"
                  "PUT",
                  // argument: form
                  form,
              // call ka end: api(...) ke arguments yahan khatam
              )
            // ternary: shart galat ho to ye value / UI
            : await api(
                  // argument: "/api/admin/places"
                  "/api/admin/places",
                  // argument: "POST"
                  "POST",
                  // argument: form
                  form,
              // call ka end: api(...) ke arguments yahan khatam
              );

        // backend ka message dikhao
        setMessage(result.data.message);

        // agar save ho gaya
        if (result.ok) {
            // form khali karo
            reset();
            // list dobara laao
            load();
        // if block ka end
        }
    // function ka end (yahan function band hota hai)
    }

    // toggle: async/await, place ko website par dikhata ya chhupata hai
    async function toggle(place) {
        // req.body: published ka ulta value bhejte hain
        const result = await api(
            // value: "/api/admin/places/"
            "/api/admin/places/" +
                // place (upar ke call / list ka hissa)
                place._id,
            // argument: "PATCH"
            "PATCH",
            // argument: { published: !place.published, }
            {
                // published = !place.published
                published:
                    // !place.published,
                    !place.published,
            // object ka end
            },
        // call ka end: api(...) ke arguments yahan khatam
        );
        // backend ka message dikhao
        setMessage(result.data.message);
        // list dobara laao
        load();
    // function ka end (yahan function band hota hai)
    }

    // remove: async/await, place delete karta hai
    async function remove(place) {
        // pehle confirm pucho, na bole to ruk jao
        if (
            // !window.confirm(
            !window.confirm(
                // value: "Delete "
                "Delete " +
                    // place (upar ke call / list ka hissa)
                    place.name +
                    // value: "?"
                    "?",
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
            // value: "/api/admin/places/"
            "/api/admin/places/" +
                // place (upar ke call / list ka hissa)
                place._id,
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

    // page ka layout return karo
    return (
        // <div> element: UI ka ek hissa
        <div>
            {/* form: naya place add ya purana edit karne ke liye */}
            <form
                // className: is element par CSS class lagate hain ("ad-panel ad-place-form")
                className="ad-panel ad-place-form"
                // prop onSubmit: ye event hone par ye function chalta hai
                onSubmit={save}
            // tag ka end: <form> ke props yahan khatam
            >
                {/* <h3> element: UI ka ek hissa */}
                <h3>
                    {/* ternary: editId ke hisaab se alag UI dikhta hai */}
                    {editId
                        // ternary: shart sach ho to ye value / UI
                        ? "Edit place"
                        // ternary: shart galat ho to ye value / UI
                        : "Add a new place"}
                {/* </h3>: ye element yahan band hota hai */}
                </h3>
                {/* <p> element: UI ka ek hissa, class "ad-muted" */}
                <p className="ad-muted">
                    Yahan jo place add
                    hoga wo website ke
                    Destinations page
                    par aur apne alag
                    page
                    (/destinations/naam)
                    par dikhega.
                {/* </p>: ye element yahan band hota hai */}
                </p>

                {/* chhote input fields ka grid */}
                <div className="ad-grid-form">
                    {/* label: UI ka ek hissa */}
                    <label>
                        Place name *
                        {/* <input> (self-closing) element: UI ka ek hissa */}
                        <input
                            // value: input ki value (form.name)
                            value={
                                // form (upar ke call / list ka hissa)
                                form.name
                            // JSX ke andar wale JS expression ka end
                            }
                            // prop onChange: ye event hone par ye function chalta hai
                            onChange={(
                                // parameter: e
                                e,
                            // function ka end
                            ) =>
                                // change (upar ke call / list ka hissa)
                                change(
                                    // argument: "name"
                                    "name",
                                    // e (upar ke call / list ka hissa)
                                    e
                                        // chain: pichle result par .target call karte hain
                                        .target
                                        // chain: pichle result par .value call karte hain
                                        .value,
                                // call ka end: change(...) ke arguments yahan khatam
                                )
                            // JSX ke andar wale JS expression ka end
                            }
                        // tag ka end: <input> ke props yahan khatam
                        />
                    {/* </label>: ye element yahan band hota hai */}
                    </label>
                    {/* label: UI ka ek hissa */}
                    <label>
                        Web address
                        (slug)
                        {/* input: UI ka ek hissa */}
                        <input
                            // value: input ki value (form.slug)
                            value={
                                // form (upar ke call / list ka hissa)
                                form.slug
                            // JSX ke andar wale JS expression ka end
                            }
                            // disabled: band hone ki shart (Boolean( editId, ))
                            disabled={Boolean(
                                // argument: editId
                                editId,
                            // call ka end: Boolean(...) ke arguments yahan khatam
                            )}
                            // placeholder: input khali ho to ye text dikhta hai
                            placeholder="auto from name"
                            // prop onChange: ye event hone par ye function chalta hai
                            onChange={(
                                // parameter: e
                                e,
                            // function ka end
                            ) =>
                                // change (upar ke call / list ka hissa)
                                change(
                                    // argument: "slug"
                                    "slug",
                                    // e (upar ke call / list ka hissa)
                                    e
                                        // chain: pichle result par .target call karte hain
                                        .target
                                        // chain: pichle result par .value call karte hain
                                        .value,
                                // call ka end: change(...) ke arguments yahan khatam
                                )
                            // JSX ke andar wale JS expression ka end
                            }
                        // tag ka end: <input> ke props yahan khatam
                        />
                    {/* </label>: ye element yahan band hota hai */}
                    </label>
                    {/* label: UI ka ek hissa */}
                    <label>
                        Country
                        {/* <input> (self-closing) element: UI ka ek hissa */}
                        <input
                            // value: input ki value (form.country)
                            value={
                                // form (upar ke call / list ka hissa)
                                form.country
                            // JSX ke andar wale JS expression ka end
                            }
                            // prop onChange: ye event hone par ye function chalta hai
                            onChange={(
                                // parameter: e
                                e,
                            // function ka end
                            ) =>
                                // change (upar ke call / list ka hissa)
                                change(
                                    // argument: "country"
                                    "country",
                                    // e (upar ke call / list ka hissa)
                                    e
                                        // chain: pichle result par .target call karte hain
                                        .target
                                        // chain: pichle result par .value call karte hain
                                        .value,
                                // call ka end: change(...) ke arguments yahan khatam
                                )
                            // JSX ke andar wale JS expression ka end
                            }
                        // tag ka end: <input> ke props yahan khatam
                        />
                    {/* </label>: ye element yahan band hota hai */}
                    </label>
                    {/* label: UI ka ek hissa */}
                    <label>
                        Region
                        {/* input: UI ka ek hissa */}
                        <input
                            // value: input ki value (form.region)
                            value={
                                // form (upar ke call / list ka hissa)
                                form.region
                            // JSX ke andar wale JS expression ka end
                            }
                            // placeholder: input khali ho to ye text dikhta hai
                            placeholder="India / Asia / Europe"
                            // prop onChange: ye event hone par ye function chalta hai
                            onChange={(
                                // parameter: e
                                e,
                            // function ka end
                            ) =>
                                // change (upar ke call / list ka hissa)
                                change(
                                    // argument: "region"
                                    "region",
                                    // e (upar ke call / list ka hissa)
                                    e
                                        // chain: pichle result par .target call karte hain
                                        .target
                                        // chain: pichle result par .value call karte hain
                                        .value,
                                // call ka end: change(...) ke arguments yahan khatam
                                )
                            // JSX ke andar wale JS expression ka end
                            }
                        // tag ka end: <input> ke props yahan khatam
                        />
                    {/* </label>: ye element yahan band hota hai */}
                    </label>
                    {/* label: UI ka ek hissa */}
                    <label>
                        Short tagline
                        {/* <input> (self-closing) element: UI ka ek hissa */}
                        <input
                            // value: input ki value (form.tagline)
                            value={
                                // form (upar ke call / list ka hissa)
                                form.tagline
                            // JSX ke andar wale JS expression ka end
                            }
                            // prop onChange: ye event hone par ye function chalta hai
                            onChange={(
                                // parameter: e
                                e,
                            // function ka end
                            ) =>
                                // change (upar ke call / list ka hissa)
                                change(
                                    // argument: "tagline"
                                    "tagline",
                                    // e (upar ke call / list ka hissa)
                                    e
                                        // chain: pichle result par .target call karte hain
                                        .target
                                        // chain: pichle result par .value call karte hain
                                        .value,
                                // call ka end: change(...) ke arguments yahan khatam
                                )
                            // JSX ke andar wale JS expression ka end
                            }
                        // tag ka end: <input> ke props yahan khatam
                        />
                    {/* </label>: ye element yahan band hota hai */}
                    </label>
                    {/* label: UI ka ek hissa */}
                    <label>
                        Best time to
                        visit
                        {/* <input> (self-closing) element: UI ka ek hissa */}
                        <input
                            // value: input ki value (form.bestTime)
                            value={
                                // form (upar ke call / list ka hissa)
                                form.bestTime
                            // JSX ke andar wale JS expression ka end
                            }
                            // prop onChange: ye event hone par ye function chalta hai
                            onChange={(
                                // parameter: e
                                e,
                            // function ka end
                            ) =>
                                // change (upar ke call / list ka hissa)
                                change(
                                    // argument: "bestTime"
                                    "bestTime",
                                    // e (upar ke call / list ka hissa)
                                    e
                                        // chain: pichle result par .target call karte hain
                                        .target
                                        // chain: pichle result par .value call karte hain
                                        .value,
                                // call ka end: change(...) ke arguments yahan khatam
                                )
                            // JSX ke andar wale JS expression ka end
                            }
                        // tag ka end: <input> ke props yahan khatam
                        />
                    {/* </label>: ye element yahan band hota hai */}
                    </label>
                    {/* label: UI ka ek hissa */}
                    <label>
                        Image link (URL)
                        {/* <input> (self-closing) element: UI ka ek hissa */}
                        <input
                            // value: input ki value (form.image)
                            value={
                                // form (upar ke call / list ka hissa)
                                form.image
                            // JSX ke andar wale JS expression ka end
                            }
                            // prop onChange: ye event hone par ye function chalta hai
                            onChange={(
                                // parameter: e
                                e,
                            // function ka end
                            ) =>
                                // change (upar ke call / list ka hissa)
                                change(
                                    // argument: "image"
                                    "image",
                                    // e (upar ke call / list ka hissa)
                                    e
                                        // chain: pichle result par .target call karte hain
                                        .target
                                        // chain: pichle result par .value call karte hain
                                        .value,
                                // call ka end: change(...) ke arguments yahan khatam
                                )
                            // JSX ke andar wale JS expression ka end
                            }
                        // tag ka end: <input> ke props yahan khatam
                        />
                    {/* </label>: ye element yahan band hota hai */}
                    </label>
                    {/* label: UI ka ek hissa */}
                    <label>
                        Categories
                        (comma se)
                        {/* input: UI ka ek hissa */}
                        <input
                            // value: input ki value (form.categories)
                            value={
                                // form (upar ke call / list ka hissa)
                                form.categories
                            // JSX ke andar wale JS expression ka end
                            }
                            // placeholder: input khali ho to ye text dikhta hai
                            placeholder="Heritage, Culture"
                            // prop onChange: ye event hone par ye function chalta hai
                            onChange={(
                                // parameter: e
                                e,
                            // function ka end
                            ) =>
                                // change (upar ke call / list ka hissa)
                                change(
                                    // argument: "categories"
                                    "categories",
                                    // e (upar ke call / list ka hissa)
                                    e
                                        // chain: pichle result par .target call karte hain
                                        .target
                                        // chain: pichle result par .value call karte hain
                                        .value,
                                // call ka end: change(...) ke arguments yahan khatam
                                )
                            // JSX ke andar wale JS expression ka end
                            }
                        // tag ka end: <input> ke props yahan khatam
                        />
                    {/* </label>: ye element yahan band hota hai */}
                    </label>
                    {/* label: UI ka ek hissa */}
                    <label>
                        Latitude
                        {/* <input> (self-closing) element: UI ka ek hissa */}
                        <input
                            // value: input ki value (form.lat)
                            value={
                                // form (upar ke call / list ka hissa)
                                form.lat
                            // JSX ke andar wale JS expression ka end
                            }
                            // prop onChange: ye event hone par ye function chalta hai
                            onChange={(
                                // parameter: e
                                e,
                            // function ka end
                            ) =>
                                // change (upar ke call / list ka hissa)
                                change(
                                    // argument: "lat"
                                    "lat",
                                    // e (upar ke call / list ka hissa)
                                    e
                                        // chain: pichle result par .target call karte hain
                                        .target
                                        // chain: pichle result par .value call karte hain
                                        .value,
                                // call ka end: change(...) ke arguments yahan khatam
                                )
                            // JSX ke andar wale JS expression ka end
                            }
                        // tag ka end: <input> ke props yahan khatam
                        />
                    {/* </label>: ye element yahan band hota hai */}
                    </label>
                    {/* label: UI ka ek hissa */}
                    <label>
                        Longitude
                        {/* <input> (self-closing) element: UI ka ek hissa */}
                        <input
                            // value: input ki value (form.lon)
                            value={
                                // form (upar ke call / list ka hissa)
                                form.lon
                            // JSX ke andar wale JS expression ka end
                            }
                            // prop onChange: ye event hone par ye function chalta hai
                            onChange={(
                                // parameter: e
                                e,
                            // function ka end
                            ) =>
                                // change (upar ke call / list ka hissa)
                                change(
                                    // argument: "lon"
                                    "lon",
                                    // e (upar ke call / list ka hissa)
                                    e
                                        // chain: pichle result par .target call karte hain
                                        .target
                                        // chain: pichle result par .value call karte hain
                                        .value,
                                // call ka end: change(...) ke arguments yahan khatam
                                )
                            // JSX ke andar wale JS expression ka end
                            }
                        // tag ka end: <input> ke props yahan khatam
                        />
                    {/* </label>: ye element yahan band hota hai */}
                    </label>
                {/* </div>: ye element yahan band hota hai */}
                </div>

                {/* description ka bada box */}
                <label>
                    Description
                    {/* textarea: UI ka ek hissa */}
                    <textarea
                        // props rows = "4" dete hain
                        rows="4"
                        // value: input ki value (form.description)
                        value={
                            // form (upar ke call / list ka hissa)
                            form.description
                        // JSX ke andar wale JS expression ka end
                        }
                        // prop onChange: ye event hone par ye function chalta hai
                        onChange={(e) =>
                            // change (upar ke call / list ka hissa)
                            change(
                                // argument: "description"
                                "description",
                                // e (upar ke call / list ka hissa)
                                e.target
                                    // chain: pichle result par .value call karte hain
                                    .value,
                            // call ka end: change(...) ke arguments yahan khatam
                            )
                        // JSX ke andar wale JS expression ka end
                        }
                    // tag ka end: <textarea> ke props yahan khatam
                    />
                {/* </label>: ye element yahan band hota hai */}
                </label>

                {/* meta title: Google me dikhne wala title */}
                <label>
                    Meta title{" "}
                    {/* <em> element: UI ka ek hissa */}
                    <em>
                        {/* JSX me value dikhate hain: form .metaTitle .length */}
                        {
                            // form (upar ke call / list ka hissa)
                            form
                                // chain: pichle result par .metaTitle call karte hain
                                .metaTitle
                                // chain: pichle result par .length call karte hain
                                .length
                        // JSX ke andar wale JS expression ka end
                        }
                        /60
                    {/* </em>: ye element yahan band hota hai */}
                    </em>
                    {/* input: UI ka ek hissa */}
                    <input
                        // value: input ki value (form.metaTitle)
                        value={
                            // form (upar ke call / list ka hissa)
                            form.metaTitle
                        // JSX ke andar wale JS expression ka end
                        }
                        // props maxLength = 120 dete hain
                        maxLength={120}
                        // prop onChange: ye event hone par ye function chalta hai
                        onChange={(e) =>
                            // change (upar ke call / list ka hissa)
                            change(
                                // argument: "metaTitle"
                                "metaTitle",
                                // e (upar ke call / list ka hissa)
                                e.target
                                    // chain: pichle result par .value call karte hain
                                    .value,
                            // call ka end: change(...) ke arguments yahan khatam
                            )
                        // JSX ke andar wale JS expression ka end
                        }
                    // tag ka end: <input> ke props yahan khatam
                    />
                {/* </label>: ye element yahan band hota hai */}
                </label>
                {/* meta description: Google me dikhne wala chhota text */}
                <label>
                    Meta description{" "}
                    {/* <em> element: UI ka ek hissa */}
                    <em>
                        {/* JSX me value dikhate hain: form .metaDescription .length */}
                        {
                            // form (upar ke call / list ka hissa)
                            form
                                // chain: pichle result par .metaDescription call karte hain
                                .metaDescription
                                // chain: pichle result par .length call karte hain
                                .length
                        // JSX ke andar wale JS expression ka end
                        }
                        /160
                    {/* </em>: ye element yahan band hota hai */}
                    </em>
                    {/* textarea: UI ka ek hissa */}
                    <textarea
                        // props rows = "2" dete hain
                        rows="2"
                        // value: input ki value (form.metaDescription)
                        value={
                            // form (upar ke call / list ka hissa)
                            form.metaDescription
                        // JSX ke andar wale JS expression ka end
                        }
                        // props maxLength = 320 dete hain
                        maxLength={320}
                        // prop onChange: ye event hone par ye function chalta hai
                        onChange={(e) =>
                            // change (upar ke call / list ka hissa)
                            change(
                                // argument: "metaDescription"
                                "metaDescription",
                                // e (upar ke call / list ka hissa)
                                e.target
                                    // chain: pichle result par .value call karte hain
                                    .value,
                            // call ka end: change(...) ke arguments yahan khatam
                            )
                        // JSX ke andar wale JS expression ka end
                        }
                    // tag ka end: <textarea> ke props yahan khatam
                    />
                {/* </label>: ye element yahan band hota hai */}
                </label>

                {/* checkbox: website par dikhana hai ya nahi */}
                <label className="ad-check">
                    {/* input: UI ka ek hissa */}
                    <input
                        // type: element ka type ("checkbox")
                        type="checkbox"
                        // props checked = form.published dete hain
                        checked={
                            // form (upar ke call / list ka hissa)
                            form.published
                        // JSX ke andar wale JS expression ka end
                        }
                        // prop onChange: ye event hone par ye function chalta hai
                        onChange={(e) =>
                            // change (upar ke call / list ka hissa)
                            change(
                                // argument: "published"
                                "published",
                                // e (upar ke call / list ka hissa)
                                e.target
                                    // chain: pichle result par .checked call karte hain
                                    .checked,
                            // call ka end: change(...) ke arguments yahan khatam
                            )
                        // JSX ke andar wale JS expression ka end
                        }
                    // tag ka end: <input> ke props yahan khatam
                    />
                    Visible on website
                {/* </label>: ye element yahan band hota hai */}
                </label>

                {/* form ke buttons: save aur (edit me) cancel */}
                <div className="ad-seo-buttons">
                    {/* <button> element: UI ka ek hissa, class "ad-btn gold" */}
                    <button className="ad-btn gold">
                        {/* ternary: editId ke hisaab se alag UI dikhta hai */}
                        {editId
                            // ternary: shart sach ho to ye value / UI
                            ? "Save changes"
                            // ternary: shart galat ho to ye value / UI
                            : "Add place"}
                    {/* </button>: ye element yahan band hota hai */}
                    </button>
                    {/* ternary: editId ke hisaab se alag UI dikhta hai */}
                    {editId ? (
                        // <button> element: UI ka ek hissa, class "ad-btn"
                        <button
                            // type: element ka type ("button")
                            type="button"
                            // className: is element par CSS class lagate hain ("ad-btn")
                            className="ad-btn"
                            // prop onClick: ye event hone par ye function chalta hai
                            onClick={
                                // reset (upar ke call / list ka hissa)
                                reset
                            // JSX ke andar wale JS expression ka end
                            }
                        // tag ka end: <button> ke props yahan khatam
                        >
                            Cancel
                        {/* </button>: ye element yahan band hota hai */}
                        </button>
                    // JSX ke andar wale JS expression ka end
                    ) : null}
                {/* </div>: ye element yahan band hota hai */}
                </div>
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

            {/* toolbar: places search karne ke liye */}
            <div className="ad-toolbar">
                {/* input: UI ka ek hissa */}
                <input
                    // placeholder: input khali ho to ye text dikhta hai
                    placeholder="Search places"
                    // value: input ki value (search)
                    value={search}
                    // prop onChange: ye event hone par ye function chalta hai
                    onChange={(e) =>
                        // setSearch (upar ke call / list ka hissa)
                        setSearch(
                            // e (upar ke call / list ka hissa)
                            e.target
                                // chain: pichle result par .value call karte hain
                                .value,
                        // call ka end: setSearch(...) ke arguments yahan khatam
                        )
                    // JSX ke andar wale JS expression ka end
                    }
                // tag ka end: <input> ke props yahan khatam
                />
                {/* <button> element: UI ka ek hissa, class "ad-btn" */}
                <button
                    // className: is element par CSS class lagate hain ("ad-btn")
                    className="ad-btn"
                    // prop onClick: ye event hone par ye function chalta hai
                    onClick={load}
                // tag ka end: <button> ke props yahan khatam
                >
                    Search
                {/* </button>: ye element yahan band hota hai */}
                </button>
                {/* <span> element: UI ka ek hissa, class "ad-muted" */}
                <span className="ad-muted">
                    {/* JSX me value dikhate hain: places.length */}
                    {places.length}{" "}
                    places
                {/* </span>: ye element yahan band hota hai */}
                </span>
            {/* </div>: ye element yahan band hota hai */}
            </div>

            {/* har place ka ek card */}
            {places.map((place) => (
                // <article> element: UI ka ek hissa, class "ad-seo-item"
                <article
                    // className: is element par CSS class lagate hain ("ad-seo-item")
                    className="ad-seo-item"
                    // key: list ke har item ki alag pehchaan
                    key={place._id}
                // tag ka end: <article> ke props yahan khatam
                >
                    {/* div (class: ad-seo-head): UI ka ek hissa */}
                    <div className="ad-seo-head">
                        {/* div: UI ka ek hissa */}
                        <div>
                            {/* <b> element: UI ka ek hissa */}
                            <b>
                                {/* JSX me value dikhate hain: place.name */}
                                {
                                    // place (upar ke call / list ka hissa)
                                    place.name
                                // JSX ke andar wale JS expression ka end
                                }
                            {/* </b>: ye element yahan band hota hai */}
                            </b>
                            {/* <small> element: UI ka ek hissa */}
                            <small>
                                /destinations/
                                {/* JSX me value dikhate hain: place.slug */}
                                {
                                    // place (upar ke call / list ka hissa)
                                    place.slug
                                // JSX ke andar wale JS expression ka end
                                }
                            {/* </small>: ye element yahan band hota hai */}
                            </small>
                        {/* </div>: ye element yahan band hota hai */}
                        </div>
                        {/* <p> element: UI ka ek hissa */}
                        <p>
                            {/* JSX me value dikhate hain: place.country */}
                            {
                                // place (upar ke call / list ka hissa)
                                place.country
                            // JSX ke andar wale JS expression ka end
                            }{" "}
                            {/* ternary: place.published ke hisaab se alag UI dikhta hai */}
                            {place.published
                                // ternary: shart sach ho to ye value / UI
                                ? ""
                                // ternary: shart galat ho to ye value / UI
                                : "(hidden)"}
                        {/* </p>: ye element yahan band hota hai */}
                        </p>
                        {/* Edit, Hide/Show aur Delete ke buttons */}
                        <span>
                            {/* <button> element: UI ka ek hissa, class "ad-btn" */}
                            <button
                                // className: is element par CSS class lagate hain ("ad-btn")
                                className="ad-btn"
                                // prop onClick: ye event hone par ye function chalta hai
                                onClick={() =>
                                    // startEdit (upar ke call / list ka hissa)
                                    startEdit(
                                        // argument: place
                                        place,
                                    // call ka end: startEdit(...) ke arguments yahan khatam
                                    )
                                // JSX ke andar wale JS expression ka end
                                }
                            // tag ka end: <button> ke props yahan khatam
                            >
                                Edit
                            {/* </button>: ye element yahan band hota hai */}
                            </button>{" "}
                            {/* <button> element: UI ka ek hissa, class "ad-btn" */}
                            <button
                                // className: is element par CSS class lagate hain ("ad-btn")
                                className="ad-btn"
                                // prop onClick: ye event hone par ye function chalta hai
                                onClick={() =>
                                    // toggle (upar ke call / list ka hissa)
                                    toggle(
                                        // argument: place
                                        place,
                                    // call ka end: toggle(...) ke arguments yahan khatam
                                    )
                                // JSX ke andar wale JS expression ka end
                                }
                            // tag ka end: <button> ke props yahan khatam
                            >
                                {/* ternary: place.published ke hisaab se alag UI dikhta hai */}
                                {place.published
                                    // ternary: shart sach ho to ye value / UI
                                    ? "Hide"
                                    // ternary: shart galat ho to ye value / UI
                                    : "Show"}
                            {/* </button>: ye element yahan band hota hai */}
                            </button>{" "}
                            {/* <button> element: UI ka ek hissa, class "ad-btn danger" */}
                            <button
                                // className: is element par CSS class lagate hain ("ad-btn danger")
                                className="ad-btn danger"
                                // prop onClick: ye event hone par ye function chalta hai
                                onClick={() =>
                                    // remove (upar ke call / list ka hissa)
                                    remove(
                                        // argument: place
                                        place,
                                    // call ka end: remove(...) ke arguments yahan khatam
                                    )
                                // JSX ke andar wale JS expression ka end
                                }
                            // tag ka end: <button> ke props yahan khatam
                            >
                                Delete
                            {/* </button>: ye element yahan band hota hai */}
                            </button>
                        {/* </span>: ye element yahan band hota hai */}
                        </span>
                    {/* </div>: ye element yahan band hota hai */}
                    </div>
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
