"use client";
// File: frontend/components/BookingCheckout.js
// Kaam: React component BookingCheckout: screen ka ek hissa dikhata hai.
// Kahan call hoti hai: frontend/components/FeaturePage.js, frontend/components/MyBookings.js
// Export: export default BookingCheckout; named exports: downloadTicket.

// import: useEffect, useState ko package "react" se laate hain
import {
    // useEffect (upar ke call / list ka hissa)
    useEffect,
    // useState (upar ke call / list ka hissa)
    useState,
// ye bracket upar ke block / call ko band karta hai
} from "react";
// import: Link ko package "next/link" se laate hain
import Link from "next/link";
// import: side effect ko project ki file "./booking.css" se laate hain
import "./booking.css";
// Seat chunna aur coupon code.
import CheckoutExtras from "./extras/CheckoutExtras";

// API naam ka variable banate hain: process.env.NEXT_PUBLIC_API_URL || "http://loca...
const API =
    // process (upar ke call / list ka hissa)
    process.env.NEXT_PUBLIC_API_URL ||
    // value: "http://localhost:5000"
    "http://localhost:5000";

// Kahan call hota hai: send: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// Function send(path, body, method): async/await use karta hai, isliye jawab aane tak ruk jata hai
async function send(
    // parameter: path
    path,
    // parameter: body
    body,
    // parameter: method
    method,
// function ka end
) {
    // options naam ka object (key: value ka data) banate hain
    const options = {
        // method = method || "POST"
        method: method || "POST",
        // credentials = "include"
        credentials: "include",
        // headers: andar ka object shuru
        headers: {
            // Content-Type = "application/json"
            "Content-Type":
                // value: "application/json"
                "application/json",
        // object ka end
        },
    // object ka end
    };
    // if: agar body to neeche ka kaam hota hai
    if (body) {
        // options.body me nayi value rakhte hain
        options.body =
            // JSON (upar ke call / list ka hissa)
            JSON.stringify(body);
    // if block ka end
    }
    // fetch: server (API) ko request bhejte hain (async/await: jawab aane tak ruk kar response me rakhte hain)
    const response = await fetch(
        // API (upar ke call / list ka hissa)
        API + path,
        // argument: options
        options,
    // call ka end: fetch(...) ke arguments yahan khatam
    );
    // data naam ka object (key: value ka data) banate hain
    let data = {};
    // try: yahan error aa sakta hai, isliye try me chalate hain
    try {
        // json: data ko JSON ki tarah bhejte / padhte hain. async/await: jawab aane tak ruk kar data me rakhte hain
        data = await response.json();
    // catch: try me error aaye to yahan aata hai
    } catch (error) {
        // data me nayi value rakhte hain
        data = {};
    // catch block ka end
    }
    // return: { ok: response.ok, status: response.status, dat... wapas bhejte hain
    return {
        // ok = response.ok
        ok: response.ok,
        // status = response.status
        status: response.status,
        // data = data
        data: data,
    // object ka end
    };
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: loadRazorpay: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// Function loadRazorpay(): ye kaam karta hai
function loadRazorpay() {
    // return: new Promise( (resolve, reject) => { if (window.... wapas bhejte hain
    return new Promise(
        // argument: (resolve, reject) => { if (window.Raz...
        (resolve, reject) => {
            // if: agar window.Razorpay to neeche ka kaam hota hai
            if (window.Razorpay) {
                // resolve ko call karte hain
                resolve();
                // return: function yahin rok dete hain
                return;
            // if block ka end
            }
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
            script.onload = resolve;
            // script.onerror me nayi value rakhte hain
            script.onerror = () =>
                // reject (upar ke call / list ka hissa)
                reject(
                    // argument: new Error( "Razorpay ka script load n...
                    new Error(
                        // argument: "Razorpay ka script load nahi hua. In...
                        "Razorpay ka script load nahi hua. Internet check karo.",
                    // new object banane ke arguments ka end
                    ),
                // call ka end: reject(...) ke arguments yahan khatam
                );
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
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: rupees: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// Function rupees(value): ye kaam karta hai
function rupees(value) {
    // return: "Rs. " + Number( value || 0, ).toLocaleString("... wapas bhejte hain
    return (
        // value: "Rs. "
        "Rs. " +
        // Number (upar ke call / list ka hissa)
        Number(
            // value (upar ke call / list ka hissa)
            value || 0,
        // call ka end: Number(...) ke arguments yahan khatam
        ).toLocaleString("en-IN")
    // return ke UI / value ka end
    );
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: downloadTicket: dusri files me call hota hai -> frontend/components/MyBookings.js; export hota hai aur frontend/components/FeaturePage.js, frontend/components/MyBookings.js me import / require hota hai
// export: ye dusri files me import ho sakta hai
export async function downloadTicket(
    // parameter: id
    id,
    // parameter: ticketNo
    ticketNo,
// function ka end
) {
    // fetch: server (API) ko request bhejte hain (async/await: jawab aane tak ruk kar response me rakhte hain)
    const response = await fetch(
        // API (upar ke call / list ka hissa)
        API +
            // value: "/api/bookings/"
            "/api/bookings/" +
            // id (upar ke call / list ka hissa)
            id +
            // value: "/ticket.pdf"
            "/ticket.pdf",
        // argument: { credentials: "include" }
        { credentials: "include" },
    // call ka end: fetch(...) ke arguments yahan khatam
    );
    // if: agar !response.ok to neeche ka kaam hota hai
    if (!response.ok) {
        // throw: error uthate hain, jo catch me pakda jata hai
        throw new Error(
            // argument: "Ticket download nahi ho paya."
            "Ticket download nahi ho paya.",
        // new object banane ke arguments ka end
        );
    // if block ka end
    }
    // async/await: jawab aane tak ruk kar blob me rakhte hain
    const blob = await response.blob();
    // url naam ka variable banate hain: URL.createObjectURL(blob)
    const url =
        // URL (upar ke call / list ka hissa)
        URL.createObjectURL(blob);
    // link naam ka variable banate hain: document.createElement("a")
    const link =
        // document (upar ke call / list ka hissa)
        document.createElement("a");
    // link.href me nayi value rakhte hain
    link.href = url;
    // link.download me nayi value rakhte hain
    link.download =
        // value: "RK-World-Ticket-"
        "RK-World-Ticket-" +
        // (ticketNo || id) +
        (ticketNo || id) +
        // value: ".pdf"
        ".pdf";
    // link.click ko call karte hain
    link.click();
    // URL.revokeObjectURL ko call karte hain
    URL.revokeObjectURL(url);
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: BookingCheckout: dusri files me call hota hai -> frontend/components/FeaturePage.js, frontend/components/MyBookings.js; export hota hai aur frontend/components/FeaturePage.js, frontend/components/MyBookings.js me import / require hota hai
// export default: dusri files isse import kar sakti hain
export default function BookingCheckout({
    // form ko object se nikal kar variable banate hain
    form,
    // kind ko object se nikal kar variable banate hain
    kind,
    // flightDocs ko object se nikal kar variable banate hain
    flightDocs,
    // onClose ko object se nikal kar variable banate hain
    onClose,
// object ka end
}) {
    // count naam ka variable banate hain: kind === "hotel" ? Number(form.guests) || 1 : k...
    const count =
        // kind (upar ke call / list ka hissa)
        kind === "hotel"
            // ternary: shart sach ho to ye value / UI
            ? Number(form.guests) || 1
            // ternary: shart galat ho to ye value / UI
            : kind === "rental"
              // ternary: shart sach ho to ye value / UI
              ? 1
              // ternary: shart galat ho to ye value / UI
              : Number(
                    // form (upar ke call / list ka hissa)
                    form.travellers,
                // call ka end: Number(...) ke arguments yahan khatam
                ) || 1;
    // Seat picks aur coupon code (CheckoutExtras isse use karta hai).
    const [picks, setPicks] = useState([]);
    const [coupon, setCoupon] = useState("");
    // useState: step, setStep (state value aur use badalne wala function)
    const [step, setStep] =
        // useState (upar ke call / list ka hissa)
        useState("people");
    // useState: people, setPeople (state value aur use badalne wala function)
    const [people, setPeople] =
        // useState (upar ke call / list ka hissa)
        useState(() => {
            // list naam ki list (array) banate hain
            const list = [];
            // loop: baar baar chalta hai
            for (
                // i naam ka variable banate hain: 0
                let i = 0;
                // i (upar ke call / list ka hissa)
                i < Math.min(count, 9);
                // i (upar ke call / list ka hissa)
                i++
            // function ka end (yahan function band hota hai)
            ) {
                // list.push ko call karte hain
                list.push({
                    // name = i === 0 ? form.name || "" : ""
                    name:
                        // i (upar ke call / list ka hissa)
                        i === 0
                            // ternary: shart sach ho to ye value / UI
                            ? form.name ||
                              // value: ""
                              ""
                            // ternary: shart galat ho to ye value / UI
                            : "",
                    // age = ""
                    age: "",
                    // gender = ""
                    gender: "",
                // object ka end
                });
            // loop ka end
            }
            // return: list wapas bhejte hain
            return list;
        // function ka end (yahan function band hota hai)
        });
    // useState: booking, setBooking (state value aur use badalne wala function)
    const [booking, setBooking] =
        // useState (upar ke call / list ka hissa)
        useState(null);
    // useState: mode, setMode (state value aur use badalne wala function)
    const [mode, setMode] =
        // useState (upar ke call / list ka hissa)
        useState("");
    // useState: otp, setOtp (state value aur use badalne wala function)
    const [otp, setOtp] = useState("");
    // useState: busy, setBusy (state value aur use badalne wala function)
    const [busy, setBusy] =
        // useState (upar ke call / list ka hissa)
        useState(false);
    // useState: error, setError (state value aur use badalne wala function)
    const [error, setError] =
        // useState (upar ke call / list ka hissa)
        useState("");
    // useState: notice, setNotice (state value aur use badalne wala function)
    const [notice, setNotice] =
        // useState (upar ke call / list ka hissa)
        useState("");
    // useState: wait, setWait (state value aur use badalne wala function)
    const [wait, setWait] = useState(0);
    // useState: emailSent, setEmailSent (state value aur use badalne wala function)
    const [emailSent, setEmailSent] =
        // useState (upar ke call / list ka hissa)
        useState(false);

    // useEffect: component dikhne par (ya dependency badalne par) ye code chalta hai
    useEffect(() => {
        // if: agar wait <= 0 to neeche ka kaam hota hai
        if (wait <= 0) {
            // return: undefined wapas bhejte hain
            return undefined;
        // if block ka end
        }
        // timer naam ka variable banate hain: setTimeout( () => setWait(wait - 1), 1000, )
        const timer = setTimeout(
            // argument: () => setWait(wait - 1)
            () => setWait(wait - 1),
            // argument: 1000
            1000,
        // call ka end: setTimeout(...) ke arguments yahan khatam
        );
        // return: () => clearTimeout(timer) wapas bhejte hain
        return () =>
            // clearTimeout (upar ke call / list ka hissa)
            clearTimeout(timer);
    // function ka end (yahan function band hota hai)
    }, [wait]);

    // Function changePerson(index, key, value): ye kaam karta hai
    function changePerson(
        // parameter: index
        index,
        // parameter: key
        key,
        // parameter: value
        value,
    // function ka end
    ) {
        // setPeople: People state ki value badalte hain (screen dobara banti hai)
        setPeople((list) =>
            // list (upar ke call / list ka hissa)
            list.map((p, i) =>
                // i (upar ke call / list ka hissa)
                i === index
                    // ternary: shart sach ho to ye value / UI
                    ? {
                          // spread (...): purane data ko yahan phailate hain
                          ...p,
                          // key = value
                          [key]: value,
                      // object ka end
                      }
                    // ternary: shart galat ho to ye value / UI
                    : p,
            // call ka end: list.map(...) ke arguments yahan khatam
            ),
        // call ka end: setPeople(...) ke arguments yahan khatam
        );
    // function ka end (yahan function band hota hai)
    }

    // Function start(event): async/await use karta hai, isliye jawab aane tak ruk jata hai
    async function start(event) {
        // event.preventDefault ko call karte hain
        event.preventDefault();
        // setError: Error state ki value badalte hain (screen dobara banti hai)
        setError("");
        // setNotice: Notice state ki value badalte hain (screen dobara banti hai)
        setNotice("");
        // if: agar people.some( (p) => !p.name.trim(), ) to neeche ka kaam hota hai
        if (
            // people (upar ke call / list ka hissa)
            people.some(
                // argument: (p) => !p.name.trim()
                (p) => !p.name.trim(),
            // call ka end: people.some(...) ke arguments yahan khatam
            )
        // if ka end
        ) {
            // setError: Error state ki value badalte hain (screen dobara banti hai)
            setError(
                // argument: "Har traveller ka naam bharo."
                "Har traveller ka naam bharo.",
            // call ka end: setError(...) ke arguments yahan khatam
            );
            // return: function yahin rok dete hain
            return;
        // if block ka end
        }
        // setBusy: Busy state ki value badalte hain (screen dobara banti hai)
        setBusy(true);
        // try: yahan error aa sakta hai, isliye try me chalate hain
        try {
            // async/await: jawab aane tak ruk kar result me rakhte hain
            const result = await send(
                // argument: "/api/bookings/start"
                "/api/bookings/start",
                // argument: { ...form, service: kind, travellers:...
                {
                    // spread (...): purane data ko yahan phailate hain
                    ...form,
                    // service = kind
                    service: kind,
                    // travellers = count
                    travellers: count,
                    // Seat picks aur coupon code.
                    seatPicks: picks,
                    couponCode: coupon,
                    // passengers = people
                    passengers: people,
                    // flightScope = kind === "flight" && flightDocs ? fli...
                    flightScope:
                        // kind (upar ke call / list ka hissa)
                        kind ===
                            // value: "flight"
                            "flight" &&
                        // flightDocs (upar ke call / list ka hissa)
                        flightDocs
                            // ternary: shart sach ho to ye value / UI
                            ? flightDocs.scope
                            // ternary: shart galat ho to ye value / UI
                            : undefined,
                    // documents = kind === "flight" && flightDocs ? fli...
                    documents:
                        // kind (upar ke call / list ka hissa)
                        kind ===
                            // value: "flight"
                            "flight" &&
                        // flightDocs (upar ke call / list ka hissa)
                        flightDocs
                            // ternary: shart sach ho to ye value / UI
                            ? flightDocs.documents
                            // ternary: shart galat ho to ye value / UI
                            : [],
                // object ka end
                },
            // call ka end: send(...) ke arguments yahan khatam
            );
            // if: agar result.status === 401 to neeche ka kaam hota hai
            if (result.status === 401) {
                // setError: Error state ki value badalte hain (screen dobara banti hai)
                setError(
                    // argument: "Booking ke liye pehle sign in karo."
                    "Booking ke liye pehle sign in karo.",
                // call ka end: setError(...) ke arguments yahan khatam
                );
                // return: function yahin rok dete hain
                return;
            // if block ka end
            }
            // if: agar !result.ok to neeche ka kaam hota hai
            if (!result.ok) {
                // setError: Error state ki value badalte hain (screen dobara banti hai)
                setError(
                    // result (upar ke call / list ka hissa)
                    result.data
                        // chain: pichle result par .message call karte hain
                        .message ||
                        // value: "Booking shuru nahi ho saki."
                        "Booking shuru nahi ho saki.",
                // call ka end: setError(...) ke arguments yahan khatam
                );
                // return: function yahin rok dete hain
                return;
            // if block ka end
            }
            // setBooking: Booking state ki value badalte hain (screen dobara banti hai)
            setBooking(
                // result (upar ke call / list ka hissa)
                result.data.booking,
            // call ka end: setBooking(...) ke arguments yahan khatam
            );
            // setNotice: Notice state ki value badalte hain (screen dobara banti hai)
            setNotice(
                // result (upar ke call / list ka hissa)
                result.data.message ||
                    // value: ""
                    "",
            // call ka end: setNotice(...) ke arguments yahan khatam
            );
            // setWait: Wait state ki value badalte hain (screen dobara banti hai)
            setWait(30);
            // setStep: Step state ki value badalte hain (screen dobara banti hai)
            setStep("otp");
        // catch: try me error aaye to yahan aata hai
        } catch (err) {
            // setError: Error state ki value badalte hain (screen dobara banti hai)
            setError(
                // argument: "Server se connect nahi ho paya. Back...
                "Server se connect nahi ho paya. Backend chalu hai?",
            // call ka end: setError(...) ke arguments yahan khatam
            );
        // finally: error aaye ya na aaye, ye hamesha chalta hai
        } finally {
            // setBusy: Busy state ki value badalte hain (screen dobara banti hai)
            setBusy(false);
        // finally block ka end
        }
    // function ka end (yahan function band hota hai)
    }

    // Function resend(): async/await use karta hai, isliye jawab aane tak ruk jata hai
    async function resend() {
        // setError: Error state ki value badalte hain (screen dobara banti hai)
        setError("");
        // setBusy: Busy state ki value badalte hain (screen dobara banti hai)
        setBusy(true);
        // try: yahan error aa sakta hai, isliye try me chalate hain
        try {
            // async/await: jawab aane tak ruk kar result me rakhte hain
            const result = await send(
                // value: "/api/bookings/"
                "/api/bookings/" +
                    // booking (upar ke call / list ka hissa)
                    booking.id +
                    // value: "/resend-otp"
                    "/resend-otp",
            // call ka end: send(...) ke arguments yahan khatam
            );
            // if: agar !result.ok to neeche ka kaam hota hai
            if (!result.ok) {
                // setError: Error state ki value badalte hain (screen dobara banti hai)
                setError(
                    // result (upar ke call / list ka hissa)
                    result.data
                        // chain: pichle result par .message call karte hain
                        .message ||
                        // value: "OTP dobara nahi bhej paye."
                        "OTP dobara nahi bhej paye.",
                // call ka end: setError(...) ke arguments yahan khatam
                );
            // else: agar upar ki shart galat ho to ye chalta hai
            } else {
                // setNotice: Notice state ki value badalte hain (screen dobara banti hai)
                setNotice(
                    // result (upar ke call / list ka hissa)
                    result.data
                        // chain: pichle result par .message call karte hain
                        .message ||
                        // value: "Naya OTP bhej diya."
                        "Naya OTP bhej diya.",
                // call ka end: setNotice(...) ke arguments yahan khatam
                );
                // setWait: Wait state ki value badalte hain (screen dobara banti hai)
                setWait(30);
            // if block ka end
            }
        // catch: try me error aaye to yahan aata hai
        } catch (err) {
            // setError: Error state ki value badalte hain (screen dobara banti hai)
            setError(
                // argument: "Server se connect nahi ho paya."
                "Server se connect nahi ho paya.",
            // call ka end: setError(...) ke arguments yahan khatam
            );
        // finally: error aaye ya na aaye, ye hamesha chalta hai
        } finally {
            // setBusy: Busy state ki value badalte hain (screen dobara banti hai)
            setBusy(false);
        // finally block ka end
        }
    // function ka end (yahan function band hota hai)
    }

    // Function afterVerify(data): async/await use karta hai, isliye jawab aane tak ruk jata hai
    async function afterVerify(data) {
        // if: agar data.mode === "demo" to neeche ka kaam hota hai
        if (data.mode === "demo") {
            // setMode: Mode state ki value badalte hain (screen dobara banti hai)
            setMode("demo");
            // setStep: Step state ki value badalte hain (screen dobara banti hai)
            setStep("pay");
            // return: function yahin rok dete hain
            return;
        // if block ka end
        }
        // setMode: Mode state ki value badalte hain (screen dobara banti hai)
        setMode("razorpay");
        // setStep: Step state ki value badalte hain (screen dobara banti hai)
        setStep("pay");
        // async/await: loadRazorpay ka kaam khatam hone tak ruk jate hain
        await loadRazorpay();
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
                // currency = data.order.currency
                currency:
                    // data (upar ke call / list ka hissa)
                    data.order.currency,
                // name = "RK World"
                name: "RK World",
                // description = data.name
                description: data.name,
                // order_id = data.order.id
                order_id: data.order.id,
                // remember_customer = false: Razorpay ka "card save karo" aur mobile OTP step band
                remember_customer: false,
                // prefill: andar ka object shuru
                prefill: {
                    // name = people[0] .name
                    name: people[0]
                        // chain: pichle result par .name call karte hain
                        .name,
                    // email = form.email || ""
                    email:
                        // form (upar ke call / list ka hissa)
                        form.email ||
                        // value: ""
                        "",
                    // contact = form.phone || ""
                    contact:
                        // form (upar ke call / list ka hissa)
                        form.phone ||
                        // value: ""
                        "",
                // object ka end
                },
                // theme: andar ka object shuru
                theme: {
                    // color = "#17301f"
                    color: "#17301f",
                // object ka end
                },
                // handler: function (method)
                handler: async (
                    // parameter: payment
                    payment,
                // function ka end
                ) => {
                    // setBusy: Busy state ki value badalte hain (screen dobara banti hai)
                    setBusy(true);
                    // setError: Error state ki value badalte hain (screen dobara banti hai)
                    setError("");
                    // try: yahan error aa sakta hai, isliye try me chalate hain
                    try {
                        // async/await: jawab aane tak ruk kar done me rakhte hain
                        const done =
                            // await send( "/api/bookings/" + bookin... ki value yahan se aati hai
                            await send(
                                // value: "/api/bookings/"
                                "/api/bookings/" +
                                    // booking (upar ke call / list ka hissa)
                                    booking.id +
                                    // value: "/verify-payment"
                                    "/verify-payment",
                                // argument: payment
                                payment,
                            // call ka end: send(...) ke arguments yahan khatam
                            );
                        // if: agar !done.ok to neeche ka kaam hota hai
                        if (!done.ok) {
                            // setError: Error state ki value badalte hain (screen dobara banti hai)
                            setError(
                                // done (upar ke call / list ka hissa)
                                done
                                    // chain: pichle result par .data call karte hain
                                    .data
                                    // chain: pichle result par .message call karte hain
                                    .message ||
                                    // value: "Payment verify nahi hui."
                                    "Payment verify nahi hui.",
                            // call ka end: setError(...) ke arguments yahan khatam
                            );
                            // return: function yahin rok dete hain
                            return;
                        // if block ka end
                        }
                        // setBooking: Booking state ki value badalte hain (screen dobara banti hai)
                        setBooking(
                            // done (upar ke call / list ka hissa)
                            done.data
                                // chain: pichle result par .booking call karte hain
                                .booking,
                        // call ka end: setBooking(...) ke arguments yahan khatam
                        );
                        // setEmailSent: EmailSent state ki value badalte hain (screen dobara banti hai)
                        setEmailSent(
                            // Boolean (upar ke call / list ka hissa)
                            Boolean(
                                // done (upar ke call / list ka hissa)
                                done
                                    // chain: pichle result par .data call karte hain
                                    .data
                                    // chain: pichle result par .emailSent call karte hain
                                    .emailSent,
                            // call ka end: Boolean(...) ke arguments yahan khatam
                            ),
                        // call ka end: setEmailSent(...) ke arguments yahan khatam
                        );
                        // setStep: Step state ki value badalte hain (screen dobara banti hai)
                        setStep("done");
                    // catch: try me error aaye to yahan aata hai
                    } catch (err) {
                        // setError: Error state ki value badalte hain (screen dobara banti hai)
                        setError(
                            // argument: "Payment ho gayi par verify nahi ho p...
                            "Payment ho gayi par verify nahi ho paya. Support se baat karo.",
                        // call ka end: setError(...) ke arguments yahan khatam
                        );
                    // finally: error aaye ya na aaye, ye hamesha chalta hai
                    } finally {
                        // setBusy: Busy state ki value badalte hain (screen dobara banti hai)
                        setBusy(false);
                    // finally block ka end
                    }
                // function ka end (yahan function band hota hai)
                },
                // modal: andar ka object shuru
                modal: {
                    // ondismiss: function (method)
                    ondismiss: () => {
                        // setError: Error state ki value badalte hain (screen dobara banti hai)
                        setError(
                            // argument: "Payment poori nahi hui. Neeche Payme...
                            "Payment poori nahi hui. Neeche Payment dobara karo se phir try kar sakte ho.",
                        // call ka end: setError(...) ke arguments yahan khatam
                        );
                    // function ka end (yahan function band hota hai)
                    },
                // object ka end
                },
            // object ka end
            });
        // checkout.on ko call karte hain
        checkout.on(
            // argument: "payment.failed"
            "payment.failed",
            // argument: (failure) => { setError( (failure.err...
            (failure) => {
                // setError: Error state ki value badalte hain (screen dobara banti hai)
                setError(
                    // argument: (failure.error && failure.error .desc...
                    (failure.error &&
                        // failure (upar ke call / list ka hissa)
                        failure.error
                            // chain: pichle result par .description call karte hain
                            .description) ||
                        // value: "Payment fail ho gayi."
                        "Payment fail ho gayi.",
                // call ka end: setError(...) ke arguments yahan khatam
                );
            // function ka end (yahan function band hota hai)
            },
        // call ka end: checkout.on(...) ke arguments yahan khatam
        );
        // checkout.open ko call karte hain
        checkout.open();
    // function ka end (yahan function band hota hai)
    }

    // Function confirmOtp(event): async/await use karta hai, isliye jawab aane tak ruk jata hai
    async function confirmOtp(event) {
        // if: agar event to neeche ka kaam hota hai
        if (event) {
            // event.preventDefault ko call karte hain
            event.preventDefault();
        // if block ka end
        }
        // setError: Error state ki value badalte hain (screen dobara banti hai)
        setError("");
        // if: agar step === "otp" && !/^\d{6}$/.test(otp.trim()) to neeche ka kaam hota hai
        if (
            // step (upar ke call / list ka hissa)
            step === "otp" &&
            // !/^\d{6}$/.test(otp.trim())
            !/^\d{6}$/.test(otp.trim())
        // if ka end
        ) {
            // setError: Error state ki value badalte hain (screen dobara banti hai)
            setError(
                // argument: "6 digit ka OTP daalo."
                "6 digit ka OTP daalo.",
            // call ka end: setError(...) ke arguments yahan khatam
            );
            // return: function yahin rok dete hain
            return;
        // if block ka end
        }
        // setBusy: Busy state ki value badalte hain (screen dobara banti hai)
        setBusy(true);
        // try: yahan error aa sakta hai, isliye try me chalate hain
        try {
            // async/await: jawab aane tak ruk kar result me rakhte hain
            const result = await send(
                // value: "/api/bookings/"
                "/api/bookings/" +
                    // booking (upar ke call / list ka hissa)
                    booking.id +
                    // value: "/verify-otp"
                    "/verify-otp",
                // argument: { otp: otp.trim() }
                { otp: otp.trim() },
            // call ka end: send(...) ke arguments yahan khatam
            );
            // if: agar !result.ok to neeche ka kaam hota hai
            if (!result.ok) {
                // setError: Error state ki value badalte hain (screen dobara banti hai)
                setError(
                    // result (upar ke call / list ka hissa)
                    result.data
                        // chain: pichle result par .message call karte hain
                        .message ||
                        // value: "OTP check nahi ho paya."
                        "OTP check nahi ho paya.",
                // call ka end: setError(...) ke arguments yahan khatam
                );
                // return: function yahin rok dete hain
                return;
            // if block ka end
            }
            // async/await: afterVerify ka kaam khatam hone tak ruk jate hain
            await afterVerify(
                // result (upar ke call / list ka hissa)
                result.data,
            // call ka end: afterVerify(...) ke arguments yahan khatam
            );
        // catch: try me error aaye to yahan aata hai
        } catch (err) {
            // setError: Error state ki value badalte hain (screen dobara banti hai)
            setError(
                // err (upar ke call / list ka hissa)
                err.message ||
                    // value: "Payment shuru nahi ho paya."
                    "Payment shuru nahi ho paya.",
            // call ka end: setError(...) ke arguments yahan khatam
            );
        // finally: error aaye ya na aaye, ye hamesha chalta hai
        } finally {
            // setBusy: Busy state ki value badalte hain (screen dobara banti hai)
            setBusy(false);
        // finally block ka end
        }
    // function ka end (yahan function band hota hai)
    }

    // Function demoPay(): async/await use karta hai, isliye jawab aane tak ruk jata hai
    async function demoPay() {
        // setError: Error state ki value badalte hain (screen dobara banti hai)
        setError("");
        // setBusy: Busy state ki value badalte hain (screen dobara banti hai)
        setBusy(true);
        // try: yahan error aa sakta hai, isliye try me chalate hain
        try {
            // async/await: jawab aane tak ruk kar result me rakhte hain
            const result = await send(
                // value: "/api/bookings/"
                "/api/bookings/" +
                    // booking (upar ke call / list ka hissa)
                    booking.id +
                    // value: "/demo-pay"
                    "/demo-pay",
            // call ka end: send(...) ke arguments yahan khatam
            );
            // if: agar !result.ok to neeche ka kaam hota hai
            if (!result.ok) {
                // setError: Error state ki value badalte hain (screen dobara banti hai)
                setError(
                    // result (upar ke call / list ka hissa)
                    result.data
                        // chain: pichle result par .message call karte hain
                        .message ||
                        // value: "Demo payment nahi ho payi."
                        "Demo payment nahi ho payi.",
                // call ka end: setError(...) ke arguments yahan khatam
                );
                // return: function yahin rok dete hain
                return;
            // if block ka end
            }
            // setBooking: Booking state ki value badalte hain (screen dobara banti hai)
            setBooking(
                // result (upar ke call / list ka hissa)
                result.data.booking,
            // call ka end: setBooking(...) ke arguments yahan khatam
            );
            // setEmailSent: EmailSent state ki value badalte hain (screen dobara banti hai)
            setEmailSent(
                // Boolean (upar ke call / list ka hissa)
                Boolean(
                    // result (upar ke call / list ka hissa)
                    result.data
                        // chain: pichle result par .emailSent call karte hain
                        .emailSent,
                // call ka end: Boolean(...) ke arguments yahan khatam
                ),
            // call ka end: setEmailSent(...) ke arguments yahan khatam
            );
            // setStep: Step state ki value badalte hain (screen dobara banti hai)
            setStep("done");
        // catch: try me error aaye to yahan aata hai
        } catch (err) {
            // setError: Error state ki value badalte hain (screen dobara banti hai)
            setError(
                // argument: "Server se connect nahi ho paya."
                "Server se connect nahi ho paya.",
            // call ka end: setError(...) ke arguments yahan khatam
            );
        // finally: error aaye ya na aaye, ye hamesha chalta hai
        } finally {
            // setBusy: Busy state ki value badalte hain (screen dobara banti hai)
            setBusy(false);
        // finally block ka end
        }
    // function ka end (yahan function band hota hai)
    }

    // Function ticket(): async/await use karta hai, isliye jawab aane tak ruk jata hai
    async function ticket() {
        // try: yahan error aa sakta hai, isliye try me chalate hain
        try {
            // async/await: downloadTicket ka kaam khatam hone tak ruk jate hain
            await downloadTicket(
                // booking (upar ke call / list ka hissa)
                booking.id,
                // booking (upar ke call / list ka hissa)
                booking.ticketNo,
            // call ka end: downloadTicket(...) ke arguments yahan khatam
            );
        // catch: try me error aaye to yahan aata hai
        } catch (err) {
            // setError: Error state ki value badalte hain (screen dobara banti hai)
            setError(err.message);
        // catch block ka end
        }
    // function ka end (yahan function band hota hai)
    }

    // title naam ka variable banate hain: { people: "Traveller details", otp: "Confirm wi...
    const title = {
        // people = "Traveller details"
        people: "Traveller details",
        // otp = "Confirm with OTP"
        otp: "Confirm with OTP",
        // pay = "Payment"
        pay: "Payment",
        // done = "Booking confirmed"
        done: "Booking confirmed",
    // object ka end
    }[step];

    // return: screen par ye UI (JSX) dikhate hain
    return (
        // <div> element: UI ka ek hissa, class "bk-back"
        <div
            // className: is element par CSS class lagate hain ("bk-back")
            className="bk-back"
            // props data-lenis-prevent = true dete hain
            data-lenis-prevent
            // prop onMouseDown: ye event hone par ye function chalta hai
            onMouseDown={(e) =>
                // e (upar ke call / list ka hissa)
                e.target ===
                    // e (upar ke call / list ka hissa)
                    e.currentTarget &&
                // step (upar ke call / list ka hissa)
                step !== "pay" &&
                // onClose (upar ke call / list ka hissa)
                onClose()
            // JSX ke andar wale JS expression ka end
            }
        // tag ka end: <div> ke props yahan khatam
        >
            {/* <div> element: UI ka ek hissa, class "bk-modal" */}
            <div
                // className: is element par CSS class lagate hain ("bk-modal")
                className="bk-modal"
                // props role = "dialog" dete hain
                role="dialog"
                // props aria-modal = "true" dete hain
                aria-modal="true"
                // props data-lenis-prevent = true dete hain
                data-lenis-prevent
            // tag ka end: <div> ke props yahan khatam
            >
                {/* <button> element: UI ka ek hissa, class "bk-close" */}
                <button
                    // className: is element par CSS class lagate hain ("bk-close")
                    className="bk-close"
                    // type: element ka type ("button")
                    type="button"
                    // prop onClick: ye event hone par ye function chalta hai
                    onClick={onClose}
                    // props aria-label = "Close" dete hain
                    aria-label="Close"
                // tag ka end: <button> ke props yahan khatam
                >
                    x
                {/* </button>: ye element yahan band hota hai */}
                </button>
                {/* <div> element: UI ka ek hissa, class "bk-eyebrow" */}
                <div className="bk-eyebrow">
                    SECURE CHECKOUT
                {/* </div>: ye element yahan band hota hai */}
                </div>
                {/* <h2> element: UI ka ek hissa, class "bk-title" */}
                <h2 className="bk-title">
                    {/* JSX me value dikhate hain: title */}
                    {title}
                {/* </h2>: ye element yahan band hota hai */}
                </h2>
                {/* <div> element: UI ka ek hissa, class "bk-steps" */}
                <div className="bk-steps">
                    {/* .map: list ke har item ke liye ye UI banta hai */}
                    {[
                        // list ka item: "people"
                        "people",
                        // list ka item: "otp"
                        "otp",
                        // list ka item: "pay"
                        "pay",
                        // list ka item: "done"
                        "done",
                    // list (array) ka end
                    ].map((s, i) => (
                        // <span> element: UI ka ek hissa
                        <span
                            // key: list ke har item ki alag pehchaan
                            key={s}
                            // className: is element par CSS class lagate hain ("bk-dot" + (s === step ? " on" :...)
                            className={
                                // value: "bk-dot"
                                "bk-dot" +
                                // (s ===
                                (s ===
                                // step (upar ke call / list ka hissa)
                                step
                                    // ternary: shart sach ho to ye value / UI
                                    ? " on"
                                    // ternary: shart galat ho to ye value / UI
                                    : "")
                            // JSX ke andar wale JS expression ka end
                            }
                        // tag ka end: <span> ke props yahan khatam
                        >
                            {/* JSX me value dikhate hain: i + 1 */}
                            {i + 1}
                        {/* </span>: ye element yahan band hota hai */}
                        </span>
                    // function ka end
                    ))}
                {/* </div>: ye element yahan band hota hai */}
                </div>

                {/* agar step === "people" sach ho to hi aage ka UI dikhta hai */}
                {step === "people" && (
                    // <form> element: UI ka ek hissa
                    <form
                        // prop onSubmit: ye event hone par ye function chalta hai
                        onSubmit={start}
                    // tag ka end: <form> ke props yahan khatam
                    >
                        {/* <p> element: UI ka ek hissa, class "bk-muted" */}
                        <p className="bk-muted">
                            {/* ternary: kind === "hotel" ke hisaab se alag UI dikhta hai */}
                            {kind ===
                            // value: "hotel"
                            "hotel"
                                // ternary: shart sach ho to ye value / UI
                                ? "Guest"
                                // ternary: shart galat ho to ye value / UI
                                : "Traveller"}{" "}
                            ke naam
                            ticket par
                            aayenge.
                            Naam ID ke
                            jaisa likho.
                        {/* </p>: ye element yahan band hota hai */}
                        </p>
                        {/* .map: list ke har item ke liye ye UI banta hai */}
                        {people.map(
                            // argument: (p, i) => ( <div className="bk-row" k...
                            (p, i) => (
                                // <div> element: UI ka ek hissa, class "bk-row"
                                <div
                                    // className: is element par CSS class lagate hain ("bk-row")
                                    className="bk-row"
                                    // key: list ke har item ki alag pehchaan
                                    key={
                                        // i (upar ke call / list ka hissa)
                                        i
                                    // JSX ke andar wale JS expression ka end
                                    }
                                // tag ka end: <div> ke props yahan khatam
                                >
                                    {/* <input> (self-closing) element: UI ka ek hissa */}
                                    <input
                                        // placeholder: input khali ho to ye text dikhta hai
                                        placeholder={
                                            // value: "Full name "
                                            "Full name " +
                                            // (i +
                                            (i +
                                                // value: 1
                                                1)
                                        // JSX ke andar wale JS expression ka end
                                        }
                                        // value: input ki value (p.name)
                                        value={
                                            // p (upar ke call / list ka hissa)
                                            p.name
                                        // JSX ke andar wale JS expression ka end
                                        }
                                        // prop onChange: ye event hone par ye function chalta hai
                                        onChange={(
                                            // parameter: e
                                            e,
                                        // function ka end
                                        ) =>
                                            // changePerson (upar ke call / list ka hissa)
                                            changePerson(
                                                // argument: i
                                                i,
                                                // argument: "name"
                                                "name",
                                                // e (upar ke call / list ka hissa)
                                                e
                                                    // chain: pichle result par .target call karte hain
                                                    .target
                                                    // chain: pichle result par .value call karte hain
                                                    .value,
                                            // call ka end: changePerson(...) ke arguments yahan khatam
                                            )
                                        // JSX ke andar wale JS expression ka end
                                        }
                                    // tag ka end: <input> ke props yahan khatam
                                    />
                                    {/* <input> (self-closing) element: UI ka ek hissa */}
                                    <input
                                        // placeholder: input khali ho to ye text dikhta hai
                                        placeholder="Age"
                                        // props inputMode = "numeric" dete hain
                                        inputMode="numeric"
                                        // props maxLength = 3 dete hain
                                        maxLength={
                                            // value: 3
                                            3
                                        // JSX ke andar wale JS expression ka end
                                        }
                                        // value: input ki value (p.age)
                                        value={
                                            // p (upar ke call / list ka hissa)
                                            p.age
                                        // JSX ke andar wale JS expression ka end
                                        }
                                        // prop onChange: ye event hone par ye function chalta hai
                                        onChange={(
                                            // parameter: e
                                            e,
                                        // function ka end
                                        ) =>
                                            // changePerson (upar ke call / list ka hissa)
                                            changePerson(
                                                // argument: i
                                                i,
                                                // argument: "age"
                                                "age",
                                                // e (upar ke call / list ka hissa)
                                                e.target.value.replace(
                                                    // hisaab / jodne ka agla hissa
                                                    /\D/g,
                                                    // argument: ""
                                                    "",
                                                // call ka end: e.target.value.replace(...) ke arguments yahan khatam
                                                ),
                                            // call ka end: changePerson(...) ke arguments yahan khatam
                                            )
                                        // JSX ke andar wale JS expression ka end
                                        }
                                    // tag ka end: <input> ke props yahan khatam
                                    />
                                    {/* <select> element: UI ka ek hissa */}
                                    <select
                                        // value: input ki value (p.gender)
                                        value={
                                            // p (upar ke call / list ka hissa)
                                            p.gender
                                        // JSX ke andar wale JS expression ka end
                                        }
                                        // prop onChange: ye event hone par ye function chalta hai
                                        onChange={(
                                            // parameter: e
                                            e,
                                        // function ka end
                                        ) =>
                                            // changePerson (upar ke call / list ka hissa)
                                            changePerson(
                                                // argument: i
                                                i,
                                                // argument: "gender"
                                                "gender",
                                                // e (upar ke call / list ka hissa)
                                                e
                                                    // chain: pichle result par .target call karte hain
                                                    .target
                                                    // chain: pichle result par .value call karte hain
                                                    .value,
                                            // call ka end: changePerson(...) ke arguments yahan khatam
                                            )
                                        // JSX ke andar wale JS expression ka end
                                        }
                                    // tag ka end: <select> ke props yahan khatam
                                    >
                                        {/* <option> element: UI ka ek hissa */}
                                        <option value="">
                                            Gender
                                        {/* </option>: ye element yahan band hota hai */}
                                        </option>
                                        {/* <option> element: UI ka ek hissa */}
                                        <option>
                                            Male
                                        {/* </option>: ye element yahan band hota hai */}
                                        </option>
                                        {/* <option> element: UI ka ek hissa */}
                                        <option>
                                            Female
                                        {/* </option>: ye element yahan band hota hai */}
                                        </option>
                                        {/* <option> element: UI ka ek hissa */}
                                        <option>
                                            Other
                                        {/* </option>: ye element yahan band hota hai */}
                                        </option>
                                    {/* </select>: ye element yahan band hota hai */}
                                    </select>
                                {/* </div>: ye element yahan band hota hai */}
                                </div>
                            // function ka end
                            ),
                        // call ka end: people.map(...) ke arguments yahan khatam
                        )}
                        {/* Seat chunne ka naksha aur coupon code */}
                        <CheckoutExtras
                            kind={kind}
                            form={form}
                            count={count}
                            picks={picks}
                            setPicks={setPicks}
                            coupon={coupon}
                            setCoupon={setCoupon}
                        />
                        {/* agar error sach ho to hi aage ka UI dikhta hai */}
                        {error && (
                            // <div> element: UI ka ek hissa, class "bk-error"
                            <div className="bk-error">
                                {/* JSX me value dikhate hain: error */}
                                {error}
                            {/* </div>: ye element yahan band hota hai */}
                            </div>
                        // ye bracket upar ke block / call ko band karta hai
                        )}
                        {/* agar error.includes( "sign in", ) sach ho to hi aage ka UI dikhta hai */}
                        {error.includes(
                            // argument: "sign in"
                            "sign in",
                        // call ka end: error.includes(...) ke arguments yahan khatam
                        ) && (
                            // <Link> element: UI ka ek hissa, class "bk-link"
                            <Link
                                // className: is element par CSS class lagate hain ("bk-link")
                                className="bk-link"
                                // href: link ka address ("/login")
                                href="/login"
                            // tag ka end: <Link> ke props yahan khatam
                            >
                                Sign in
                                karo
                            {/* </Link>: ye element yahan band hota hai */}
                            </Link>
                        // ye bracket upar ke block / call ko band karta hai
                        )}
                        {/* <button> element: UI ka ek hissa, class "primary-btn bk-main" */}
                        <button
                            // className: is element par CSS class lagate hain ("primary-btn bk-main")
                            className="primary-btn bk-main"
                            // type: element ka type ("submit")
                            type="submit"
                            // disabled: band hone ki shart (busy)
                            disabled={
                                // busy (upar ke call / list ka hissa)
                                busy
                            // JSX ke andar wale JS expression ka end
                            }
                        // tag ka end: <button> ke props yahan khatam
                        >
                            {/* ternary: busy ke hisaab se alag UI dikhta hai */}
                            {busy
                                // ternary: shart sach ho to ye value / UI
                                ? "Please wait..."
                                // ternary: shart galat ho to ye value / UI
                                : "Fare dekho aur OTP bhejo"}
                        {/* </button>: ye element yahan band hota hai */}
                        </button>
                    {/* </form>: ye element yahan band hota hai */}
                    </form>
                // ye bracket upar ke block / call ko band karta hai
                )}

                {/* agar step === "otp" && booking sach ho to hi aage ka UI dikhta hai */}
                {step === "otp" &&
                    // booking (upar ke call / list ka hissa)
                    booking && (
                        // <form> element: UI ka ek hissa
                        <form
                            // prop onSubmit: ye event hone par ye function chalta hai
                            onSubmit={
                                // confirmOtp (upar ke call / list ka hissa)
                                confirmOtp
                            // JSX ke andar wale JS expression ka end
                            }
                        // tag ka end: <form> ke props yahan khatam
                        >
                            {/* <div> element: UI ka ek hissa, class "bk-fare" */}
                            <div className="bk-fare">
                                {/* <div> element: UI ka ek hissa, class "bk-route" */}
                                <div className="bk-route">
                                    {/* JSX me value dikhate hain: booking.route */}
                                    {
                                        // booking (upar ke call / list ka hissa)
                                        booking.route
                                    // JSX ke andar wale JS expression ka end
                                    }
                                {/* </div>: ye element yahan band hota hai */}
                                </div>
                                {/* .map: list ke har item ke liye ye UI banta hai */}
                                {(booking.fareLines || []).map(
                                    // argument: ( line, i, ) => ( <div className="bk-...
                                    (
                                        // parameter: line
                                        line,
                                        // parameter: i
                                        i,
                                    // function ka end
                                    ) => (
                                        // <div> element: UI ka ek hissa, class "bk-line"
                                        <div
                                            // className: is element par CSS class lagate hain ("bk-line")
                                            className="bk-line"
                                            // key: list ke har item ki alag pehchaan
                                            key={
                                                // i (upar ke call / list ka hissa)
                                                i
                                            // JSX ke andar wale JS expression ka end
                                            }
                                        // tag ka end: <div> ke props yahan khatam
                                        >
                                            {/* <span> element: UI ka ek hissa */}
                                            <span>
                                                {/* JSX me value dikhate hain: line.label */}
                                                {
                                                    // line (upar ke call / list ka hissa)
                                                    line.label
                                                // JSX ke andar wale JS expression ka end
                                                }
                                            {/* </span>: ye element yahan band hota hai */}
                                            </span>
                                            {/* <span> element: UI ka ek hissa */}
                                            <span>
                                                {/* JSX me value dikhate hain: rupees( line.amount, ) */}
                                                {rupees(
                                                    // line (upar ke call / list ka hissa)
                                                    line.amount,
                                                // call ka end: rupees(...) ke arguments yahan khatam
                                                )}
                                            {/* </span>: ye element yahan band hota hai */}
                                            </span>
                                        {/* </div>: ye element yahan band hota hai */}
                                        </div>
                                    // function ka end
                                    ),
                                // call ka end: (booking.fareLines || []).map(...) ke arguments yahan khatam
                                )}
                                {/* <div> element: UI ka ek hissa, class "bk-line bk-total" */}
                                <div className="bk-line bk-total">
                                    {/* <span> element: UI ka ek hissa */}
                                    <span>
                                        Total
                                        to
                                        pay
                                    {/* </span>: ye element yahan band hota hai */}
                                    </span>
                                    {/* <span> element: UI ka ek hissa */}
                                    <span>
                                        {/* JSX me value dikhate hain: rupees( booking.total, ) */}
                                        {rupees(
                                            // booking (upar ke call / list ka hissa)
                                            booking.total,
                                        // call ka end: rupees(...) ke arguments yahan khatam
                                        )}
                                    {/* </span>: ye element yahan band hota hai */}
                                    </span>
                                {/* </div>: ye element yahan band hota hai */}
                                </div>
                            {/* </div>: ye element yahan band hota hai */}
                            </div>
                            {/* <p> element: UI ka ek hissa, class "bk-muted" */}
                            <p className="bk-muted">
                                Kya aap
                                ye
                                payment
                                karna
                                chahte
                                ho?
                                Confirm
                                karne ke
                                liye
                                aapke
                                email
                                par
                                bheja
                                gaya 6
                                digit
                                OTP
                                daalo.
                            {/* </p>: ye element yahan band hota hai */}
                            </p>
                            {/* agar notice sach ho to hi aage ka UI dikhta hai */}
                            {notice && (
                                // <div> element: UI ka ek hissa, class "bk-notice"
                                <div className="bk-notice">
                                    {/* JSX me value dikhate hain: notice */}
                                    {
                                        // notice (upar ke call / list ka hissa)
                                        notice
                                    // JSX ke andar wale JS expression ka end
                                    }
                                {/* </div>: ye element yahan band hota hai */}
                                </div>
                            // ye bracket upar ke block / call ko band karta hai
                            )}
                            {/* <input> (self-closing) element: UI ka ek hissa, class "bk-otp" */}
                            <input
                                // className: is element par CSS class lagate hain ("bk-otp")
                                className="bk-otp"
                                // props inputMode = "numeric" dete hain
                                inputMode="numeric"
                                // props maxLength = 6 dete hain
                                maxLength={
                                    // value: 6
                                    6
                                // JSX ke andar wale JS expression ka end
                                }
                                // placeholder: input khali ho to ye text dikhta hai
                                placeholder="------"
                                // props autoFocus = true dete hain
                                autoFocus
                                // value: input ki value (otp)
                                value={
                                    // otp (upar ke call / list ka hissa)
                                    otp
                                // JSX ke andar wale JS expression ka end
                                }
                                // prop onChange: ye event hone par ye function chalta hai
                                onChange={(
                                    // parameter: e
                                    e,
                                // function ka end
                                ) =>
                                    // setOtp (upar ke call / list ka hissa)
                                    setOtp(
                                        // e (upar ke call / list ka hissa)
                                        e.target.value.replace(
                                            // hisaab / jodne ka agla hissa
                                            /\D/g,
                                            // argument: ""
                                            "",
                                        // call ka end: e.target.value.replace(...) ke arguments yahan khatam
                                        ),
                                    // call ka end: setOtp(...) ke arguments yahan khatam
                                    )
                                // JSX ke andar wale JS expression ka end
                                }
                            // tag ka end: <input> ke props yahan khatam
                            />
                            {/* agar error sach ho to hi aage ka UI dikhta hai */}
                            {error && (
                                // <div> element: UI ka ek hissa, class "bk-error"
                                <div className="bk-error">
                                    {/* JSX me value dikhate hain: error */}
                                    {
                                        // error (upar ke call / list ka hissa)
                                        error
                                    // JSX ke andar wale JS expression ka end
                                    }
                                {/* </div>: ye element yahan band hota hai */}
                                </div>
                            // ye bracket upar ke block / call ko band karta hai
                            )}
                            {/* <button> element: UI ka ek hissa, class "primary-btn bk-main" */}
                            <button
                                // className: is element par CSS class lagate hain ("primary-btn bk-main")
                                className="primary-btn bk-main"
                                // type: element ka type ("submit")
                                type="submit"
                                // disabled: band hone ki shart (busy)
                                disabled={
                                    // busy (upar ke call / list ka hissa)
                                    busy
                                // JSX ke andar wale JS expression ka end
                                }
                            // tag ka end: <button> ke props yahan khatam
                            >
                                {/* ternary: busy ke hisaab se alag UI dikhta hai */}
                                {busy
                                    // ternary: shart sach ho to ye value / UI
                                    ? "Please wait..."
                                    // ternary: shart galat ho to ye value / UI
                                    : "Haan, payment confirm karo"}
                            {/* </button>: ye element yahan band hota hai */}
                            </button>
                            {/* <button> element: UI ka ek hissa, class "bk-ghost" */}
                            <button
                                // className: is element par CSS class lagate hain ("bk-ghost")
                                className="bk-ghost"
                                // type: element ka type ("button")
                                type="button"
                                // disabled: band hone ki shart (busy || wait > 0)
                                disabled={
                                    // busy (upar ke call / list ka hissa)
                                    busy ||
                                    // wait (upar ke call / list ka hissa)
                                    wait >
                                        // value: 0
                                        0
                                // JSX ke andar wale JS expression ka end
                                }
                                // prop onClick: ye event hone par ye function chalta hai
                                onClick={
                                    // resend (upar ke call / list ka hissa)
                                    resend
                                // JSX ke andar wale JS expression ka end
                                }
                            // tag ka end: <button> ke props yahan khatam
                            >
                                {/* ternary: wait > 0 ke hisaab se alag UI dikhta hai */}
                                {wait >
                                // value: 0
                                0
                                    // ternary: shart sach ho to ye value / UI
                                    ? "OTP dobara bhejo (" +
                                      // wait (upar ke call / list ka hissa)
                                      wait +
                                      // value: "s)"
                                      "s)"
                                    // ternary: shart galat ho to ye value / UI
                                    : "OTP dobara bhejo"}
                            {/* </button>: ye element yahan band hota hai */}
                            </button>
                        {/* </form>: ye element yahan band hota hai */}
                        </form>
                    // ye bracket upar ke block / call ko band karta hai
                    )}

                {/* agar step === "pay" && booking sach ho to hi aage ka UI dikhta hai */}
                {step === "pay" &&
                    // booking (upar ke call / list ka hissa)
                    booking && (
                        // <div> element: UI ka ek hissa
                        <div>
                            {/* <div> element: UI ka ek hissa, class "bk-fare" */}
                            <div className="bk-fare">
                                {/* <div> element: UI ka ek hissa, class "bk-line bk-total" */}
                                <div className="bk-line bk-total">
                                    {/* <span> element: UI ka ek hissa */}
                                    <span>
                                        Total
                                        to
                                        pay
                                    {/* </span>: ye element yahan band hota hai */}
                                    </span>
                                    {/* <span> element: UI ka ek hissa */}
                                    <span>
                                        {/* JSX me value dikhate hain: rupees( booking.total, ) */}
                                        {rupees(
                                            // booking (upar ke call / list ka hissa)
                                            booking.total,
                                        // call ka end: rupees(...) ke arguments yahan khatam
                                        )}
                                    {/* </span>: ye element yahan band hota hai */}
                                    </span>
                                {/* </div>: ye element yahan band hota hai */}
                                </div>
                            {/* </div>: ye element yahan band hota hai */}
                            </div>
                            {/* ternary: mode === "demo" ke hisaab se alag UI dikhta hai */}
                            {mode ===
                            // value: "demo"
                            "demo" ? (
                                // <p> element: UI ka ek hissa, class "bk-muted"
                                <p className="bk-muted">
                                    Demo
                                    mode:
                                    asli
                                    paisa
                                    nahi
                                    katega.
                                    Payment
                                    ke
                                    baad
                                    ticket
                                    ban
                                    jayega.
                                {/* </p>: ye element yahan band hota hai */}
                                </p>
                            // JSX ke andar wale JS expression ka end
                            ) : (
                                // <p> element: UI ka ek hissa, class "bk-muted"
                                <p className="bk-muted">
                                    OTP
                                    sahi
                                    hai.
                                    Razorpay
                                    ki
                                    payment
                                    window
                                    khul
                                    rahi
                                    hai.
                                {/* </p>: ye element yahan band hota hai */}
                                </p>
                            // ye bracket upar ke block / call ko band karta hai
                            )}
                            {/* agar error sach ho to hi aage ka UI dikhta hai */}
                            {error && (
                                // <div> element: UI ka ek hissa, class "bk-error"
                                <div className="bk-error">
                                    {/* JSX me value dikhate hain: error */}
                                    {
                                        // error (upar ke call / list ka hissa)
                                        error
                                    // JSX ke andar wale JS expression ka end
                                    }
                                {/* </div>: ye element yahan band hota hai */}
                                </div>
                            // ye bracket upar ke block / call ko band karta hai
                            )}
                            {/* ternary: mode === "demo" ke hisaab se alag UI dikhta hai */}
                            {mode ===
                            // value: "demo"
                            "demo" ? (
                                // <button> element: UI ka ek hissa, class "primary-btn bk-main"
                                <button
                                    // className: is element par CSS class lagate hain ("primary-btn bk-main")
                                    className="primary-btn bk-main"
                                    // type: element ka type ("button")
                                    type="button"
                                    // disabled: band hone ki shart (busy)
                                    disabled={
                                        // busy (upar ke call / list ka hissa)
                                        busy
                                    // JSX ke andar wale JS expression ka end
                                    }
                                    // prop onClick: ye event hone par ye function chalta hai
                                    onClick={
                                        // demoPay (upar ke call / list ka hissa)
                                        demoPay
                                    // JSX ke andar wale JS expression ka end
                                    }
                                // tag ka end: <button> ke props yahan khatam
                                >
                                    {/* ternary: busy ke hisaab se alag UI dikhta hai */}
                                    {busy
                                        // ternary: shart sach ho to ye value / UI
                                        ? "Please wait..."
                                        // ternary: shart galat ho to ye value / UI
                                        : "Pay " +
                                          // rupees (upar ke call / list ka hissa)
                                          rupees(
                                              // booking (upar ke call / list ka hissa)
                                              booking.total,
                                          // call ka end: rupees(...) ke arguments yahan khatam
                                          ) +
                                          // value: " (demo)"
                                          " (demo)"}
                                {/* </button>: ye element yahan band hota hai */}
                                </button>
                            // JSX ke andar wale JS expression ka end
                            ) : (
                                // <button> element: UI ka ek hissa, class "primary-btn bk-main"
                                <button
                                    // className: is element par CSS class lagate hain ("primary-btn bk-main")
                                    className="primary-btn bk-main"
                                    // type: element ka type ("button")
                                    type="button"
                                    // disabled: band hone ki shart (busy)
                                    disabled={
                                        // busy (upar ke call / list ka hissa)
                                        busy
                                    // JSX ke andar wale JS expression ka end
                                    }
                                    // prop onClick: ye event hone par ye function chalta hai
                                    onClick={() =>
                                        // confirmOtp (upar ke call / list ka hissa)
                                        confirmOtp(
                                            // argument: null
                                            null,
                                        // call ka end: confirmOtp(...) ke arguments yahan khatam
                                        )
                                    // JSX ke andar wale JS expression ka end
                                    }
                                // tag ka end: <button> ke props yahan khatam
                                >
                                    {/* ternary: busy ke hisaab se alag UI dikhta hai */}
                                    {busy
                                        // ternary: shart sach ho to ye value / UI
                                        ? "Please wait..."
                                        // ternary: shart galat ho to ye value / UI
                                        : "Payment dobara karo"}
                                {/* </button>: ye element yahan band hota hai */}
                                </button>
                            // ye bracket upar ke block / call ko band karta hai
                            )}
                        {/* </div>: ye element yahan band hota hai */}
                        </div>
                    // ye bracket upar ke block / call ko band karta hai
                    )}

                {/* agar step === "done" && booking sach ho to hi aage ka UI dikhta hai */}
                {step === "done" &&
                    // booking (upar ke call / list ka hissa)
                    booking && (
                        // <div> element: UI ka ek hissa
                        <div>
                            {/* <p> element: UI ka ek hissa, class "bk-muted" */}
                            <p className="bk-muted">
                                Badhai
                                ho!
                                Aapki
                                booking
                                confirm
                                ho gayi.{" "}
                                {/* ternary: emailSent ke hisaab se alag UI dikhta hai */}
                                {emailSent
                                    // ternary: shart sach ho to ye value / UI
                                    ? "Ticket aur trip ki saari details email par bhej di gayi hain."
                                    // ternary: shart galat ho to ye value / UI
                                    : "Email abhi nahi ja paya, ticket neeche se download karo."}
                            {/* </p>: ye element yahan band hota hai */}
                            </p>
                            {/* <div> element: UI ka ek hissa, class "bk-fare" */}
                            <div className="bk-fare">
                                {/* <div> element: UI ka ek hissa, class "bk-line" */}
                                <div className="bk-line">
                                    {/* <span> element: UI ka ek hissa */}
                                    <span>
                                        Booking
                                        ID
                                    {/* </span>: ye element yahan band hota hai */}
                                    </span>
                                    {/* <b> element: UI ka ek hissa */}
                                    <b>
                                        {/* JSX me value dikhate hain: booking.ticketNo */}
                                        {
                                            // booking (upar ke call / list ka hissa)
                                            booking.ticketNo
                                        // JSX ke andar wale JS expression ka end
                                        }
                                    {/* </b>: ye element yahan band hota hai */}
                                    </b>
                                {/* </div>: ye element yahan band hota hai */}
                                </div>
                                {/* <div> element: UI ka ek hissa, class "bk-line" */}
                                <div className="bk-line">
                                    {/* <span> element: UI ka ek hissa */}
                                    <span>
                                        PNR
                                    {/* </span>: ye element yahan band hota hai */}
                                    </span>
                                    {/* <b> element: UI ka ek hissa */}
                                    <b>
                                        {/* JSX me value dikhate hain: booking.pnr */}
                                        {
                                            // booking (upar ke call / list ka hissa)
                                            booking.pnr
                                        // JSX ke andar wale JS expression ka end
                                        }
                                    {/* </b>: ye element yahan band hota hai */}
                                    </b>
                                {/* </div>: ye element yahan band hota hai */}
                                </div>
                                {/* <div> element: UI ka ek hissa, class "bk-line" */}
                                <div className="bk-line">
                                    {/* <span> element: UI ka ek hissa */}
                                    <span>
                                        Route
                                    {/* </span>: ye element yahan band hota hai */}
                                    </span>
                                    {/* <b> element: UI ka ek hissa */}
                                    <b>
                                        {/* JSX me value dikhate hain: booking.route */}
                                        {
                                            // booking (upar ke call / list ka hissa)
                                            booking.route
                                        // JSX ke andar wale JS expression ka end
                                        }
                                    {/* </b>: ye element yahan band hota hai */}
                                    </b>
                                {/* </div>: ye element yahan band hota hai */}
                                </div>
                                {/* agar booking .seats .length > 0 sach ho to hi aage ka UI dikhta hai */}
                                {booking
                                    // chain: pichle result par .seats call karte hain
                                    .seats
                                    // chain: pichle result par .length call karte hain
                                    .length >
                                    // value: 0
                                    0 && (
                                    // <div> element: UI ka ek hissa, class "bk-line"
                                    <div className="bk-line">
                                        {/* <span> element: UI ka ek hissa */}
                                        <span>
                                            {/* JSX me value dikhate hain: kindLabel( booking.kind, ) */}
                                            {kindLabel(
                                                // booking (upar ke call / list ka hissa)
                                                booking.kind,
                                            // call ka end: kindLabel(...) ke arguments yahan khatam
                                            )}
                                        {/* </span>: ye element yahan band hota hai */}
                                        </span>
                                        {/* <b> element: UI ka ek hissa */}
                                        <b>
                                            {/* JSX me value dikhate hain: (booking.seats || []).join( ", ", ) */}
                                            {(booking.seats || []).join(
                                                // argument: ", "
                                                ", ",
                                            // call ka end: (booking.seats || []).join(...) ke arguments yahan khatam
                                            )}
                                        {/* </b>: ye element yahan band hota hai */}
                                        </b>
                                    {/* </div>: ye element yahan band hota hai */}
                                    </div>
                                // ye bracket upar ke block / call ko band karta hai
                                )}
                                {/* <div> element: UI ka ek hissa, class "bk-line" */}
                                <div className="bk-line">
                                    {/* <span> element: UI ka ek hissa */}
                                    <span>
                                        Paid
                                    {/* </span>: ye element yahan band hota hai */}
                                    </span>
                                    {/* <b> element: UI ka ek hissa */}
                                    <b>
                                        {/* JSX me value dikhate hain: rupees( booking.total, ) */}
                                        {rupees(
                                            // booking (upar ke call / list ka hissa)
                                            booking.total,
                                        // call ka end: rupees(...) ke arguments yahan khatam
                                        )}
                                    {/* </b>: ye element yahan band hota hai */}
                                    </b>
                                {/* </div>: ye element yahan band hota hai */}
                                </div>
                            {/* </div>: ye element yahan band hota hai */}
                            </div>
                            {/* agar error sach ho to hi aage ka UI dikhta hai */}
                            {error && (
                                // <div> element: UI ka ek hissa, class "bk-error"
                                <div className="bk-error">
                                    {/* JSX me value dikhate hain: error */}
                                    {
                                        // error (upar ke call / list ka hissa)
                                        error
                                    // JSX ke andar wale JS expression ka end
                                    }
                                {/* </div>: ye element yahan band hota hai */}
                                </div>
                            // ye bracket upar ke block / call ko band karta hai
                            )}
                            {/* <button> element: UI ka ek hissa, class "primary-btn bk-main" */}
                            <button
                                // className: is element par CSS class lagate hain ("primary-btn bk-main")
                                className="primary-btn bk-main"
                                // type: element ka type ("button")
                                type="button"
                                // prop onClick: ye event hone par ye function chalta hai
                                onClick={
                                    // ticket (upar ke call / list ka hissa)
                                    ticket
                                // JSX ke andar wale JS expression ka end
                                }
                            // tag ka end: <button> ke props yahan khatam
                            >
                                Download
                                ticket
                                (PDF)
                            {/* </button>: ye element yahan band hota hai */}
                            </button>
                            {/* <Link> element: UI ka ek hissa, class "bk-link" */}
                            <Link
                                // className: is element par CSS class lagate hain ("bk-link")
                                className="bk-link"
                                // href: link ka address ("/booking/my-bookings")
                                href="/booking/my-bookings"
                                // prop onClick: ye event hone par ye function chalta hai
                                onClick={
                                    // onClose (upar ke call / list ka hissa)
                                    onClose
                                // JSX ke andar wale JS expression ka end
                                }
                            // tag ka end: <Link> ke props yahan khatam
                            >
                                Meri
                                bookings
                                dekho
                            {/* </Link>: ye element yahan band hota hai */}
                            </Link>
                        {/* </div>: ye element yahan band hota hai */}
                        </div>
                    // ye bracket upar ke block / call ko band karta hai
                    )}
            {/* </div>: ye element yahan band hota hai */}
            </div>
        {/* </div>: ye element yahan band hota hai */}
        </div>
    // return ke UI / value ka end
    );
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: kindLabel: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// Function kindLabel(kind): ye kaam karta hai
function kindLabel(kind) {
    // if: agar kind === "hotel" to neeche ka kaam hota hai
    if (kind === "hotel") {
        // return: "Room" wapas bhejte hain
        return "Room";
    // if block ka end
    }
    // return: "Seat" wapas bhejte hain
    return "Seat";
// function ka end (yahan function band hota hai)
}
