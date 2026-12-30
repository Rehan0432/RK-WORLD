"use client";
// File: frontend/components/DocumentsPanel.js
// Kaam: React component DocumentsPanel: screen ka ek hissa dikhata hai.
// Kahan call hoti hai: frontend/components/FeaturePage.js
// Export: export default DocumentsPanel.

// import: useEffect, useState ko package "react" se laate hain
import {
    // useEffect (upar ke call / list ka hissa)
    useEffect,
    // useState (upar ke call / list ka hissa)
    useState,
// ye bracket upar ke block / call ko band karta hai
} from "react";
// import: FileText, Trash2, Eye, ShieldCheck, Pencil ko package "lucide-react" se laate hain
import {
    // FileText (upar ke call / list ka hissa)
    FileText,
    // Trash2 (upar ke call / list ka hissa)
    Trash2,
    // Eye (upar ke call / list ka hissa)
    Eye,
    // ShieldCheck (upar ke call / list ka hissa)
    ShieldCheck,
    // Pencil (upar ke call / list ka hissa)
    Pencil,
// ye bracket upar ke block / call ko band karta hai
} from "lucide-react";
// import: shrinkPhoto ko project ki file "./LensScan" se laate hain
import { shrinkPhoto } from "./LensScan";
// import: documentTypes, documentGroups, typeInfo, expiryStatus ko project ki file "../data/documentTypes" se laate hain
import {
    // documentTypes (upar ke call / list ka hissa)
    documentTypes,
    // documentGroups (upar ke call / list ka hissa)
    documentGroups,
    // typeInfo (upar ke call / list ka hissa)
    typeInfo,
    // expiryStatus (upar ke call / list ka hissa)
    expiryStatus,
// ye bracket upar ke block / call ko band karta hai
} from "../data/documentTypes";
// import: side effect ko project ki file "./documents.css" se laate hain
import "./documents.css";

// API naam ka variable banate hain: process.env.NEXT_PUBLIC_API_URL || "http://loca...
const API =
    // process (upar ke call / list ka hissa)
    process.env.NEXT_PUBLIC_API_URL ||
    // value: "http://localhost:5000"
    "http://localhost:5000";

// emptyForm naam ka object (key: value ka data) banate hain
const emptyForm = {
    // type = "passport"
    type: "passport",
    // holderName = ""
    holderName: "",
    // number = ""
    number: "",
    // country = ""
    country: "",
    // note = ""
    note: "",
    // issueDate = ""
    issueDate: "",
    // expiryDate = ""
    expiryDate: "",
    // photo = ""
    photo: "",
// object ka end
};

// Kahan call hota hai: DocumentsPanel: dusri files me call hota hai -> frontend/components/FeaturePage.js; export hota hai aur frontend/components/FeaturePage.js me import / require hota hai
// Profile me travel documents: number me sirf aakhri 4 character dikhte hain, baaki stars
export default function DocumentsPanel() {
    // useState: documents, setDocuments (state value aur use badalne wala function)
    const [documents, setDocuments] =
        // useState (upar ke call / list ka hissa)
        useState([]);
    // useState: form, setForm (state value aur use badalne wala function)
    const [form, setForm] =
        // useState (upar ke call / list ka hissa)
        useState(emptyForm);
    // useState: editId, setEditId (state value aur use badalne wala function)
    const [editId, setEditId] =
        // useState (upar ke call / list ka hissa)
        useState("");
    // useState: message, setMessage (state value aur use badalne wala function)
    const [message, setMessage] =
        // useState (upar ke call / list ka hissa)
        useState("");
    // useState: busy, setBusy (state value aur use badalne wala function)
    const [busy, setBusy] =
        // useState (upar ke call / list ka hissa)
        useState(false);
    // useState: viewPhoto, setViewPhoto (state value aur use badalne wala function)
    const [viewPhoto, setViewPhoto] =
        // useState (upar ke call / list ka hissa)
        useState(null);
    // useState: signedIn, setSignedIn (state value aur use badalne wala function)
    const [signedIn, setSignedIn] =
        // useState (upar ke call / list ka hissa)
        useState(true);

    // info naam ka variable banate hain: typeInfo(form.type)
    const info = typeInfo(form.type);

    // Function load(): async/await use karta hai, isliye jawab aane tak ruk jata hai
    async function load() {
        // try: yahan error aa sakta hai, isliye try me chalate hain
        try {
            // fetch: server (API) ko request bhejte hain (async/await: jawab aane tak ruk kar response me rakhte hain)
            const response =
                // await fetch( API + "/api/documents", ... ki value yahan se aati hai
                await fetch(
                    // API (upar ke call / list ka hissa)
                    API +
                        // value: "/api/documents"
                        "/api/documents",
                    // argument: { credentials: "include", }
                    {
                        // credentials = "include"
                        credentials:
                            // value: "include"
                            "include",
                    // object ka end
                    },
                // call ka end: fetch(...) ke arguments yahan khatam
                );

            // if: agar response.status === 401 to neeche ka kaam hota hai
            if (
                // response (upar ke call / list ka hissa)
                response.status === 401
            // if ka end
            ) {
                // setSignedIn: SignedIn state ki value badalte hain (screen dobara banti hai)
                setSignedIn(false);
                // return: function yahin rok dete hain
                return;
            // if block ka end
            }

            // json: data ko JSON ki tarah bhejte / padhte hain (async/await: jawab aane tak ruk kar data me rakhte hain)
            const data =
                // await response.json() ki value yahan se aati hai
                await response.json();
            // setSignedIn: SignedIn state ki value badalte hain (screen dobara banti hai)
            setSignedIn(true);
            // setDocuments: Documents state ki value badalte hain (screen dobara banti hai)
            setDocuments(
                // data (upar ke call / list ka hissa)
                data.documents || [],
            // call ka end: setDocuments(...) ke arguments yahan khatam
            );
        // catch: try me error aaye to yahan aata hai
        } catch (error) {
            // setMessage: Message state ki value badalte hain (screen dobara banti hai)
            setMessage(
                // argument: "Could not reach the server. Please s...
                "Could not reach the server. Please start the backend.",
            // call ka end: setMessage(...) ke arguments yahan khatam
            );
        // catch block ka end
        }
    // function ka end (yahan function band hota hai)
    }

    // useEffect: component dikhne par (ya dependency badalne par) ye code chalta hai
    useEffect(() => {
        // load ko call karte hain
        load();
    // function ka end (yahan function band hota hai)
    }, []);

    // Function change(event): ye kaam karta hai
    function change(event) {
        // setForm: Form state ki value badalte hain (screen dobara banti hai)
        setForm({
            // spread (...): purane data ko yahan phailate hain
            ...form,
            // undefined = event.target.value
            [event.target.name]:
                // event (upar ke call / list ka hissa)
                event.target.value,
        // object ka end
        });
    // function ka end (yahan function band hota hai)
    }

    // Function pickPhoto(event): async/await use karta hai, isliye jawab aane tak ruk jata hai
    async function pickPhoto(event) {
        // file naam ka variable banate hain: event.target.files && event.target.files[0]
        const file =
            // event (upar ke call / list ka hissa)
            event.target.files &&
            // event (upar ke call / list ka hissa)
            event.target.files[0];

        // if: agar !file to neeche ka kaam hota hai
        if (!file) {
            // return: function yahin rok dete hain
            return;
        // if block ka end
        }

        // reader ke liye naya FileReader object banate hain
        const reader = new FileReader();

        // reader.onload me nayi value rakhte hain
        reader.onload = async () => {
            // async/await: jawab aane tak ruk kar small me rakhte hain
            const small =
                // await shrinkPhoto( reader.result, 100... ki value yahan se aati hai
                await shrinkPhoto(
                    // reader (upar ke call / list ka hissa)
                    reader.result,
                    // argument: 1000
                    1000,
                // call ka end: shrinkPhoto(...) ke arguments yahan khatam
                );
            // setForm: Form state ki value badalte hain (screen dobara banti hai)
            setForm((old) => ({
                // spread (...): purane data ko yahan phailate hain
                ...old,
                // photo = small
                photo: small,
            // object ka end
            }));
        // function ka end (yahan function band hota hai)
        };

        // reader.readAsDataURL ko call karte hain
        reader.readAsDataURL(file);
    // function ka end (yahan function band hota hai)
    }

    // Function save(event): async/await use karta hai, isliye jawab aane tak ruk jata hai
    async function save(event) {
        // event.preventDefault ko call karte hain
        event.preventDefault();
        // setBusy: Busy state ki value badalte hain (screen dobara banti hai)
        setBusy(true);
        // setMessage: Message state ki value badalte hain (screen dobara banti hai)
        setMessage("");

        // try: yahan error aa sakta hai, isliye try me chalate hain
        try {
            // fetch: server (API) ko request bhejte hain (async/await: jawab aane tak ruk kar response me rakhte hain)
            const response =
                // await fetch( API + "/api/documents" +... ki value yahan se aati hai
                await fetch(
                    // API (upar ke call / list ka hissa)
                    API +
                        // value: "/api/documents"
                        "/api/documents" +
                        // argument: API + "/api/documents" + (editId ? "/...
                        (editId
                            // ternary: shart sach ho to ye value / UI
                            ? "/" +
                              // editId (upar ke call / list ka hissa)
                              editId
                            // ternary: shart galat ho to ye value / UI
                            : ""),
                    // argument: { method: editId ? "PUT" : "POST", cr...
                    {
                        // method = editId ? "PUT" : "POST"
                        method: editId
                            // ternary: shart sach ho to ye value / UI
                            ? "PUT"
                            // ternary: shart galat ho to ye value / UI
                            : "POST",
                        // credentials = "include"
                        credentials:
                            // value: "include"
                            "include",
                        // headers: andar ka object shuru
                        headers: {
                            // Content-Type = "application/json"
                            "Content-Type":
                                // value: "application/json"
                                "application/json",
                        // object ka end
                        },
                        // body = JSON.stringify( form, )
                        body: JSON.stringify(
                            // argument: form
                            form,
                        // call ka end: JSON.stringify(...) ke arguments yahan khatam
                        ),
                    // object ka end
                    },
                // call ka end: fetch(...) ke arguments yahan khatam
                );
            // json: data ko JSON ki tarah bhejte / padhte hain (async/await: jawab aane tak ruk kar data me rakhte hain)
            const data =
                // await response.json() ki value yahan se aati hai
                await response.json();

            // if: agar response.status === 401 to neeche ka kaam hota hai
            if (
                // response (upar ke call / list ka hissa)
                response.status === 401
            // if ka end
            ) {
                // setSignedIn: SignedIn state ki value badalte hain (screen dobara banti hai)
                setSignedIn(false);
                // setMessage: Message state ki value badalte hain (screen dobara banti hai)
                setMessage(
                    // argument: "Please sign in to save documents."
                    "Please sign in to save documents.",
                // call ka end: setMessage(...) ke arguments yahan khatam
                );
            // else: agar upar ki shart galat ho to ye chalta hai
            } else {
                // setMessage: Message state ki value badalte hain (screen dobara banti hai)
                setMessage(
                    // data (upar ke call / list ka hissa)
                    data.message,
                // call ka end: setMessage(...) ke arguments yahan khatam
                );

                // if: agar response.ok to neeche ka kaam hota hai
                if (response.ok) {
                    // setForm: Form state ki value badalte hain (screen dobara banti hai)
                    setForm(emptyForm);
                    // setEditId: EditId state ki value badalte hain (screen dobara banti hai)
                    setEditId("");
                    // load ko call karte hain
                    load();
                // if block ka end
                }
            // if block ka end
            }
        // catch: try me error aaye to yahan aata hai
        } catch (error) {
            // setMessage: Message state ki value badalte hain (screen dobara banti hai)
            setMessage(
                // argument: "Could not reach the server."
                "Could not reach the server.",
            // call ka end: setMessage(...) ke arguments yahan khatam
            );
        // catch block ka end
        }

        // setBusy: Busy state ki value badalte hain (screen dobara banti hai)
        setBusy(false);
    // function ka end (yahan function band hota hai)
    }

    // Function startEdit(doc): ye kaam karta hai
    function startEdit(doc) {
        // setEditId: EditId state ki value badalte hain (screen dobara banti hai)
        setEditId(doc.id);
        // setForm: Form state ki value badalte hain (screen dobara banti hai)
        setForm({
            // type = doc.type
            type: doc.type,
            // holderName = doc.holderName || ""
            holderName:
                // doc (upar ke call / list ka hissa)
                doc.holderName || "",
            // number = ""
            number: "",
            // country = doc.country || ""
            country: doc.country || "",
            // note = doc.note || ""
            note: doc.note || "",
            // issueDate = doc.issueDate || ""
            issueDate:
                // doc (upar ke call / list ka hissa)
                doc.issueDate || "",
            // expiryDate = doc.expiryDate || ""
            expiryDate:
                // doc (upar ke call / list ka hissa)
                doc.expiryDate || "",
            // photo = ""
            photo: "",
        // object ka end
        });
        // setMessage: Message state ki value badalte hain (screen dobara banti hai)
        setMessage(
            // argument: "Editing. Leave the number empty to k...
            "Editing. Leave the number empty to keep the old number.",
        // call ka end: setMessage(...) ke arguments yahan khatam
        );
    // function ka end (yahan function band hota hai)
    }

    // Function remove(doc): async/await use karta hai, isliye jawab aane tak ruk jata hai
    async function remove(doc) {
        // if: agar !window.confirm( "Delete this " + typeInfo(doc.type) .name + "?", ) to neeche ka kaam hota hai
        if (
            // !window.confirm(
            !window.confirm(
                // value: "Delete this "
                "Delete this " +
                    // typeInfo (upar ke call / list ka hissa)
                    typeInfo(doc.type)
                        // chain: pichle result par .name call karte hain
                        .name +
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

        // fetch: server (API) ko request bhejte hain (async/await: jawab aane tak ruk kar response me rakhte hain)
        const response = await fetch(
            // API (upar ke call / list ka hissa)
            API +
                // value: "/api/documents/"
                "/api/documents/" +
                // doc (upar ke call / list ka hissa)
                doc.id,
            // argument: { method: "DELETE", credentials: "inc...
            {
                // method = "DELETE"
                method: "DELETE",
                // credentials = "include"
                credentials: "include",
            // object ka end
            },
        // call ka end: fetch(...) ke arguments yahan khatam
        );
        // json: data ko JSON ki tarah bhejte / padhte hain (async/await: jawab aane tak ruk kar data me rakhte hain)
        const data =
            // await response.json() ki value yahan se aati hai
            await response.json();
        // setMessage: Message state ki value badalte hain (screen dobara banti hai)
        setMessage(data.message);
        // load ko call karte hain
        load();
    // function ka end (yahan function band hota hai)
    }

    // Function showPhoto(doc): async/await use karta hai, isliye jawab aane tak ruk jata hai
    async function showPhoto(doc) {
        // fetch: server (API) ko request bhejte hain (async/await: jawab aane tak ruk kar response me rakhte hain)
        const response = await fetch(
            // API (upar ke call / list ka hissa)
            API +
                // value: "/api/documents/"
                "/api/documents/" +
                // doc (upar ke call / list ka hissa)
                doc.id,
            // argument: { credentials: "include", }
            {
                // credentials = "include"
                credentials: "include",
            // object ka end
            },
        // call ka end: fetch(...) ke arguments yahan khatam
        );
        // json: data ko JSON ki tarah bhejte / padhte hain (async/await: jawab aane tak ruk kar data me rakhte hain)
        const data =
            // await response.json() ki value yahan se aati hai
            await response.json();

        // if: agar response.ok to neeche ka kaam hota hai
        if (response.ok) {
            // setViewPhoto: ViewPhoto state ki value badalte hain (screen dobara banti hai)
            setViewPhoto(
                // data (upar ke call / list ka hissa)
                data.document.photo,
            // call ka end: setViewPhoto(...) ke arguments yahan khatam
            );
        // if block ka end
        }
    // function ka end (yahan function band hota hai)
    }

    // if: agar !signedIn to neeche ka kaam hota hai
    if (!signedIn) {
        // return: screen par ye UI (JSX) dikhate hain
        return (
            // <section> element: UI ka ek hissa, class "dp"
            <section className="dp">
                {/* <header> element: UI ka ek hissa, class "dp-head" */}
                <header className="dp-head">
                    {/* <h2> element: UI ka ek hissa */}
                    <h2>
                        Travel documents
                    {/* </h2>: ye element yahan band hota hai */}
                    </h2>
                    {/* <p> element: UI ka ek hissa */}
                    <p>
                        Please sign in
                        to add your
                        passport,
                        driving licence,
                        visa and other
                        documents.
                    {/* </p>: ye element yahan band hota hai */}
                    </p>
                {/* </header>: ye element yahan band hota hai */}
                </header>
            {/* </section>: ye element yahan band hota hai */}
            </section>
        // return ke UI / value ka end
        );
    // if block ka end
    }

    // return: screen par ye UI (JSX) dikhate hain
    return (
        // <section> element: UI ka ek hissa, class "dp"
        <section className="dp">
            {/* <header> element: UI ka ek hissa, class "dp-head" */}
            <header className="dp-head">
                {/* <h2> element: UI ka ek hissa */}
                <h2>
                    Travel documents
                {/* </h2>: ye element yahan band hota hai */}
                </h2>
                {/* <p> element: UI ka ek hissa, class "dp-secure" */}
                <p className="dp-secure">
                    {/* <ShieldCheck> (self-closing) element: UI ka ek hissa */}
                    <ShieldCheck
                        // props size = 16 dete hain
                        size={16}
                    // tag ka end: <ShieldCheck> ke props yahan khatam
                    />
                    Numbers are stored
                    encrypted. Only the
                    last 4 characters
                    are ever shown, the
                    rest stay hidden as
                    stars.
                {/* </p>: ye element yahan band hota hai */}
                </p>
            {/* </header>: ye element yahan band hota hai */}
            </header>

            {/* <div> element: UI ka ek hissa, class "dp-list" */}
            <div className="dp-list">
                {/* ternary: documents.length === 0 ke hisaab se alag UI dikhta hai */}
                {documents.length ===
                // value: 0
                0 ? (
                    // <p> element: UI ka ek hissa, class "dp-empty"
                    <p className="dp-empty">
                        No documents
                        added yet. Add
                        your passport,
                        driving licence
                        or visa below.
                    {/* </p>: ye element yahan band hota hai */}
                    </p>
                // JSX ke andar wale JS expression ka end
                ) : null}

                {/* .map: list ke har item ke liye ye UI banta hai */}
                {documents.map(
                    // argument: (doc) => { const status = expiryStatu...
                    (doc) => {
                        // status naam ka variable banate hain: expiryStatus( doc.expiryDate, )
                        const status =
                            // expiryStatus (upar ke call / list ka hissa)
                            expiryStatus(
                                // doc (upar ke call / list ka hissa)
                                doc.expiryDate,
                            // call ka end: expiryStatus(...) ke arguments yahan khatam
                            );
                        // kind naam ka variable banate hain: typeInfo( doc.type, )
                        const kind =
                            // typeInfo (upar ke call / list ka hissa)
                            typeInfo(
                                // doc (upar ke call / list ka hissa)
                                doc.type,
                            // call ka end: typeInfo(...) ke arguments yahan khatam
                            );

                        // return: screen par ye UI (JSX) dikhate hain
                        return (
                            // <article> element: UI ka ek hissa, class "dp-card"
                            <article
                                // className: is element par CSS class lagate hain ("dp-card")
                                className="dp-card"
                                // key: list ke har item ki alag pehchaan
                                key={
                                    // doc (upar ke call / list ka hissa)
                                    doc.id
                                // JSX ke andar wale JS expression ka end
                                }
                            // tag ka end: <article> ke props yahan khatam
                            >
                                {/* <div> element: UI ka ek hissa, class "dp-card-top" */}
                                <div className="dp-card-top">
                                    {/* <span> element: UI ka ek hissa, class "dp-icon" */}
                                    <span className="dp-icon">
                                        {/* <FileText> (self-closing) element: UI ka ek hissa */}
                                        <FileText
                                            // props size = 20 dete hain
                                            size={
                                                // value: 20
                                                20
                                            // JSX ke andar wale JS expression ka end
                                            }
                                        // tag ka end: <FileText> ke props yahan khatam
                                        />
                                    {/* </span>: ye element yahan band hota hai */}
                                    </span>
                                    {/* <div> element: UI ka ek hissa, class "dp-card-title" */}
                                    <div className="dp-card-title">
                                        {/* <b> element: UI ka ek hissa */}
                                        <b>
                                            {/* JSX me value dikhate hain: kind.name */}
                                            {
                                                // kind (upar ke call / list ka hissa)
                                                kind.name
                                            // JSX ke andar wale JS expression ka end
                                            }
                                        {/* </b>: ye element yahan band hota hai */}
                                        </b>
                                        {/* <span> element: UI ka ek hissa, class "dp-number" */}
                                        <span className="dp-number">
                                            {/* JSX me value dikhate hain: doc.maskedNumber */}
                                            {
                                                // doc (upar ke call / list ka hissa)
                                                doc.maskedNumber
                                            // JSX ke andar wale JS expression ka end
                                            }
                                        {/* </span>: ye element yahan band hota hai */}
                                        </span>
                                    {/* </div>: ye element yahan band hota hai */}
                                    </div>
                                    {/* ternary: status ke hisaab se alag UI dikhta hai */}
                                    {status ? (
                                        // <em> element: UI ka ek hissa
                                        <em
                                            // className: is element par CSS class lagate hain ("dp-status " + status.level)
                                            className={
                                                // value: "dp-status "
                                                "dp-status " +
                                                // status (upar ke call / list ka hissa)
                                                status.level
                                            // JSX ke andar wale JS expression ka end
                                            }
                                        // tag ka end: <em> ke props yahan khatam
                                        >
                                            {/* JSX me value dikhate hain: status.text */}
                                            {
                                                // status (upar ke call / list ka hissa)
                                                status.text
                                            // JSX ke andar wale JS expression ka end
                                            }
                                        {/* </em>: ye element yahan band hota hai */}
                                        </em>
                                    // JSX ke andar wale JS expression ka end
                                    ) : null}
                                {/* </div>: ye element yahan band hota hai */}
                                </div>

                                {/* <dl> element: UI ka ek hissa, class "dp-meta" */}
                                <dl className="dp-meta">
                                    {/* ternary: doc.holderName ke hisaab se alag UI dikhta hai */}
                                    {doc.holderName ? (
                                        // <div> element: UI ka ek hissa
                                        <div>
                                            {/* <dt> element: UI ka ek hissa */}
                                            <dt>
                                                Name
                                            {/* </dt>: ye element yahan band hota hai */}
                                            </dt>
                                            {/* <dd> element: UI ka ek hissa */}
                                            <dd>
                                                {/* JSX me value dikhate hain: doc.holderName */}
                                                {
                                                    // doc (upar ke call / list ka hissa)
                                                    doc.holderName
                                                // JSX ke andar wale JS expression ka end
                                                }
                                            {/* </dd>: ye element yahan band hota hai */}
                                            </dd>
                                        {/* </div>: ye element yahan band hota hai */}
                                        </div>
                                    // JSX ke andar wale JS expression ka end
                                    ) : null}
                                    {/* ternary: doc.country ke hisaab se alag UI dikhta hai */}
                                    {doc.country ? (
                                        // <div> element: UI ka ek hissa
                                        <div>
                                            {/* <dt> element: UI ka ek hissa */}
                                            <dt>
                                                Country
                                            {/* </dt>: ye element yahan band hota hai */}
                                            </dt>
                                            {/* <dd> element: UI ka ek hissa */}
                                            <dd>
                                                {/* JSX me value dikhate hain: doc.country */}
                                                {
                                                    // doc (upar ke call / list ka hissa)
                                                    doc.country
                                                // JSX ke andar wale JS expression ka end
                                                }
                                            {/* </dd>: ye element yahan band hota hai */}
                                            </dd>
                                        {/* </div>: ye element yahan band hota hai */}
                                        </div>
                                    // JSX ke andar wale JS expression ka end
                                    ) : null}
                                    {/* ternary: doc.note ke hisaab se alag UI dikhta hai */}
                                    {doc.note ? (
                                        // <div> element: UI ka ek hissa
                                        <div>
                                            {/* <dt> element: UI ka ek hissa */}
                                            <dt>
                                                Details
                                            {/* </dt>: ye element yahan band hota hai */}
                                            </dt>
                                            {/* <dd> element: UI ka ek hissa */}
                                            <dd>
                                                {/* JSX me value dikhate hain: doc.note */}
                                                {
                                                    // doc (upar ke call / list ka hissa)
                                                    doc.note
                                                // JSX ke andar wale JS expression ka end
                                                }
                                            {/* </dd>: ye element yahan band hota hai */}
                                            </dd>
                                        {/* </div>: ye element yahan band hota hai */}
                                        </div>
                                    // JSX ke andar wale JS expression ka end
                                    ) : null}
                                    {/* ternary: doc.issueDate ke hisaab se alag UI dikhta hai */}
                                    {doc.issueDate ? (
                                        // <div> element: UI ka ek hissa
                                        <div>
                                            {/* <dt> element: UI ka ek hissa */}
                                            <dt>
                                                Issued
                                            {/* </dt>: ye element yahan band hota hai */}
                                            </dt>
                                            {/* <dd> element: UI ka ek hissa */}
                                            <dd>
                                                {/* JSX me value dikhate hain: doc.issueDate */}
                                                {
                                                    // doc (upar ke call / list ka hissa)
                                                    doc.issueDate
                                                // JSX ke andar wale JS expression ka end
                                                }
                                            {/* </dd>: ye element yahan band hota hai */}
                                            </dd>
                                        {/* </div>: ye element yahan band hota hai */}
                                        </div>
                                    // JSX ke andar wale JS expression ka end
                                    ) : null}
                                    {/* ternary: doc.expiryDate ke hisaab se alag UI dikhta hai */}
                                    {doc.expiryDate ? (
                                        // <div> element: UI ka ek hissa
                                        <div>
                                            {/* <dt> element: UI ka ek hissa */}
                                            <dt>
                                                Expires
                                            {/* </dt>: ye element yahan band hota hai */}
                                            </dt>
                                            {/* <dd> element: UI ka ek hissa */}
                                            <dd>
                                                {/* JSX me value dikhate hain: doc.expiryDate */}
                                                {
                                                    // doc (upar ke call / list ka hissa)
                                                    doc.expiryDate
                                                // JSX ke andar wale JS expression ka end
                                                }
                                            {/* </dd>: ye element yahan band hota hai */}
                                            </dd>
                                        {/* </div>: ye element yahan band hota hai */}
                                        </div>
                                    // JSX ke andar wale JS expression ka end
                                    ) : null}
                                {/* </dl>: ye element yahan band hota hai */}
                                </dl>

                                {/* <div> element: UI ka ek hissa, class "dp-actions" */}
                                <div className="dp-actions">
                                    {/* ternary: doc.hasPhoto ke hisaab se alag UI dikhta hai */}
                                    {doc.hasPhoto ? (
                                        // <button> element: UI ka ek hissa
                                        <button
                                            // type: element ka type ("button")
                                            type="button"
                                            // prop onClick: ye event hone par ye function chalta hai
                                            onClick={() =>
                                                // showPhoto (upar ke call / list ka hissa)
                                                showPhoto(
                                                    // argument: doc
                                                    doc,
                                                // call ka end: showPhoto(...) ke arguments yahan khatam
                                                )
                                            // JSX ke andar wale JS expression ka end
                                            }
                                        // tag ka end: <button> ke props yahan khatam
                                        >
                                            {/* <Eye> (self-closing) element: UI ka ek hissa */}
                                            <Eye
                                                // props size = 15 dete hain
                                                size={
                                                    // value: 15
                                                    15
                                                // JSX ke andar wale JS expression ka end
                                                }
                                            // tag ka end: <Eye> ke props yahan khatam
                                            />{" "}
                                            View
                                            photo
                                        {/* </button>: ye element yahan band hota hai */}
                                        </button>
                                    // JSX ke andar wale JS expression ka end
                                    ) : null}
                                    {/* <button> element: UI ka ek hissa */}
                                    <button
                                        // type: element ka type ("button")
                                        type="button"
                                        // prop onClick: ye event hone par ye function chalta hai
                                        onClick={() =>
                                            // startEdit (upar ke call / list ka hissa)
                                            startEdit(
                                                // argument: doc
                                                doc,
                                            // call ka end: startEdit(...) ke arguments yahan khatam
                                            )
                                        // JSX ke andar wale JS expression ka end
                                        }
                                    // tag ka end: <button> ke props yahan khatam
                                    >
                                        {/* <Pencil> (self-closing) element: UI ka ek hissa */}
                                        <Pencil
                                            // props size = 15 dete hain
                                            size={
                                                // value: 15
                                                15
                                            // JSX ke andar wale JS expression ka end
                                            }
                                        // tag ka end: <Pencil> ke props yahan khatam
                                        />{" "}
                                        Edit
                                    {/* </button>: ye element yahan band hota hai */}
                                    </button>
                                    {/* <button> element: UI ka ek hissa, class "danger" */}
                                    <button
                                        // type: element ka type ("button")
                                        type="button"
                                        // className: is element par CSS class lagate hain ("danger")
                                        className="danger"
                                        // prop onClick: ye event hone par ye function chalta hai
                                        onClick={() =>
                                            // remove (upar ke call / list ka hissa)
                                            remove(
                                                // argument: doc
                                                doc,
                                            // call ka end: remove(...) ke arguments yahan khatam
                                            )
                                        // JSX ke andar wale JS expression ka end
                                        }
                                        // props aria-label = "Delete" dete hain
                                        aria-label="Delete"
                                    // tag ka end: <button> ke props yahan khatam
                                    >
                                        {/* <Trash2> (self-closing) element: UI ka ek hissa */}
                                        <Trash2
                                            // props size = 15 dete hain
                                            size={
                                                // value: 15
                                                15
                                            // JSX ke andar wale JS expression ka end
                                            }
                                        // tag ka end: <Trash2> ke props yahan khatam
                                        />{" "}
                                        Delete
                                    {/* </button>: ye element yahan band hota hai */}
                                    </button>
                                {/* </div>: ye element yahan band hota hai */}
                                </div>
                            {/* </article>: ye element yahan band hota hai */}
                            </article>
                        // return ke UI / value ka end
                        );
                    // function ka end (yahan function band hota hai)
                    },
                // call ka end: documents.map(...) ke arguments yahan khatam
                )}
            {/* </div>: ye element yahan band hota hai */}
            </div>

            {/* ternary: viewPhoto ke hisaab se alag UI dikhta hai */}
            {viewPhoto ? (
                // <div> element: UI ka ek hissa, class "dp-photo"
                <div
                    // className: is element par CSS class lagate hain ("dp-photo")
                    className="dp-photo"
                    // prop onClick: ye event hone par ye function chalta hai
                    onClick={() =>
                        // setViewPhoto (upar ke call / list ka hissa)
                        setViewPhoto(
                            // argument: null
                            null,
                        // call ka end: setViewPhoto(...) ke arguments yahan khatam
                        )
                    // JSX ke andar wale JS expression ka end
                    }
                // tag ka end: <div> ke props yahan khatam
                >
                    {/* <img> (self-closing) element: UI ka ek hissa */}
                    <img
                        // src: image / video ka path (viewPhoto)
                        src={viewPhoto}
                        // alt: image ka naam (screen reader ke liye)
                        alt="Document"
                    // tag ka end: <img> ke props yahan khatam
                    />
                    {/* <small> element: UI ka ek hissa */}
                    <small>
                        Click anywhere
                        to close
                    {/* </small>: ye element yahan band hota hai */}
                    </small>
                {/* </div>: ye element yahan band hota hai */}
                </div>
            // JSX ke andar wale JS expression ka end
            ) : null}

            {/* <form> element: UI ka ek hissa, class "dp-form" */}
            <form
                // className: is element par CSS class lagate hain ("dp-form")
                className="dp-form"
                // prop onSubmit: ye event hone par ye function chalta hai
                onSubmit={save}
            // tag ka end: <form> ke props yahan khatam
            >
                {/* <h3> element: UI ka ek hissa */}
                <h3>
                    {/* ternary: editId ke hisaab se alag UI dikhta hai */}
                    {editId
                        // ternary: shart sach ho to ye value / UI
                        ? "Edit document"
                        // ternary: shart galat ho to ye value / UI
                        : "Add a document"}
                {/* </h3>: ye element yahan band hota hai */}
                </h3>

                {/* <div> element: UI ka ek hissa, class "dp-grid" */}
                <div className="dp-grid">
                    {/* <label> element: UI ka ek hissa, class "dp-wide" */}
                    <label className="dp-wide">
                        {/* <span> element: UI ka ek hissa */}
                        <span>
                            Document
                            type
                        {/* </span>: ye element yahan band hota hai */}
                        </span>
                        {/* <select> element: UI ka ek hissa */}
                        <select
                            // props name = "type" dete hain
                            name="type"
                            // value: input ki value (form.type)
                            value={
                                // form (upar ke call / list ka hissa)
                                form.type
                            // JSX ke andar wale JS expression ka end
                            }
                            // prop onChange: ye event hone par ye function chalta hai
                            onChange={
                                // change (upar ke call / list ka hissa)
                                change
                            // JSX ke andar wale JS expression ka end
                            }
                        // tag ka end: <select> ke props yahan khatam
                        >
                            {/* .map: list ke har item ke liye ye UI banta hai */}
                            {documentGroups.map(
                                // argument: ( group, ) => ( <optgroup key={ group...
                                (
                                    // parameter: group
                                    group,
                                // function ka end
                                ) => (
                                    // <optgroup> element: UI ka ek hissa
                                    <optgroup
                                        // key: list ke har item ki alag pehchaan
                                        key={
                                            // group (upar ke call / list ka hissa)
                                            group
                                        // JSX ke andar wale JS expression ka end
                                        }
                                        // props label = group dete hain
                                        label={
                                            // group (upar ke call / list ka hissa)
                                            group
                                        // JSX ke andar wale JS expression ka end
                                        }
                                    // tag ka end: <optgroup> ke props yahan khatam
                                    >
                                        {/* .map: list ke har item ke liye ye UI banta hai */}
                                        {documentTypes
                                            // .filter: list ke items par kaam karta hai
                                            .filter(
                                                // argument: ( item, ) => item.group === group
                                                (
                                                    // parameter: item
                                                    item,
                                                // function ka end
                                                ) =>
                                                    // item (upar ke call / list ka hissa)
                                                    item.group ===
                                                    // group (upar ke call / list ka hissa)
                                                    group,
                                            // call ka end: documentTypes.filter(...) ke arguments yahan khatam
                                            )
                                            // .map: list ke items par kaam karta hai
                                            .map(
                                                // argument: ( item, ) => ( <option key={ item.id ...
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
                                                            item.id
                                                        // JSX ke andar wale JS expression ka end
                                                        }
                                                        // value: input ki value (item.id)
                                                        value={
                                                            // item (upar ke call / list ka hissa)
                                                            item.id
                                                        // JSX ke andar wale JS expression ka end
                                                        }
                                                    // tag ka end: <option> ke props yahan khatam
                                                    >
                                                        {/* JSX me value dikhate hain: item.name */}
                                                        {
                                                            // item (upar ke call / list ka hissa)
                                                            item.name
                                                        // JSX ke andar wale JS expression ka end
                                                        }
                                                    {/* </option>: ye element yahan band hota hai */}
                                                    </option>
                                                // function ka end
                                                ),
                                            // call ka end: documentTypes.filter().map(...) ke arguments yahan khatam
                                            )}
                                    {/* </optgroup>: ye element yahan band hota hai */}
                                    </optgroup>
                                // function ka end
                                ),
                            // call ka end: documentGroups.map(...) ke arguments yahan khatam
                            )}
                        {/* </select>: ye element yahan band hota hai */}
                        </select>
                        {/* <small> element: UI ka ek hissa, class "dp-hint" */}
                        <small className="dp-hint">
                            {/* JSX me value dikhate hain: info.hint */}
                            {info.hint}
                        {/* </small>: ye element yahan band hota hai */}
                        </small>
                    {/* </label>: ye element yahan band hota hai */}
                    </label>

                    {/* <label> element: UI ka ek hissa */}
                    <label>
                        {/* <span> element: UI ka ek hissa */}
                        <span>
                            Name on
                            document
                        {/* </span>: ye element yahan band hota hai */}
                        </span>
                        {/* <input> (self-closing) element: UI ka ek hissa */}
                        <input
                            // props name = "holderName" dete hain
                            name="holderName"
                            // value: input ki value (form.holderName)
                            value={
                                // form (upar ke call / list ka hissa)
                                form.holderName
                            // JSX ke andar wale JS expression ka end
                            }
                            // prop onChange: ye event hone par ye function chalta hai
                            onChange={
                                // change (upar ke call / list ka hissa)
                                change
                            // JSX ke andar wale JS expression ka end
                            }
                            // placeholder: input khali ho to ye text dikhta hai
                            placeholder="Full name"
                        // tag ka end: <input> ke props yahan khatam
                        />
                    {/* </label>: ye element yahan band hota hai */}
                    </label>

                    {/* <label> element: UI ka ek hissa */}
                    <label>
                        {/* <span> element: UI ka ek hissa */}
                        <span>
                            {/* JSX me value dikhate hain: info.numberLabel */}
                            {
                                // info (upar ke call / list ka hissa)
                                info.numberLabel
                            // JSX ke andar wale JS expression ka end
                            }
                        {/* </span>: ye element yahan band hota hai */}
                        </span>
                        {/* <input> (self-closing) element: UI ka ek hissa */}
                        <input
                            // props name = "number" dete hain
                            name="number"
                            // value: input ki value (form.number)
                            value={
                                // form (upar ke call / list ka hissa)
                                form.number
                            // JSX ke andar wale JS expression ka end
                            }
                            // prop onChange: ye event hone par ye function chalta hai
                            onChange={
                                // change (upar ke call / list ka hissa)
                                change
                            // JSX ke andar wale JS expression ka end
                            }
                            // props required = !editId dete hain
                            required={
                                // !editId
                                !editId
                            // JSX ke andar wale JS expression ka end
                            }
                            // props autoComplete = "off" dete hain
                            autoComplete="off"
                            // placeholder: input khali ho to ye text dikhta hai
                            placeholder={
                                // editId (upar ke call / list ka hissa)
                                editId
                                    // ternary: shart sach ho to ye value / UI
                                    ? "Leave empty to keep the old number"
                                    // ternary: shart galat ho to ye value / UI
                                    : ""
                            // JSX ke andar wale JS expression ka end
                            }
                        // tag ka end: <input> ke props yahan khatam
                        />
                    {/* </label>: ye element yahan band hota hai */}
                    </label>

                    {/* <label> element: UI ka ek hissa */}
                    <label>
                        {/* <span> element: UI ka ek hissa */}
                        <span>
                            {/* JSX me value dikhate hain: info.countryLabel */}
                            {
                                // info (upar ke call / list ka hissa)
                                info.countryLabel
                            // JSX ke andar wale JS expression ka end
                            }
                        {/* </span>: ye element yahan band hota hai */}
                        </span>
                        {/* <input> (self-closing) element: UI ka ek hissa */}
                        <input
                            // props name = "country" dete hain
                            name="country"
                            // value: input ki value (form.country)
                            value={
                                // form (upar ke call / list ka hissa)
                                form.country
                            // JSX ke andar wale JS expression ka end
                            }
                            // prop onChange: ye event hone par ye function chalta hai
                            onChange={
                                // change (upar ke call / list ka hissa)
                                change
                            // JSX ke andar wale JS expression ka end
                            }
                        // tag ka end: <input> ke props yahan khatam
                        />
                    {/* </label>: ye element yahan band hota hai */}
                    </label>

                    {/* <label> element: UI ka ek hissa */}
                    <label>
                        {/* <span> element: UI ka ek hissa */}
                        <span>
                            {/* JSX me value dikhate hain: info.noteLabel */}
                            {
                                // info (upar ke call / list ka hissa)
                                info.noteLabel
                            // JSX ke andar wale JS expression ka end
                            }
                        {/* </span>: ye element yahan band hota hai */}
                        </span>
                        {/* <input> (self-closing) element: UI ka ek hissa */}
                        <input
                            // props name = "note" dete hain
                            name="note"
                            // value: input ki value (form.note)
                            value={
                                // form (upar ke call / list ka hissa)
                                form.note
                            // JSX ke andar wale JS expression ka end
                            }
                            // prop onChange: ye event hone par ye function chalta hai
                            onChange={
                                // change (upar ke call / list ka hissa)
                                change
                            // JSX ke andar wale JS expression ka end
                            }
                        // tag ka end: <input> ke props yahan khatam
                        />
                    {/* </label>: ye element yahan band hota hai */}
                    </label>

                    {/* <label> element: UI ka ek hissa */}
                    <label>
                        {/* <span> element: UI ka ek hissa */}
                        <span>
                            Issue date
                        {/* </span>: ye element yahan band hota hai */}
                        </span>
                        {/* <input> (self-closing) element: UI ka ek hissa */}
                        <input
                            // type: element ka type ("date")
                            type="date"
                            // props name = "issueDate" dete hain
                            name="issueDate"
                            // value: input ki value (form.issueDate)
                            value={
                                // form (upar ke call / list ka hissa)
                                form.issueDate
                            // JSX ke andar wale JS expression ka end
                            }
                            // prop onChange: ye event hone par ye function chalta hai
                            onChange={
                                // change (upar ke call / list ka hissa)
                                change
                            // JSX ke andar wale JS expression ka end
                            }
                        // tag ka end: <input> ke props yahan khatam
                        />
                    {/* </label>: ye element yahan band hota hai */}
                    </label>

                    {/* <label> element: UI ka ek hissa */}
                    <label>
                        {/* <span> element: UI ka ek hissa */}
                        <span>
                            Expiry date
                        {/* </span>: ye element yahan band hota hai */}
                        </span>
                        {/* <input> (self-closing) element: UI ka ek hissa */}
                        <input
                            // type: element ka type ("date")
                            type="date"
                            // props name = "expiryDate" dete hain
                            name="expiryDate"
                            // value: input ki value (form.expiryDate)
                            value={
                                // form (upar ke call / list ka hissa)
                                form.expiryDate
                            // JSX ke andar wale JS expression ka end
                            }
                            // prop onChange: ye event hone par ye function chalta hai
                            onChange={
                                // change (upar ke call / list ka hissa)
                                change
                            // JSX ke andar wale JS expression ka end
                            }
                        // tag ka end: <input> ke props yahan khatam
                        />
                    {/* </label>: ye element yahan band hota hai */}
                    </label>

                    {/* <label> element: UI ka ek hissa, class "dp-wide" */}
                    <label className="dp-wide">
                        {/* <span> element: UI ka ek hissa */}
                        <span>
                            Photo of the
                            document
                            (optional)
                        {/* </span>: ye element yahan band hota hai */}
                        </span>
                        {/* <input> (self-closing) element: UI ka ek hissa */}
                        <input
                            // type: element ka type ("file")
                            type="file"
                            // props accept = "image/*" dete hain
                            accept="image/*"
                            // prop onChange: ye event hone par ye function chalta hai
                            onChange={
                                // pickPhoto (upar ke call / list ka hissa)
                                pickPhoto
                            // JSX ke andar wale JS expression ka end
                            }
                        // tag ka end: <input> ke props yahan khatam
                        />
                    {/* </label>: ye element yahan band hota hai */}
                    </label>

                    {/* ternary: form.photo ke hisaab se alag UI dikhta hai */}
                    {form.photo ? (
                        // <img> (self-closing) element: UI ka ek hissa, class "dp-preview"
                        <img
                            // className: is element par CSS class lagate hain ("dp-preview")
                            className="dp-preview"
                            // src: image / video ka path (form.photo)
                            src={
                                // form (upar ke call / list ka hissa)
                                form.photo
                            // JSX ke andar wale JS expression ka end
                            }
                            // alt: image ka naam (screen reader ke liye)
                            alt="Selected document"
                        // tag ka end: <img> ke props yahan khatam
                        />
                    // JSX ke andar wale JS expression ka end
                    ) : null}
                {/* </div>: ye element yahan band hota hai */}
                </div>

                {/* <div> element: UI ka ek hissa, class "dp-buttons" */}
                <div className="dp-buttons">
                    {/* <button> element: UI ka ek hissa, class "primary-btn" */}
                    <button
                        // className: is element par CSS class lagate hain ("primary-btn")
                        className="primary-btn"
                        // disabled: band hone ki shart (busy)
                        disabled={busy}
                    // tag ka end: <button> ke props yahan khatam
                    >
                        {/* ternary: busy ke hisaab se alag UI dikhta hai */}
                        {busy
                            // ternary: shart sach ho to ye value / UI
                            ? "Saving..."
                            // ternary: shart galat ho to ye value / UI
                            : editId
                              // ternary: shart sach ho to ye value / UI
                              ? "Update document"
                              // ternary: shart galat ho to ye value / UI
                              : "Save document"}
                    {/* </button>: ye element yahan band hota hai */}
                    </button>
                    {/* ternary: editId ke hisaab se alag UI dikhta hai */}
                    {editId ? (
                        // <button> element: UI ka ek hissa, class "dp-cancel"
                        <button
                            // type: element ka type ("button")
                            type="button"
                            // className: is element par CSS class lagate hain ("dp-cancel")
                            className="dp-cancel"
                            // prop onClick: ye event hone par ye function chalta hai
                            onClick={() => {
                                // setEditId: EditId state ki value badalte hain (screen dobara banti hai)
                                setEditId(
                                    // argument: ""
                                    "",
                                // call ka end: setEditId(...) ke arguments yahan khatam
                                );
                                // setForm: Form state ki value badalte hain (screen dobara banti hai)
                                setForm(
                                    // argument: emptyForm
                                    emptyForm,
                                // call ka end: setForm(...) ke arguments yahan khatam
                                );
                                // setMessage: Message state ki value badalte hain (screen dobara banti hai)
                                setMessage(
                                    // argument: ""
                                    "",
                                // call ka end: setMessage(...) ke arguments yahan khatam
                                );
                            // function ka end (yahan function band hota hai)
                            }}
                        // tag ka end: <button> ke props yahan khatam
                        >
                            Cancel
                        {/* </button>: ye element yahan band hota hai */}
                        </button>
                    // JSX ke andar wale JS expression ka end
                    ) : null}
                {/* </div>: ye element yahan band hota hai */}
                </div>

                {/* ternary: message ke hisaab se alag UI dikhta hai */}
                {message ? (
                    // <p> element: UI ka ek hissa, class "dp-message"
                    <p className="dp-message">
                        {/* JSX me value dikhate hain: message */}
                        {message}
                    {/* </p>: ye element yahan band hota hai */}
                    </p>
                // JSX ke andar wale JS expression ka end
                ) : null}
            {/* </form>: ye element yahan band hota hai */}
            </form>
        {/* </section>: ye element yahan band hota hai */}
        </section>
    // return ke UI / value ka end
    );
// function ka end (yahan function band hota hai)
}
