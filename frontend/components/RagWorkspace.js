"use client";
// File: frontend/components/RagWorkspace.js
// Kaam: React component RagWorkspace: screen ka ek hissa dikhata hai.
// Kahan call hoti hai: frontend/app/rag/page.js
// Export: export default RagWorkspace.

// import: useEffect, useState ko package "react" se laate hain
import {
    // useEffect (upar ke call / list ka hissa)
    useEffect,
    // useState (upar ke call / list ka hissa)
    useState,
// ye bracket upar ke block / call ko band karta hai
} from "react";
// import: NavLink ko project ki file "./NavLink" se laate hain
import NavLink from "./NavLink";
// import: FileText, Upload, Send, Trash2, Sparkles ko package "lucide-react" se laate hain
import {
    // FileText (upar ke call / list ka hissa)
    FileText,
    // Upload (upar ke call / list ka hissa)
    Upload,
    // Send (upar ke call / list ka hissa)
    Send,
    // Trash2 (upar ke call / list ka hissa)
    Trash2,
    // Sparkles (upar ke call / list ka hissa)
    Sparkles,
// ye bracket upar ke block / call ko band karta hai
} from "lucide-react";
// import: useAuth ko project ki file "../context/AuthContext" se laate hain
import { useAuth } from "../context/AuthContext";
// import: PageHeader ko project ki file "./PageHeader" se laate hain
import PageHeader from "./PageHeader";
// import: side effect ko project ki file "./rag.css" se laate hain
import "./rag.css";
// API naam ka variable banate hain: process.env.NEXT_PUBLIC_API_URL || "http://loca...
const API =
    // process (upar ke call / list ka hissa)
    process.env.NEXT_PUBLIC_API_URL ||
    // value: "http://localhost:5000"
    "http://localhost:5000";
// Kahan call hota hai: RagWorkspace: dusri files me call hota hai -> frontend/app/rag/page.js; export hota hai aur frontend/app/rag/page.js me import / require hota hai
// export default: dusri files isse import kar sakti hain
export default function RagWorkspace() {
    // useAuth: custom hook se data/function milta hai
    const auth = useAuth();
    // useState: docs, setDocs (state value aur use badalne wala function)
    const [docs, setDocs] = useState(
        // argument: []
        [],
    // call ka end: useState(...) ke arguments yahan khatam
    );
    // useState: selected, setSelected (state value aur use badalne wala function)
    const [selected, setSelected] =
        // useState (upar ke call / list ka hissa)
        useState("");
    // useState: file, setFile (state value aur use badalne wala function)
    const [file, setFile] =
        // useState (upar ke call / list ka hissa)
        useState(null);
    // useState: uploading, setUploading (state value aur use badalne wala function)
    const [uploading, setUploading] =
        // useState (upar ke call / list ka hissa)
        useState(false);
    // useState: status, setStatus (state value aur use badalne wala function)
    const [status, setStatus] =
        // useState (upar ke call / list ka hissa)
        useState({
            // text = ""
            text: "",
            // error = false
            error: false,
        // object ka end
        });
    // useState: messages, setMessages (state value aur use badalne wala function)
    const [messages, setMessages] =
        // useState (upar ke call / list ka hissa)
        useState([]);
    // useState: question, setQuestion (state value aur use badalne wala function)
    const [question, setQuestion] =
        // useState (upar ke call / list ka hissa)
        useState("");
    // useState: busy, setBusy (state value aur use badalne wala function)
    const [busy, setBusy] =
        // useState (upar ke call / list ka hissa)
        useState(false);
    // Function loadDocs(): async/await use karta hai, isliye jawab aane tak ruk jata hai
    async function loadDocs() {
        // try: yahan error aa sakta hai, isliye try me chalate hain
        try {
            // fetch: server (API) ko request bhejte hain (async/await: jawab aane tak ruk kar response me rakhte hain)
            const response =
                // await fetch( API + "/api/rag/document... ki value yahan se aati hai
                await fetch(
                    // API (upar ke call / list ka hissa)
                    API +
                        // value: "/api/rag/documents"
                        "/api/rag/documents",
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
            // json: data ko JSON ki tarah bhejte / padhte hain (async/await: jawab aane tak ruk kar data me rakhte hain)
            const data =
                // await response.json() ki value yahan se aati hai
                await response.json();
            // if: agar response.ok to neeche ka kaam hota hai
            if (response.ok)
                // setDocs: Docs state ki value badalte hain (screen dobara banti hai)
                setDocs(
                    // data (upar ke call / list ka hissa)
                    data.documents ||
                        // [],
                        [],
                // call ka end: setDocs(...) ke arguments yahan khatam
                );
        // catch: try me error aaye to yahan aata hai
        } catch (e) {}
    // function ka end (yahan function band hota hai)
    }
    // useEffect: component dikhne par (ya dependency badalne par) ye code chalta hai
    useEffect(() => {
        // if: agar auth && auth.user to neeche ka kaam hota hai
        if (auth && auth.user)
            // loadDocs ko call karte hain
            loadDocs();
    // function ka end (yahan function band hota hai)
    }, [auth && auth.user]);
    // Function upload(): async/await use karta hai, isliye jawab aane tak ruk jata hai
    async function upload() {
        // if: agar !file || uploading to neeche ka kaam hota hai
        if (!file || uploading) return;
        // setUploading: Uploading state ki value badalte hain (screen dobara banti hai)
        setUploading(true);
        // setStatus: Status state ki value badalte hain (screen dobara banti hai)
        setStatus({
            // text = "Uploading and reading your PDF… firs...
            text: "Uploading and reading your PDF… first time model load me thoda time lagta hai.",
            // error = false
            error: false,
        // object ka end
        });
        // try: yahan error aa sakta hai, isliye try me chalate hain
        try {
            // formData: file / form ka data bhejne ke liye FormData
            const form = new FormData();
            // form.append ko call karte hain
            form.append("pdf", file);
            // fetch: server (API) ko request bhejte hain (async/await: jawab aane tak ruk kar response me rakhte hain)
            const response =
                // await fetch( API + "/api/rag/pdf", { ... ki value yahan se aati hai
                await fetch(
                    // API (upar ke call / list ka hissa)
                    API +
                        // value: "/api/rag/pdf"
                        "/api/rag/pdf",
                    // argument: { method: "POST", credentials: "inclu...
                    {
                        // method = "POST"
                        method: "POST",
                        // credentials = "include"
                        credentials:
                            // value: "include"
                            "include",
                        // body = form
                        body: form,
                    // object ka end
                    },
                // call ka end: fetch(...) ke arguments yahan khatam
                );
            // json: data ko JSON ki tarah bhejte / padhte hain (async/await: jawab aane tak ruk kar data me rakhte hain)
            const data =
                // await response.json() ki value yahan se aati hai
                await response.json();
            // if: agar !response.ok to neeche ka kaam hota hai
            if (!response.ok) {
                // setStatus: Status state ki value badalte hain (screen dobara banti hai)
                setStatus({
                    // text = data.message || "Upload failed."
                    text:
                        // data (upar ke call / list ka hissa)
                        data.message ||
                        // value: "Upload failed."
                        "Upload failed.",
                    // error = true
                    error: true,
                // object ka end
                });
            // else: agar upar ki shart galat ho to ye chalta hai
            } else {
                // setStatus: Status state ki value badalte hain (screen dobara banti hai)
                setStatus({
                    // text = "Ready! " + data.data .originalName +...
                    text:
                        // value: "Ready! "
                        "Ready! " +
                        // data (upar ke call / list ka hissa)
                        data.data
                            // chain: pichle result par .originalName call karte hain
                            .originalName +
                        // value: " ("
                        " (" +
                        // data (upar ke call / list ka hissa)
                        data.data
                            // chain: pichle result par .chunks call karte hain
                            .chunks +
                        // value: " parts) indexed."
                        " parts) indexed.",
                    // error = false
                    error: false,
                // object ka end
                });
                // setFile: File state ki value badalte hain (screen dobara banti hai)
                setFile(null);
                // setSelected: Selected state ki value badalte hain (screen dobara banti hai)
                setSelected(
                    // data (upar ke call / list ka hissa)
                    data.data
                        // chain: pichle result par .documentId call karte hain
                        .documentId,
                // call ka end: setSelected(...) ke arguments yahan khatam
                );
                // async/await: loadDocs ka kaam khatam hone tak ruk jate hain
                await loadDocs();
            // if block ka end
            }
        // catch: try me error aaye to yahan aata hai
        } catch (e) {
            // setStatus: Status state ki value badalte hain (screen dobara banti hai)
            setStatus({
                // text = "Backend se connect nahi ho paya. Che...
                text: "Backend se connect nahi ho paya. Check karo backend chal raha hai.",
                // error = true
                error: true,
            // object ka end
            });
        // finally: error aaye ya na aaye, ye hamesha chalta hai
        } finally {
            // setUploading: Uploading state ki value badalte hain (screen dobara banti hai)
            setUploading(false);
        // finally block ka end
        }
    // function ka end (yahan function band hota hai)
    }
    // Function remove(id): async/await use karta hai, isliye jawab aane tak ruk jata hai
    async function remove(id) {
        // try: yahan error aa sakta hai, isliye try me chalate hain
        try {
            // fetch: server (API) ko request bhejte hain (async/await: jawab aane tak ruk kar response me rakhte hain)
            const response =
                // await fetch( API + "/api/rag/document... ki value yahan se aati hai
                await fetch(
                    // API (upar ke call / list ka hissa)
                    API +
                        // value: "/api/rag/documents/"
                        "/api/rag/documents/" +
                        // id (upar ke call / list ka hissa)
                        id,
                    // argument: { method: "DELETE", credentials: "inc...
                    {
                        // method = "DELETE"
                        method: "DELETE",
                        // credentials = "include"
                        credentials:
                            // value: "include"
                            "include",
                    // object ka end
                    },
                // call ka end: fetch(...) ke arguments yahan khatam
                );
            // if: agar response.ok to neeche ka kaam hota hai
            if (response.ok) {
                // if: agar selected === id to neeche ka kaam hota hai
                if (selected === id)
                    // setSelected: Selected state ki value badalte hain (screen dobara banti hai)
                    setSelected("");
                // async/await: loadDocs ka kaam khatam hone tak ruk jate hain
                await loadDocs();
            // if block ka end
            }
        // catch: try me error aaye to yahan aata hai
        } catch (e) {}
    // function ka end (yahan function band hota hai)
    }
    // Function ask(): async/await use karta hai, isliye jawab aane tak ruk jata hai
    async function ask() {
        // q naam ka variable banate hain: question.trim()
        const q = question.trim();
        // if: agar !q || busy to neeche ka kaam hota hai
        if (!q || busy) return;
        // next naam ki list (array) banate hain
        const next = [
            // spread (...): purane data ko yahan phailate hain
            ...messages,
            // list ka item: { role: "user", content: q, }
            {
                // role = "user"
                role: "user",
                // content = q
                content: q,
            // object ka end
            },
        // list (array) ka end
        ];
        // setMessages: Messages state ki value badalte hain (screen dobara banti hai)
        setMessages(next);
        // setQuestion: Question state ki value badalte hain (screen dobara banti hai)
        setQuestion("");
        // setBusy: Busy state ki value badalte hain (screen dobara banti hai)
        setBusy(true);
        // try: yahan error aa sakta hai, isliye try me chalate hain
        try {
            // fetch: server (API) ko request bhejte hain (async/await: jawab aane tak ruk kar response me rakhte hain)
            const response =
                // await fetch( API + "/api/rag/ask", { ... ki value yahan se aati hai
                await fetch(
                    // API (upar ke call / list ka hissa)
                    API +
                        // value: "/api/rag/ask"
                        "/api/rag/ask",
                    // argument: { method: "POST", credentials: "inclu...
                    {
                        // method = "POST"
                        method: "POST",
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
                        // body = JSON.stringify( { question: q, docume...
                        body: JSON.stringify(
                            // argument: { question: q, documentId: selected |...
                            {
                                // question = q
                                question:
                                    // q (upar ke call / list ka hissa)
                                    q,
                                // documentId = selected || undefined
                                documentId:
                                    // selected (upar ke call / list ka hissa)
                                    selected ||
                                    // undefined (upar ke call / list ka hissa)
                                    undefined,
                            // object ka end
                            },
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
            // setMessages: Messages state ki value badalte hain (screen dobara banti hai)
            setMessages([
                // spread (...): purane data ko yahan phailate hain
                ...next,
                // list ka item: { role: "ai", content: data.answer ||...
                {
                    // role = "ai"
                    role: "ai",
                    // content = data.answer || data.message || "I cou...
                    content:
                        // data (upar ke call / list ka hissa)
                        data.answer ||
                        // data (upar ke call / list ka hissa)
                        data.message ||
                        // value: "I couldn't complete that request."
                        "I couldn't complete that request.",
                    // sources = data.sources || []
                    sources:
                        // data (upar ke call / list ka hissa)
                        data.sources ||
                        // [],
                        [],
                // object ka end
                },
            // list (array) ka end
            ]);
        // catch: try me error aaye to yahan aata hai
        } catch (e) {
            // setMessages: Messages state ki value badalte hain (screen dobara banti hai)
            setMessages([
                // spread (...): purane data ko yahan phailate hain
                ...next,
                // list ka item: { role: "ai", content: "Backend se co...
                {
                    // role = "ai"
                    role: "ai",
                    // content = "Backend se connect nahi ho paya."
                    content:
                        // value: "Backend se connect nahi ho paya."
                        "Backend se connect nahi ho paya.",
                    // sources: list (array) shuru
                    sources: [],
                // object ka end
                },
            // list (array) ka end
            ]);
        // finally: error aaye ya na aaye, ye hamesha chalta hai
        } finally {
            // setBusy: Busy state ki value badalte hain (screen dobara banti hai)
            setBusy(false);
        // finally block ka end
        }
    // function ka end (yahan function band hota hai)
    }
    // loggedIn naam ka variable banate hain: auth && auth.user
    const loggedIn = auth && auth.user;
    // return: screen par ye UI (JSX) dikhate hain
    return (
        // <div> element: UI ka ek hissa, class "rag-wrap"
        <div className="rag-wrap">
            {/* <PageHeader> (self-closing) element: UI ka ek hissa */}
            <PageHeader
                // props eyebrow = "DOCUMENT AI" dete hain
                eyebrow="DOCUMENT AI"
                // props title = "Ask your travel documents" dete hain
                title="Ask your travel documents"
                // props description = "Upload a PDF (ticket, itinerary, vis... dete hain
                description="Upload a PDF (ticket, itinerary, visa guide, hotel booking…) and ask questions. Answers come only from your document."
            // tag ka end: <PageHeader> ke props yahan khatam
            />
            {/* ternary: !auth || !auth.ready ke hisaab se alag UI dikhta hai */}
            {!auth || !auth.ready ? (
                // <div> element: UI ka ek hissa, class "rag-card rag-login"
                <div className="rag-card rag-login">
                    Loading…
                {/* </div>: ye element yahan band hota hai */}
                </div>
            // JSX ke andar wale JS expression ka end
            ) : !loggedIn ? (
                // <div> element: UI ka ek hissa, class "rag-card rag-login"
                <div className="rag-card rag-login">
                    Is feature ke liye
                    pehle sign in karna
                    hoga.
                    {/* <br> (self-closing) element: UI ka ek hissa */}
                    <br />
                    {/* <NavLink> element: UI ka ek hissa, class "rag-btn" */}
                    <NavLink
                        // href: link ka address ("/login")
                        href="/login"
                        // className: is element par CSS class lagate hain ("rag-btn")
                        className="rag-btn"
                        // style: seedha CSS style dete hain
                        style={{
                            // marginTop = 12
                            marginTop: 12,
                        // object ka end
                        }}
                    // tag ka end: <NavLink> ke props yahan khatam
                    >
                        Sign in
                    {/* </NavLink>: ye element yahan band hota hai */}
                    </NavLink>
                {/* </div>: ye element yahan band hota hai */}
                </div>
            // JSX ke andar wale JS expression ka end
            ) : (
                // <div> element: UI ka ek hissa, class "rag-grid"
                <div className="rag-grid">
                    {/* <aside> element: UI ka ek hissa, class "rag-card" */}
                    <aside className="rag-card">
                        {/* <h3> element: UI ka ek hissa */}
                        <h3>
                            Your
                            documents
                        {/* </h3>: ye element yahan band hota hai */}
                        </h3>
                        {/* <label> element: UI ka ek hissa, class "rag-drop" */}
                        <label className="rag-drop">
                            {/* <Upload> (self-closing) element: UI ka ek hissa */}
                            <Upload
                                // props size = 22 dete hain
                                size={
                                    // value: 22
                                    22
                                // JSX ke andar wale JS expression ka end
                                }
                            // tag ka end: <Upload> ke props yahan khatam
                            />
                            {/* <span> element: UI ka ek hissa */}
                            <span>
                                {/* ternary: file ke hisaab se alag UI dikhta hai */}
                                {file
                                    // ternary: shart sach ho to ye value / UI
                                    ? file.name
                                    // ternary: shart galat ho to ye value / UI
                                    : "Choose a PDF (max 15 MB)"}
                            {/* </span>: ye element yahan band hota hai */}
                            </span>
                            {/* <input> (self-closing) element: UI ka ek hissa */}
                            <input
                                // type: element ka type ("file")
                                type="file"
                                // props accept = "application/pdf" dete hain
                                accept="application/pdf"
                                // prop onChange: ye event hone par ye function chalta hai
                                onChange={(
                                    // parameter: e
                                    e,
                                // function ka end
                                ) =>
                                    // setFile (upar ke call / list ka hissa)
                                    setFile(
                                        // e (upar ke call / list ka hissa)
                                        e
                                            // chain: pichle result par .target call karte hain
                                            .target
                                            // chain: pichle result par .files call karte hain
                                            .files[0] ||
                                            // value: null
                                            null,
                                    // call ka end: setFile(...) ke arguments yahan khatam
                                    )
                                // JSX ke andar wale JS expression ka end
                                }
                            // tag ka end: <input> ke props yahan khatam
                            />
                        {/* </label>: ye element yahan band hota hai */}
                        </label>
                        {/* <button> element: UI ka ek hissa, class "rag-btn full" */}
                        <button
                            // className: is element par CSS class lagate hain ("rag-btn full")
                            className="rag-btn full"
                            // prop onClick: ye event hone par ye function chalta hai
                            onClick={
                                // upload (upar ke call / list ka hissa)
                                upload
                            // JSX ke andar wale JS expression ka end
                            }
                            // disabled: band hone ki shart (!file || uploading)
                            disabled={
                                // !file ||
                                !file ||
                                // uploading (upar ke call / list ka hissa)
                                uploading
                            // JSX ke andar wale JS expression ka end
                            }
                        // tag ka end: <button> ke props yahan khatam
                        >
                            {/* ternary: uploading ke hisaab se alag UI dikhta hai */}
                            {uploading
                                // ternary: shart sach ho to ye value / UI
                                ? "Reading PDF…"
                                // ternary: shart galat ho to ye value / UI
                                : "Upload & index"}
                        {/* </button>: ye element yahan band hota hai */}
                        </button>
                        {/* agar status.text sach ho to hi aage ka UI dikhta hai */}
                        {status.text && (
                            // <div> element: UI ka ek hissa
                            <div
                                // className: is element par CSS class lagate hain (status.error ? "rag-status error...)
                                className={
                                    // status (upar ke call / list ka hissa)
                                    status.error
                                        // ternary: shart sach ho to ye value / UI
                                        ? "rag-status error"
                                        // ternary: shart galat ho to ye value / UI
                                        : "rag-status"
                                // JSX ke andar wale JS expression ka end
                                }
                            // tag ka end: <div> ke props yahan khatam
                            >
                                {/* JSX me value dikhate hain: status.text */}
                                {
                                    // status (upar ke call / list ka hissa)
                                    status.text
                                // JSX ke andar wale JS expression ka end
                                }
                            {/* </div>: ye element yahan band hota hai */}
                            </div>
                        // ye bracket upar ke block / call ko band karta hai
                        )}
                        {/* <ul> element: UI ka ek hissa, class "rag-docs" */}
                        <ul className="rag-docs">
                            {/* <li> element: UI ka ek hissa */}
                            <li
                                // className: is element par CSS class lagate hain (selected === "" ? "active" : "")
                                className={
                                    // selected (upar ke call / list ka hissa)
                                    selected ===
                                    // value: ""
                                    ""
                                        // ternary: shart sach ho to ye value / UI
                                        ? "active"
                                        // ternary: shart galat ho to ye value / UI
                                        : ""
                                // JSX ke andar wale JS expression ka end
                                }
                            // tag ka end: <li> ke props yahan khatam
                            >
                                {/* <button> element: UI ka ek hissa, class "pick" */}
                                <button
                                    // className: is element par CSS class lagate hain ("pick")
                                    className="pick"
                                    // prop onClick: ye event hone par ye function chalta hai
                                    onClick={() =>
                                        // setSelected (upar ke call / list ka hissa)
                                        setSelected(
                                            // argument: ""
                                            "",
                                        // call ka end: setSelected(...) ke arguments yahan khatam
                                        )
                                    // JSX ke andar wale JS expression ka end
                                    }
                                // tag ka end: <button> ke props yahan khatam
                                >
                                    {/* <span> element: UI ka ek hissa */}
                                    <span>
                                        All
                                        documents
                                    {/* </span>: ye element yahan band hota hai */}
                                    </span>
                                    {/* <small> element: UI ka ek hissa */}
                                    <small>
                                        Search
                                        in
                                        everything
                                    {/* </small>: ye element yahan band hota hai */}
                                    </small>
                                {/* </button>: ye element yahan band hota hai */}
                                </button>
                            {/* </li>: ye element yahan band hota hai */}
                            </li>
                            {/* .map: list ke har item ke liye ye UI banta hai */}
                            {docs.map(
                                // argument: (d) => ( <li key={ d.documentId } cla...
                                (d) => (
                                    // <li> element: UI ka ek hissa
                                    <li
                                        // key: list ke har item ki alag pehchaan
                                        key={
                                            // d (upar ke call / list ka hissa)
                                            d.documentId
                                        // JSX ke andar wale JS expression ka end
                                        }
                                        // className: is element par CSS class lagate hain (selected === d.documentId ? "act...)
                                        className={
                                            // selected (upar ke call / list ka hissa)
                                            selected ===
                                            // d (upar ke call / list ka hissa)
                                            d.documentId
                                                // ternary: shart sach ho to ye value / UI
                                                ? "active"
                                                // ternary: shart galat ho to ye value / UI
                                                : ""
                                        // JSX ke andar wale JS expression ka end
                                        }
                                    // tag ka end: <li> ke props yahan khatam
                                    >
                                        {/* <FileText> (self-closing) element: UI ka ek hissa */}
                                        <FileText
                                            // props size = 15 dete hain
                                            size={
                                                // value: 15
                                                15
                                            // JSX ke andar wale JS expression ka end
                                            }
                                        // tag ka end: <FileText> ke props yahan khatam
                                        />
                                        {/* <button> element: UI ka ek hissa, class "pick" */}
                                        <button
                                            // className: is element par CSS class lagate hain ("pick")
                                            className="pick"
                                            // prop onClick: ye event hone par ye function chalta hai
                                            onClick={() =>
                                                // setSelected (upar ke call / list ka hissa)
                                                setSelected(
                                                    // d (upar ke call / list ka hissa)
                                                    d.documentId,
                                                // call ka end: setSelected(...) ke arguments yahan khatam
                                                )
                                            // JSX ke andar wale JS expression ka end
                                            }
                                        // tag ka end: <button> ke props yahan khatam
                                        >
                                            {/* <span> element: UI ka ek hissa */}
                                            <span>
                                                {/* JSX me value dikhate hain: d.originalName */}
                                                {
                                                    // d (upar ke call / list ka hissa)
                                                    d.originalName
                                                // JSX ke andar wale JS expression ka end
                                                }
                                            {/* </span>: ye element yahan band hota hai */}
                                            </span>
                                            {/* <small> element: UI ka ek hissa */}
                                            <small>
                                                {/* JSX me value dikhate hain: d.chunks */}
                                                {
                                                    // d (upar ke call / list ka hissa)
                                                    d.chunks
                                                // JSX ke andar wale JS expression ka end
                                                }{" "}
                                                parts
                                            {/* </small>: ye element yahan band hota hai */}
                                            </small>
                                        {/* </button>: ye element yahan band hota hai */}
                                        </button>
                                        {/* <button> element: UI ka ek hissa, class "del" */}
                                        <button
                                            // className: is element par CSS class lagate hain ("del")
                                            className="del"
                                            // prop onClick: ye event hone par ye function chalta hai
                                            onClick={() =>
                                                // remove (upar ke call / list ka hissa)
                                                remove(
                                                    // d (upar ke call / list ka hissa)
                                                    d.documentId,
                                                // call ka end: remove(...) ke arguments yahan khatam
                                                )
                                            // JSX ke andar wale JS expression ka end
                                            }
                                            // props aria-label = "Delete document" dete hain
                                            aria-label="Delete document"
                                        // tag ka end: <button> ke props yahan khatam
                                        >
                                            {/* <Trash2> (self-closing) element: UI ka ek hissa */}
                                            <Trash2
                                                // props size = 14 dete hain
                                                size={
                                                    // value: 14
                                                    14
                                                // JSX ke andar wale JS expression ka end
                                                }
                                            // tag ka end: <Trash2> ke props yahan khatam
                                            />
                                        {/* </button>: ye element yahan band hota hai */}
                                        </button>
                                    {/* </li>: ye element yahan band hota hai */}
                                    </li>
                                // function ka end
                                ),
                            // call ka end: docs.map(...) ke arguments yahan khatam
                            )}
                        {/* </ul>: ye element yahan band hota hai */}
                        </ul>
                    {/* </aside>: ye element yahan band hota hai */}
                    </aside>
                    {/* <section> element: UI ka ek hissa, class "rag-card rag-chat" */}
                    <section className="rag-card rag-chat">
                        {/* <div> element: UI ka ek hissa, class "rag-messages" */}
                        <div className="rag-messages">
                            {/* ternary: messages.length === 0 ke hisaab se alag UI dikhta hai */}
                            {messages.length ===
                            // value: 0
                            0 ? (
                                // <div> element: UI ka ek hissa, class "rag-empty"
                                <div className="rag-empty">
                                    {/* <Sparkles> (self-closing) element: UI ka ek hissa */}
                                    <Sparkles
                                        // props size = 22 dete hain
                                        size={
                                            // value: 22
                                            22
                                        // JSX ke andar wale JS expression ka end
                                        }
                                    // tag ka end: <Sparkles> ke props yahan khatam
                                    />
                                    {/* <br> (self-closing) element: UI ka ek hissa */}
                                    <br />
                                    Upload
                                    a
                                    PDF,
                                    phir
                                    apna
                                    sawal
                                    poochho.
                                    {/* <br> (self-closing) element: UI ka ek hissa */}
                                    <br />
                                    Example:
                                    “Check-in
                                    time
                                    kya
                                    hai?”
                                {/* </div>: ye element yahan band hota hai */}
                                </div>
                            // JSX ke andar wale JS expression ka end
                            ) : (
                                // messages (upar ke call / list ka hissa)
                                messages.map(
                                    // argument: ( m, i, ) => ( <div key={ i } classNa...
                                    (
                                        // parameter: m
                                        m,
                                        // parameter: i
                                        i,
                                    // function ka end
                                    ) => (
                                        // <div> element: UI ka ek hissa
                                        <div
                                            // key: list ke har item ki alag pehchaan
                                            key={
                                                // i (upar ke call / list ka hissa)
                                                i
                                            // JSX ke andar wale JS expression ka end
                                            }
                                            // className: is element par CSS class lagate hain (m.role === "user" ? "rag-msg use...)
                                            className={
                                                // m (upar ke call / list ka hissa)
                                                m.role ===
                                                // value: "user"
                                                "user"
                                                    // ternary: shart sach ho to ye value / UI
                                                    ? "rag-msg user"
                                                    // ternary: shart galat ho to ye value / UI
                                                    : "rag-msg ai"
                                            // JSX ke andar wale JS expression ka end
                                            }
                                        // tag ka end: <div> ke props yahan khatam
                                        >
                                            {/* JSX me value dikhate hain: m.content */}
                                            {
                                                // m (upar ke call / list ka hissa)
                                                m.content
                                            // JSX ke andar wale JS expression ka end
                                            }
                                            {/* agar m.sources && m .sources .length > 0 sach ho to hi aage ka UI dikhta hai */}
                                            {m.sources &&
                                                // m (upar ke call / list ka hissa)
                                                m
                                                    // chain: pichle result par .sources call karte hain
                                                    .sources
                                                    // chain: pichle result par .length call karte hain
                                                    .length >
                                                    // value: 0
                                                    0 && (
                                                    // <details> element: UI ka ek hissa, class "rag-sources"
                                                    <details className="rag-sources">
                                                        {/* <summary> element: UI ka ek hissa */}
                                                        <summary>
                                                            Sources
                                                            (
                                                            {/* JSX me value dikhate hain: m .sources .length */}
                                                            {
                                                                // m (upar ke call / list ka hissa)
                                                                m
                                                                    // chain: pichle result par .sources call karte hain
                                                                    .sources
                                                                    // chain: pichle result par .length call karte hain
                                                                    .length
                                                            // JSX ke andar wale JS expression ka end
                                                            }
                                                            )
                                                        {/* </summary>: ye element yahan band hota hai */}
                                                        </summary>
                                                        {/* .map: list ke har item ke liye ye UI banta hai */}
                                                        {m.sources.map(
                                                            // argument: ( s, j, ) => ( <p key={ j } > <b> { s...
                                                            (
                                                                // parameter: s
                                                                s,
                                                                // parameter: j
                                                                j,
                                                            // function ka end
                                                            ) => (
                                                                // <p> element: UI ka ek hissa
                                                                <p
                                                                    // key: list ke har item ki alag pehchaan
                                                                    key={
                                                                        // j (upar ke call / list ka hissa)
                                                                        j
                                                                    // JSX ke andar wale JS expression ka end
                                                                    }
                                                                // tag ka end: <p> ke props yahan khatam
                                                                >
                                                                    {/* <b> element: UI ka ek hissa */}
                                                                    <b>
                                                                        {/* JSX me value dikhate hain: s.originalName */}
                                                                        {
                                                                            // s (upar ke call / list ka hissa)
                                                                            s.originalName
                                                                        // JSX ke andar wale JS expression ka end
                                                                        }{" "}
                                                                        ·
                                                                        part{" "}
                                                                        {/* JSX me value dikhate hain: s.chunkIndex + 1 */}
                                                                        {s.chunkIndex +
                                                                            // value: 1
                                                                            1}
                                                                    {/* </b>: ye element yahan band hota hai */}
                                                                    </b>
                                                                    {/* <br> (self-closing) element: UI ka ek hissa */}
                                                                    <br />
                                                                    {/* JSX me value dikhate hain: s.text */}
                                                                    {
                                                                        // s (upar ke call / list ka hissa)
                                                                        s.text
                                                                    // JSX ke andar wale JS expression ka end
                                                                    }
                                                                {/* </p>: ye element yahan band hota hai */}
                                                                </p>
                                                            // function ka end
                                                            ),
                                                        // call ka end: m.sources.map(...) ke arguments yahan khatam
                                                        )}
                                                    {/* </details>: ye element yahan band hota hai */}
                                                    </details>
                                                // ye bracket upar ke block / call ko band karta hai
                                                )}
                                        {/* </div>: ye element yahan band hota hai */}
                                        </div>
                                    // function ka end
                                    ),
                                // call ka end: messages.map(...) ke arguments yahan khatam
                                )
                            // ye bracket upar ke block / call ko band karta hai
                            )}
                            {/* agar busy sach ho to hi aage ka UI dikhta hai */}
                            {busy && (
                                // <div> element: UI ka ek hissa, class "rag-msg ai"
                                <div className="rag-msg ai">
                                    Thinking…
                                {/* </div>: ye element yahan band hota hai */}
                                </div>
                            // ye bracket upar ke block / call ko band karta hai
                            )}
                        {/* </div>: ye element yahan band hota hai */}
                        </div>
                        {/* <div> element: UI ka ek hissa, class "rag-composer" */}
                        <div className="rag-composer">
                            {/* <textarea> (self-closing) element: UI ka ek hissa */}
                            <textarea
                                // props rows = "2" dete hain
                                rows="2"
                                // value: input ki value (question)
                                value={
                                    // question (upar ke call / list ka hissa)
                                    question
                                // JSX ke andar wale JS expression ka end
                                }
                                // prop onChange: ye event hone par ye function chalta hai
                                onChange={(
                                    // parameter: e
                                    e,
                                // function ka end
                                ) =>
                                    // setQuestion (upar ke call / list ka hissa)
                                    setQuestion(
                                        // e (upar ke call / list ka hissa)
                                        e
                                            // chain: pichle result par .target call karte hain
                                            .target
                                            // chain: pichle result par .value call karte hain
                                            .value,
                                    // call ka end: setQuestion(...) ke arguments yahan khatam
                                    )
                                // JSX ke andar wale JS expression ka end
                                }
                                // prop onKeyDown: ye event hone par ye function chalta hai
                                onKeyDown={(
                                    // parameter: e
                                    e,
                                // function ka end
                                ) => {
                                    // if: agar e.key === "Enter" && !e.shiftKey to neeche ka kaam hota hai
                                    if (
                                        // e (upar ke call / list ka hissa)
                                        e.key ===
                                            // value: "Enter"
                                            "Enter" &&
                                        // !e.shiftKey
                                        !e.shiftKey
                                    // if ka end
                                    ) {
                                        // e.preventDefault ko call karte hain
                                        e.preventDefault();
                                        // ask ko call karte hain
                                        ask();
                                    // if block ka end
                                    }
                                // function ka end (yahan function band hota hai)
                                }}
                                // placeholder: input khali ho to ye text dikhta hai
                                placeholder="Ask something about your document…"
                            // tag ka end: <textarea> ke props yahan khatam
                            />
                            {/* <button> element: UI ka ek hissa, class "rag-btn" */}
                            <button
                                // className: is element par CSS class lagate hain ("rag-btn")
                                className="rag-btn"
                                // prop onClick: ye event hone par ye function chalta hai
                                onClick={
                                    // ask (upar ke call / list ka hissa)
                                    ask
                                // JSX ke andar wale JS expression ka end
                                }
                                // disabled: band hone ki shart (busy || !question.trim())
                                disabled={
                                    // busy (upar ke call / list ka hissa)
                                    busy ||
                                    // !question.trim()
                                    !question.trim()
                                // JSX ke andar wale JS expression ka end
                                }
                            // tag ka end: <button> ke props yahan khatam
                            >
                                {/* <Send> (self-closing) element: UI ka ek hissa */}
                                <Send
                                    // props size = 15 dete hain
                                    size={
                                        // value: 15
                                        15
                                    // JSX ke andar wale JS expression ka end
                                    }
                                // tag ka end: <Send> ke props yahan khatam
                                />
                            {/* </button>: ye element yahan band hota hai */}
                            </button>
                        {/* </div>: ye element yahan band hota hai */}
                        </div>
                    {/* </section>: ye element yahan band hota hai */}
                    </section>
                {/* </div>: ye element yahan band hota hai */}
                </div>
            // ye bracket upar ke block / call ko band karta hai
            )}
        {/* </div>: ye element yahan band hota hai */}
        </div>
    // return ke UI / value ka end
    );
// function ka end (yahan function band hota hai)
}
