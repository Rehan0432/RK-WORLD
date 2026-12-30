"use client";
// File: frontend/components/ToolWorkspace.js
// Kaam: React component ToolWorkspace: screen ka ek hissa dikhata hai.
// Kahan call hoti hai: frontend/components/FeaturePage.js, frontend/components/MembershipPage.js
// Export: export default ToolWorkspace.

// import: NavLink ko project ki file "./NavLink" se laate hain
import NavLink from "./NavLink";
// import: useState, useRef, useEffect ko package "react" se laate hain
import {
    // useState (upar ke call / list ka hissa)
    useState,
    // useRef (upar ke call / list ka hissa)
    useRef,
    // useEffect (upar ke call / list ka hissa)
    useEffect,
// ye bracket upar ke block / call ko band karta hai
} from "react";
// import: io ko package "socket.io-client" se laate hain
import { io } from "socket.io-client";
// import: LensScan, shrinkPhoto ko project ki file "./LensScan" se laate hain
import LensScan, {
    // shrinkPhoto (upar ke call / list ka hissa)
    shrinkPhoto,
// ye bracket upar ke block / call ko band karta hai
} from "./LensScan";
// import: PlacesFinder ko project ki file "./PlacesFinder" se laate hain
import PlacesFinder from "./PlacesFinder";
// import: CloudSun, ArrowLeftRight, Search, Mic, Camera, Save, ExternalLink, MapPin, Trash2 ko package "lucide-react" se laate hain
import {
    // CloudSun (upar ke call / list ka hissa)
    CloudSun,
    // ArrowLeftRight (upar ke call / list ka hissa)
    ArrowLeftRight,
    // Search (upar ke call / list ka hissa)
    Search,
    // Mic (upar ke call / list ka hissa)
    Mic,
    // Camera (upar ke call / list ka hissa)
    Camera,
    // Save (upar ke call / list ka hissa)
    Save,
    // ExternalLink (upar ke call / list ka hissa)
    ExternalLink,
    // MapPin (upar ke call / list ka hissa)
    MapPin,
    // Trash2 (upar ke call / list ka hissa)
    Trash2,
// ye bracket upar ke block / call ko band karta hai
} from "lucide-react";
// API naam ka variable banate hain: process.env.NEXT_PUBLIC_API_URL || "http://loca...
const API =
    // process (upar ke call / list ka hissa)
    process.env.NEXT_PUBLIC_API_URL ||
    // value: "http://localhost:5000"
    "http://localhost:5000";
// currencies naam ki list (array) banate hain
const currencies = [
    // list ka item: "INR"
    "INR",
    // list ka item: "USD"
    "USD",
    // list ka item: "EUR"
    "EUR",
    // list ka item: "GBP"
    "GBP",
    // list ka item: "AED"
    "AED",
    // list ka item: "THB"
    "THB",
    // list ka item: "SGD"
    "SGD",
    // list ka item: "JPY"
    "JPY",
    // list ka item: "AUD"
    "AUD",
    // list ka item: "CAD"
    "CAD",
// list (array) ka end
];
// Kahan call hota hai: ToolWorkspace: dusri files me call hota hai -> frontend/components/FeaturePage.js, frontend/components/MembershipPage.js; export hota hai aur frontend/components/FeaturePage.js, frontend/components/MembershipPage.js me import / require hota hai
// export default: dusri files isse import kar sakti hain
export default function ToolWorkspace({
    // tool ko object se nikal kar variable banate hain
    tool,
// object ka end
}) {
    // useState: city, setCity (state value aur use badalne wala function)
    const [city, setCity] =
            // useState (upar ke call / list ka hissa)
            useState("Jaipur"),
        // [result, setResult] ki value yahan se aati hai
        [result, setResult] =
            // useState (upar ke call / list ka hissa)
            useState(null),
        // [busy, setBusy] ki value yahan se aati hai
        [busy, setBusy] =
            // useState (upar ke call / list ka hissa)
            useState(false),
        // [error, setError] ki value yahan se aati hai
        [error, setError] =
            // useState (upar ke call / list ka hissa)
            useState(""),
        // [amount, setAmount] ki value yahan se aati hai
        [amount, setAmount] =
            // useState (upar ke call / list ka hissa)
            useState("1000"),
        // [from, setFrom] ki value yahan se aati hai
        [from, setFrom] =
            // useState (upar ke call / list ka hissa)
            useState("INR"),
        // [to, setTo] ki value yahan se aati hai
        [to, setTo] = useState("USD"),
        // [text, setText] ki value yahan se aati hai
        [text, setText] = useState(""),
        // [target, setTarget] ki value yahan se aati hai
        [target, setTarget] =
            // useState (upar ke call / list ka hissa)
            useState("Hindi"),
        // [origin, setOrigin] ki value yahan se aati hai
        [origin, setOrigin] =
            // useState (upar ke call / list ka hissa)
            useState(""),
        // [destination, setDestination] ki value yahan se aati hai
        [destination, setDestination] =
            // useState (upar ke call / list ka hissa)
            useState(""),
        // [date, setDate] ki value yahan se aati hai
        [date, setDate] = useState(""),
        // [items, setItems] ki value yahan se aati hai
        [items, setItems] = useState(
            // argument: []
            [],
        // call ka end: useState(...) ke arguments yahan khatam
        ),
        // [photo, setPhoto] ki value yahan se aati hai
        [photo, setPhoto] =
            // useState (upar ke call / list ka hissa)
            useState(""),
        // [imageData, setImageData] ki value yahan se aati hai
        [imageData, setImageData] =
            // useState (upar ke call / list ka hissa)
            useState(""),
        // [vision, setVision] ki value yahan se aati hai
        [vision, setVision] =
            // useState (upar ke call / list ka hissa)
            useState(""),
        // [voice, setVoice] ki value yahan se aati hai
        [voice, setVoice] =
            // useState (upar ke call / list ka hissa)
            useState(""),
        // [cameraOn, setCameraOn] ki value yahan se aati hai
        [cameraOn, setCameraOn] =
            // useState (upar ke call / list ka hissa)
            useState(false),
        // [room, setRoom] ki value yahan se aati hai
        [room, setRoom] = useState(
            // argument: "rkworld-trip"
            "rkworld-trip",
        // call ka end: useState(...) ke arguments yahan khatam
        ),
        // [ groupMessages, setGroupMessages, ] ki value yahan se aati hai
        [
            // groupMessages (upar ke call / list ka hissa)
            groupMessages,
            // setGroupMessages (upar ke call / list ka hissa)
            setGroupMessages,
        // list (array) ka end
        ] = useState([]),
        // [groupDraft, setGroupDraft] ki value yahan se aati hai
        [groupDraft, setGroupDraft] =
            // useState (upar ke call / list ka hissa)
            useState(""),
        // [socketReady, setSocketReady] ki value yahan se aati hai
        [socketReady, setSocketReady] =
            // useState (upar ke call / list ka hissa)
            useState(false);
    // useRef: element ya value ko yaad rakhne ke liye ref
    const videoRef = useRef(null),
        // socketRef ki value yahan se aati hai
        socketRef = useRef(null);
    // Function pay(plan): async/await use karta hai, isliye jawab aane tak ruk jata hai
    async function pay(plan) {
        // setBusy: Busy state ki value badalte hain (screen dobara banti hai)
        setBusy(true);
        // setError: Error state ki value badalte hain (screen dobara banti hai)
        setError("");
        // try: yahan error aa sakta hai, isliye try me chalate hain
        try {
            // fetch: server (API) ko request bhejte hain (async/await: jawab aane tak ruk kar response me rakhte hain)
            const response =
                // await fetch( API + "/api/payments/cre... ki value yahan se aati hai
                await fetch(
                    // API (upar ke call / list ka hissa)
                    API +
                        // value: "/api/payments/create-order"
                        "/api/payments/create-order",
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
                        // body = JSON.stringify( { plan }, )
                        body: JSON.stringify(
                            // argument: { plan }
                            { plan },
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
            // if: agar !response.ok to neeche ka kaam hota hai
            if (!response.ok)
                // throw: error uthate hain, jo catch me pakda jata hai
                throw Error(
                    // data (upar ke call / list ka hissa)
                    data.message ||
                        // value: "Could not create payment order."
                        "Could not create payment order.",
                // call ka end: Error(...) ke arguments yahan khatam
                );
            // if: agar !window.Razorpay to neeche ka kaam hota hai
            if (!window.Razorpay) {
                // ye expression chalta hai: await new Promise( ( resolve, reject, ) => { co...
                await new Promise(
                    // argument: ( resolve, reject, ) => { const scrip...
                    (
                        // parameter: resolve
                        resolve,
                        // parameter: reject
                        reject,
                    // function ka end
                    ) => {
                        // script naam ka variable banate hain: document.createElement( "script", )
                        const script =
                            // document (upar ke call / list ka hissa)
                            document.createElement(
                                // argument: "script"
                                "script",
                            // call ka end: document.createElement(...) ke arguments yahan khatam
                            );
                        // script.src me nayi value rakhte hain
                        script.src =
                            // value: "https://checkout.razorpay.com/v1/che...
                            "https://checkout.razorpay.com/v1/checkout.js";
                        // script.onload me nayi value rakhte hain
                        script.onload =
                            // resolve (upar ke call / list ka hissa)
                            resolve;
                        // script.onerror me nayi value rakhte hain
                        script.onerror =
                            // reject (upar ke call / list ka hissa)
                            reject;
                        // document.body.appendChild ko call karte hain
                        document.body.appendChild(
                            // argument: script
                            script,
                        // call ka end: document.body.appendChild(...) ke arguments yahan khatam
                        );
                    // function ka end (yahan function band hota hai)
                    },
                // new object banane ke arguments ka end
                );
            // if block ka end
            }
            // checkout ke liye naya window.Razorpay object banate hain
            const checkout =
                // new window.Razorpay({ key: data.keyId... ki value yahan se aati hai
                new window.Razorpay({
                    // key = data.keyId
                    key: data.keyId,
                    // amount = data.order .amount
                    amount: data.order
                        // chain: pichle result par .amount call karte hain
                        .amount,
                    // currency = data.order .currency
                    currency:
                        // data (upar ke call / list ka hissa)
                        data.order
                            // chain: pichle result par .currency call karte hain
                            .currency,
                    // name = "RK World"
                    name: "RK World",
                    // description = data.name
                    description:
                        // data (upar ke call / list ka hissa)
                        data.name,
                    // order_id = data.order.id
                    order_id:
                        // data (upar ke call / list ka hissa)
                        data.order.id,
                    // handler: function (method)
                    handler: async (
                        // parameter: payment
                        payment,
                    // function ka end
                    ) => {
                        // fetch: server (API) ko request bhejte hain (async/await: jawab aane tak ruk kar verify me rakhte hain)
                        const verify =
                            // await fetch( API + "/api/payments/ver... ki value yahan se aati hai
                            await fetch(
                                // API (upar ke call / list ka hissa)
                                API +
                                    // value: "/api/payments/verify"
                                    "/api/payments/verify",
                                // argument: { method: "POST", credentials: "inclu...
                                {
                                    // method = "POST"
                                    method: "POST",
                                    // credentials = "include"
                                    credentials:
                                        // value: "include"
                                        "include",
                                    // headers: andar ka object shuru
                                    headers:
                                        // {
                                        {
                                            // Content-Type = "application/json"
                                            "Content-Type":
                                                // value: "application/json"
                                                "application/json",
                                        // object ka end
                                        },
                                    // body = JSON.stringify( { ...payment, plan, }, )
                                    body: JSON.stringify(
                                        // argument: { ...payment, plan, }
                                        {
                                            // spread (...): purane data ko yahan phailate hain
                                            ...payment,
                                            // plan = plan
                                            plan,
                                        // object ka end
                                        },
                                    // call ka end: JSON.stringify(...) ke arguments yahan khatam
                                    ),
                                // object ka end
                                },
                            // call ka end: fetch(...) ke arguments yahan khatam
                            );
                        // json: data ko JSON ki tarah bhejte / padhte hain (async/await: jawab aane tak ruk kar verified me rakhte hain)
                        const verified =
                            // await verify.json() ki value yahan se aati hai
                            await verify.json();
                        // if: agar !verify.ok to neeche ka kaam hota hai
                        if (!verify.ok)
                            // throw: error uthate hain, jo catch me pakda jata hai
                            throw Error(
                                // verified (upar ke call / list ka hissa)
                                verified.message,
                            // call ka end: Error(...) ke arguments yahan khatam
                            );
                        // setError: Error state ki value badalte hain (screen dobara banti hai)
                        setError(
                            // verified (upar ke call / list ka hissa)
                            verified.message,
                        // call ka end: setError(...) ke arguments yahan khatam
                        );
                    // function ka end (yahan function band hota hai)
                    },
                    // remember_customer = false: Razorpay ka "card save karo" aur mobile OTP step band
                    remember_customer: false,
                    // theme: andar ka object shuru
                    theme: {
                        // color = "#55a9ff"
                        color: "#17301f",
                    // object ka end
                    },
                // object ka end
                });
            // checkout.open ko call karte hain
            checkout.open();
        // catch: try me error aaye to yahan aata hai
        } catch (e) {
            // setError: Error state ki value badalte hain (screen dobara banti hai)
            setError(e.message);
        // finally: error aaye ya na aaye, ye hamesha chalta hai
        } finally {
            // setBusy: Busy state ki value badalte hain (screen dobara banti hai)
            setBusy(false);
        // finally block ka end
        }
    // function ka end (yahan function band hota hai)
    }
    // Function get(path): async/await use karta hai, isliye jawab aane tak ruk jata hai
    async function get(path) {
        // setBusy: Busy state ki value badalte hain (screen dobara banti hai)
        setBusy(true);
        // setError: Error state ki value badalte hain (screen dobara banti hai)
        setError("");
        // setResult: Result state ki value badalte hain (screen dobara banti hai)
        setResult(null);
        // try: yahan error aa sakta hai, isliye try me chalate hain
        try {
            // fetch: server (API) ko request bhejte hain (async/await: jawab aane tak ruk kar r me rakhte hain)
            const r = await fetch(
                // API (upar ke call / list ka hissa)
                API + path,
            // call ka end: fetch(...) ke arguments yahan khatam
            );
            // json: data ko JSON ki tarah bhejte / padhte hain (async/await: jawab aane tak ruk kar d me rakhte hain)
            const d = await r.json();
            // if: agar !r.ok to neeche ka kaam hota hai
            if (!r.ok)
                // throw: error uthate hain, jo catch me pakda jata hai
                throw Error(
                    // d (upar ke call / list ka hissa)
                    d.message ||
                        // value: "Request failed"
                        "Request failed",
                // call ka end: Error(...) ke arguments yahan khatam
                );
            // setResult: Result state ki value badalte hain (screen dobara banti hai)
            setResult(d);
        // catch: try me error aaye to yahan aata hai
        } catch (e) {
            // setError: Error state ki value badalte hain (screen dobara banti hai)
            setError(e.message);
        // finally: error aaye ya na aaye, ye hamesha chalta hai
        } finally {
            // setBusy: Busy state ki value badalte hain (screen dobara banti hai)
            setBusy(false);
        // finally block ka end
        }
    // function ka end (yahan function band hota hai)
    }
    // Function save(): ye kaam karta hai
    function save() {
        // try: yahan error aa sakta hai, isliye try me chalate hain
        try {
            // localStorage.setItem ko call karte hain
            localStorage.setItem(
                // value: "rkworld_"
                "rkworld_" + tool,
                // JSON (upar ke call / list ka hissa)
                JSON.stringify(items),
            // call ka end: localStorage.setItem(...) ke arguments yahan khatam
            );
            // setError: Error state ki value badalte hain (screen dobara banti hai)
            setError(
                // argument: "Saved on this device."
                "Saved on this device.",
            // call ka end: setError(...) ke arguments yahan khatam
            );
        // catch: try me error aaye to yahan aata hai
        } catch (e) {
            // setError: Error state ki value badalte hain (screen dobara banti hai)
            setError(
                // argument: "Could not save in this browser."
                "Could not save in this browser.",
            // call ka end: setError(...) ke arguments yahan khatam
            );
        // catch block ka end
        }
    // function ka end (yahan function band hota hai)
    }
    // Function load(): ye kaam karta hai
    function load() {
        // try: yahan error aa sakta hai, isliye try me chalate hain
        try {
            // setItems: Items state ki value badalte hain (screen dobara banti hai)
            setItems(
                // JSON (upar ke call / list ka hissa)
                JSON.parse(
                    // localStorage (upar ke call / list ka hissa)
                    localStorage.getItem(
                        // value: "rkworld_"
                        "rkworld_" +
                            // tool (upar ke call / list ka hissa)
                            tool,
                    // call ka end: localStorage.getItem(...) ke arguments yahan khatam
                    ) || "[]",
                // call ka end: JSON.parse(...) ke arguments yahan khatam
                ),
            // call ka end: setItems(...) ke arguments yahan khatam
            );
        // catch: try me error aaye to yahan aata hai
        } catch (e) {
            // setItems: Items state ki value badalte hain (screen dobara banti hai)
            setItems([]);
        // catch block ka end
        }
    // function ka end (yahan function band hota hai)
    }
    // useEffect: component dikhne par (ya dependency badalne par) ye code chalta hai
    useEffect(
        // argument: () => () => { videoRef.current?.srcOb...
        () => () => {
            // ye expression chalta hai: videoRef.current?.srcObject ?.getTracks() .forE...
            videoRef.current?.srcObject
                // ternary: shart sach ho to ye value / UI
                ?.getTracks()
                // .forEach: list ke items par kaam karta hai
                .forEach((t) =>
                    // t (upar ke call / list ka hissa)
                    t.stop(),
                // call ka end: videoRef.current.srcObject....(...) ke arguments yahan khatam
                );
        // function ka end (yahan function band hota hai)
        },
        // argument: []
        [],
    // call ka end: useEffect(...) ke arguments yahan khatam
    );
    // useEffect: component dikhne par (ya dependency badalne par) ye code chalta hai
    useEffect(() => {
        // if: agar tool !== "groups" to neeche ka kaam hota hai
        if (tool !== "groups") return;
        // socket naam ka variable banate hain: io(API, { transports: [ "websocket", "polling",...
        const socket = io(API, {
            // transports: list (array) shuru
            transports: [
                // list ka item: "websocket"
                "websocket",
                // list ka item: "polling"
                "polling",
            // list (array) ka end
            ],
        // object ka end
        });
        // socketRef.current me nayi value rakhte hain
        socketRef.current = socket;
        // socket.on ko call karte hain
        socket.on("connect", () => {
            // setSocketReady: SocketReady state ki value badalte hain (screen dobara banti hai)
            setSocketReady(true);
            // emit: Socket.IO se event bhejte hain
            socket.emit(
                // argument: "join-group"
                "join-group",
                // argument: room
                room,
            // call ka end: socket.emit(...) ke arguments yahan khatam
            );
        // function ka end (yahan function band hota hai)
        });
        // socket.on ko call karte hain
        socket.on(
            // argument: "group-message"
            "group-message",
            // argument: (m) => setGroupMessages( (old) => old...
            (m) =>
                // setGroupMessages (upar ke call / list ka hissa)
                setGroupMessages(
                    // argument: (old) => old.concat(m)
                    (old) =>
                        // old (upar ke call / list ka hissa)
                        old.concat(m),
                // call ka end: setGroupMessages(...) ke arguments yahan khatam
                ),
        // call ka end: socket.on(...) ke arguments yahan khatam
        );
        // socket.on ko call karte hain
        socket.on("disconnect", () =>
            // setSocketReady (upar ke call / list ka hissa)
            setSocketReady(false),
        // call ka end: socket.on(...) ke arguments yahan khatam
        );
        // return: () => { socket.disconnect(); socketRef.current ... wapas bhejte hain
        return () => {
            // socket.disconnect ko call karte hain
            socket.disconnect();
            // socketRef.current me nayi value rakhte hain
            socketRef.current = null;
        // function ka end (yahan function band hota hai)
        };
    // function ka end (yahan function band hota hai)
    }, [tool, room]);
    // Function voiceStart(): ye kaam karta hai
    function voiceStart() {
        // SR naam ka variable banate hain: window.SpeechRecognition || window.webkitSpeech...
        const SR =
            // window (upar ke call / list ka hissa)
            window.SpeechRecognition ||
            // window (upar ke call / list ka hissa)
            window.webkitSpeechRecognition;
        // if: agar !SR to neeche ka kaam hota hai
        if (!SR) {
            // setError: Error state ki value badalte hain (screen dobara banti hai)
            setError(
                // argument: "Speech recognition is not supported....
                "Speech recognition is not supported. Try Chrome.",
            // call ka end: setError(...) ke arguments yahan khatam
            );
            // return: function yahin rok dete hain
            return;
        // if block ka end
        }
        // r ke liye naya SR object banate hain
        const r = new SR();
        // r.lang me nayi value rakhte hain
        r.lang = "en-IN";
        // r.onresult me nayi value rakhte hain
        r.onresult = (e) =>
            // setVoice (upar ke call / list ka hissa)
            setVoice(
                // e (upar ke call / list ka hissa)
                e.results[0][0]
                    // chain: pichle result par .transcript call karte hain
                    .transcript,
            // call ka end: setVoice(...) ke arguments yahan khatam
            );
        // r.onerror me nayi value rakhte hain
        r.onerror = () =>
            // setError (upar ke call / list ka hissa)
            setError(
                // argument: "Microphone permission failed."
                "Microphone permission failed.",
            // call ka end: setError(...) ke arguments yahan khatam
            );
        // r.start ko call karte hain
        r.start();
    // function ka end (yahan function band hota hai)
    }
    // function banate hain
    const field = (
        // parameter: label
        label,
        // parameter: value
        value,
        // parameter: set
        set,
        // parameter: placeholder
        placeholder,
        // type (upar ke call / list ka hissa)
        type = "text",
    // function ka end
    ) => (
        // <label> element: UI ka ek hissa
        <label>
            {/* JSX me value dikhate hain: label */}
            {label}
            {/* <input> (self-closing) element: UI ka ek hissa */}
            <input
                // type: element ka type (type)
                type={type}
                // value: input ki value (value)
                value={value}
                // prop onChange: ye event hone par ye function chalta hai
                onChange={(e) =>
                    // set (upar ke call / list ka hissa)
                    set(e.target.value)
                // JSX ke andar wale JS expression ka end
                }
                // placeholder: input khali ho to ye text dikhta hai
                placeholder={
                    // placeholder (upar ke call / list ka hissa)
                    placeholder
                // JSX ke andar wale JS expression ka end
                }
            // tag ka end: <input> ke props yahan khatam
            />
        {/* </label>: ye element yahan band hota hai */}
        </label>
    // function ka end
    );
    // body naam ka variable banate hain
    let body;
    // if: agar tool === "weather" to neeche ka kaam hota hai
    if (tool === "weather")
        // body me nayi value rakhte hain
        body = (
            // <> fragment: bina extra tag ke bachchon ko group karta hai
            <>
                {/* <div> element: UI ka ek hissa, class "tool-row" */}
                <div className="tool-row">
                    {/* <input> (self-closing) element: UI ka ek hissa */}
                    <input
                        // value: input ki value (city)
                        value={city}
                        // prop onChange: ye event hone par ye function chalta hai
                        onChange={(e) =>
                            // setCity (upar ke call / list ka hissa)
                            setCity(
                                // e (upar ke call / list ka hissa)
                                e.target
                                    // chain: pichle result par .value call karte hain
                                    .value,
                            // call ka end: setCity(...) ke arguments yahan khatam
                            )
                        // JSX ke andar wale JS expression ka end
                        }
                        // placeholder: input khali ho to ye text dikhta hai
                        placeholder="City"
                    // tag ka end: <input> ke props yahan khatam
                    />
                    {/* <button> element: UI ka ek hissa, class "primary-btn" */}
                    <button
                        // className: is element par CSS class lagate hain ("primary-btn")
                        className="primary-btn"
                        // disabled: band hone ki shart (busy)
                        disabled={busy}
                        // prop onClick: ye event hone par ye function chalta hai
                        onClick={() =>
                            // get (upar ke call / list ka hissa)
                            get(
                                // value: "/api/tools/weather?city="
                                "/api/tools/weather?city=" +
                                    // encodeURIComponent (upar ke call / list ka hissa)
                                    encodeURIComponent(
                                        // argument: city
                                        city,
                                    // call ka end: encodeURIComponent(...) ke arguments yahan khatam
                                    ),
                            // call ka end: get(...) ke arguments yahan khatam
                            )
                        // JSX ke andar wale JS expression ka end
                        }
                    // tag ka end: <button> ke props yahan khatam
                    >
                        {/* <CloudSun> (self-closing) element: UI ka ek hissa */}
                        <CloudSun
                            // props size = 16 dete hain
                            size={16}
                        // tag ka end: <CloudSun> ke props yahan khatam
                        />{" "}
                        {/* ternary: busy ke hisaab se alag UI dikhta hai */}
                        {busy
                            // ternary: shart sach ho to ye value / UI
                            ? "Loading…"
                            // ternary: shart galat ho to ye value / UI
                            : "Get forecast"}
                    {/* </button>: ye element yahan band hota hai */}
                    </button>
                {/* </div>: ye element yahan band hota hai */}
                </div>
                {/* agar result sach ho to hi aage ka UI dikhta hai */}
                {result && (
                    // <div> element: UI ka ek hissa, class "tool-result"
                    <div className="tool-result">
                        {/* <h3> element: UI ka ek hissa */}
                        <h3>
                            {/* JSX me value dikhate hain: result.place */}
                            {
                                // result (upar ke call / list ka hissa)
                                result.place
                            // JSX ke andar wale JS expression ka end
                            }
                        {/* </h3>: ye element yahan band hota hai */}
                        </h3>
                        {/* <h2> element: UI ka ek hissa */}
                        <h2>
                            {/* JSX me value dikhate hain: result .current .temperature_2m */}
                            {
                                // result (upar ke call / list ka hissa)
                                result
                                    // chain: pichle result par .current call karte hain
                                    .current
                                    // chain: pichle result par .temperature_2m call karte hain
                                    .temperature_2m
                            // JSX ke andar wale JS expression ka end
                            }
                            °C
                        {/* </h2>: ye element yahan band hota hai */}
                        </h2>
                        {/* <p> element: UI ka ek hissa */}
                        <p>
                            Feels like{" "}
                            {/* JSX me value dikhate hain: result .current .apparent_temperature */}
                            {
                                // result (upar ke call / list ka hissa)
                                result
                                    // chain: pichle result par .current call karte hain
                                    .current
                                    // chain: pichle result par .apparent_temperature call karte hain
                                    .apparent_temperature
                            // JSX ke andar wale JS expression ka end
                            }
                            °C ·
                            Humidity{" "}
                            {/* JSX me value dikhate hain: result .current .relative_humidity_2m */}
                            {
                                // result (upar ke call / list ka hissa)
                                result
                                    // chain: pichle result par .current call karte hain
                                    .current
                                    // chain: pichle result par .relative_humidity_2m call karte hain
                                    .relative_humidity_2m
                            // JSX ke andar wale JS expression ka end
                            }
                            % · Wind{" "}
                            {/* JSX me value dikhate hain: result .current .wind_speed_10m */}
                            {
                                // result (upar ke call / list ka hissa)
                                result
                                    // chain: pichle result par .current call karte hain
                                    .current
                                    // chain: pichle result par .wind_speed_10m call karte hain
                                    .wind_speed_10m
                            // JSX ke andar wale JS expression ka end
                            }{" "}
                            km/h
                        {/* </p>: ye element yahan band hota hai */}
                        </p>
                        {/* <div> element: UI ka ek hissa, class "forecast-grid" */}
                        <div className="forecast-grid">
                            {/* .map: list ke har item ke liye ye UI banta hai */}
                            {result.daily.time.map(
                                // argument: ( d, i, ) => ( <div key={ d } > <b> {...
                                (
                                    // parameter: d
                                    d,
                                    // parameter: i
                                    i,
                                // function ka end
                                ) => (
                                    // <div> element: UI ka ek hissa
                                    <div
                                        // key: list ke har item ki alag pehchaan
                                        key={
                                            // d (upar ke call / list ka hissa)
                                            d
                                        // JSX ke andar wale JS expression ka end
                                        }
                                    // tag ka end: <div> ke props yahan khatam
                                    >
                                        {/* <b> element: UI ka ek hissa */}
                                        <b>
                                            {/* JSX me value dikhate hain: new Date( d + "T12:00:00", ).toLocale... */}
                                            {new Date(
                                                // d (upar ke call / list ka hissa)
                                                d +
                                                    // value: "T12:00:00"
                                                    "T12:00:00",
                                            // new object banane ke arguments ka end
                                            ).toLocaleDateString(
                                                // argument: undefined
                                                undefined,
                                                // argument: { weekday: "short", }
                                                {
                                                    // weekday = "short"
                                                    weekday:
                                                        // value: "short"
                                                        "short",
                                                // object ka end
                                                },
                                            // call ka end: .toLocaleDateString(...) ke arguments yahan khatam
                                            )}
                                        {/* </b>: ye element yahan band hota hai */}
                                        </b>
                                        {/* <span> element: UI ka ek hissa */}
                                        <span>
                                            {/* JSX me value dikhate hain: result .daily .temperature_2m_max[ i ] */}
                                            {
                                                // result (upar ke call / list ka hissa)
                                                result
                                                    // chain: pichle result par .daily call karte hain
                                                    .daily
                                                    // chain: pichle result par .temperature_2m_max call karte hain
                                                    .temperature_2m_max[
                                                    // i (upar ke call / list ka hissa)
                                                    i
                                                // ye bracket upar ke block / call ko band karta hai
                                                ]
                                            // JSX ke andar wale JS expression ka end
                                            }
                                            °
                                            /{" "}
                                            {/* JSX me value dikhate hain: result .daily .temperature_2m_min[ i ] */}
                                            {
                                                // result (upar ke call / list ka hissa)
                                                result
                                                    // chain: pichle result par .daily call karte hain
                                                    .daily
                                                    // chain: pichle result par .temperature_2m_min call karte hain
                                                    .temperature_2m_min[
                                                    // i (upar ke call / list ka hissa)
                                                    i
                                                // ye bracket upar ke block / call ko band karta hai
                                                ]
                                            // JSX ke andar wale JS expression ka end
                                            }
                                            °
                                        {/* </span>: ye element yahan band hota hai */}
                                        </span>
                                        {/* <small> element: UI ka ek hissa */}
                                        <small>
                                            Rain{" "}
                                            {/* JSX me value dikhate hain: result .daily .precipitation_probabil... */}
                                            {
                                                // result (upar ke call / list ka hissa)
                                                result
                                                    // chain: pichle result par .daily call karte hain
                                                    .daily
                                                    // chain: pichle result par .precipitation_probabi... call karte hain
                                                    .precipitation_probability_max[
                                                    // i (upar ke call / list ka hissa)
                                                    i
                                                // ye bracket upar ke block / call ko band karta hai
                                                ]
                                            // JSX ke andar wale JS expression ka end
                                            }

                                            %
                                        {/* </small>: ye element yahan band hota hai */}
                                        </small>
                                    {/* </div>: ye element yahan band hota hai */}
                                    </div>
                                // function ka end
                                ),
                            // call ka end: result.daily.time.map(...) ke arguments yahan khatam
                            )}
                        {/* </div>: ye element yahan band hota hai */}
                        </div>
                        {/* <small> element: UI ka ek hissa */}
                        <small>
                            {/* JSX me value dikhate hain: result.source */}
                            {
                                // result (upar ke call / list ka hissa)
                                result.source
                            // JSX ke andar wale JS expression ka end
                            }
                            .{" "}
                            {/* JSX me value dikhate hain: result.disclaimer */}
                            {
                                // result (upar ke call / list ka hissa)
                                result.disclaimer
                            // JSX ke andar wale JS expression ka end
                            }
                        {/* </small>: ye element yahan band hota hai */}
                        </small>
                    {/* </div>: ye element yahan band hota hai */}
                    </div>
                // ye bracket upar ke block / call ko band karta hai
                )}
            {/* </>: ye element yahan band hota hai */}
            </>
        // ye bracket upar ke block / call ko band karta hai
        );
    // else if (tool === "currency")
    else if (tool === "currency")
        // body me nayi value rakhte hain
        body = (
            // <> fragment: bina extra tag ke bachchon ko group karta hai
            <>
                {/* <div> element: UI ka ek hissa, class "tool-row" */}
                <div className="tool-row">
                    {/* <input> (self-closing) element: UI ka ek hissa */}
                    <input
                        // type: element ka type ("number")
                        type="number"
                        // props min = "0" dete hain
                        min="0"
                        // value: input ki value (amount)
                        value={amount}
                        // prop onChange: ye event hone par ye function chalta hai
                        onChange={(e) =>
                            // setAmount (upar ke call / list ka hissa)
                            setAmount(
                                // e (upar ke call / list ka hissa)
                                e.target
                                    // chain: pichle result par .value call karte hain
                                    .value,
                            // call ka end: setAmount(...) ke arguments yahan khatam
                            )
                        // JSX ke andar wale JS expression ka end
                        }
                    // tag ka end: <input> ke props yahan khatam
                    />
                    {/* <select> element: UI ka ek hissa */}
                    <select
                        // value: input ki value (from)
                        value={from}
                        // prop onChange: ye event hone par ye function chalta hai
                        onChange={(e) =>
                            // setFrom (upar ke call / list ka hissa)
                            setFrom(
                                // e (upar ke call / list ka hissa)
                                e.target
                                    // chain: pichle result par .value call karte hain
                                    .value,
                            // call ka end: setFrom(...) ke arguments yahan khatam
                            )
                        // JSX ke andar wale JS expression ka end
                        }
                    // tag ka end: <select> ke props yahan khatam
                    >
                        {/* .map: list ke har item ke liye ye UI banta hai */}
                        {currencies.map(
                            // argument: (c) => ( <option key={ c } > {c} </op...
                            (c) => (
                                // <option> element: UI ka ek hissa
                                <option
                                    // key: list ke har item ki alag pehchaan
                                    key={
                                        // c (upar ke call / list ka hissa)
                                        c
                                    // JSX ke andar wale JS expression ka end
                                    }
                                // tag ka end: <option> ke props yahan khatam
                                >
                                    {/* JSX me value dikhate hain: c */}
                                    {c}
                                {/* </option>: ye element yahan band hota hai */}
                                </option>
                            // function ka end
                            ),
                        // call ka end: currencies.map(...) ke arguments yahan khatam
                        )}
                    {/* </select>: ye element yahan band hota hai */}
                    </select>
                    {/* <ArrowLeftRight> (self-closing) element: UI ka ek hissa */}
                    <ArrowLeftRight />
                    {/* <select> element: UI ka ek hissa */}
                    <select
                        // value: input ki value (to)
                        value={to}
                        // prop onChange: ye event hone par ye function chalta hai
                        onChange={(e) =>
                            // setTo (upar ke call / list ka hissa)
                            setTo(
                                // e (upar ke call / list ka hissa)
                                e.target
                                    // chain: pichle result par .value call karte hain
                                    .value,
                            // call ka end: setTo(...) ke arguments yahan khatam
                            )
                        // JSX ke andar wale JS expression ka end
                        }
                    // tag ka end: <select> ke props yahan khatam
                    >
                        {/* .map: list ke har item ke liye ye UI banta hai */}
                        {currencies.map(
                            // argument: (c) => ( <option key={ c } > {c} </op...
                            (c) => (
                                // <option> element: UI ka ek hissa
                                <option
                                    // key: list ke har item ki alag pehchaan
                                    key={
                                        // c (upar ke call / list ka hissa)
                                        c
                                    // JSX ke andar wale JS expression ka end
                                    }
                                // tag ka end: <option> ke props yahan khatam
                                >
                                    {/* JSX me value dikhate hain: c */}
                                    {c}
                                {/* </option>: ye element yahan band hota hai */}
                                </option>
                            // function ka end
                            ),
                        // call ka end: currencies.map(...) ke arguments yahan khatam
                        )}
                    {/* </select>: ye element yahan band hota hai */}
                    </select>
                    {/* <button> element: UI ka ek hissa, class "primary-btn" */}
                    <button
                        // className: is element par CSS class lagate hain ("primary-btn")
                        className="primary-btn"
                        // prop onClick: ye event hone par ye function chalta hai
                        onClick={() =>
                            // get (upar ke call / list ka hissa)
                            get(
                                // argument: `/api/tools/currency?amount=${amount}...
                                `/api/tools/currency?amount=${amount}&from=${from}&to=${to}`,
                            // call ka end: get(...) ke arguments yahan khatam
                            )
                        // JSX ke andar wale JS expression ka end
                        }
                    // tag ka end: <button> ke props yahan khatam
                    >
                        Convert
                    {/* </button>: ye element yahan band hota hai */}
                    </button>
                {/* </div>: ye element yahan band hota hai */}
                </div>
                {/* agar result sach ho to hi aage ka UI dikhta hai */}
                {result && (
                    // <div> element: UI ka ek hissa, class "tool-result"
                    <div className="tool-result">
                        {/* <h2> element: UI ka ek hissa */}
                        <h2>
                            {/* JSX me value dikhate hain: Number( result.converted, ).toLocaleS... */}
                            {Number(
                                // result (upar ke call / list ka hissa)
                                result.converted,
                            // call ka end: Number(...) ke arguments yahan khatam
                            ).toLocaleString(
                                // argument: undefined
                                undefined,
                                // argument: { maximumFractionDigits: 2, }
                                {
                                    // maximumFractionDigits = 2
                                    maximumFractionDigits: 2,
                                // object ka end
                                },
                            // call ka end: Number().toLocaleString(...) ke arguments yahan khatam
                            )}{" "}
                            {/* JSX me value dikhate hain: result.to */}
                            {result.to}
                        {/* </h2>: ye element yahan band hota hai */}
                        </h2>
                        {/* <p> element: UI ka ek hissa */}
                        <p>
                            1{" "}
                            {/* JSX me value dikhate hain: result.from */}
                            {
                                // result (upar ke call / list ka hissa)
                                result.from
                            // JSX ke andar wale JS expression ka end
                            }{" "}
                            ={" "}
                            {/* JSX me value dikhate hain: result.rate */}
                            {
                                // result (upar ke call / list ka hissa)
                                result.rate
                            // JSX ke andar wale JS expression ka end
                            }{" "}
                            {/* JSX me value dikhate hain: result.to */}
                            {result.to}{" "}
                            ·{" "}
                            {/* JSX me value dikhate hain: result.date */}
                            {
                                // result (upar ke call / list ka hissa)
                                result.date
                            // JSX ke andar wale JS expression ka end
                            }
                        {/* </p>: ye element yahan band hota hai */}
                        </p>
                        {/* <small> element: UI ka ek hissa */}
                        <small>
                            {/* JSX me value dikhate hain: result.source */}
                            {
                                // result (upar ke call / list ka hissa)
                                result.source
                            // JSX ke andar wale JS expression ka end
                            }
                            .{" "}
                            {/* JSX me value dikhate hain: result.disclaimer */}
                            {
                                // result (upar ke call / list ka hissa)
                                result.disclaimer
                            // JSX ke andar wale JS expression ka end
                            }
                        {/* </small>: ye element yahan band hota hai */}
                        </small>
                    {/* </div>: ye element yahan band hota hai */}
                    </div>
                // ye bracket upar ke block / call ko band karta hai
                )}
            {/* </>: ye element yahan band hota hai */}
            </>
        // ye bracket upar ke block / call ko band karta hai
        );
    // else if (tool === "translator")
    else if (tool === "translator")
        // body me nayi value rakhte hain
        body = (
            // <> fragment: bina extra tag ke bachchon ko group karta hai
            <>
                {/* <textarea> (self-closing) element: UI ka ek hissa */}
                <textarea
                    // value: input ki value (text)
                    value={text}
                    // prop onChange: ye event hone par ye function chalta hai
                    onChange={(e) =>
                        // setText (upar ke call / list ka hissa)
                        setText(
                            // e (upar ke call / list ka hissa)
                            e.target
                                // chain: pichle result par .value call karte hain
                                .value,
                        // call ka end: setText(...) ke arguments yahan khatam
                        )
                    // JSX ke andar wale JS expression ka end
                    }
                    // placeholder: input khali ho to ye text dikhta hai
                    placeholder="Type a phrase…"
                // tag ka end: <textarea> ke props yahan khatam
                />
                {/* <div> element: UI ka ek hissa, class "tool-row" */}
                <div className="tool-row">
                    {/* <select> element: UI ka ek hissa */}
                    <select
                        // value: input ki value (target)
                        value={target}
                        // prop onChange: ye event hone par ye function chalta hai
                        onChange={(e) =>
                            // setTarget (upar ke call / list ka hissa)
                            setTarget(
                                // e (upar ke call / list ka hissa)
                                e.target
                                    // chain: pichle result par .value call karte hain
                                    .value,
                            // call ka end: setTarget(...) ke arguments yahan khatam
                            )
                        // JSX ke andar wale JS expression ka end
                        }
                    // tag ka end: <select> ke props yahan khatam
                    >
                        {/* .map: list ke har item ke liye ye UI banta hai */}
                        {[
                            // list ka item: "Hindi"
                            "Hindi",
                            // list ka item: "English"
                            "English",
                            // list ka item: "Spanish"
                            "Spanish",
                            // list ka item: "French"
                            "French",
                            // list ka item: "German"
                            "German",
                            // list ka item: "Japanese"
                            "Japanese",
                            // list ka item: "Arabic"
                            "Arabic",
                            // list ka item: "Thai"
                            "Thai",
                            // list ka item: "Italian"
                            "Italian",
                            // list ka item: "Chinese"
                            "Chinese",
                        // list (array) ka end
                        ].map((x) => (
                            // <option> element: UI ka ek hissa
                            <option
                                // key: list ke har item ki alag pehchaan
                                key={x}
                            // tag ka end: <option> ke props yahan khatam
                            >
                                {/* JSX me value dikhate hain: x */}
                                {x}
                            {/* </option>: ye element yahan band hota hai */}
                            </option>
                        // function ka end
                        ))}
                    {/* </select>: ye element yahan band hota hai */}
                    </select>
                    {/* <button> element: UI ka ek hissa, class "primary-btn" */}
                    <button
                        // className: is element par CSS class lagate hain ("primary-btn")
                        className="primary-btn"
                        // disabled: band hone ki shart (busy || !text.trim())
                        disabled={
                            // busy (upar ke call / list ka hissa)
                            busy ||
                            // !text.trim()
                            !text.trim()
                        // JSX ke andar wale JS expression ka end
                        }
                        // prop onClick: ye event hone par ye function chalta hai
                        onClick={async () => {
                            // setBusy: Busy state ki value badalte hain (screen dobara banti hai)
                            setBusy(
                                // argument: true
                                true,
                            // call ka end: setBusy(...) ke arguments yahan khatam
                            );
                            // setError: Error state ki value badalte hain (screen dobara banti hai)
                            setError(
                                // argument: ""
                                "",
                            // call ka end: setError(...) ke arguments yahan khatam
                            );
                            // try: yahan error aa sakta hai, isliye try me chalate hain
                            try {
                                // fetch: server (API) ko request bhejte hain (async/await: jawab aane tak ruk kar r me rakhte hain)
                                const r =
                                    // await fetch( API + "/api/ai/translate... ki value yahan se aati hai
                                    await fetch(
                                        // API (upar ke call / list ka hissa)
                                        API +
                                            // value: "/api/ai/translate"
                                            "/api/ai/translate",
                                        // argument: { method: "POST", headers: { "Content...
                                        {
                                            // method = "POST"
                                            method: "POST",
                                            // headers: andar ka object shuru
                                            headers:
                                                // {
                                                {
                                                    // Content-Type = "application/json"
                                                    "Content-Type":
                                                        // value: "application/json"
                                                        "application/json",
                                                // object ka end
                                                },
                                            // body = JSON.stringify( { text, target, }, )
                                            body: JSON.stringify(
                                                // argument: { text, target, }
                                                {
                                                    // text = text
                                                    text,
                                                    // target = target
                                                    target,
                                                // object ka end
                                                },
                                            // call ka end: JSON.stringify(...) ke arguments yahan khatam
                                            ),
                                        // object ka end
                                        },
                                    // call ka end: fetch(...) ke arguments yahan khatam
                                    );
                                // json: data ko JSON ki tarah bhejte / padhte hain (async/await: jawab aane tak ruk kar d me rakhte hain)
                                const d =
                                    // await r.json() ki value yahan se aati hai
                                    await r.json();
                                // if: agar !r.ok to neeche ka kaam hota hai
                                if (
                                    // !r.ok
                                    !r.ok
                                // if ka end
                                )
                                    // throw: error uthate hain, jo catch me pakda jata hai
                                    throw Error(
                                        // d (upar ke call / list ka hissa)
                                        d.message,
                                    // call ka end: Error(...) ke arguments yahan khatam
                                    );
                                // setResult: Result state ki value badalte hain (screen dobara banti hai)
                                setResult(
                                    // argument: d
                                    d,
                                // call ka end: setResult(...) ke arguments yahan khatam
                                );
                            // catch: try me error aaye to yahan aata hai
                            } catch (e) {
                                // setError: Error state ki value badalte hain (screen dobara banti hai)
                                setError(
                                    // e (upar ke call / list ka hissa)
                                    e.message,
                                // call ka end: setError(...) ke arguments yahan khatam
                                );
                            // finally: error aaye ya na aaye, ye hamesha chalta hai
                            } finally {
                                // setBusy: Busy state ki value badalte hain (screen dobara banti hai)
                                setBusy(
                                    // argument: false
                                    false,
                                // call ka end: setBusy(...) ke arguments yahan khatam
                                );
                            // finally block ka end
                            }
                        // function ka end (yahan function band hota hai)
                        }}
                    // tag ka end: <button> ke props yahan khatam
                    >
                        Translate with
                        AI
                    {/* </button>: ye element yahan band hota hai */}
                    </button>
                {/* </div>: ye element yahan band hota hai */}
                </div>
                {/* agar result sach ho to hi aage ka UI dikhta hai */}
                {result && (
                    // <div> element: UI ka ek hissa, class "tool-result"
                    <div className="tool-result">
                        {/* JSX me value dikhate hain: result.translation */}
                        {
                            // result (upar ke call / list ka hissa)
                            result.translation
                        // JSX ke andar wale JS expression ka end
                        }
                    {/* </div>: ye element yahan band hota hai */}
                    </div>
                // ye bracket upar ke block / call ko band karta hai
                )}
            {/* </>: ye element yahan band hota hai */}
            </>
        // ye bracket upar ke block / call ko band karta hai
        );
    // else if (
    else if (
        // tool (upar ke call / list ka hissa)
        tool === "explore" ||
        // tool (upar ke call / list ka hissa)
        tool === "activities" ||
        // tool (upar ke call / list ka hissa)
        tool === "food" ||
        // tool (upar ke call / list ka hissa)
        tool === "nearby"
    // if ka end
    )
        // body me nayi value rakhte hain
        body = (
            // <PlacesFinder> (self-closing) element: UI ka ek hissa
            <PlacesFinder mode={tool} />
        // ye bracket upar ke block / call ko band karta hai
        );
    // else if (
    else if (
        // tool (upar ke call / list ka hissa)
        tool === "flights" ||
        // tool (upar ke call / list ka hissa)
        tool === "hotels"
    // if ka end
    )
        // body me nayi value rakhte hain
        body = (
            // <> fragment: bina extra tag ke bachchon ko group karta hai
            <>
                {/* <div> element: UI ka ek hissa, class "tool-grid" */}
                <div className="tool-grid">
                    {/* ternary: tool === "flights" ke hisaab se alag UI dikhta hai */}
                    {tool === "flights"
                        // ternary: shart sach ho to ye value / UI
                        ? field(
                              // argument: "From"
                              "From",
                              // argument: origin
                              origin,
                              // argument: setOrigin
                              setOrigin,
                              // argument: "JAI, Jaipur"
                              "JAI, Jaipur",
                          // call ka end: field(...) ke arguments yahan khatam
                          )
                        // ternary: shart galat ho to ye value / UI
                        : field(
                              // argument: "Destination"
                              "Destination",
                              // argument: destination
                              destination,
                              // argument: setDestination
                              setDestination,
                              // argument: "City or area"
                              "City or area",
                          // call ka end: field(...) ke arguments yahan khatam
                          )}
                    {/* ternary: tool === "flights" ke hisaab se alag UI dikhta hai */}
                    {tool === "flights"
                        // ternary: shart sach ho to ye value / UI
                        ? field(
                              // argument: "To"
                              "To",
                              // argument: destination
                              destination,
                              // argument: setDestination
                              setDestination,
                              // argument: "DEL, Delhi"
                              "DEL, Delhi",
                          // call ka end: field(...) ke arguments yahan khatam
                          )
                        // ternary: shart galat ho to ye value / UI
                        : null}
                    {/* JSX me value dikhate hain: field( tool === "flights" ? "Departur... */}
                    {field(
                        // tool (upar ke call / list ka hissa)
                        tool ===
                            // value: "flights"
                            "flights"
                            // ternary: shart sach ho to ye value / UI
                            ? "Departure"
                            // ternary: shart galat ho to ye value / UI
                            : "Check-in",
                        // argument: date
                        date,
                        // argument: setDate
                        setDate,
                        // argument: ""
                        "",
                        // argument: "date"
                        "date",
                    // call ka end: field(...) ke arguments yahan khatam
                    )}
                {/* </div>: ye element yahan band hota hai */}
                </div>
                {/* <button> element: UI ka ek hissa, class "primary-btn" */}
                <button
                    // className: is element par CSS class lagate hain ("primary-btn")
                    className="primary-btn"
                    // prop onClick: ye event hone par ye function chalta hai
                    onClick={() =>
                        // window (upar ke call / list ka hissa)
                        window.open(
                            // value: "https://www.google.com/travel/"
                            "https://www.google.com/travel/" +
                                // (tool ===
                                (tool ===
                                // value: "flights"
                                "flights"
                                    // ternary: shart sach ho to ye value / UI
                                    ? "flights"
                                    // ternary: shart galat ho to ye value / UI
                                    : "hotels") +
                                // value: "?q="
                                "?q=" +
                                // encodeURIComponent (upar ke call / list ka hissa)
                                encodeURIComponent(
                                    // argument: `${origin} ${destination} ${date}`
                                    `${origin} ${destination} ${date}`,
                                // call ka end: encodeURIComponent(...) ke arguments yahan khatam
                                ),
                            // argument: "_blank"
                            "_blank",
                            // argument: "noopener,noreferrer"
                            "noopener,noreferrer",
                        // call ka end: window.open(...) ke arguments yahan khatam
                        )
                    // JSX ke andar wale JS expression ka end
                    }
                // tag ka end: <button> ke props yahan khatam
                >
                    {/* <ExternalLink> (self-closing) element: UI ka ek hissa */}
                    <ExternalLink
                        // props size = 16 dete hain
                        size={16}
                    // tag ka end: <ExternalLink> ke props yahan khatam
                    />{" "}
                    Search current
                    inventory
                {/* </button>: ye element yahan band hota hai */}
                </button>
                {/* <div> element: UI ka ek hissa, class "tool-result" */}
                <div className="tool-result">
                    Live prices,
                    availability,
                    baggage and
                    cancellation rules
                    are displayed by
                    booking providers.
                    No inventory is
                    fabricated here.
                {/* </div>: ye element yahan band hota hai */}
                </div>
            {/* </>: ye element yahan band hota hai */}
            </>
        // ye bracket upar ke block / call ko band karta hai
        );
    // else if (tool === "budget")
    else if (tool === "budget")
        // body me nayi value rakhte hain
        body = (
            // <> fragment: bina extra tag ke bachchon ko group karta hai
            <>
                {/* <div> element: UI ka ek hissa, class "tool-grid" */}
                <div className="tool-grid">
                    {/* .map: list ke har item ke liye ye UI banta hai */}
                    {[
                        // list ka item: "Transport"
                        "Transport",
                        // list ka item: "Stay"
                        "Stay",
                        // list ka item: "Food"
                        "Food",
                        // list ka item: "Activities"
                        "Activities",
                        // list ka item: "Other"
                        "Other",
                    // list (array) ka end
                    ].map((x, i) => (
                        // <label> element: UI ka ek hissa
                        <label key={x}>
                            {/* JSX me value dikhate hain: x */}
                            {x} (₹)
                            {/* <input> (self-closing) element: UI ka ek hissa */}
                            <input
                                // type: element ka type ("number")
                                type="number"
                                // props min = "0" dete hain
                                min="0"
                                // id: element ki alag pehchaan
                                id={`budget-${i}`}
                                // placeholder: input khali ho to ye text dikhta hai
                                placeholder="0"
                            // tag ka end: <input> ke props yahan khatam
                            />
                        {/* </label>: ye element yahan band hota hai */}
                        </label>
                    // function ka end
                    ))}
                {/* </div>: ye element yahan band hota hai */}
                </div>
                {/* <button> element: UI ka ek hissa, class "primary-btn" */}
                <button
                    // className: is element par CSS class lagate hain ("primary-btn")
                    className="primary-btn"
                    // prop onClick: ye event hone par ye function chalta hai
                    onClick={() => {
                        // total naam ka variable banate hain: [ 0, 1, 2, 3, 4, ].reduce( (s, i) => s + (Numbe...
                        const total = [
                            // list ka item: 0
                            0, 1, 2, 3,
                            // list ka item: 4
                            4,
                        // list (array) ka end
                        ].reduce(
                            // argument: (s, i) => s + (Number( document.getEl...
                            (s, i) =>
                                // s (upar ke call / list ka hissa)
                                s +
                                // (Number(
                                (Number(
                                    // document (upar ke call / list ka hissa)
                                    document.getElementById(
                                        // argument: `budget-${i}`
                                        `budget-${i}`,
                                    // call ka end: document.getElementById(...) ke arguments yahan khatam
                                    )
                                        // chain: pichle result par .value call karte hain
                                        .value,
                                // call ka end: Number(...) ke arguments yahan khatam
                                ) || 0),
                            // argument: 0
                            0,
                        // call ka end: .reduce(...) ke arguments yahan khatam
                        );
                        // setResult: Result state ki value badalte hain (screen dobara banti hai)
                        setResult({
                            // total = total
                            total,
                        // object ka end
                        });
                    // function ka end (yahan function band hota hai)
                    }}
                // tag ka end: <button> ke props yahan khatam
                >
                    Calculate total
                {/* </button>: ye element yahan band hota hai */}
                </button>
                {/* agar result sach ho to hi aage ka UI dikhta hai */}
                {result && (
                    // <div> element: UI ka ek hissa, class "tool-result"
                    <div className="tool-result">
                        {/* <h2> element: UI ka ek hissa */}
                        <h2>
                            ₹
                            {/* JSX me value dikhate hain: result.total.toLocaleString( "en-IN", ) */}
                            {result.total.toLocaleString(
                                // argument: "en-IN"
                                "en-IN",
                            // call ka end: result.total.toLocaleString(...) ke arguments yahan khatam
                            )}
                        {/* </h2>: ye element yahan band hota hai */}
                        </h2>
                        {/* <button> element: UI ka ek hissa, class "secondary-btn" */}
                        <button
                            // className: is element par CSS class lagate hain ("secondary-btn")
                            className="secondary-btn"
                            // prop onClick: ye event hone par ye function chalta hai
                            onClick={() =>
                                // localStorage (upar ke call / list ka hissa)
                                localStorage.setItem(
                                    // argument: "rkworld_budget"
                                    "rkworld_budget",
                                    // JSON (upar ke call / list ka hissa)
                                    JSON.stringify(
                                        // argument: result
                                        result,
                                    // call ka end: JSON.stringify(...) ke arguments yahan khatam
                                    ),
                                // call ka end: localStorage.setItem(...) ke arguments yahan khatam
                                )
                            // JSX ke andar wale JS expression ka end
                            }
                        // tag ka end: <button> ke props yahan khatam
                        >
                            Save budget
                        {/* </button>: ye element yahan band hota hai */}
                        </button>
                    {/* </div>: ye element yahan band hota hai */}
                    </div>
                // ye bracket upar ke block / call ko band karta hai
                )}
            {/* </>: ye element yahan band hota hai */}
            </>
        // ye bracket upar ke block / call ko band karta hai
        );
    // else if (tool === "ar")
    else if (tool === "ar")
        // body me nayi value rakhte hain
        body = (
            // <> fragment: bina extra tag ke bachchon ko group karta hai
            <>
                {/* <button> element: UI ka ek hissa, class "primary-btn" */}
                <button
                    // className: is element par CSS class lagate hain ("primary-btn")
                    className="primary-btn"
                    // prop onClick: ye event hone par ye function chalta hai
                    onClick={async () => {
                        // try: yahan error aa sakta hai, isliye try me chalate hain
                        try {
                            // if: agar !cameraOn to neeche ka kaam hota hai
                            if (
                                // !cameraOn
                                !cameraOn
                            // if ka end
                            ) {
                                // async/await: jawab aane tak ruk kar stream me rakhte hain
                                const stream =
                                    // await navigator.mediaDevices.getUserM... ki value yahan se aati hai
                                    await navigator.mediaDevices.getUserMedia(
                                        // argument: { video: { facingMode: { ideal: "envi...
                                        {
                                            // video: andar ka object shuru
                                            video: {
                                                // facingMode: andar ka object shuru
                                                facingMode:
                                                    // {
                                                    {
                                                        // ideal = "environment"
                                                        ideal: "environment",
                                                    // object ka end
                                                    },
                                            // object ka end
                                            },
                                            // audio = false
                                            audio: false,
                                        // object ka end
                                        },
                                    // call ka end: navigator.mediaDevices.getU...(...) ke arguments yahan khatam
                                    );
                                // videoRef.current.srcObject me nayi value rakhte hain
                                videoRef.current.srcObject =
                                    // stream (upar ke call / list ka hissa)
                                    stream;
                                // async/await: videoRef.current.play ka kaam khatam hone tak ruk jate hain
                                await videoRef.current.play();
                                // setCameraOn: CameraOn state ki value badalte hain (screen dobara banti hai)
                                setCameraOn(
                                    // argument: true
                                    true,
                                // call ka end: setCameraOn(...) ke arguments yahan khatam
                                );
                            // else: agar upar ki shart galat ho to ye chalta hai
                            } else {
                                // ye expression chalta hai: videoRef.current.srcObject ?.getTracks() .forEa...
                                videoRef.current.srcObject
                                    // ternary: shart sach ho to ye value / UI
                                    ?.getTracks()
                                    // .forEach: list ke items par kaam karta hai
                                    .forEach(
                                        // argument: ( t, ) => t.stop()
                                        (
                                            // parameter: t
                                            t,
                                        // function ka end
                                        ) =>
                                            // t (upar ke call / list ka hissa)
                                            t.stop(),
                                    // call ka end: videoRef.current.srcObject....(...) ke arguments yahan khatam
                                    );
                                // videoRef.current.srcObject me nayi value rakhte hain
                                videoRef.current.srcObject =
                                    // value: null
                                    null;
                                // setCameraOn: CameraOn state ki value badalte hain (screen dobara banti hai)
                                setCameraOn(
                                    // argument: false
                                    false,
                                // call ka end: setCameraOn(...) ke arguments yahan khatam
                                );
                            // if block ka end
                            }
                        // catch: try me error aaye to yahan aata hai
                        } catch (e) {
                            // setError: Error state ki value badalte hain (screen dobara banti hai)
                            setError(
                                // argument: "Camera permission is required for AR...
                                "Camera permission is required for AR preview.",
                            // call ka end: setError(...) ke arguments yahan khatam
                            );
                        // catch block ka end
                        }
                    // function ka end (yahan function band hota hai)
                    }}
                // tag ka end: <button> ke props yahan khatam
                >
                    {/* ternary: cameraOn ke hisaab se alag UI dikhta hai */}
                    {cameraOn
                        // ternary: shart sach ho to ye value / UI
                        ? "Stop camera"
                        // ternary: shart galat ho to ye value / UI
                        : "Start AR camera"}
                {/* </button>: ye element yahan band hota hai */}
                </button>
                {/* <div> element: UI ka ek hissa, class "ar-view" */}
                <div className="ar-view">
                    {/* <video> (self-closing) element: UI ka ek hissa */}
                    <video
                        // ref: is element ko code me pakadne ke liye ref
                        ref={videoRef}
                        // props playsInline = true dete hain
                        playsInline
                        // props muted = true dete hain
                        muted
                    // tag ka end: <video> ke props yahan khatam
                    />
                    {/* <div> element: UI ka ek hissa, class "ar-reticle" */}
                    <div className="ar-reticle">
                        ✦
                        {/* <small> element: UI ka ek hissa */}
                        <small>
                            RK World
                            SCENE VIEW
                        {/* </small>: ye element yahan band hota hai */}
                        </small>
                    {/* </div>: ye element yahan band hota hai */}
                    </div>
                {/* </div>: ye element yahan band hota hai */}
                </div>
                {/* agar cameraOn sach ho to hi aage ka UI dikhta hai */}
                {cameraOn && (
                    // <button> element: UI ka ek hissa, class "primary-btn"
                    <button
                        // className: is element par CSS class lagate hain ("primary-btn")
                        className="primary-btn"
                        // prop onClick: ye event hone par ye function chalta hai
                        onClick={async () => {
                            // video naam ka variable banate hain: videoRef.current
                            const video =
                                // videoRef (upar ke call / list ka hissa)
                                videoRef.current;

                            // if: agar !video || !video.videoWidth to neeche ka kaam hota hai
                            if (
                                // !video ||
                                !video ||
                                // !video.videoWidth
                                !video.videoWidth
                            // if ka end
                            ) {
                                // setError: Error state ki value badalte hain (screen dobara banti hai)
                                setError(
                                    // argument: "Camera is not ready yet."
                                    "Camera is not ready yet.",
                                // call ka end: setError(...) ke arguments yahan khatam
                                );
                                // return: function yahin rok dete hain
                                return;
                            // if block ka end
                            }

                            // canvas naam ka variable banate hain: document.createElement( "canvas", )
                            const canvas =
                                // document (upar ke call / list ka hissa)
                                document.createElement(
                                    // argument: "canvas"
                                    "canvas",
                                // call ka end: document.createElement(...) ke arguments yahan khatam
                                );
                            // canvas.width me nayi value rakhte hain
                            canvas.width =
                                // video (upar ke call / list ka hissa)
                                video.videoWidth;
                            // canvas.height me nayi value rakhte hain
                            canvas.height =
                                // video (upar ke call / list ka hissa)
                                video.videoHeight;
                            // canvas.getContext().drawImage ko call karte hain
                            canvas
                                // chain: pichle result par .getContext call karte hain
                                .getContext(
                                    // argument: "2d"
                                    "2d",
                                // call ka end: canvas.getContext(...) ke arguments yahan khatam
                                )
                                // chain: pichle result par .drawImage call karte hain
                                .drawImage(
                                    // argument: video
                                    video,
                                    // argument: 0
                                    0,
                                    // argument: 0
                                    0,
                                // call ka end: canvas.getContext().drawImage(...) ke arguments yahan khatam
                                );

                            // shot naam ka variable banate hain: canvas.toDataURL( "image/jpeg", 0.9, )
                            const shot =
                                // canvas (upar ke call / list ka hissa)
                                canvas.toDataURL(
                                    // argument: "image/jpeg"
                                    "image/jpeg",
                                    // argument: 0.9
                                    0.9,
                                // call ka end: canvas.toDataURL(...) ke arguments yahan khatam
                                );
                            // setPhoto: Photo state ki value badalte hain (screen dobara banti hai)
                            setPhoto(
                                // argument: shot
                                shot,
                            // call ka end: setPhoto(...) ke arguments yahan khatam
                            );
                            // setImageData: ImageData state ki value badalte hain (screen dobara banti hai)
                            setImageData(
                                // argument: await shrinkPhoto( shot, 1024, )
                                await shrinkPhoto(
                                    // argument: shot
                                    shot,
                                    // argument: 1024
                                    1024,
                                // call ka end: shrinkPhoto(...) ke arguments yahan khatam
                                ),
                            // call ka end: setImageData(...) ke arguments yahan khatam
                            );
                        // function ka end (yahan function band hota hai)
                        }}
                    // tag ka end: <button> ke props yahan khatam
                    >
                        {/* <Camera> (self-closing) element: UI ka ek hissa */}
                        <Camera
                            // props size = 16 dete hain
                            size={16}
                        // tag ka end: <Camera> ke props yahan khatam
                        />{" "}
                        Capture photo
                    {/* </button>: ye element yahan band hota hai */}
                    </button>
                // ye bracket upar ke block / call ko band karta hai
                )}
                {/* agar photo sach ho to hi aage ka UI dikhta hai */}
                {photo && (
                    // <img> (self-closing) element: UI ka ek hissa, class "photo-preview"
                    <img
                        // src: image / video ka path (photo)
                        src={photo}
                        // alt: image ka naam (screen reader ke liye)
                        alt="Captured photo"
                        // className: is element par CSS class lagate hain ("photo-preview")
                        className="photo-preview"
                    // tag ka end: <img> ke props yahan khatam
                    />
                // ye bracket upar ke block / call ko band karta hai
                )}
                {/* <LensScan> (self-closing) element: UI ka ek hissa */}
                <LensScan
                    // props image = imageData dete hain
                    image={imageData}
                // tag ka end: <LensScan> ke props yahan khatam
                />
                {/* <p> element: UI ka ek hissa, class "muted" */}
                <p className="muted">
                    Point the camera at
                    a landmark, food or
                    sign, tap Capture
                    photo, then
                    Identify. You get
                    the name, history,
                    tips and nearby
                    places, like Google
                    Lens.
                {/* </p>: ye element yahan band hota hai */}
                </p>
            {/* </>: ye element yahan band hota hai */}
            </>
        // ye bracket upar ke block / call ko band karta hai
        );
    // else if (tool === "voice")
    else if (tool === "voice")
        // body me nayi value rakhte hain
        body = (
            // <> fragment: bina extra tag ke bachchon ko group karta hai
            <>
                {/* <button> element: UI ka ek hissa, class "primary-btn" */}
                <button
                    // className: is element par CSS class lagate hain ("primary-btn")
                    className="primary-btn"
                    // prop onClick: ye event hone par ye function chalta hai
                    onClick={voiceStart}
                // tag ka end: <button> ke props yahan khatam
                >
                    {/* <Mic> (self-closing) element: UI ka ek hissa */}
                    <Mic /> Start voice
                    capture
                {/* </button>: ye element yahan band hota hai */}
                </button>
                {/* <textarea> (self-closing) element: UI ka ek hissa */}
                <textarea
                    // value: input ki value (voice)
                    value={voice}
                    // prop onChange: ye event hone par ye function chalta hai
                    onChange={(e) =>
                        // setVoice (upar ke call / list ka hissa)
                        setVoice(
                            // e (upar ke call / list ka hissa)
                            e.target
                                // chain: pichle result par .value call karte hain
                                .value,
                        // call ka end: setVoice(...) ke arguments yahan khatam
                        )
                    // JSX ke andar wale JS expression ka end
                    }
                    // placeholder: input khali ho to ye text dikhta hai
                    placeholder="Speech transcript…"
                // tag ka end: <textarea> ke props yahan khatam
                />
                {/* <div> element: UI ka ek hissa, class "tool-row" */}
                <div className="tool-row">
                    {/* <button> element: UI ka ek hissa, class "secondary-btn" */}
                    <button
                        // className: is element par CSS class lagate hain ("secondary-btn")
                        className="secondary-btn"
                        // prop onClick: ye event hone par ye function chalta hai
                        onClick={() => {
                            // if: agar "speechSynthesis" in window to neeche ka kaam hota hai
                            if (
                                // value: "speechSynthesis"
                                "speechSynthesis" in
                                // window (upar ke call / list ka hissa)
                                window
                            // if ka end
                            ) {
                                // utterance ke liye naya SpeechSynthesisUtterance object banate hain
                                const utterance =
                                    // new SpeechSynthesisUtterance( voice, ) ki value yahan se aati hai
                                    new SpeechSynthesisUtterance(
                                        // argument: voice
                                        voice,
                                    // new object banane ke arguments ka end
                                    );
                                // window.speechSynthesis.speak ko call karte hain
                                window.speechSynthesis.speak(
                                    // argument: utterance
                                    utterance,
                                // call ka end: window.speechSynthesis.speak(...) ke arguments yahan khatam
                                );
                            // else: agar upar ki shart galat ho to ye chalta hai
                            } else
                                // setError: Error state ki value badalte hain (screen dobara banti hai)
                                setError(
                                    // argument: "Text-to-speech is not supported in t...
                                    "Text-to-speech is not supported in this browser.",
                                // call ka end: setError(...) ke arguments yahan khatam
                                );
                        // function ka end (yahan function band hota hai)
                        }}
                    // tag ka end: <button> ke props yahan khatam
                    >
                        🔊 Speak
                        transcript
                    {/* </button>: ye element yahan band hota hai */}
                    </button>
                    {/* <button> element: UI ka ek hissa, class "secondary-btn" */}
                    <button
                        // className: is element par CSS class lagate hain ("secondary-btn")
                        className="secondary-btn"
                        // prop onClick: ye event hone par ye function chalta hai
                        onClick={() =>
                            // localStorage (upar ke call / list ka hissa)
                            localStorage.setItem(
                                // argument: "rkworld_voice"
                                "rkworld_voice",
                                // argument: voice
                                voice,
                            // call ka end: localStorage.setItem(...) ke arguments yahan khatam
                            )
                        // JSX ke andar wale JS expression ka end
                        }
                    // tag ka end: <button> ke props yahan khatam
                    >
                        {/* <Save> (self-closing) element: UI ka ek hissa */}
                        <Save /> Save
                        transcript
                    {/* </button>: ye element yahan band hota hai */}
                    </button>
                {/* </div>: ye element yahan band hota hai */}
                </div>
            {/* </>: ye element yahan band hota hai */}
            </>
        // ye bracket upar ke block / call ko band karta hai
        );
    // else if (
    else if (
        // tool (upar ke call / list ka hissa)
        tool === "photo-ai" ||
        // tool (upar ke call / list ka hissa)
        tool === "camera-ai"
    // if ka end
    )
        // body me nayi value rakhte hain
        body = (
            // <> fragment: bina extra tag ke bachchon ko group karta hai
            <>
                {/* <label> element: UI ka ek hissa, class "upload-box" */}
                <label className="upload-box">
                    {/* <Camera> (self-closing) element: UI ka ek hissa */}
                    <Camera />
                    {/* <b> element: UI ka ek hissa */}
                    <b>
                        Choose or
                        capture a travel
                        photo
                    {/* </b>: ye element yahan band hota hai */}
                    </b>
                    {/* <small> element: UI ka ek hissa */}
                    <small>
                        Upload a
                        landmark, food,
                        sign or travel
                        scene for AI
                        analysis.
                    {/* </small>: ye element yahan band hota hai */}
                    </small>
                    {/* <input> (self-closing) element: UI ka ek hissa */}
                    <input
                        // type: element ka type ("file")
                        type="file"
                        // props accept = "image/*" dete hain
                        accept="image/*"
                        // props capture = "environment" dete hain
                        capture="environment"
                        // prop onChange: ye event hone par ye function chalta hai
                        onChange={(
                            // parameter: e
                            e,
                        // function ka end
                        ) => {
                            // f naam ka variable banate hain: e.target .files?.[0]
                            const f =
                                // e (upar ke call / list ka hissa)
                                e.target
                                    // chain: pichle result par .files call karte hain
                                    .files?.[0];
                            // if: agar f to neeche ka kaam hota hai
                            if (f) {
                                // setPhoto: Photo state ki value badalte hain (screen dobara banti hai)
                                setPhoto(
                                    // URL (upar ke call / list ka hissa)
                                    URL.createObjectURL(
                                        // argument: f
                                        f,
                                    // call ka end: URL.createObjectURL(...) ke arguments yahan khatam
                                    ),
                                // call ka end: setPhoto(...) ke arguments yahan khatam
                                );
                                // reader ke liye naya FileReader object banate hain
                                const reader =
                                    // new FileReader() ki value yahan se aati hai
                                    new FileReader();
                                // reader.onload me nayi value rakhte hain
                                reader.onload =
                                    // function shuru
                                    () =>
                                        // setImageData (upar ke call / list ka hissa)
                                        setImageData(
                                            // reader (upar ke call / list ka hissa)
                                            reader.result,
                                        // call ka end: setImageData(...) ke arguments yahan khatam
                                        );
                                // reader.readAsDataURL ko call karte hain
                                reader.readAsDataURL(
                                    // argument: f
                                    f,
                                // call ka end: reader.readAsDataURL(...) ke arguments yahan khatam
                                );
                                // setVision: Vision state ki value badalte hain (screen dobara banti hai)
                                setVision(
                                    // argument: ""
                                    "",
                                // call ka end: setVision(...) ke arguments yahan khatam
                                );
                            // if block ka end
                            }
                        // function ka end (yahan function band hota hai)
                        }}
                    // tag ka end: <input> ke props yahan khatam
                    />
                {/* </label>: ye element yahan band hota hai */}
                </label>
                {/* agar photo sach ho to hi aage ka UI dikhta hai */}
                {photo && (
                    // <img> (self-closing) element: UI ka ek hissa, class "photo-preview"
                    <img
                        // src: image / video ka path (photo)
                        src={photo}
                        // alt: image ka naam (screen reader ke liye)
                        alt="Selected travel photo"
                        // className: is element par CSS class lagate hain ("photo-preview")
                        className="photo-preview"
                    // tag ka end: <img> ke props yahan khatam
                    />
                // ye bracket upar ke block / call ko band karta hai
                )}
                {/* <LensScan> (self-closing) element: UI ka ek hissa */}
                <LensScan
                    // props image = imageData dete hain
                    image={imageData}
                // tag ka end: <LensScan> ke props yahan khatam
                />
            {/* </>: ye element yahan band hota hai */}
            </>
        // ye bracket upar ke block / call ko band karta hai
        );
    // else if (tool === "groups")
    else if (tool === "groups")
        // body me nayi value rakhte hain
        body = (
            // <> fragment: bina extra tag ke bachchon ko group karta hai
            <>
                {/* <div> element: UI ka ek hissa, class "tool-row" */}
                <div className="tool-row">
                    {/* <input> (self-closing) element: UI ka ek hissa */}
                    <input
                        // value: input ki value (room)
                        value={room}
                        // prop onChange: ye event hone par ye function chalta hai
                        onChange={(e) =>
                            // setRoom (upar ke call / list ka hissa)
                            setRoom(
                                // e (upar ke call / list ka hissa)
                                e.target
                                    // chain: pichle result par .value call karte hain
                                    .value,
                            // call ka end: setRoom(...) ke arguments yahan khatam
                            )
                        // JSX ke andar wale JS expression ka end
                        }
                        // placeholder: input khali ho to ye text dikhta hai
                        placeholder="Shared room code"
                    // tag ka end: <input> ke props yahan khatam
                    />
                    {/* <span> element: UI ka ek hissa, class "tool-live-pill" */}
                    <span className="tool-live-pill">
                        {/* ternary: socketReady ke hisaab se alag UI dikhta hai */}
                        {socketReady
                            // ternary: shart sach ho to ye value / UI
                            ? "● CONNECTED"
                            // ternary: shart galat ho to ye value / UI
                            : "○ CONNECTING"}
                    {/* </span>: ye element yahan band hota hai */}
                    </span>
                {/* </div>: ye element yahan band hota hai */}
                </div>
                {/* <div> element: UI ka ek hissa, class "group-chat-log" */}
                <div className="group-chat-log">
                    {/* .map: list ke har item ke liye ye UI banta hai */}
                    {groupMessages.map(
                        // argument: (m, i) => ( <article key={i} > <b> { ...
                        (m, i) => (
                            // <article> element: UI ka ek hissa
                            <article
                                // key: list ke har item ki alag pehchaan
                                key={i}
                            // tag ka end: <article> ke props yahan khatam
                            >
                                {/* <b> element: UI ka ek hissa */}
                                <b>
                                    {/* JSX me value dikhate hain: m.name */}
                                    {
                                        // m (upar ke call / list ka hissa)
                                        m.name
                                    // JSX ke andar wale JS expression ka end
                                    }
                                {/* </b>: ye element yahan band hota hai */}
                                </b>
                                {/* <p> element: UI ka ek hissa */}
                                <p>
                                    {/* JSX me value dikhate hain: m.text */}
                                    {
                                        // m (upar ke call / list ka hissa)
                                        m.text
                                    // JSX ke andar wale JS expression ka end
                                    }
                                {/* </p>: ye element yahan band hota hai */}
                                </p>
                                {/* <small> element: UI ka ek hissa */}
                                <small>
                                    {/* JSX me value dikhate hain: new Date( m.sentAt, ).toLocaleTimeStr... */}
                                    {new Date(
                                        // m (upar ke call / list ka hissa)
                                        m.sentAt,
                                    // new object banane ke arguments ka end
                                    ).toLocaleTimeString()}
                                {/* </small>: ye element yahan band hota hai */}
                                </small>
                            {/* </article>: ye element yahan band hota hai */}
                            </article>
                        // function ka end
                        ),
                    // call ka end: groupMessages.map(...) ke arguments yahan khatam
                    )}
                {/* </div>: ye element yahan band hota hai */}
                </div>
                {/* <div> element: UI ka ek hissa, class "tool-row" */}
                <div className="tool-row">
                    {/* <input> (self-closing) element: UI ka ek hissa */}
                    <input
                        // value: input ki value (groupDraft)
                        value={
                            // groupDraft (upar ke call / list ka hissa)
                            groupDraft
                        // JSX ke andar wale JS expression ka end
                        }
                        // prop onChange: ye event hone par ye function chalta hai
                        onChange={(e) =>
                            // setGroupDraft (upar ke call / list ka hissa)
                            setGroupDraft(
                                // e (upar ke call / list ka hissa)
                                e.target
                                    // chain: pichle result par .value call karte hain
                                    .value,
                            // call ka end: setGroupDraft(...) ke arguments yahan khatam
                            )
                        // JSX ke andar wale JS expression ka end
                        }
                        // placeholder: input khali ho to ye text dikhta hai
                        placeholder="Send a group message…"
                        // prop onKeyDown: ye event hone par ye function chalta hai
                        onKeyDown={(
                            // parameter: e
                            e,
                        // function ka end
                        ) => {
                            // if: agar e.key === "Enter" && groupDraft.trim() to neeche ka kaam hota hai
                            if (
                                // e (upar ke call / list ka hissa)
                                e.key ===
                                    // value: "Enter"
                                    "Enter" &&
                                // groupDraft (upar ke call / list ka hissa)
                                groupDraft.trim()
                            // if ka end
                            ) {
                                // ye expression chalta hai: socketRef.current?.emit( "group-message", { roo...
                                socketRef.current?.emit(
                                    // argument: "group-message"
                                    "group-message",
                                    // argument: { room, text: groupDraft, name: "Trav...
                                    {
                                        // room = room
                                        room,
                                        // text = groupDraft
                                        text: groupDraft,
                                        // name = "Traveler"
                                        name: "Traveler",
                                    // object ka end
                                    },
                                // call ka end: socketRef.current.emit(...) ke arguments yahan khatam
                                );
                                // setGroupDraft: GroupDraft state ki value badalte hain (screen dobara banti hai)
                                setGroupDraft(
                                    // argument: ""
                                    "",
                                // call ka end: setGroupDraft(...) ke arguments yahan khatam
                                );
                            // if block ka end
                            }
                        // function ka end (yahan function band hota hai)
                        }}
                    // tag ka end: <input> ke props yahan khatam
                    />
                    {/* <button> element: UI ka ek hissa, class "primary-btn" */}
                    <button
                        // className: is element par CSS class lagate hain ("primary-btn")
                        className="primary-btn"
                        // prop onClick: ye event hone par ye function chalta hai
                        onClick={() => {
                            // if: agar groupDraft.trim() to neeche ka kaam hota hai
                            if (
                                // groupDraft (upar ke call / list ka hissa)
                                groupDraft.trim()
                            // if ka end
                            ) {
                                // ye expression chalta hai: socketRef.current?.emit( "group-message", { roo...
                                socketRef.current?.emit(
                                    // argument: "group-message"
                                    "group-message",
                                    // argument: { room, text: groupDraft, name: "Trav...
                                    {
                                        // room = room
                                        room,
                                        // text = groupDraft
                                        text: groupDraft,
                                        // name = "Traveler"
                                        name: "Traveler",
                                    // object ka end
                                    },
                                // call ka end: socketRef.current.emit(...) ke arguments yahan khatam
                                );
                                // setGroupDraft: GroupDraft state ki value badalte hain (screen dobara banti hai)
                                setGroupDraft(
                                    // argument: ""
                                    "",
                                // call ka end: setGroupDraft(...) ke arguments yahan khatam
                                );
                            // if block ka end
                            }
                        // function ka end (yahan function band hota hai)
                        }}
                    // tag ka end: <button> ke props yahan khatam
                    >
                        Send
                    {/* </button>: ye element yahan band hota hai */}
                    </button>
                {/* </div>: ye element yahan band hota hai */}
                </div>
                {/* <small> element: UI ka ek hissa */}
                <small>
                    Anyone who knows the
                    room code can join.
                    Add authentication
                    and private-room
                    permissions before
                    public launch.
                {/* </small>: ye element yahan band hota hai */}
                </small>
            {/* </>: ye element yahan band hota hai */}
            </>
        // ye bracket upar ke block / call ko band karta hai
        );
    // else if (tool === "notifications")
    else if (tool === "notifications")
        // body me nayi value rakhte hain
        body = (
            // <> fragment: bina extra tag ke bachchon ko group karta hai
            <>
                {/* <button> element: UI ka ek hissa, class "primary-btn" */}
                <button
                    // className: is element par CSS class lagate hain ("primary-btn")
                    className="primary-btn"
                    // prop onClick: ye event hone par ye function chalta hai
                    onClick={async () => {
                        // if: agar !( "Notification" in window ) to neeche ka kaam hota hai
                        if (
                            // !(
                            !(
                                // value: "Notification"
                                "Notification" in
                                // window (upar ke call / list ka hissa)
                                window
                            // ye bracket upar ke block / call ko band karta hai
                            )
                        // if ka end
                        ) {
                            // setError: Error state ki value badalte hain (screen dobara banti hai)
                            setError(
                                // argument: "Browser notifications are not suppor...
                                "Browser notifications are not supported.",
                            // call ka end: setError(...) ke arguments yahan khatam
                            );
                            // return: function yahin rok dete hain
                            return;
                        // if block ka end
                        }
                        // async/await: jawab aane tak ruk kar permission me rakhte hain
                        const permission =
                            // await Notification.requestPermission() ki value yahan se aati hai
                            await Notification.requestPermission();
                        // if: agar permission === "granted" to neeche ka kaam hota hai
                        if (
                            // permission (upar ke call / list ka hissa)
                            permission ===
                            // value: "granted"
                            "granted"
                        // if ka end
                        )
                            // ye expression chalta hai: new Notification( "RK World", { body: "Travel r...
                            new Notification(
                                // argument: "RK World"
                                "RK World",
                                // argument: { body: "Travel reminders are enabled...
                                {
                                    // body = "Travel reminders are enabled on this...
                                    body: "Travel reminders are enabled on this device.",
                                // object ka end
                                },
                            // new object banane ke arguments ka end
                            );
                        // else
                        else
                            // setError: Error state ki value badalte hain (screen dobara banti hai)
                            setError(
                                // argument: "Notification permission was not gran...
                                "Notification permission was not granted.",
                            // call ka end: setError(...) ke arguments yahan khatam
                            );
                    // function ka end (yahan function band hota hai)
                    }}
                // tag ka end: <button> ke props yahan khatam
                >
                    Enable browser
                    notifications
                {/* </button>: ye element yahan band hota hai */}
                </button>
                {/* <textarea> (self-closing) element: UI ka ek hissa */}
                <textarea
                    // value: input ki value (text)
                    value={text}
                    // prop onChange: ye event hone par ye function chalta hai
                    onChange={(e) =>
                        // setText (upar ke call / list ka hissa)
                        setText(
                            // e (upar ke call / list ka hissa)
                            e.target
                                // chain: pichle result par .value call karte hain
                                .value,
                        // call ka end: setText(...) ke arguments yahan khatam
                        )
                    // JSX ke andar wale JS expression ka end
                    }
                    // placeholder: input khali ho to ye text dikhta hai
                    placeholder="Add a travel reminder…"
                // tag ka end: <textarea> ke props yahan khatam
                />
                {/* <button> element: UI ka ek hissa, class "secondary-btn" */}
                <button
                    // className: is element par CSS class lagate hain ("secondary-btn")
                    className="secondary-btn"
                    // prop onClick: ye event hone par ye function chalta hai
                    onClick={() => {
                        // if: agar text.trim() to neeche ka kaam hota hai
                        if (text.trim())
                            // setItems: Items state ki value badalte hain (screen dobara banti hai)
                            setItems([
                                // spread (...): purane data ko yahan phailate hain
                                ...items,
                                // list ka item: { id: Date.now(), text: text.trim(), }
                                {
                                    // id = Date.now()
                                    id: Date.now(),
                                    // text = text.trim()
                                    text: text.trim(),
                                // object ka end
                                },
                            // list (array) ka end
                            ]);
                        // setText: Text state ki value badalte hain (screen dobara banti hai)
                        setText("");
                    // function ka end (yahan function band hota hai)
                    }}
                // tag ka end: <button> ke props yahan khatam
                >
                    Add reminder
                {/* </button>: ye element yahan band hota hai */}
                </button>
                {/* <div> element: UI ka ek hissa, class "tool-list" */}
                <div className="tool-list">
                    {/* .map: list ke har item ke liye ye UI banta hai */}
                    {items.map((i) => (
                        // <article> element: UI ka ek hissa
                        <article
                            // key: list ke har item ki alag pehchaan
                            key={i.id}
                        // tag ka end: <article> ke props yahan khatam
                        >
                            {/* JSX me value dikhate hain: i.text */}
                            {i.text}
                        {/* </article>: ye element yahan band hota hai */}
                        </article>
                    // function ka end
                    ))}
                {/* </div>: ye element yahan band hota hai */}
                </div>
            {/* </>: ye element yahan band hota hai */}
            </>
        // ye bracket upar ke block / call ko band karta hai
        );
    // else if (
    else if (
        // ["journal", "offline"].includes(
        ["journal", "offline"].includes(
            // argument: tool
            tool,
        // call ka end: .includes(...) ke arguments yahan khatam
        )
    // if ka end
    )
        // body me nayi value rakhte hain
        body = (
            // <> fragment: bina extra tag ke bachchon ko group karta hai
            <>
                {/* <textarea> (self-closing) element: UI ka ek hissa */}
                <textarea
                    // value: input ki value (text)
                    value={text}
                    // prop onChange: ye event hone par ye function chalta hai
                    onChange={(e) =>
                        // setText (upar ke call / list ka hissa)
                        setText(
                            // e (upar ke call / list ka hissa)
                            e.target
                                // chain: pichle result par .value call karte hain
                                .value,
                        // call ka end: setText(...) ke arguments yahan khatam
                        )
                    // JSX ke andar wale JS expression ka end
                    }
                    // placeholder: input khali ho to ye text dikhta hai
                    placeholder="Add a memory, group note, reminder or offline trip note…"
                // tag ka end: <textarea> ke props yahan khatam
                />
                {/* <div> element: UI ka ek hissa, class "tool-row" */}
                <div className="tool-row">
                    {/* <button> element: UI ka ek hissa, class "primary-btn" */}
                    <button
                        // className: is element par CSS class lagate hain ("primary-btn")
                        className="primary-btn"
                        // prop onClick: ye event hone par ye function chalta hai
                        onClick={() => {
                            // if: agar text.trim() to neeche ka kaam hota hai
                            if (
                                // text (upar ke call / list ka hissa)
                                text.trim()
                            // if ka end
                            )
                                // setItems: Items state ki value badalte hain (screen dobara banti hai)
                                setItems(
                                    // argument: [ ...items, { id: Date.now(), text: t...
                                    [
                                        // spread (...): purane data ko yahan phailate hain
                                        ...items,
                                        // list ka item: { id: Date.now(), text: text.trim(), }
                                        {
                                            // id = Date.now()
                                            id: Date.now(),
                                            // text = text.trim()
                                            text: text.trim(),
                                        // object ka end
                                        },
                                    // list (array) ka end
                                    ],
                                // call ka end: setItems(...) ke arguments yahan khatam
                                );
                            // setText: Text state ki value badalte hain (screen dobara banti hai)
                            setText("");
                        // function ka end (yahan function band hota hai)
                        }}
                    // tag ka end: <button> ke props yahan khatam
                    >
                        Add note
                    {/* </button>: ye element yahan band hota hai */}
                    </button>
                    {/* <button> element: UI ka ek hissa, class "secondary-btn" */}
                    <button
                        // className: is element par CSS class lagate hain ("secondary-btn")
                        className="secondary-btn"
                        // prop onClick: ye event hone par ye function chalta hai
                        onClick={save}
                    // tag ka end: <button> ke props yahan khatam
                    >
                        Save
                    {/* </button>: ye element yahan band hota hai */}
                    </button>
                    {/* <button> element: UI ka ek hissa, class "secondary-btn" */}
                    <button
                        // className: is element par CSS class lagate hain ("secondary-btn")
                        className="secondary-btn"
                        // prop onClick: ye event hone par ye function chalta hai
                        onClick={load}
                    // tag ka end: <button> ke props yahan khatam
                    >
                        Load
                    {/* </button>: ye element yahan band hota hai */}
                    </button>
                {/* </div>: ye element yahan band hota hai */}
                </div>
                {/* <div> element: UI ka ek hissa, class "tool-list" */}
                <div className="tool-list">
                    {/* .map: list ke har item ke liye ye UI banta hai */}
                    {items.map((i) => (
                        // <article> element: UI ka ek hissa
                        <article
                            // key: list ke har item ki alag pehchaan
                            key={i.id}
                        // tag ka end: <article> ke props yahan khatam
                        >
                            {/* <div> element: UI ka ek hissa */}
                            <div>
                                {/* JSX me value dikhate hain: i.text */}
                                {i.text}
                            {/* </div>: ye element yahan band hota hai */}
                            </div>
                            {/* <button> element: UI ka ek hissa, class "icon-btn" */}
                            <button
                                // className: is element par CSS class lagate hain ("icon-btn")
                                className="icon-btn"
                                // prop onClick: ye event hone par ye function chalta hai
                                onClick={() =>
                                    // setItems (upar ke call / list ka hissa)
                                    setItems(
                                        // items (upar ke call / list ka hissa)
                                        items.filter(
                                            // argument: ( x, ) => x.id !== i.id
                                            (
                                                // parameter: x
                                                x,
                                            // function ka end
                                            ) =>
                                                // x (upar ke call / list ka hissa)
                                                x.id !==
                                                // i (upar ke call / list ka hissa)
                                                i.id,
                                        // call ka end: items.filter(...) ke arguments yahan khatam
                                        ),
                                    // call ka end: setItems(...) ke arguments yahan khatam
                                    )
                                // JSX ke andar wale JS expression ka end
                                }
                            // tag ka end: <button> ke props yahan khatam
                            >
                                {/* <Trash2> (self-closing) element: UI ka ek hissa */}
                                <Trash2 />
                            {/* </button>: ye element yahan band hota hai */}
                            </button>
                        {/* </article>: ye element yahan band hota hai */}
                        </article>
                    // function ka end
                    ))}
                {/* </div>: ye element yahan band hota hai */}
                </div>
                {/* <small> element: UI ka ek hissa */}
                <small>
                    Browser-local
                    storage.
                    Cross-device sync
                    and real-time group
                    chat need server
                    credentials.
                {/* </small>: ye element yahan band hota hai */}
                </small>
            {/* </>: ye element yahan band hota hai */}
            </>
        // ye bracket upar ke block / call ko band karta hai
        );
    // else if (
    else if (
        // tool (upar ke call / list ka hissa)
        tool === "safety" ||
        // tool (upar ke call / list ka hissa)
        tool === "visa"
    // if ka end
    )
        // body me nayi value rakhte hain
        body = (
            // <> fragment: bina extra tag ke bachchon ko group karta hai
            <>
                {/* <div> element: UI ka ek hissa, class "tool-list" */}
                <div className="tool-list">
                    {/* .map: list ke har item ke liye ye UI banta hai */}
                    {(tool === "safety"
                        // ternary: shart sach ho to ye value / UI
                        ? [
                              // list ka item: "Save embassy and local emergency con...
                              "Save embassy and local emergency contacts",
                              // list ka item: "Share itinerary with a trusted contact"
                              "Share itinerary with a trusted contact",
                              // list ka item: "Keep digital and printed document co...
                              "Keep digital and printed document copies",
                              // list ka item: "Check official weather and local aut...
                              "Check official weather and local authority advisories",
                              // list ka item: "Use licensed transport and confirm a...
                              "Use licensed transport and confirm accommodation",
                          // list (array) ka end
                          ]
                        // ternary: shart galat ho to ye value / UI
                        : [
                              // list ka item: "Check passport validity and blank pa...
                              "Check passport validity and blank pages",
                              // list ka item: "Verify visa rules on official immigr...
                              "Verify visa rules on official immigration websites",
                              // list ka item: "Check transit visa rules for every c...
                              "Check transit visa rules for every connection",
                              // list ka item: "Prepare accommodation and onward tra...
                              "Prepare accommodation and onward travel evidence if required",
                              // list ka item: "Check insurance, vaccination and cus...
                              "Check insurance, vaccination and customs requirements",
                              // list ka item: "Save secure copies of passport and b...
                              "Save secure copies of passport and bookings",
                          // list (array) ka end
                          ]
                    // call ka end: .map(...) ke arguments yahan khatam
                    ).map((x, i) => (
                        // <label> element: UI ka ek hissa, class "check-row"
                        <label
                            // className: is element par CSS class lagate hain ("check-row")
                            className="check-row"
                            // key: list ke har item ki alag pehchaan
                            key={i}
                        // tag ka end: <label> ke props yahan khatam
                        >
                            {/* <input> (self-closing) element: UI ka ek hissa */}
                            <input type="checkbox" />
                            {/* JSX me value dikhate hain: x */}
                            {x}
                        {/* </label>: ye element yahan band hota hai */}
                        </label>
                    // function ka end
                    ))}
                {/* </div>: ye element yahan band hota hai */}
                </div>
                {/* <div> element: UI ka ek hissa, class "tool-result" */}
                <div className="tool-result">
                    {/* <b> element: UI ka ek hissa */}
                    <b>Important</b>
                    {/* <p> element: UI ka ek hissa */}
                    <p>
                        {/* ternary: tool === "visa" ke hisaab se alag UI dikhta hai */}
                        {tool === "visa"
                            // ternary: shart sach ho to ye value / UI
                            ? "Visa requirements depend on passport nationality, destination, purpose and dates. Verify with the destination's official embassy or immigration portal."
                            // ternary: shart galat ho to ye value / UI
                            : "Emergency numbers and safety conditions vary by location. Verify local official sources before travel."}
                    {/* </p>: ye element yahan band hota hai */}
                    </p>
                    {/* <a> element: UI ka ek hissa */}
                    <a
                        // href: link ka address ("https://www.mea.gov.in/")
                        href="https://www.mea.gov.in/"
                        // props target = "_blank" dete hain
                        target="_blank"
                        // props rel = "noreferrer" dete hain
                        rel="noreferrer"
                    // tag ka end: <a> ke props yahan khatam
                    >
                        India Ministry
                        of External
                        Affairs ↗
                    {/* </a>: ye element yahan band hota hai */}
                    </a>
                {/* </div>: ye element yahan band hota hai */}
                </div>
            {/* </>: ye element yahan band hota hai */}
            </>
        // ye bracket upar ke block / call ko band karta hai
        );
    // else if (tool === "pricing")
    else if (tool === "pricing")
        // body me nayi value rakhte hain
        body = (
            // <> fragment: bina extra tag ke bachchon ko group karta hai
            <>
                {/* <div> element: UI ka ek hissa, class "tool-grid" */}
                <div className="tool-grid">
                    {/* <article> element: UI ka ek hissa, class "tool-result" */}
                    <article className="tool-result">
                        {/* <b> element: UI ka ek hissa */}
                        <b>
                            Premium
                            Monthly
                        {/* </b>: ye element yahan band hota hai */}
                        </b>
                        {/* <h2> element: UI ka ek hissa */}
                        <h2>₹199</h2>
                        {/* <p> element: UI ka ek hissa */}
                        <p>
                            30-day
                            access
                        {/* </p>: ye element yahan band hota hai */}
                        </p>
                        {/* <button> element: UI ka ek hissa, class "primary-btn" */}
                        <button
                            // className: is element par CSS class lagate hain ("primary-btn")
                            className="primary-btn"
                            // prop onClick: ye event hone par ye function chalta hai
                            onClick={() =>
                                // pay (upar ke call / list ka hissa)
                                pay(
                                    // argument: "monthly"
                                    "monthly",
                                // call ka end: pay(...) ke arguments yahan khatam
                                )
                            // JSX ke andar wale JS expression ka end
                            }
                        // tag ka end: <button> ke props yahan khatam
                        >
                            Subscribe
                            monthly
                        {/* </button>: ye element yahan band hota hai */}
                        </button>
                    {/* </article>: ye element yahan band hota hai */}
                    </article>
                    {/* <article> element: UI ka ek hissa, class "tool-result" */}
                    <article className="tool-result">
                        {/* <b> element: UI ka ek hissa */}
                        <b>
                            Premium
                            Yearly
                        {/* </b>: ye element yahan band hota hai */}
                        </b>
                        {/* <h2> element: UI ka ek hissa */}
                        <h2>₹1,999</h2>
                        {/* <p> element: UI ka ek hissa */}
                        <p>
                            365-day
                            access
                        {/* </p>: ye element yahan band hota hai */}
                        </p>
                        {/* <button> element: UI ka ek hissa, class "primary-btn" */}
                        <button
                            // className: is element par CSS class lagate hain ("primary-btn")
                            className="primary-btn"
                            // prop onClick: ye event hone par ye function chalta hai
                            onClick={() =>
                                // pay (upar ke call / list ka hissa)
                                pay(
                                    // argument: "yearly"
                                    "yearly",
                                // call ka end: pay(...) ke arguments yahan khatam
                                )
                            // JSX ke andar wale JS expression ka end
                            }
                        // tag ka end: <button> ke props yahan khatam
                        >
                            Subscribe
                            yearly
                        {/* </button>: ye element yahan band hota hai */}
                        </button>
                    {/* </article>: ye element yahan band hota hai */}
                    </article>
                {/* </div>: ye element yahan band hota hai */}
                </div>
                {/* <small> element: UI ka ek hissa */}
                <small>
                    Secure checkout
                    requires Razorpay
                    keys in backend/.env
                    and a signed-in
                    account.
                {/* </small>: ye element yahan band hota hai */}
                </small>
            {/* </>: ye element yahan band hota hai */}
            </>
        // ye bracket upar ke block / call ko band karta hai
        );
    // else if (tool === "maps")
    else if (tool === "maps")
        // body me nayi value rakhte hain
        body = (
            // <> fragment: bina extra tag ke bachchon ko group karta hai
            <>
                {/* <div> element: UI ka ek hissa, class "tool-row" */}
                <div className="tool-row">
                    {/* <input> (self-closing) element: UI ka ek hissa */}
                    <input
                        // value: input ki value (city)
                        value={city}
                        // prop onChange: ye event hone par ye function chalta hai
                        onChange={(e) =>
                            // setCity (upar ke call / list ka hissa)
                            setCity(
                                // e (upar ke call / list ka hissa)
                                e.target
                                    // chain: pichle result par .value call karte hain
                                    .value,
                            // call ka end: setCity(...) ke arguments yahan khatam
                            )
                        // JSX ke andar wale JS expression ka end
                        }
                        // placeholder: input khali ho to ye text dikhta hai
                        placeholder="Destination"
                    // tag ka end: <input> ke props yahan khatam
                    />
                    {/* <button> element: UI ka ek hissa, class "primary-btn" */}
                    <button
                        // className: is element par CSS class lagate hain ("primary-btn")
                        className="primary-btn"
                        // prop onClick: ye event hone par ye function chalta hai
                        onClick={() =>
                            // window (upar ke call / list ka hissa)
                            window.open(
                                // value: "https://www.openstreetmap.org/search...
                                "https://www.openstreetmap.org/search?query=" +
                                    // encodeURIComponent (upar ke call / list ka hissa)
                                    encodeURIComponent(
                                        // argument: city
                                        city,
                                    // call ka end: encodeURIComponent(...) ke arguments yahan khatam
                                    ),
                                // argument: "_blank"
                                "_blank",
                                // argument: "noopener,noreferrer"
                                "noopener,noreferrer",
                            // call ka end: window.open(...) ke arguments yahan khatam
                            )
                        // JSX ke andar wale JS expression ka end
                        }
                    // tag ka end: <button> ke props yahan khatam
                    >
                        Open map
                    {/* </button>: ye element yahan band hota hai */}
                    </button>
                {/* </div>: ye element yahan band hota hai */}
                </div>
                {/* <NavLink> element: UI ka ek hissa */}
                <NavLink href="/maps">
                    Interactive map
                    workspace ↗
                {/* </NavLink>: ye element yahan band hota hai */}
                </NavLink>
            {/* </>: ye element yahan band hota hai */}
            </>
        // ye bracket upar ke block / call ko band karta hai
        );
    // else
    else
        // body me nayi value rakhte hain
        body = (
            // <div> element: UI ka ek hissa, class "tool-result"
            <div className="tool-result">
                {/* <NavLink> element: UI ka ek hissa */}
                <NavLink href="/planner">
                    Open AI trip planner
                    ↗
                {/* </NavLink>: ye element yahan band hota hai */}
                </NavLink>
            {/* </div>: ye element yahan band hota hai */}
            </div>
        // ye bracket upar ke block / call ko band karta hai
        );
    // return: screen par ye UI (JSX) dikhate hain
    return (
        // <section> element: UI ka ek hissa, class "tool-workspace"
        <section className="tool-workspace">
            {/* <div> element: UI ka ek hissa, class "tool-heading" */}
            <div className="tool-heading">
                {/* <div> element: UI ka ek hissa */}
                <div>
                    {/* <span> element: UI ka ek hissa, class "eyebrow" */}
                    <span className="eyebrow">
                        INTERACTIVE
                        WORKSPACE
                    {/* </span>: ye element yahan band hota hai */}
                    </span>
                    {/* <h2> element: UI ka ek hissa */}
                    <h2>
                        {/* JSX me value dikhate hain: tool .replaceAll( "-", " ", ) .toUppe... */}
                        {tool
                            // chain: pichle result par .replaceAll call karte hain
                            .replaceAll(
                                // argument: "-"
                                "-",
                                // argument: " "
                                " ",
                            // call ka end: tool.replaceAll(...) ke arguments yahan khatam
                            )
                            // chain: pichle result par .toUpperCase call karte hain
                            .toUpperCase()}{" "}
                        TOOLKIT
                    {/* </h2>: ye element yahan band hota hai */}
                    </h2>
                    {/* <p> element: UI ka ek hissa */}
                    <p>
                        Use the controls
                        below to get
                        started.
                    {/* </p>: ye element yahan band hota hai */}
                    </p>
                {/* </div>: ye element yahan band hota hai */}
                </div>
                {/* <span> element: UI ka ek hissa, class "tool-live-pill" */}
                <span className="tool-live-pill">
                    ● READY
                {/* </span>: ye element yahan band hota hai */}
                </span>
            {/* </div>: ye element yahan band hota hai */}
            </div>
            {/* JSX me value dikhate hain: body */}
            {body}
            {/* agar error sach ho to hi aage ka UI dikhta hai */}
            {error && (
                // <p> element: UI ka ek hissa, class "inline-status"
                <p className="inline-status">
                    {/* JSX me value dikhate hain: error */}
                    {error}
                {/* </p>: ye element yahan band hota hai */}
                </p>
            // ye bracket upar ke block / call ko band karta hai
            )}
        {/* </section>: ye element yahan band hota hai */}
        </section>
    // return ke UI / value ka end
    );
// function ka end (yahan function band hota hai)
}
