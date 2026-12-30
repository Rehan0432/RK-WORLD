"use client";
// File: frontend/components/FeaturePage.js
// Kaam: React component FeaturePage: screen ka ek hissa dikhata hai.
// Kahan call hoti hai: frontend/app/about/page.js, frontend/app/activities/page.js, frontend/app/ar/page.js, frontend/app/assistant/page.js, frontend/app/blog/details/page.js, frontend/app/blog/page.js aur 56 files
// Export: export default FeaturePage.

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
// import: motion ko package "framer-motion" se laate hain
import { motion } from "framer-motion";
// import: ArrowUpRight, CheckCircle2, SlidersHorizontal, MapPin, CalendarDays, Users, Plane, ShieldCheck, Upload, Heart, Star, Download, Mail, Phone, AlertTriangle ko package "lucide-react" se laate hain
import {
    // ArrowUpRight (upar ke call / list ka hissa)
    ArrowUpRight,
    // CheckCircle2 (upar ke call / list ka hissa)
    CheckCircle2,
    // SlidersHorizontal (upar ke call / list ka hissa)
    SlidersHorizontal,
    // MapPin (upar ke call / list ka hissa)
    MapPin,
    // CalendarDays (upar ke call / list ka hissa)
    CalendarDays,
    // Users (upar ke call / list ka hissa)
    Users,
    // Plane (upar ke call / list ka hissa)
    Plane,
    // ShieldCheck (upar ke call / list ka hissa)
    ShieldCheck,
    // Upload (upar ke call / list ka hissa)
    Upload,
    // Heart (upar ke call / list ka hissa)
    Heart,
    // Star (upar ke call / list ka hissa)
    Star,
    // Download (upar ke call / list ka hissa)
    Download,
    // Mail (upar ke call / list ka hissa)
    Mail,
    // Phone (upar ke call / list ka hissa)
    Phone,
    // AlertTriangle (upar ke call / list ka hissa)
    AlertTriangle,
// ye bracket upar ke block / call ko band karta hai
} from "lucide-react";
// import: featureData ko project ki file "../data/features" se laate hain
import { featureData } from "../data/features";
// import: ChatInterface ko project ki file "./ChatInterface" se laate hain
import ChatInterface from "./ChatInterface";
// import: PlannerForm ko project ki file "./PlannerForm" se laate hain
import PlannerForm from "./PlannerForm";
// import: dynamic ko package "next/dynamic" se laate hain
import dynamic from "next/dynamic";
// MapExperience naam ka variable banate hain: dynamic( () => import("./MapExperience"), { ssr...
const MapExperience = dynamic(
    // argument: () => import("./MapExperience")
    () => import("./MapExperience"),
    // argument: { ssr: false, loading: () => ( <div c...
    {
        // ssr = false
        ssr: false,
        // loading: function (method)
        loading: () => (
            // <div> element: UI ka ek hissa, class "map-loading"
            <div className="map-loading">
                Preparing your
                interactive map…
            {/* </div>: ye element yahan band hota hai */}
            </div>
        // function ka end
        ),
    // object ka end
    },
// call ka end: dynamic(...) ke arguments yahan khatam
);
// import: ToolWorkspace ko project ki file "./ToolWorkspace" se laate hain
import ToolWorkspace from "./ToolWorkspace";
// import: PhoneField ko project ki file "./PhoneField" se laate hain
import PhoneField from "./PhoneField";
// import: RouteMap ko project ki file "./RouteMap" se laate hain
import RouteMap from "./RouteMap";
// import: AmbientScene ko project ki file "./motion/AmbientScene" se laate hain
import AmbientScene from "./motion/AmbientScene";
// import: ExpressiveText ko project ki file "./motion/ExpressiveText" se laate hain
import ExpressiveText from "./motion/ExpressiveText";

// import: DocumentsPanel ko project ki file "./DocumentsPanel" se laate hain
import DocumentsPanel from "./DocumentsPanel";
// import: FlightDocuments ko project ki file "./FlightDocuments" se laate hain
import FlightDocuments from "./FlightDocuments";
// import: ScrollVideo ko project ki file "./ScrollVideo" se laate hain
import ScrollVideo from "./ScrollVideo";
// import: scrollVideos ko project ki file "../data/scrollVideos" se laate hain
import { scrollVideos } from "../data/scrollVideos";
// import: useMedia ko project ki file "../context/MediaContext" se laate hain
import { useMedia } from "../context/MediaContext";
// import: useAuth ko project ki file "../context/AuthContext" se laate hain
import { useAuth } from "../context/AuthContext";
// import: BookingCheckout ko project ki file "./BookingCheckout" se laate hain (OTP + payment + ticket wala pop-up)
import BookingCheckout from "./BookingCheckout";

// Kahan call hota hai: shrinkImage: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// Photo ko chhota (256px) karta hai taaki save ho sake
function shrinkImage(dataUrl) {
    // return: new Promise((resolve) => { const image = new Im... wapas bhejte hain
    return new Promise((resolve) => {
        // image ke liye naya Image object banate hain
        const image = new Image();

        // image.onload me nayi value rakhte hain
        image.onload = () => {
            // size naam ka variable banate hain: 256
            const size = 256;
            // scale naam ka variable banate hain: Math.min( 1, size / Math.max( image.width, imag...
            const scale = Math.min(
                // argument: 1
                1,
                // size (upar ke call / list ka hissa)
                size /
                    // Math (upar ke call / list ka hissa)
                    Math.max(
                        // image (upar ke call / list ka hissa)
                        image.width,
                        // image (upar ke call / list ka hissa)
                        image.height,
                    // call ka end: Math.max(...) ke arguments yahan khatam
                    ),
            // call ka end: Math.min(...) ke arguments yahan khatam
            );
            // canvas naam ka variable banate hain: document.createElement( "canvas", )
            const canvas =
                // document (upar ke call / list ka hissa)
                document.createElement(
                    // argument: "canvas"
                    "canvas",
                // call ka end: document.createElement(...) ke arguments yahan khatam
                );
            // canvas.width me nayi value rakhte hain
            canvas.width = Math.round(
                // image (upar ke call / list ka hissa)
                image.width * scale,
            // call ka end: Math.round(...) ke arguments yahan khatam
            );
            // canvas.height me nayi value rakhte hain
            canvas.height = Math.round(
                // image (upar ke call / list ka hissa)
                image.height * scale,
            // call ka end: Math.round(...) ke arguments yahan khatam
            );
            // canvas.getContext().drawImage ko call karte hain
            canvas
                // chain: pichle result par .getContext call karte hain
                .getContext("2d")
                // chain: pichle result par .drawImage call karte hain
                .drawImage(
                    // argument: image
                    image,
                    // argument: 0
                    0,
                    // argument: 0
                    0,
                    // canvas (upar ke call / list ka hissa)
                    canvas.width,
                    // canvas (upar ke call / list ka hissa)
                    canvas.height,
                // call ka end: canvas.getContext().drawImage(...) ke arguments yahan khatam
                );
            // resolve ko call karte hain
            resolve(
                // canvas (upar ke call / list ka hissa)
                canvas.toDataURL(
                    // argument: "image/jpeg"
                    "image/jpeg",
                    // argument: 0.8
                    0.8,
                // call ka end: canvas.toDataURL(...) ke arguments yahan khatam
                ),
            // call ka end: resolve(...) ke arguments yahan khatam
            );
        // function ka end (yahan function band hota hai)
        };

        // image.onerror me nayi value rakhte hain
        image.onerror = () =>
            // resolve (upar ke call / list ka hissa)
            resolve("");
        // image.src me nayi value rakhte hain
        image.src = dataUrl;
    // function ka end (yahan function band hota hai)
    });
// function ka end (yahan function band hota hai)
}
// Kahan call hota hai: money: abhi koi file ise call nahi karti (Next.js / server khud chalata hai); export nahi hota (sirf isi file me use)
// function banate hain
const money = (n) =>
    // new Intl.NumberFormat("en-IN", {
    new Intl.NumberFormat("en-IN", {
        // style = "currency"
        style: "currency",
        // currency = "INR"
        currency: "INR",
        // maximumFractionDigits = 0
        maximumFractionDigits: 0,
    // object ka end
    }).format(n);
// Kahan call hota hai: FeaturePage: dusri files me call hota hai -> frontend/app/about/page.js, frontend/app/activities/page.js, frontend/app/ar/page.js, frontend/app/assistant/page.js aur 56 files; export hota hai aur frontend/app/about/page.js, frontend/app/activities/page.js, frontend/app/ar/page.js ... me import / require hota hai
// export default: dusri files isse import kar sakti hain
export default function FeaturePage({
    // slug ko object se nikal kar variable banate hain
    slug,
// object ka end
}) {
    // useAuth: custom hook se data/function milta hai
    const auth = useAuth();
    // useMedia: custom hook se data/function milta hai
    const media = useMedia();
    // scrollInfo naam ka variable banate hain: scrollVideos[slug]
    const scrollInfo =
        // scrollVideos (upar ke call / list ka hissa)
        scrollVideos[slug];
    // data naam ka variable banate hain: featureData[slug] || { title: slug.replaceAll( ...
    const data = featureData[slug] || {
        // title = slug.replaceAll( "-", " ", )
        title: slug.replaceAll(
            // argument: "-"
            "-",
            // argument: " "
            " ",
        // call ka end: slug.replaceAll(...) ke arguments yahan khatam
        ),
        // eyebrow = "RK World TRAVEL"
        eyebrow: "RK World TRAVEL",
        // desc = "Explore this travel feature and orga...
        desc: "Explore this travel feature and organise your journey in one place.",
        // features: list (array) shuru
        features: [
            // list ka item: "Discover options"
            "Discover options",
            // list ka item: "Save your preferences"
            "Save your preferences",
            // list ka item: "Plan your next step"
            "Plan your next step",
        // list (array) ka end
        ],
    // object ka end
    };
    // useState: sort, setSort (state value aur use badalne wala function)
    const [sort, setSort] = useState(
        // argument: "Recommended"
        "Recommended",
    // call ka end: useState(...) ke arguments yahan khatam
    );
    // useState: filter, setFilter (state value aur use badalne wala function)
    const [filter, setFilter] =
        // useState (upar ke call / list ka hissa)
        useState("All");
    // useState: status, setStatus (state value aur use badalne wala function)
    const [status, setStatus] =
        // useState (upar ke call / list ka hissa)
        useState("");
    // useState: file, setFile (state value aur use badalne wala function)
    const [file, setFile] =
        // useState (upar ke call / list ka hissa)
        useState("");
    // useState: avatar, setAvatar (state value aur use badalne wala function)
    const [avatar, setAvatar] =
        // useState (upar ke call / list ka hissa)
        useState("");
    // useState: flightDocs, setFlightDocs (state value aur use badalne wala function)
    const [flightDocs, setFlightDocs] =
        // useState (upar ke call / list ka hissa)
        useState({
            // scope = "domestic"
            scope: "domestic",
            // documents: list (array) shuru
            documents: [],
            // problem = ""
            problem: "",
        // object ka end
        });
    // useState: form, setForm (state value aur use badalne wala function)
    const [form, setForm] = useState({
        // from = "Delhi"
        from: "Delhi",
        // to = "Jaipur"
        to: "Jaipur",
        // date = ""
        date: "",
        // returnDate = ""
        returnDate: "",
        // travellers = "1"
        travellers: "1",
        // tripType = "Round trip"
        tripType: "Round trip",
        // classType = "Economy"
        classType: "Economy",
        // bags = "15 kg included"
        bags: "15 kg included",
        // extraBag = "No extra baggage"
        extraBag: "No extra baggage",
        // seat = "Any available"
        seat: "Any available",
        // destination = "Jaipur"
        destination: "Jaipur",
        // checkIn = ""
        checkIn: "",
        // checkOut = ""
        checkOut: "",
        // rooms = "1"
        rooms: "1",
        // guests = "2"
        guests: "2",
        // vehicle = "SUV"
        vehicle: "SUV",
        // pickup = ""
        pickup: "",
        // drop = ""
        drop: "",
        // name = ""
        name: "",
        // email = ""
        email: "",
        // phone = ""
        phone: "",
        // countryCode = ""
        countryCode: "",
        // message = ""
        message: "",
        // emergency1 = ""
        emergency1: "",
        // emergency2 = ""
        emergency2: "",
        // emergencyEmail = ""
        emergencyEmail: "",
        // preferredLanguage = "en"
        preferredLanguage: "en",
        // preferredCurrency = "INR"
        preferredCurrency: "INR",
    // object ka end
    });
    // useState: saved, setSaved (state value aur use badalne wala function)
    const [saved, setSaved] =
        // useState (upar ke call / list ka hissa)
        useState(false);
    // useState: checkoutOpen, setCheckoutOpen (booking ka OTP + payment pop-up khula hai ya nahi)
    const [checkoutOpen, setCheckoutOpen] = useState(false);

    // Profile page khulte hi save kiya hua profile wapas dikhao
    useEffect(() => {
        // if: agar slug !== "profile" to neeche ka kaam hota hai
        if (slug !== "profile") {
            // return: function yahin rok dete hain
            return;
        // if block ka end
        }

        // API naam ka variable banate hain: process.env .NEXT_PUBLIC_API_URL || "http://loc...
        const API =
            // process (upar ke call / list ka hissa)
            process.env
                // chain: pichle result par .NEXT_PUBLIC_API_URL call karte hain
                .NEXT_PUBLIC_API_URL ||
            // value: "http://localhost:5000"
            "http://localhost:5000";

        // .then: promise ka jawab aane par ye kaam chalta hai
        fetch(API + "/api/auth/me", {
            // credentials = "include"
            credentials: "include",
        // object ka end
        })
            // .then: promise ka jawab aane par ye kaam chalta hai
            .then((response) =>
                // response (upar ke call / list ka hissa)
                response.json(),
            // call ka end: fetch().then(...) ke arguments yahan khatam
            )
            // .then: promise ka jawab aane par ye kaam chalta hai
            .then((result) => {
                // if: agar result.user to neeche ka kaam hota hai
                if (result.user) {
                    // setForm: Form state ki value badalte hain (screen dobara banti hai)
                    setForm((prev) => ({
                        // spread (...): purane data ko yahan phailate hain
                        ...prev,
                        // name = result.user .name || ""
                        name:
                            // result (upar ke call / list ka hissa)
                            result.user
                                // chain: pichle result par .name call karte hain
                                .name ||
                            // value: ""
                            "",
                        // email = result.user .email || ""
                        email:
                            // result (upar ke call / list ka hissa)
                            result.user
                                // chain: pichle result par .email call karte hain
                                .email ||
                            // value: ""
                            "",
                        // phone = result.user .phone || ""
                        phone:
                            // result (upar ke call / list ka hissa)
                            result.user
                                // chain: pichle result par .phone call karte hain
                                .phone ||
                            // value: ""
                            "",
                        // countryCode = result.user .countryCode || ""
                        countryCode:
                            // result (upar ke call / list ka hissa)
                            result.user
                                // chain: pichle result par .countryCode call karte hain
                                .countryCode ||
                            // value: ""
                            "",
                        // preferredLanguage = result.user .preferredLanguage || "en"
                        preferredLanguage:
                            // result (upar ke call / list ka hissa)
                            result.user
                                // chain: pichle result par .preferredLanguage call karte hain
                                .preferredLanguage ||
                            // value: "en"
                            "en",
                        // preferredCurrency = result.user .preferredCurrency || "INR"
                        preferredCurrency:
                            // result (upar ke call / list ka hissa)
                            result.user
                                // chain: pichle result par .preferredCurrency call karte hain
                                .preferredCurrency ||
                            // value: "INR"
                            "INR",
                    // object ka end
                    }));
                    // setAvatar: Avatar state ki value badalte hain (screen dobara banti hai)
                    setAvatar(
                        // result (upar ke call / list ka hissa)
                        result.user
                            // chain: pichle result par .avatar call karte hain
                            .avatar ||
                            // value: ""
                            "",
                    // call ka end: setAvatar(...) ke arguments yahan khatam
                    );
                // if block ka end
                }
            // function ka end (yahan function band hota hai)
            })
            // .catch: promise ka jawab aane par ye kaam chalta hai
            .catch(() => {
                // setStatus: Status state ki value badalte hain (screen dobara banti hai)
                setStatus(
                    // argument: "Sign in to load and save your profile."
                    "Sign in to load and save your profile.",
                // call ka end: setStatus(...) ke arguments yahan khatam
                );
            // function ka end (yahan function band hota hai)
            });
    // function ka end (yahan function band hota hai)
    }, []);
    // useState: showFilters, setShowFilters (state value aur use badalne wala function)
    const [
        // showFilters (upar ke call / list ka hissa)
        showFilters,
        // setShowFilters (upar ke call / list ka hissa)
        setShowFilters,
    // list (array) ka end
    ] = useState(false);
    // function banate hain
    const change = (e) =>
        // setForm (upar ke call / list ka hissa)
        setForm({
            // spread (...): purane data ko yahan phailate hain
            ...form,
            // undefined = e.target.value
            [e.target.name]:
                // e (upar ke call / list ka hissa)
                e.target.value,
        // object ka end
        });
    // function banate hain
    const submit = async (e) => {
        // e.preventDefault ko call karte hain
        e.preventDefault();
        // if: agar slug === "forgot-password" to neeche ka kaam hota hai
        if (
            // slug (upar ke call / list ka hissa)
            slug === "forgot-password"
        // if ka end
        ) {
            // setStatus: Status state ki value badalte hain (screen dobara banti hai)
            setStatus(
                // argument: "Password reset email flow needs a ve...
                "Password reset email flow needs a verified token endpoint. Contact support while this demo workflow is being configured.",
            // call ka end: setStatus(...) ke arguments yahan khatam
            );
            // return: function yahin rok dete hain
            return;
        // if block ka end
        }
        // if: agar slug === "safety" to neeche ka kaam hota hai
        if (slug === "safety") {
            // localStorage.setItem ko call karte hain
            localStorage.setItem(
                // argument: "rkworld-emergency"
                "rkworld-emergency",
                // JSON (upar ke call / list ka hissa)
                JSON.stringify({
                    // phone1 = form.emergency1
                    phone1: form.emergency1,
                    // phone2 = form.emergency2
                    phone2: form.emergency2,
                    // email = form.emergencyEmail
                    email: form.emergencyEmail,
                // object ka end
                }),
            // call ka end: localStorage.setItem(...) ke arguments yahan khatam
            );
            // setStatus: Status state ki value badalte hain (screen dobara banti hai)
            setStatus(
                // argument: "Emergency contacts saved on this dev...
                "Emergency contacts saved on this device.",
            // call ka end: setStatus(...) ke arguments yahan khatam
            );
            // return: function yahin rok dete hain
            return;
        // if block ka end
        }
        // API naam ka variable banate hain: process.env .NEXT_PUBLIC_API_URL || "http://loc...
        const API =
            // process (upar ke call / list ka hissa)
            process.env
                // chain: pichle result par .NEXT_PUBLIC_API_URL call karte hain
                .NEXT_PUBLIC_API_URL ||
            // value: "http://localhost:5000"
            "http://localhost:5000";
        // if: agar [ "contact", "support", "customer-service", ].includes(slug) to neeche ka kaam hota hai
        if (
            // [
            [
                // list ka item: "contact"
                "contact",
                // list ka item: "support"
                "support",
                // list ka item: "customer-service"
                "customer-service",
            // list (array) ka end
            ].includes(slug)
        // if ka end
        ) {
            // try: yahan error aa sakta hai, isliye try me chalate hain
            try {
                // fetch: server (API) ko request bhejte hain (async/await: jawab aane tak ruk kar response me rakhte hain)
                const response =
                    // await fetch( API + "/api/bookings/con... ki value yahan se aati hai
                    await fetch(
                        // API (upar ke call / list ka hissa)
                        API +
                            // value: "/api/bookings/contact"
                            "/api/bookings/contact",
                        // argument: { method: "POST", headers: { "Content...
                        {
                            // method = "POST"
                            method: "POST",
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
                // setStatus: Status state ki value badalte hain (screen dobara banti hai)
                setStatus(
                    // data (upar ke call / list ka hissa)
                    data.message ||
                        // value: "Message received."
                        "Message received.",
                // call ka end: setStatus(...) ke arguments yahan khatam
                );
            // catch: try me error aaye to yahan aata hai
            } catch (error) {
                // setStatus: Status state ki value badalte hain (screen dobara banti hai)
                setStatus(
                    // argument: "Could not reach email service. Pleas...
                    "Could not reach email service. Please configure backend and SMTP.",
                // call ka end: setStatus(...) ke arguments yahan khatam
                );
            // catch block ka end
            }
            // return: function yahin rok dete hain
            return;
        // if block ka end
        }
        // if: agar booking === "flight" && flightDocs.problem to neeche ka kaam hota hai
        if (
            // booking (upar ke call / list ka hissa)
            booking === "flight" &&
            // flightDocs (upar ke call / list ka hissa)
            flightDocs.problem
        // if ka end
        ) {
            // setStatus: Status state ki value badalte hain (screen dobara banti hai)
            setStatus(
                // flightDocs (upar ke call / list ka hissa)
                flightDocs.problem,
            // call ka end: setStatus(...) ke arguments yahan khatam
            );
            // return: function yahin rok dete hain
            return;
        // if block ka end
        }
        // if: flight, hotel, bus, train aur rental par asli booking + OTP + payment wala pop-up khulta hai
        if (["flight", "hotel", "bus", "train", "rental"].includes(booking)) {
            // setStatus: purana message hata dete hain
            setStatus("");
            // setCheckoutOpen: booking pop-up kholte hain
            setCheckoutOpen(true);
            // return: neeche ka purana "request" wala code yahan nahi chalega
            return;
        // if block ka end
        }
        // ref naam ka variable banate hain: "VX-" + Math.random() .toString(36) .slice(2, 8...
        const ref =
            // value: "VX-"
            "VX-" +
            // Math (upar ke call / list ka hissa)
            Math.random()
                // chain: pichle result par .toString call karte hain
                .toString(36)
                // .slice: list ke items par kaam karta hai
                .slice(2, 8)
                // chain: pichle result par .toUpperCase call karte hain
                .toUpperCase();
        // record naam ka object (key: value ka data) banate hain
        const record = {
            // spread (...): purane data ko yahan phailate hain
            ...form,
            // service = slug
            service: slug,
            // reference = ref
            reference: ref,
            // createdAt = new Date().toISOString()
            createdAt:
                // new Date().toISOString(),
                new Date().toISOString(),
            // status = "Request received"
            status: "Request received",
        // object ka end
        };
        // list naam ki list (array) banate hain
        let list = [];
        // try: yahan error aa sakta hai, isliye try me chalate hain
        try {
            // list me nayi value rakhte hain
            list = JSON.parse(
                // localStorage (upar ke call / list ka hissa)
                localStorage.getItem(
                    // argument: "rkworld-bookings"
                    "rkworld-bookings",
                // call ka end: localStorage.getItem(...) ke arguments yahan khatam
                ) || "[]",
            // call ka end: JSON.parse(...) ke arguments yahan khatam
            );
        // catch: try me error aaye to yahan aata hai
        } catch (err) {
            // list me nayi value rakhte hain
            list = [];
        // catch block ka end
        }
        // list.push ko call karte hain
        list.push(record);
        // localStorage.setItem ko call karte hain
        localStorage.setItem(
            // argument: "rkworld-bookings"
            "rkworld-bookings",
            // JSON (upar ke call / list ka hissa)
            JSON.stringify(list),
        // call ka end: localStorage.setItem(...) ke arguments yahan khatam
        );
        // try: yahan error aa sakta hai, isliye try me chalate hain
        try {
            // fetch: server (API) ko request bhejte hain (async/await: jawab aane tak ruk kar response me rakhte hain)
            const response =
                // await fetch( API + "/api/bookings/req... ki value yahan se aati hai
                await fetch(
                    // API (upar ke call / list ka hissa)
                    API +
                        // value: "/api/bookings/request"
                        "/api/bookings/request",
                    // argument: { method: "POST", headers: { "Content...
                    {
                        // method = "POST"
                        method: "POST",
                        // headers: andar ka object shuru
                        headers: {
                            // Content-Type = "application/json"
                            "Content-Type":
                                // value: "application/json"
                                "application/json",
                        // object ka end
                        },
                        // body = JSON.stringify( { ...form, flightScop...
                        body: JSON.stringify(
                            // argument: { ...form, flightScope: booking === "...
                            {
                                // spread (...): purane data ko yahan phailate hain
                                ...form,
                                // flightScope = booking === "flight" ? flightDocs.sco...
                                flightScope:
                                    // booking (upar ke call / list ka hissa)
                                    booking ===
                                    // value: "flight"
                                    "flight"
                                        // ternary: shart sach ho to ye value / UI
                                        ? flightDocs.scope
                                        // ternary: shart galat ho to ye value / UI
                                        : undefined,
                                // documents = booking === "flight" ? flightDocs.doc...
                                documents:
                                    // booking (upar ke call / list ka hissa)
                                    booking ===
                                    // value: "flight"
                                    "flight"
                                        // ternary: shart sach ho to ye value / UI
                                        ? flightDocs.documents
                                        // ternary: shart galat ho to ye value / UI
                                        : [],
                                // service = booking || slug
                                service:
                                    // booking (upar ke call / list ka hissa)
                                    booking ||
                                    // slug (upar ke call / list ka hissa)
                                    slug,
                                // destination = form.destination || form.to
                                destination:
                                    // form (upar ke call / list ka hissa)
                                    form.destination ||
                                    // form (upar ke call / list ka hissa)
                                    form.to,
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
            // if: agar response.ok && data.pdf to neeche ka kaam hota hai
            if (
                // response (upar ke call / list ka hissa)
                response.ok &&
                // data (upar ke call / list ka hissa)
                data.pdf
            // if ka end
            ) {
                // raw naam ka variable banate hain: atob( data.pdf, )
                const raw = atob(
                    // data (upar ke call / list ka hissa)
                    data.pdf,
                // call ka end: atob(...) ke arguments yahan khatam
                );
                // bytes ke liye naya Uint8Array object banate hain
                const bytes =
                    // new Uint8Array( raw.length, ) ki value yahan se aati hai
                    new Uint8Array(
                        // raw (upar ke call / list ka hissa)
                        raw.length,
                    // new object banane ke arguments ka end
                    );
                // loop: baar baar chalta hai
                for (
                    // i naam ka variable banate hain: 0
                    let i = 0;
                    // i (upar ke call / list ka hissa)
                    i < raw.length;
                    // i (upar ke call / list ka hissa)
                    i++
                // if block ka end
                )
                    // bytes[i] me nayi value rakhte hain
                    bytes[i] =
                        // raw (upar ke call / list ka hissa)
                        raw.charCodeAt(
                            // argument: i
                            i,
                        // call ka end: raw.charCodeAt(...) ke arguments yahan khatam
                        );
                // blob ke liye naya Blob object banate hain
                const blob = new Blob(
                    // argument: [bytes]
                    [bytes],
                    // argument: { type: "application/pdf", }
                    {
                        // type = "application/pdf"
                        type: "application/pdf",
                    // object ka end
                    },
                // new object banane ke arguments ka end
                );
                // url naam ka variable banate hain: URL.createObjectURL( blob, )
                const url =
                    // URL (upar ke call / list ka hissa)
                    URL.createObjectURL(
                        // argument: blob
                        blob,
                    // call ka end: URL.createObjectURL(...) ke arguments yahan khatam
                    );
                // a naam ka variable banate hain: document.createElement( "a", )
                const a =
                    // document (upar ke call / list ka hissa)
                    document.createElement(
                        // argument: "a"
                        "a",
                    // call ka end: document.createElement(...) ke arguments yahan khatam
                    );
                // a.href me nayi value rakhte hain
                a.href = url;
                // a.download me nayi value rakhte hain
                a.download =
                    // value: "RK World-Booking-Summary.pdf"
                    "RK World-Booking-Summary.pdf";
                // a.click ko call karte hain
                a.click();
                // URL.revokeObjectURL ko call karte hain
                URL.revokeObjectURL(
                    // argument: url
                    url,
                // call ka end: URL.revokeObjectURL(...) ke arguments yahan khatam
                );
                // setStatus: Status state ki value badalte hain (screen dobara banti hai)
                setStatus(
                    // value: "Request saved. PDF summary downloade...
                    "Request saved. PDF summary downloaded. " +
                        // (data.emailSent
                        (data.emailSent
                            // ternary: shart sach ho to ye value / UI
                            ? "A copy was emailed to you."
                            // ternary: shart galat ho to ye value / UI
                            : "Configure SMTP to email the PDF.") +
                        // value: " This is not a provider-confirmed ti...
                        " This is not a provider-confirmed ticket.",
                // call ka end: setStatus(...) ke arguments yahan khatam
                );
            // else: agar upar ki shart galat ho to ye chalta hai
            } else {
                // setStatus: Status state ki value badalte hain (screen dobara banti hai)
                setStatus(
                    // data (upar ke call / list ka hissa)
                    data.message ||
                        // value: "Request saved locally. Start the bac...
                        "Request saved locally. Start the backend for PDF and email delivery.",
                // call ka end: setStatus(...) ke arguments yahan khatam
                );
            // if block ka end
            }
        // catch: try me error aaye to yahan aata hai
        } catch (error) {
            // setStatus: Status state ki value badalte hain (screen dobara banti hai)
            setStatus(
                // argument: "Request saved on this device. Start ...
                "Request saved on this device. Start backend and configure MongoDB/SMTP for PDF email delivery.",
            // call ka end: setStatus(...) ke arguments yahan khatam
            );
        // catch block ka end
        }
    // function ka end (yahan function band hota hai)
    };
    // function banate hain
    const saveProfile = async (e) => {
        // e.preventDefault ko call karte hain
        e.preventDefault();
        // setStatus: Status state ki value badalte hain (screen dobara banti hai)
        setStatus("Saving...");

        // API naam ka variable banate hain: process.env .NEXT_PUBLIC_API_URL || "http://loc...
        const API =
            // process (upar ke call / list ka hissa)
            process.env
                // chain: pichle result par .NEXT_PUBLIC_API_URL call karte hain
                .NEXT_PUBLIC_API_URL ||
            // value: "http://localhost:5000"
            "http://localhost:5000";

        // try: yahan error aa sakta hai, isliye try me chalate hain
        try {
            // fetch: server (API) ko request bhejte hain (async/await: jawab aane tak ruk kar response me rakhte hain)
            const response =
                // await fetch( API + "/api/auth/profile... ki value yahan se aati hai
                await fetch(
                    // API (upar ke call / list ka hissa)
                    API +
                        // value: "/api/auth/profile"
                        "/api/auth/profile",
                    // argument: { method: "PUT", credentials: "includ...
                    {
                        // method = "PUT"
                        method: "PUT",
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
                        // body = JSON.stringify( { name: form.name, ph...
                        body: JSON.stringify(
                            // argument: { name: form.name, phone: form.phone,...
                            {
                                // name = form.name
                                name: form.name,
                                // phone = form.phone
                                phone: form.phone,
                                // countryCode = form.countryCode
                                countryCode:
                                    // form (upar ke call / list ka hissa)
                                    form.countryCode,
                                // avatar = avatar
                                avatar: avatar,
                                // preferredLanguage = form.preferredLanguage
                                preferredLanguage:
                                    // form (upar ke call / list ka hissa)
                                    form.preferredLanguage,
                                // preferredCurrency = form.preferredCurrency
                                preferredCurrency:
                                    // form (upar ke call / list ka hissa)
                                    form.preferredCurrency,
                            // object ka end
                            },
                        // call ka end: JSON.stringify(...) ke arguments yahan khatam
                        ),
                    // object ka end
                    },
                // call ka end: fetch(...) ke arguments yahan khatam
                );
            // json: data ko JSON ki tarah bhejte / padhte hain (async/await: jawab aane tak ruk kar result me rakhte hain)
            const result =
                // await response.json() ki value yahan se aati hai
                await response.json();

            // if: agar response.status === 401 to neeche ka kaam hota hai
            if (
                // response (upar ke call / list ka hissa)
                response.status === 401
            // if ka end
            ) {
                // setStatus: Status state ki value badalte hain (screen dobara banti hai)
                setStatus(
                    // argument: "Please sign in first, then save your...
                    "Please sign in first, then save your profile.",
                // call ka end: setStatus(...) ke arguments yahan khatam
                );
                // return: function yahin rok dete hain
                return;
            // if block ka end
            }

            // setStatus: Status state ki value badalte hain (screen dobara banti hai)
            setStatus(
                // result (upar ke call / list ka hissa)
                result.message ||
                    // value: "Profile saved."
                    "Profile saved.",
            // call ka end: setStatus(...) ke arguments yahan khatam
            );

            // if: agar response.ok to neeche ka kaam hota hai
            if (response.ok) {
                // if: agar result.user to neeche ka kaam hota hai
                if (result.user) {
                    // setAvatar: Avatar state ki value badalte hain (screen dobara banti hai)
                    setAvatar(
                        // result (upar ke call / list ka hissa)
                        result.user
                            // chain: pichle result par .avatar call karte hain
                            .avatar ||
                            // value: ""
                            "",
                    // call ka end: setAvatar(...) ke arguments yahan khatam
                    );
                // if block ka end
                }

                // auth.refreshUser ko call karte hain
                auth.refreshUser();
            // if block ka end
            }
        // catch: try me error aaye to yahan aata hai
        } catch (error) {
            // setStatus: Status state ki value badalte hain (screen dobara banti hai)
            setStatus(
                // argument: "Could not reach the server. Please s...
                "Could not reach the server. Please start the backend.",
            // call ka end: setStatus(...) ke arguments yahan khatam
            );
        // catch block ka end
        }
    // function ka end (yahan function band hota hai)
    };
    // function banate hain
    const upload = (e) => {
        // f naam ka variable banate hain: e.target.files && e.target.files[0]
        const f =
            // e (upar ke call / list ka hissa)
            e.target.files &&
            // e (upar ke call / list ka hissa)
            e.target.files[0];
        // if: agar f to neeche ka kaam hota hai
        if (f) {
            // reader ke liye naya FileReader object banate hain
            const reader =
                // new FileReader() ki value yahan se aati hai
                new FileReader();
            // reader.onload me nayi value rakhte hain
            reader.onload =
                // function shuru
                async () => {
                    // setFile: File state ki value badalte hain (screen dobara banti hai)
                    setFile(
                        // reader (upar ke call / list ka hissa)
                        reader.result,
                    // call ka end: setFile(...) ke arguments yahan khatam
                    );

                    // if: agar slug === "profile" to neeche ka kaam hota hai
                    if (
                        // slug (upar ke call / list ka hissa)
                        slug ===
                        // value: "profile"
                        "profile"
                    // if ka end
                    ) {
                        // async/await: jawab aane tak ruk kar small me rakhte hain
                        const small =
                            // await shrinkImage( reader.result, ) ki value yahan se aati hai
                            await shrinkImage(
                                // reader (upar ke call / list ka hissa)
                                reader.result,
                            // call ka end: shrinkImage(...) ke arguments yahan khatam
                            );
                        // setAvatar: Avatar state ki value badalte hain (screen dobara banti hai)
                        setAvatar(
                            // argument: small
                            small,
                        // call ka end: setAvatar(...) ke arguments yahan khatam
                        );
                    // if block ka end
                    }
                // function ka end (yahan function band hota hai)
                };
            // reader.readAsDataURL ko call karte hain
            reader.readAsDataURL(f);
        // if block ka end
        }
    // function ka end (yahan function band hota hai)
    };
    // booking naam ka variable banate hain: data.booking
    const booking = data.booking;
    // sortedCards naam ka variable banate hain: ( data.cards || [] ) .slice() .sort((a, b) => {...
    const sortedCards = (
        // data (upar ke call / list ka hissa)
        data.cards || []
    // call ka end: .slice(...) ke arguments yahan khatam
    )
        // .slice: list ke items par kaam karta hai
        .slice()
        // .sort: list ke items par kaam karta hai
        .sort((a, b) => {
            // av naam ka variable banate hain: Number( String( a[2] || "", ).replace( /[^0-9]/...
            const av =
                // Number (upar ke call / list ka hissa)
                Number(
                    // String (upar ke call / list ka hissa)
                    String(
                        // a (upar ke call / list ka hissa)
                        a[2] || "",
                    // call ka end: String(...) ke arguments yahan khatam
                    ).replace(
                        // hisaab / jodne ka agla hissa
                        /[^0-9]/g,
                        // argument: ""
                        "",
                    // call ka end: String().replace(...) ke arguments yahan khatam
                    ),
                // call ka end: Number(...) ke arguments yahan khatam
                ) || 0;
            // bv naam ka variable banate hain: Number( String( b[2] || "", ).replace( /[^0-9]/...
            const bv =
                // Number (upar ke call / list ka hissa)
                Number(
                    // String (upar ke call / list ka hissa)
                    String(
                        // b (upar ke call / list ka hissa)
                        b[2] || "",
                    // call ka end: String(...) ke arguments yahan khatam
                    ).replace(
                        // hisaab / jodne ka agla hissa
                        /[^0-9]/g,
                        // argument: ""
                        "",
                    // call ka end: String().replace(...) ke arguments yahan khatam
                    ),
                // call ka end: Number(...) ke arguments yahan khatam
                ) || 0;
            // return: sort === "Price: low to high" ? av - bv : sort ... wapas bhejte hain
            return sort ===
                // value: "Price: low to high"
                "Price: low to high"
                // ternary: shart sach ho to ye value / UI
                ? av - bv
                // ternary: shart galat ho to ye value / UI
                : sort ===
                    // value: "Price: high to low"
                    "Price: high to low"
                  // ternary: shart sach ho to ye value / UI
                  ? bv - av
                  // ternary: shart galat ho to ye value / UI
                  : sort === "Name A-Z"
                    // ternary: shart sach ho to ye value / UI
                    ? String(
                          // a (upar ke call / list ka hissa)
                          a[0],
                      // call ka end: String(...) ke arguments yahan khatam
                      ).localeCompare(
                          // String (upar ke call / list ka hissa)
                          String(b[0]),
                      // call ka end: String().localeCompare(...) ke arguments yahan khatam
                      )
                    // ternary: shart galat ho to ye value / UI
                    : 0;
        // function ka end (yahan function band hota hai)
        })
        // .filter: list ke items par kaam karta hai
        .filter(
            // argument: (c) => filter === "All" || String(c[1...
            (c) =>
                // filter (upar ke call / list ka hissa)
                filter === "All" ||
                // String (upar ke call / list ka hissa)
                String(c[1])
                    // chain: pichle result par .toLowerCase call karte hain
                    .toLowerCase()
                    // chain: pichle result par .includes call karte hain
                    .includes(
                        // filter (upar ke call / list ka hissa)
                        filter.toLowerCase(),
                    // call ka end: String().toLowerCase().incl...(...) ke arguments yahan khatam
                    ),
        // call ka end: .slice().sort().filter(...) ke arguments yahan khatam
        );
    // return: screen par ye UI (JSX) dikhate hain
    return (
        // <div> element: UI ka ek hissa, class "content-wrap premium-content"
        <div className="content-wrap premium-content">
            {/* ternary: scrollInfo && media[scrollInfo.key] ke hisaab se alag UI dikhta hai */}
            {scrollInfo &&
            // media (upar ke call / list ka hissa)
            media[scrollInfo.key] ? (
                // <ScrollVideo> (self-closing) element: UI ka ek hissa
                <ScrollVideo
                    // props video = media[ scrollInfo .key ] dete hain
                    video={
                        // media (upar ke call / list ka hissa)
                        media[
                            // scrollInfo (upar ke call / list ka hissa)
                            scrollInfo
                                // chain: pichle result par .key call karte hain
                                .key
                        // ye bracket upar ke block / call ko band karta hai
                        ]
                    // JSX ke andar wale JS expression ka end
                    }
                    // props eyebrow = data.eyebrow dete hain
                    eyebrow={
                        // data (upar ke call / list ka hissa)
                        data.eyebrow
                    // JSX ke andar wale JS expression ka end
                    }
                    // props title = String( data.title, ) dete hain
                    title={String(
                        // data (upar ke call / list ka hissa)
                        data.title,
                    // call ka end: String(...) ke arguments yahan khatam
                    )}
                    // props intro = scrollInfo.intro dete hain
                    intro={
                        // scrollInfo (upar ke call / list ka hissa)
                        scrollInfo.intro
                    // JSX ke andar wale JS expression ka end
                    }
                    // props chapters = scrollInfo.chapters dete hain
                    chapters={
                        // scrollInfo (upar ke call / list ka hissa)
                        scrollInfo.chapters
                    // JSX ke andar wale JS expression ka end
                    }
                    // props light = scrollInfo.light dete hain
                    light={
                        // scrollInfo (upar ke call / list ka hissa)
                        scrollInfo.light
                    // JSX ke andar wale JS expression ka end
                    }
                    // props fit = scrollInfo.fit dete hain
                    fit={scrollInfo.fit}
                // tag ka end: <ScrollVideo> ke props yahan khatam
                />
            // JSX ke andar wale JS expression ka end
            ) : (
                // <div> element: UI ka ek hissa, class "page-heading"
                <div className="page-heading">
                    {/* <AmbientScene> (self-closing) element: UI ka ek hissa */}
                    <AmbientScene />
                    {/* <div> element: UI ka ek hissa */}
                    <div>
                        {/* <span> element: UI ka ek hissa, class "eyebrow" */}
                        <span className="eyebrow">
                            {/* JSX me value dikhate hain: data.eyebrow */}
                            {
                                // data (upar ke call / list ka hissa)
                                data.eyebrow
                            // JSX ke andar wale JS expression ka end
                            }
                        {/* </span>: ye element yahan band hota hai */}
                        </span>
                        {/* <ExpressiveText> (self-closing) element: UI ka ek hissa */}
                        <ExpressiveText
                            // props as = "h1" dete hain
                            as="h1"
                            // props text = String( data.title, ) dete hain
                            text={String(
                                // data (upar ke call / list ka hissa)
                                data.title,
                            // call ka end: String(...) ke arguments yahan khatam
                            )}
                            // props size = 84 dete hain
                            size={84}
                        // tag ka end: <ExpressiveText> ke props yahan khatam
                        />
                        {/* <p> element: UI ka ek hissa */}
                        <p>
                            {/* JSX me value dikhate hain: data.desc */}
                            {data.desc}
                        {/* </p>: ye element yahan band hota hai */}
                        </p>
                    {/* </div>: ye element yahan band hota hai */}
                    </div>
                    {/* <span> element: UI ka ek hissa, class "page-heading-mark" */}
                    <span className="page-heading-mark">
                        ✦
                    {/* </span>: ye element yahan band hota hai */}
                    </span>
                {/* </div>: ye element yahan band hota hai */}
                </div>
            // ye bracket upar ke block / call ko band karta hai
            )}
            {/* agar slug === "assistant" sach ho to hi aage ka UI dikhta hai */}
            {slug === "assistant" && (
                // <ChatInterface> (self-closing) element: UI ka ek hissa
                <ChatInterface />
            // ye bracket upar ke block / call ko band karta hai
            )}
            {/* agar slug === "planner" sach ho to hi aage ka UI dikhta hai */}
            {slug === "planner" && (
                // <PlannerForm> (self-closing) element: UI ka ek hissa
                <PlannerForm />
            // ye bracket upar ke block / call ko band karta hai
            )}
            {/* agar slug === "maps" sach ho to hi aage ka UI dikhta hai */}
            {slug === "maps" && (
                // <MapExperience> (self-closing) element: UI ka ek hissa
                <MapExperience />
            // ye bracket upar ke block / call ko band karta hai
            )}
            {/* agar slug === "routes" sach ho to hi aage ka UI dikhta hai */}
            {slug === "routes" && (
                // <RouteMap> (self-closing) element: UI ka ek hissa
                <RouteMap
                    // props title = "Distance map and places to visit" dete hain
                    title="Distance map and places to visit"
                    // props showPlaces = true dete hain
                    showPlaces
                    // props showPrices = true dete hain
                    showPrices
                // tag ka end: <RouteMap> ke props yahan khatam
                />
            // ye bracket upar ke block / call ko band karta hai
            )}
            {/* agar [ "rental", "bus", "train", ].in... sach ho to hi aage ka UI dikhta hai */}
            {[
                // list ka item: "rental"
                "rental",
                // list ka item: "bus"
                "bus",
                // list ka item: "train"
                "train",
            // list (array) ka end
            ].includes(slug) && (
                // <RouteMap> (self-closing) element: UI ka ek hissa
                <RouteMap
                    // props title = "Check distance and approximate fare" dete hain
                    title="Check distance and approximate fare"
                    // props showPrices = true dete hain
                    showPrices
                // tag ka end: <RouteMap> ke props yahan khatam
                />
            // ye bracket upar ke block / call ko band karta hai
            )}
            {/* agar [ "weather", "currency", "budget... sach ho to hi aage ka UI dikhta hai */}
            {[
                // list ka item: "weather"
                "weather",
                // list ka item: "currency"
                "currency",
                // list ka item: "budget"
                "budget",
                // list ka item: "translator"
                "translator",
                // list ka item: "voice"
                "voice",
                // list ka item: "photo-ai"
                "photo-ai",
                // list ka item: "camera-ai"
                "camera-ai",
                // list ka item: "ar"
                "ar",
                // list ka item: "groups"
                "groups",
                // list ka item: "journal"
                "journal",
                // list ka item: "offline"
                "offline",
                // list ka item: "notifications"
                "notifications",
                // list ka item: "pricing"
                "pricing",
                // list ka item: "visa"
                "visa",
                // list ka item: "activities"
                "activities",
                // list ka item: "safety"
                "safety",
                // list ka item: "food"
                "food",
                // list ka item: "nearby"
                "nearby",
            // list (array) ka end
            ].includes(slug) && (
                // <ToolWorkspace> (self-closing) element: UI ka ek hissa
                <ToolWorkspace
                    // props tool = { "photo-ai": "photo-ai", "camera-ai"... dete hain
                    tool={
                        // {
                        {
                            // photo-ai = "photo-ai"
                            "photo-ai":
                                // value: "photo-ai"
                                "photo-ai",
                            // camera-ai = "ar"
                            "camera-ai":
                                // value: "ar"
                                "ar",
                            // ar = "ar"
                            ar: "ar",
                            // safety = "safety"
                            safety: "safety",
                            // food = "food"
                            food: "food",
                            // nearby = "nearby"
                            nearby: "nearby",
                        // object ka end
                        }[slug] || slug
                    // JSX ke andar wale JS expression ka end
                    }
                // tag ka end: <ToolWorkspace> ke props yahan khatam
                />
            // ye bracket upar ke block / call ko band karta hai
            )}
            {/* agar slug === "safety" sach ho to hi aage ka UI dikhta hai */}
            {slug === "safety" && (
                // <div> element: UI ka ek hissa, class "sos-banner"
                <div className="sos-banner">
                    {/* <div> element: UI ka ek hissa */}
                    <div>
                        {/* <AlertTriangle> (self-closing) element: UI ka ek hissa */}
                        <AlertTriangle />
                        {/* <b> element: UI ka ek hissa */}
                        <b>
                            Emergency
                            SOS
                        {/* </b>: ye element yahan band hota hai */}
                        </b>
                        {/* <p> element: UI ka ek hissa */}
                        <p>
                            Set your
                            trusted
                            contacts
                            below. For
                            immediate
                            danger, call
                            the local
                            emergency
                            number
                            directly.
                        {/* </p>: ye element yahan band hota hai */}
                        </p>
                    {/* </div>: ye element yahan band hota hai */}
                    </div>
                    {/* <a> element: UI ka ek hissa, class "sos-call" */}
                    <a
                        // href: link ka address ("tel:112")
                        href="tel:112"
                        // className: is element par CSS class lagate hain ("sos-call")
                        className="sos-call"
                    // tag ka end: <a> ke props yahan khatam
                    >
                        Call 112
                    {/* </a>: ye element yahan band hota hai */}
                    </a>
                {/* </div>: ye element yahan band hota hai */}
                </div>
            // ye bracket upar ke block / call ko band karta hai
            )}
            {/* checkoutOpen sach ho to booking + OTP + payment pop-up dikhta hai */}
            {checkoutOpen && (
                // <BookingCheckout> element: traveller details, fare, OTP, payment aur ticket
                <BookingCheckout
                    // form: upar bhari hui booking ki details
                    form={form}
                    // kind: flight / hotel / bus / train / rental
                    kind={booking}
                    // flightDocs: flight ke documents (masked)
                    flightDocs={flightDocs}
                    // onClose: pop-up band karta hai
                    onClose={() => setCheckoutOpen(false)}
                // tag ka end: <BookingCheckout> ke props yahan khatam
                />
            // pop-up ka condition end
            )}
            {/* agar booking sach ho to hi aage ka UI dikhta hai */}
            {booking && (
                // <motion.form> element: UI ka ek hissa, class "booking-panel"
                <motion.form
                    // props initial = { opacity: 0, y: 14, } dete hain
                    initial={{
                        // opacity = 0
                        opacity: 0,
                        // y = 14
                        y: 14,
                    // object ka end
                    }}
                    // props animate = { opacity: 1, y: 0, } dete hain
                    animate={{
                        // opacity = 1
                        opacity: 1,
                        // y = 0
                        y: 0,
                    // object ka end
                    }}
                    // prop onSubmit: ye event hone par ye function chalta hai
                    onSubmit={submit}
                    // className: is element par CSS class lagate hain ("booking-panel")
                    className="booking-panel"
                // tag ka end: <motion.form> ke props yahan khatam
                >
                    {/* <div> element: UI ka ek hissa, class "booking-panel-title" */}
                    <div className="booking-panel-title">
                        {/* <div> element: UI ka ek hissa */}
                        <div>
                            {/* <span> element: UI ka ek hissa, class "eyebrow" */}
                            <span className="eyebrow">
                                {/* ternary: booking === "flight" ke hisaab se alag UI dikhta hai */}
                                {booking ===
                                // value: "flight"
                                "flight"
                                    // ternary: shart sach ho to ye value / UI
                                    ? "FLIGHT SEARCH"
                                    // ternary: shart galat ho to ye value / UI
                                    : booking ===
                                        // value: "hotel"
                                        "hotel"
                                      // ternary: shart sach ho to ye value / UI
                                      ? "STAY SEARCH"
                                      // ternary: shart galat ho to ye value / UI
                                      : "TRAVEL REQUEST"}
                            {/* </span>: ye element yahan band hota hai */}
                            </span>
                            {/* <h2> element: UI ka ek hissa */}
                            <h2>
                                {/* ternary: booking === "flight" ke hisaab se alag UI dikhta hai */}
                                {booking ===
                                // value: "flight"
                                "flight"
                                    // ternary: shart sach ho to ye value / UI
                                    ? "Find your best flight option"
                                    // ternary: shart galat ho to ye value / UI
                                    : booking ===
                                        // value: "hotel"
                                        "hotel"
                                      // ternary: shart sach ho to ye value / UI
                                      ? "Find a stay that feels right"
                                      // ternary: shart galat ho to ye value / UI
                                      : "Tell us about your journey"}
                            {/* </h2>: ye element yahan band hota hai */}
                            </h2>
                        {/* </div>: ye element yahan band hota hai */}
                        </div>
                        {/* <span> element: UI ka ek hissa, class "secure-tag" */}
                        <span className="secure-tag">
                            {/* <ShieldCheck> (self-closing) element: UI ka ek hissa */}
                            <ShieldCheck
                                // props size = 14 dete hain
                                size={
                                    // value: 14
                                    14
                                // JSX ke andar wale JS expression ka end
                                }
                            // tag ka end: <ShieldCheck> ke props yahan khatam
                            />{" "}
                            Secure
                            details
                        {/* </span>: ye element yahan band hota hai */}
                        </span>
                    {/* </div>: ye element yahan band hota hai */}
                    </div>
                    {/* agar booking === "flight" sach ho to hi aage ka UI dikhta hai */}
                    {booking ===
                        // value: "flight"
                        "flight" && (
                        // <div> element: UI ka ek hissa, class "booking-type-row"
                        <div className="booking-type-row">
                            {/* .map: list ke har item ke liye ye UI banta hai */}
                            {[
                                // list ka item: "One way"
                                "One way",
                                // list ka item: "Round trip"
                                "Round trip",
                                // list ka item: "Multi-city"
                                "Multi-city",
                            // list (array) ka end
                            ].map(
                                // argument: (x) => ( <label key={ x } > <input ty...
                                (x) => (
                                    // <label> element: UI ka ek hissa
                                    <label
                                        // key: list ke har item ki alag pehchaan
                                        key={
                                            // x (upar ke call / list ka hissa)
                                            x
                                        // JSX ke andar wale JS expression ka end
                                        }
                                    // tag ka end: <label> ke props yahan khatam
                                    >
                                        {/* <input> (self-closing) element: UI ka ek hissa */}
                                        <input
                                            // type: element ka type ("radio")
                                            type="radio"
                                            // props name = "tripType" dete hain
                                            name="tripType"
                                            // value: input ki value (x)
                                            value={
                                                // x (upar ke call / list ka hissa)
                                                x
                                            // JSX ke andar wale JS expression ka end
                                            }
                                            // props checked = form.tripType === x dete hain
                                            checked={
                                                // form (upar ke call / list ka hissa)
                                                form.tripType ===
                                                // x (upar ke call / list ka hissa)
                                                x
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
                                        {/* JSX me value dikhate hain: x */}
                                        {
                                            // x (upar ke call / list ka hissa)
                                            x
                                        // JSX ke andar wale JS expression ka end
                                        }
                                    {/* </label>: ye element yahan band hota hai */}
                                    </label>
                                // function ka end
                                ),
                            // call ka end: .map(...) ke arguments yahan khatam
                            )}
                        {/* </div>: ye element yahan band hota hai */}
                        </div>
                    // ye bracket upar ke block / call ko band karta hai
                    )}
                    {/* <div> element: UI ka ek hissa, class "booking-fields-grid" */}
                    <div className="booking-fields-grid">
                        {/* .map: list ke har item ke liye ye UI banta hai */}
                        {(booking ===
                        // value: "flight"
                        "flight"
                            // ternary: shart sach ho to ye value / UI
                            ? [
                                  // list ka item: [ "from", "From", "text", ]
                                  [
                                      // list ka item: "from"
                                      "from",
                                      // list ka item: "From"
                                      "From",
                                      // list ka item: "text"
                                      "text",
                                  // list (array) ka end
                                  ],
                                  // list ka item: [ "to", "To", "text", ]
                                  [
                                      // list ka item: "to"
                                      "to",
                                      // list ka item: "To"
                                      "To",
                                      // list ka item: "text"
                                      "text",
                                  // list (array) ka end
                                  ],
                                  // list ka item: [ "date", "Departure", "date", ]
                                  [
                                      // list ka item: "date"
                                      "date",
                                      // list ka item: "Departure"
                                      "Departure",
                                      // list ka item: "date"
                                      "date",
                                  // list (array) ka end
                                  ],
                                  // spread (...): purane data ko yahan phailate hain
                                  ...(form.tripType ===
                                  // value: "One way"
                                  "One way"
                                      // ternary: shart sach ho to ye value / UI
                                      ? []
                                      // ternary: shart galat ho to ye value / UI
                                      : [
                                            // list ka item: [ "returnDate", "Return", "date", ]
                                            [
                                                // list ka item: "returnDate"
                                                "returnDate",
                                                // list ka item: "Return"
                                                "Return",
                                                // list ka item: "date"
                                                "date",
                                            // list (array) ka end
                                            ],
                                        // list (array) ka end
                                        ]),
                                  // list ka item: [ "travellers", "Travellers", "select...
                                  [
                                      // list ka item: "travellers"
                                      "travellers",
                                      // list ka item: "Travellers"
                                      "Travellers",
                                      // list ka item: "select"
                                      "select",
                                  // list (array) ka end
                                  ],
                                  // list ka item: [ "classType", "Cabin class", "select...
                                  [
                                      // list ka item: "classType"
                                      "classType",
                                      // list ka item: "Cabin class"
                                      "Cabin class",
                                      // list ka item: "select"
                                      "select",
                                  // list (array) ka end
                                  ],
                              // list (array) ka end
                              ]
                            // ternary: shart galat ho to ye value / UI
                            : booking ===
                                // value: "hotel"
                                "hotel"
                              // ternary: shart sach ho to ye value / UI
                              ? [
                                    // list ka item: [ "destination", "Destination", "text...
                                    [
                                        // list ka item: "destination"
                                        "destination",
                                        // list ka item: "Destination"
                                        "Destination",
                                        // list ka item: "text"
                                        "text",
                                    // list (array) ka end
                                    ],
                                    // list ka item: [ "checkIn", "Check-in", "date", ]
                                    [
                                        // list ka item: "checkIn"
                                        "checkIn",
                                        // list ka item: "Check-in"
                                        "Check-in",
                                        // list ka item: "date"
                                        "date",
                                    // list (array) ka end
                                    ],
                                    // list ka item: [ "checkOut", "Check-out", "date", ]
                                    [
                                        // list ka item: "checkOut"
                                        "checkOut",
                                        // list ka item: "Check-out"
                                        "Check-out",
                                        // list ka item: "date"
                                        "date",
                                    // list (array) ka end
                                    ],
                                    // list ka item: [ "rooms", "Rooms", "select", ]
                                    [
                                        // list ka item: "rooms"
                                        "rooms",
                                        // list ka item: "Rooms"
                                        "Rooms",
                                        // list ka item: "select"
                                        "select",
                                    // list (array) ka end
                                    ],
                                    // list ka item: [ "guests", "Guests", "select", ]
                                    [
                                        // list ka item: "guests"
                                        "guests",
                                        // list ka item: "Guests"
                                        "Guests",
                                        // list ka item: "select"
                                        "select",
                                    // list (array) ka end
                                    ],
                                // list (array) ka end
                                ]
                              // ternary: shart galat ho to ye value / UI
                              : [
                                    // list ka item: [ "from", "Pickup / From", "text", ]
                                    [
                                        // list ka item: "from"
                                        "from",
                                        // list ka item: "Pickup / From"
                                        "Pickup / From",
                                        // list ka item: "text"
                                        "text",
                                    // list (array) ka end
                                    ],
                                    // list ka item: [ "to", "Drop / To", "text", ]
                                    [
                                        // list ka item: "to"
                                        "to",
                                        // list ka item: "Drop / To"
                                        "Drop / To",
                                        // list ka item: "text"
                                        "text",
                                    // list (array) ka end
                                    ],
                                    // list ka item: [ "date", "Travel date", "date", ]
                                    [
                                        // list ka item: "date"
                                        "date",
                                        // list ka item: "Travel date"
                                        "Travel date",
                                        // list ka item: "date"
                                        "date",
                                    // list (array) ka end
                                    ],
                                    // list ka item: [ "travellers", "Passengers", "select...
                                    [
                                        // list ka item: "travellers"
                                        "travellers",
                                        // list ka item: "Passengers"
                                        "Passengers",
                                        // list ka item: "select"
                                        "select",
                                    // list (array) ka end
                                    ],
                                // list (array) ka end
                                ]
                        // call ka end: .map(...) ke arguments yahan khatam
                        ).map(
                            // argument: ([ name, label, type, ]) => ( <label ...
                            ([
                                // name (upar ke call / list ka hissa)
                                name,
                                // label (upar ke call / list ka hissa)
                                label,
                                // type (upar ke call / list ka hissa)
                                type,
                            // list (array) ka end
                            ]) => (
                                // <label> element: UI ka ek hissa
                                <label
                                    // key: list ke har item ki alag pehchaan
                                    key={
                                        // name (upar ke call / list ka hissa)
                                        name
                                    // JSX ke andar wale JS expression ka end
                                    }
                                // tag ka end: <label> ke props yahan khatam
                                >
                                    {/* JSX me value dikhate hain: label */}
                                    {
                                        // label (upar ke call / list ka hissa)
                                        label
                                    // JSX ke andar wale JS expression ka end
                                    }
                                    {/* ternary: type === "select" ke hisaab se alag UI dikhta hai */}
                                    {type ===
                                    // value: "select"
                                    "select" ? (
                                        // <select> element: UI ka ek hissa
                                        <select
                                            // props name = name dete hain
                                            name={
                                                // name (upar ke call / list ka hissa)
                                                name
                                            // JSX ke andar wale JS expression ka end
                                            }
                                            // value: input ki value (form[ name ])
                                            value={
                                                // form (upar ke call / list ka hissa)
                                                form[
                                                    // name (upar ke call / list ka hissa)
                                                    name
                                                // ye bracket upar ke block / call ko band karta hai
                                                ]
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
                                            {(name ===
                                            // value: "classType"
                                            "classType"
                                                // ternary: shart sach ho to ye value / UI
                                                ? [
                                                      // list ka item: "Economy"
                                                      "Economy",
                                                      // list ka item: "Premium economy"
                                                      "Premium economy",
                                                      // list ka item: "Business"
                                                      "Business",
                                                      // list ka item: "First class"
                                                      "First class",
                                                  // list (array) ka end
                                                  ]
                                                // ternary: shart galat ho to ye value / UI
                                                : name ===
                                                    // value: "rooms"
                                                    "rooms"
                                                  // ternary: shart sach ho to ye value / UI
                                                  ? [
                                                        // list ka item: "1"
                                                        "1",
                                                        // list ka item: "2"
                                                        "2",
                                                        // list ka item: "3"
                                                        "3",
                                                        // list ka item: "4+"
                                                        "4+",
                                                    // list (array) ka end
                                                    ]
                                                  // ternary: shart galat ho to ye value / UI
                                                  : name ===
                                                      // value: "guests"
                                                      "guests"
                                                    // ternary: shart sach ho to ye value / UI
                                                    ? [
                                                          // list ka item: "1"
                                                          "1",
                                                          // list ka item: "2"
                                                          "2",
                                                          // list ka item: "3"
                                                          "3",
                                                          // list ka item: "4"
                                                          "4",
                                                          // list ka item: "5+"
                                                          "5+",
                                                      // list (array) ka end
                                                      ]
                                                    // ternary: shart galat ho to ye value / UI
                                                    : [
                                                          // list ka item: "1"
                                                          "1",
                                                          // list ka item: "2"
                                                          "2",
                                                          // list ka item: "3"
                                                          "3",
                                                          // list ka item: "4"
                                                          "4",
                                                          // list ka item: "5+"
                                                          "5+",
                                                      // list (array) ka end
                                                      ]
                                            // call ka end: .map(...) ke arguments yahan khatam
                                            ).map(
                                                // argument: ( v, ) => ( <option key={ v } > { v }...
                                                (
                                                    // parameter: v
                                                    v,
                                                // function ka end
                                                ) => (
                                                    // <option> element: UI ka ek hissa
                                                    <option
                                                        // key: list ke har item ki alag pehchaan
                                                        key={
                                                            // v (upar ke call / list ka hissa)
                                                            v
                                                        // JSX ke andar wale JS expression ka end
                                                        }
                                                    // tag ka end: <option> ke props yahan khatam
                                                    >
                                                        {/* JSX me value dikhate hain: v */}
                                                        {
                                                            // v (upar ke call / list ka hissa)
                                                            v
                                                        // JSX ke andar wale JS expression ka end
                                                        }
                                                    {/* </option>: ye element yahan band hota hai */}
                                                    </option>
                                                // function ka end
                                                ),
                                            // call ka end: .map(...) ke arguments yahan khatam
                                            )}
                                        {/* </select>: ye element yahan band hota hai */}
                                        </select>
                                    // JSX ke andar wale JS expression ka end
                                    ) : (
                                        // <input> (self-closing) element: UI ka ek hissa
                                        <input
                                            // props required = name !== "returnDate" dete hain
                                            required={
                                                // name (upar ke call / list ka hissa)
                                                name !==
                                                // value: "returnDate"
                                                "returnDate"
                                            // JSX ke andar wale JS expression ka end
                                            }
                                            // props name = name dete hain
                                            name={
                                                // name (upar ke call / list ka hissa)
                                                name
                                            // JSX ke andar wale JS expression ka end
                                            }
                                            // type: element ka type (type)
                                            type={
                                                // type (upar ke call / list ka hissa)
                                                type
                                            // JSX ke andar wale JS expression ka end
                                            }
                                            // value: input ki value (form[ name ])
                                            value={
                                                // form (upar ke call / list ka hissa)
                                                form[
                                                    // name (upar ke call / list ka hissa)
                                                    name
                                                // ye bracket upar ke block / call ko band karta hai
                                                ]
                                            // JSX ke andar wale JS expression ka end
                                            }
                                            // prop onChange: ye event hone par ye function chalta hai
                                            onChange={
                                                // change (upar ke call / list ka hissa)
                                                change
                                            // JSX ke andar wale JS expression ka end
                                            }
                                            // placeholder: input khali ho to ye text dikhta hai
                                            placeholder={
                                                // label (upar ke call / list ka hissa)
                                                label
                                            // JSX ke andar wale JS expression ka end
                                            }
                                        // tag ka end: <input> ke props yahan khatam
                                        />
                                    // ye bracket upar ke block / call ko band karta hai
                                    )}
                                {/* </label>: ye element yahan band hota hai */}
                                </label>
                            // function ka end
                            ),
                        // call ka end: .map(...) ke arguments yahan khatam
                        )}
                    {/* </div>: ye element yahan band hota hai */}
                    </div>
                    {/* <div> element: UI ka ek hissa, class "booking-fields-grid travell..." */}
                    <div className="booking-fields-grid traveller-contact-grid">
                        {/* <label> element: UI ka ek hissa */}
                        <label>
                            Traveler
                            name
                            {/* <input> (self-closing) element: UI ka ek hissa */}
                            <input
                                // props required = true dete hain
                                required
                                // props name = "name" dete hain
                                name="name"
                                // value: input ki value (form.name)
                                value={
                                    // form (upar ke call / list ka hissa)
                                    form.name
                                // JSX ke andar wale JS expression ka end
                                }
                                // prop onChange: ye event hone par ye function chalta hai
                                onChange={
                                    // change (upar ke call / list ka hissa)
                                    change
                                // JSX ke andar wale JS expression ka end
                                }
                                // placeholder: input khali ho to ye text dikhta hai
                                placeholder="Full name as on ID"
                            // tag ka end: <input> ke props yahan khatam
                            />
                        {/* </label>: ye element yahan band hota hai */}
                        </label>
                        {/* <label> element: UI ka ek hissa */}
                        <label>
                            Email for
                            PDF
                            confirmation
                            {/* <input> (self-closing) element: UI ka ek hissa */}
                            <input
                                // props required = true dete hain
                                required
                                // type: element ka type ("email")
                                type="email"
                                // props name = "email" dete hain
                                name="email"
                                // value: input ki value (form.email)
                                value={
                                    // form (upar ke call / list ka hissa)
                                    form.email
                                // JSX ke andar wale JS expression ka end
                                }
                                // prop onChange: ye event hone par ye function chalta hai
                                onChange={
                                    // change (upar ke call / list ka hissa)
                                    change
                                // JSX ke andar wale JS expression ka end
                                }
                                // placeholder: input khali ho to ye text dikhta hai
                                placeholder="you@example.com"
                            // tag ka end: <input> ke props yahan khatam
                            />
                        {/* </label>: ye element yahan band hota hai */}
                        </label>
                        {/* <PhoneField> (self-closing) element: UI ka ek hissa */}
                        <PhoneField
                            // props label = "Phone number" dete hain
                            label="Phone number"
                            // props phone = form.phone dete hain
                            phone={
                                // form (upar ke call / list ka hissa)
                                form.phone
                            // JSX ke andar wale JS expression ka end
                            }
                            // props countryCode = form.countryCode dete hain
                            countryCode={
                                // form (upar ke call / list ka hissa)
                                form.countryCode
                            // JSX ke andar wale JS expression ka end
                            }
                            // prop onPhone: ye event hone par ye function chalta hai
                            onPhone={(
                                // parameter: v
                                v,
                            // function ka end
                            ) =>
                                // setForm (upar ke call / list ka hissa)
                                setForm(
                                    // argument: ( prev, ) => ({ ...prev, phone: v, })
                                    (
                                        // parameter: prev
                                        prev,
                                    // function ka end
                                    ) => ({
                                        // spread (...): purane data ko yahan phailate hain
                                        ...prev,
                                        // phone = v
                                        phone: v,
                                    // object ka end
                                    }),
                                // call ka end: setForm(...) ke arguments yahan khatam
                                )
                            // JSX ke andar wale JS expression ka end
                            }
                            // prop onCode: ye event hone par ye function chalta hai
                            onCode={(
                                // parameter: v
                                v,
                            // function ka end
                            ) =>
                                // setForm (upar ke call / list ka hissa)
                                setForm(
                                    // argument: ( prev, ) => ({ ...prev, countryCode:...
                                    (
                                        // parameter: prev
                                        prev,
                                    // function ka end
                                    ) => ({
                                        // spread (...): purane data ko yahan phailate hain
                                        ...prev,
                                        // countryCode = v
                                        countryCode:
                                            // v (upar ke call / list ka hissa)
                                            v,
                                    // object ka end
                                    }),
                                // call ka end: setForm(...) ke arguments yahan khatam
                                )
                            // JSX ke andar wale JS expression ka end
                            }
                        // tag ka end: <PhoneField> ke props yahan khatam
                        />
                    {/* </div>: ye element yahan band hota hai */}
                    </div>
                    {/* agar booking === "flight" sach ho to hi aage ka UI dikhta hai */}
                    {booking ===
                        // value: "flight"
                        "flight" && (
                        // <FlightDocuments> (self-closing) element: UI ka ek hissa
                        <FlightDocuments
                            // props travelDate = form.date dete hain
                            travelDate={
                                // form (upar ke call / list ka hissa)
                                form.date
                            // JSX ke andar wale JS expression ka end
                            }
                            // prop onChange: ye event hone par ye function chalta hai
                            onChange={
                                // setFlightDocs (upar ke call / list ka hissa)
                                setFlightDocs
                            // JSX ke andar wale JS expression ka end
                            }
                        // tag ka end: <FlightDocuments> ke props yahan khatam
                        />
                    // ye bracket upar ke block / call ko band karta hai
                    )}
                    {/* agar booking === "flight" sach ho to hi aage ka UI dikhta hai */}
                    {booking ===
                        // value: "flight"
                        "flight" && (
                        // <div> element: UI ka ek hissa, class "extra-options"
                        <div className="extra-options">
                            {/* <label> element: UI ka ek hissa */}
                            <label>
                                Checked
                                baggage
                                {/* <select> element: UI ka ek hissa */}
                                <select
                                    // props name = "bags" dete hain
                                    name="bags"
                                    // value: input ki value (form.bags)
                                    value={
                                        // form (upar ke call / list ka hissa)
                                        form.bags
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
                                    {/* <option> element: UI ka ek hissa */}
                                    <option>
                                        15
                                        kg
                                        included
                                    {/* </option>: ye element yahan band hota hai */}
                                    </option>
                                    {/* <option> element: UI ka ek hissa */}
                                    <option>
                                        20
                                        kg
                                    {/* </option>: ye element yahan band hota hai */}
                                    </option>
                                    {/* <option> element: UI ka ek hissa */}
                                    <option>
                                        25
                                        kg
                                    {/* </option>: ye element yahan band hota hai */}
                                    </option>
                                    {/* <option> element: UI ka ek hissa */}
                                    <option>
                                        30
                                        kg
                                    {/* </option>: ye element yahan band hota hai */}
                                    </option>
                                {/* </select>: ye element yahan band hota hai */}
                                </select>
                            {/* </label>: ye element yahan band hota hai */}
                            </label>
                            {/* <label> element: UI ka ek hissa */}
                            <label>
                                Extra
                                luggage
                                {/* <select> element: UI ka ek hissa */}
                                <select
                                    // props name = "extraBag" dete hain
                                    name="extraBag"
                                    // value: input ki value (form.extraBag)
                                    value={
                                        // form (upar ke call / list ka hissa)
                                        form.extraBag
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
                                    {/* <option> element: UI ka ek hissa */}
                                    <option>
                                        No
                                        extra
                                        baggage
                                    {/* </option>: ye element yahan band hota hai */}
                                    </option>
                                    {/* <option> element: UI ka ek hissa */}
                                    <option>
                                        Add
                                        5
                                        kg
                                    {/* </option>: ye element yahan band hota hai */}
                                    </option>
                                    {/* <option> element: UI ka ek hissa */}
                                    <option>
                                        Add
                                        10
                                        kg
                                    {/* </option>: ye element yahan band hota hai */}
                                    </option>
                                    {/* <option> element: UI ka ek hissa */}
                                    <option>
                                        Add
                                        15
                                        kg
                                    {/* </option>: ye element yahan band hota hai */}
                                    </option>
                                {/* </select>: ye element yahan band hota hai */}
                                </select>
                            {/* </label>: ye element yahan band hota hai */}
                            </label>
                            {/* <label> element: UI ka ek hissa */}
                            <label>
                                Seat
                                selection
                                {/* <select> element: UI ka ek hissa */}
                                <select
                                    // props name = "seat" dete hain
                                    name="seat"
                                    // value: input ki value (form.seat)
                                    value={
                                        // form (upar ke call / list ka hissa)
                                        form.seat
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
                                    {/* <option> element: UI ka ek hissa */}
                                    <option>
                                        Any
                                        available
                                    {/* </option>: ye element yahan band hota hai */}
                                    </option>
                                    {/* <option> element: UI ka ek hissa */}
                                    <option>
                                        Window
                                        seat
                                    {/* </option>: ye element yahan band hota hai */}
                                    </option>
                                    {/* <option> element: UI ka ek hissa */}
                                    <option>
                                        Aisle
                                        seat
                                    {/* </option>: ye element yahan band hota hai */}
                                    </option>
                                    {/* <option> element: UI ka ek hissa */}
                                    <option>
                                        Extra
                                        legroom
                                    {/* </option>: ye element yahan band hota hai */}
                                    </option>
                                    {/* <option> element: UI ka ek hissa */}
                                    <option>
                                        Front
                                        row
                                    {/* </option>: ye element yahan band hota hai */}
                                    </option>
                                {/* </select>: ye element yahan band hota hai */}
                                </select>
                            {/* </label>: ye element yahan band hota hai */}
                            </label>
                        {/* </div>: ye element yahan band hota hai */}
                        </div>
                    // ye bracket upar ke block / call ko band karta hai
                    )}
                    {/* <div> element: UI ka ek hissa, class "booking-bottom" */}
                    <div className="booking-bottom">
                        {/* <p> element: UI ka ek hissa */}
                        <p>
                            {/* <ShieldCheck> (self-closing) element: UI ka ek hissa */}
                            <ShieldCheck
                                // props size = 14 dete hain
                                size={
                                    // value: 14
                                    14
                                // JSX ke andar wale JS expression ka end
                                }
                            // tag ka end: <ShieldCheck> ke props yahan khatam
                            />{" "}
                            {/* supported booking par OTP + payment ka note, baaki par purana note */}
                            {["flight", "hotel", "bus", "train", "rental"].includes(booking)
                                // ternary: shart sach ho to ye value / UI
                                ? "You confirm with an OTP sent to your email, then pay online. Your ticket and seat numbers are issued right after payment."
                                // ternary: shart galat ho to ye value / UI
                                : "Your preferences will be saved as a booking request. Provider confirmation is required for ticket issuance."}
                        {/* </p>: ye element yahan band hota hai */}
                        </p>
                        {/* <button> element: UI ka ek hissa, class "primary-btn" */}
                        <button
                            // className: is element par CSS class lagate hain ("primary-btn")
                            className="primary-btn"
                            // type: element ka type ("submit")
                            type="submit"
                        // tag ka end: <button> ke props yahan khatam
                        >
                            {/* ternary: booking === "flight" ke hisaab se alag UI dikhta hai */}
                            {booking ===
                            // value: "flight"
                            "flight"
                                // ternary: shart sach ho to ye value / UI
                                ? "Book flight and pay"
                                // ternary: shart galat ho to ye value / UI
                                : booking ===
                                    // value: "hotel"
                                    "hotel"
                                  // ternary: shart sach ho to ye value / UI
                                  ? "Book stay and pay"
                                  // ternary: shart galat ho to ye value / UI
                                  : ["bus", "train", "rental"].includes(booking)
                                    // ternary: bus / train / rental ka button text
                                    ? "Book and pay"
                                    // ternary: baaki sab ke liye pehle jaisa text
                                    : "Continue"}{" "}
                            {/* <ArrowUpRight> (self-closing) element: UI ka ek hissa */}
                            <ArrowUpRight
                                // props size = 16 dete hain
                                size={
                                    // value: 16
                                    16
                                // JSX ke andar wale JS expression ka end
                                }
                            // tag ka end: <ArrowUpRight> ke props yahan khatam
                            />
                        {/* </button>: ye element yahan band hota hai */}
                        </button>
                    {/* </div>: ye element yahan band hota hai */}
                    </div>
                {/* </motion.form>: ye element yahan band hota hai */}
                </motion.form>
            // ye bracket upar ke block / call ko band karta hai
            )}
            {/* agar slug === "hotels" || slug === "r... sach ho to hi aage ka UI dikhta hai */}
            {(slug === "hotels" ||
                // slug (upar ke call / list ka hissa)
                slug === "rental") && (
                // <div> element: UI ka ek hissa, class "sort-toolbar"
                <div className="sort-toolbar">
                    {/* <span> element: UI ka ek hissa */}
                    <span>
                        {/* <SlidersHorizontal> (self-closing) element: UI ka ek hissa */}
                        <SlidersHorizontal
                            // props size = 15 dete hain
                            size={15}
                        // tag ka end: <SlidersHorizontal> ke props yahan khatam
                        />{" "}
                        Refine your
                        options
                    {/* </span>: ye element yahan band hota hai */}
                    </span>
                    {/* <select> element: UI ka ek hissa */}
                    <select
                        // value: input ki value (sort)
                        value={sort}
                        // prop onChange: ye event hone par ye function chalta hai
                        onChange={(e) =>
                            // setSort (upar ke call / list ka hissa)
                            setSort(
                                // e (upar ke call / list ka hissa)
                                e.target
                                    // chain: pichle result par .value call karte hain
                                    .value,
                            // call ka end: setSort(...) ke arguments yahan khatam
                            )
                        // JSX ke andar wale JS expression ka end
                        }
                    // tag ka end: <select> ke props yahan khatam
                    >
                        {/* <option> element: UI ka ek hissa */}
                        <option>
                            Recommended
                        {/* </option>: ye element yahan band hota hai */}
                        </option>
                        {/* <option> element: UI ka ek hissa */}
                        <option>
                            Price: low
                            to high
                        {/* </option>: ye element yahan band hota hai */}
                        </option>
                        {/* <option> element: UI ka ek hissa */}
                        <option>
                            Price: high
                            to low
                        {/* </option>: ye element yahan band hota hai */}
                        </option>
                        {/* <option> element: UI ka ek hissa */}
                        <option>
                            Name A-Z
                        {/* </option>: ye element yahan band hota hai */}
                        </option>
                    {/* </select>: ye element yahan band hota hai */}
                    </select>
                    {/* <select> element: UI ka ek hissa */}
                    <select
                        // value: input ki value (filter)
                        value={filter}
                        // prop onChange: ye event hone par ye function chalta hai
                        onChange={(e) =>
                            // setFilter (upar ke call / list ka hissa)
                            setFilter(
                                // e (upar ke call / list ka hissa)
                                e.target
                                    // chain: pichle result par .value call karte hain
                                    .value,
                            // call ka end: setFilter(...) ke arguments yahan khatam
                            )
                        // JSX ke andar wale JS expression ka end
                        }
                    // tag ka end: <select> ke props yahan khatam
                    >
                        {/* <option> element: UI ka ek hissa */}
                        <option>
                            All
                        {/* </option>: ye element yahan band hota hai */}
                        </option>
                        {/* .map: list ke har item ke liye ye UI banta hai */}
                        {(slug ===
                        // value: "hotels"
                        "hotels"
                            // ternary: shart sach ho to ye value / UI
                            ? [
                                  // list ka item: "Luxury"
                                  "Luxury",
                                  // list ka item: "Heritage"
                                  "Heritage",
                                  // list ka item: "City hotel"
                                  "City hotel",
                              // list (array) ka end
                              ]
                            // ternary: shart galat ho to ye value / UI
                            : [
                                  // list ka item: "Compact"
                                  "Compact",
                                  // list ka item: "SUV"
                                  "SUV",
                                  // list ka item: "Premium"
                                  "Premium",
                              // list (array) ka end
                              ]
                        // call ka end: .map(...) ke arguments yahan khatam
                        ).map((x) => (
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
                {/* </div>: ye element yahan band hota hai */}
                </div>
            // ye bracket upar ke block / call ko band karta hai
            )}
            {/* agar slug === "profile" || slug === "... sach ho to hi aage ka UI dikhta hai */}
            {(slug === "profile" ||
                // slug (upar ke call / list ka hissa)
                slug === "contact" ||
                // slug (upar ke call / list ka hissa)
                slug === "safety" ||
                // slug (upar ke call / list ka hissa)
                slug === "support" ||
                // slug (upar ke call / list ka hissa)
                slug ===
                    // value: "customer-service"
                    "customer-service" ||
                // slug (upar ke call / list ka hissa)
                slug ===
                    // value: "forgot-password"
                    "forgot-password") && (
                // <form> element: UI ka ek hissa, class "feature-form"
                <form
                    // className: is element par CSS class lagate hain ("feature-form")
                    className="feature-form"
                    // prop onSubmit: ye event hone par ye function chalta hai
                    onSubmit={
                        // slug (upar ke call / list ka hissa)
                        slug ===
                        // value: "profile"
                        "profile"
                            // ternary: shart sach ho to ye value / UI
                            ? saveProfile
                            // ternary: shart galat ho to ye value / UI
                            : submit
                    // JSX ke andar wale JS expression ka end
                    }
                // tag ka end: <form> ke props yahan khatam
                >
                    {/* <h2> element: UI ka ek hissa */}
                    <h2>
                        {/* ternary: slug === "profile" ke hisaab se alag UI dikhta hai */}
                        {slug ===
                        // value: "profile"
                        "profile"
                            // ternary: shart sach ho to ye value / UI
                            ? "Profile information"
                            // ternary: shart galat ho to ye value / UI
                            : slug ===
                                // value: "safety"
                                "safety"
                              // ternary: shart sach ho to ye value / UI
                              ? "Trusted emergency contacts"
                              // ternary: shart galat ho to ye value / UI
                              : slug ===
                                  // value: "forgot-password"
                                  "forgot-password"
                                // ternary: shart sach ho to ye value / UI
                                ? "Reset your password"
                                // ternary: shart galat ho to ye value / UI
                                : "Send us a message"}
                    {/* </h2>: ye element yahan band hota hai */}
                    </h2>
                    {/* agar slug === "profile" sach ho to hi aage ka UI dikhta hai */}
                    {slug ===
                        // value: "profile"
                        "profile" && (
                        // <div> element: UI ka ek hissa, class "avatar-upload"
                        <div className="avatar-upload">
                            {/* <div> element: UI ka ek hissa, class "profile-avatar-preview" */}
                            <div className="profile-avatar-preview">
                                {/* ternary: avatar ke hisaab se alag UI dikhta hai */}
                                {avatar ? (
                                    // <img> (self-closing) element: UI ka ek hissa
                                    <img
                                        // src: image / video ka path (avatar)
                                        src={
                                            // avatar (upar ke call / list ka hissa)
                                            avatar
                                        // JSX ke andar wale JS expression ka end
                                        }
                                        // alt: image ka naam (screen reader ke liye)
                                        alt="Profile avatar"
                                    // tag ka end: <img> ke props yahan khatam
                                    />
                                // JSX ke andar wale JS expression ka end
                                ) : (
                                    // (
                                    (
                                        // form (upar ke call / list ka hissa)
                                        form.name ||
                                        // value: "R"
                                        "R"
                                    // call ka end: .slice(...) ke arguments yahan khatam
                                    )
                                        // .slice: list ke items par kaam karta hai
                                        .slice(
                                            // argument: 0
                                            0,
                                            // argument: 1
                                            1,
                                        // call ka end: .slice(...) ke arguments yahan khatam
                                        )
                                        // chain: pichle result par .toUpperCase call karte hain
                                        .toUpperCase()
                                // ye bracket upar ke block / call ko band karta hai
                                )}
                            {/* </div>: ye element yahan band hota hai */}
                            </div>
                            {/* <div> element: UI ka ek hissa, class "avatar-actions" */}
                            <div className="avatar-actions">
                                {/* <div> element: UI ka ek hissa, class "avatar-buttons" */}
                                <div className="avatar-buttons">
                                    {/* <label> element: UI ka ek hissa, class "upload-button" */}
                                    <label className="upload-button">
                                        {/* <Upload> (self-closing) element: UI ka ek hissa */}
                                        <Upload
                                            // props size = 15 dete hain
                                            size={
                                                // value: 15
                                                15
                                            // JSX ke andar wale JS expression ka end
                                            }
                                        // tag ka end: <Upload> ke props yahan khatam
                                        />{" "}
                                        {/* ternary: avatar ke hisaab se alag UI dikhta hai */}
                                        {avatar
                                            // ternary: shart sach ho to ye value / UI
                                            ? "Change photo"
                                            // ternary: shart galat ho to ye value / UI
                                            : "Upload profile photo"}
                                        {/* <input> (self-closing) element: UI ka ek hissa */}
                                        <input
                                            // type: element ka type ("file")
                                            type="file"
                                            // props accept = "image/*" dete hain
                                            accept="image/*"
                                            // prop onChange: ye event hone par ye function chalta hai
                                            onChange={
                                                // upload (upar ke call / list ka hissa)
                                                upload
                                            // JSX ke andar wale JS expression ka end
                                            }
                                        // tag ka end: <input> ke props yahan khatam
                                        />
                                    {/* </label>: ye element yahan band hota hai */}
                                    </label>
                                    {/* ternary: avatar ke hisaab se alag UI dikhta hai */}
                                    {avatar ? (
                                        // <button> element: UI ka ek hissa, class "avatar-remove"
                                        <button
                                            // type: element ka type ("button")
                                            type="button"
                                            // className: is element par CSS class lagate hain ("avatar-remove")
                                            className="avatar-remove"
                                            // prop onClick: ye event hone par ye function chalta hai
                                            onClick={() =>
                                                // setAvatar (upar ke call / list ka hissa)
                                                setAvatar(
                                                    // argument: ""
                                                    "",
                                                // call ka end: setAvatar(...) ke arguments yahan khatam
                                                )
                                            // JSX ke andar wale JS expression ka end
                                            }
                                        // tag ka end: <button> ke props yahan khatam
                                        >
                                            Remove
                                        {/* </button>: ye element yahan band hota hai */}
                                        </button>
                                    // JSX ke andar wale JS expression ka end
                                    ) : null}
                                {/* </div>: ye element yahan band hota hai */}
                                </div>
                                {/* <small> element: UI ka ek hissa */}
                                <small>
                                    {/* ternary: avatar ke hisaab se alag UI dikhta hai */}
                                    {avatar
                                        // ternary: shart sach ho to ye value / UI
                                        ? "Your photo is shown above. Press Save profile to keep it."
                                        // ternary: shart galat ho to ye value / UI
                                        : "JPG or PNG. It will also show in the header."}
                                {/* </small>: ye element yahan band hota hai */}
                                </small>
                            {/* </div>: ye element yahan band hota hai */}
                            </div>
                        {/* </div>: ye element yahan band hota hai */}
                        </div>
                    // ye bracket upar ke block / call ko band karta hai
                    )}
                    {/* .map: list ke har item ke liye ye UI banta hai */}
                    {(slug === "safety"
                        // ternary: shart sach ho to ye value / UI
                        ? [
                              // list ka item: [ "emergency1", "Family phone number ...
                              [
                                  // list ka item: "emergency1"
                                  "emergency1",
                                  // list ka item: "Family phone number 1"
                                  "Family phone number 1",
                                  // list ka item: "tel"
                                  "tel",
                              // list (array) ka end
                              ],
                              // list ka item: [ "emergency2", "Family phone number ...
                              [
                                  // list ka item: "emergency2"
                                  "emergency2",
                                  // list ka item: "Family phone number 2 (optional)"
                                  "Family phone number 2 (optional)",
                                  // list ka item: "tel"
                                  "tel",
                              // list (array) ka end
                              ],
                              // list ka item: [ "emergencyEmail", "Emergency email ...
                              [
                                  // list ka item: "emergencyEmail"
                                  "emergencyEmail",
                                  // list ka item: "Emergency email (optional)"
                                  "Emergency email (optional)",
                                  // list ka item: "email"
                                  "email",
                              // list (array) ka end
                              ],
                          // list (array) ka end
                          ]
                        // ternary: shart galat ho to ye value / UI
                        : slug ===
                            // value: "forgot-password"
                            "forgot-password"
                          // ternary: shart sach ho to ye value / UI
                          ? [
                                // list ka item: [ "email", "Registered email address"...
                                [
                                    // list ka item: "email"
                                    "email",
                                    // list ka item: "Registered email address"
                                    "Registered email address",
                                    // list ka item: "email"
                                    "email",
                                // list (array) ka end
                                ],
                            // list (array) ka end
                            ]
                          // ternary: shart galat ho to ye value / UI
                          : slug ===
                                  // value: "contact"
                                  "contact" ||
                              // slug (upar ke call / list ka hissa)
                              slug ===
                                  // value: "support"
                                  "support" ||
                              // slug (upar ke call / list ka hissa)
                              slug ===
                                  // value: "customer-service"
                                  "customer-service"
                            // ternary: shart sach ho to ye value / UI
                            ? [
                                  // list ka item: [ "name", "Your name", "text", ]
                                  [
                                      // list ka item: "name"
                                      "name",
                                      // list ka item: "Your name"
                                      "Your name",
                                      // list ka item: "text"
                                      "text",
                                  // list (array) ka end
                                  ],
                                  // list ka item: [ "email", "Email address", "email", ]
                                  [
                                      // list ka item: "email"
                                      "email",
                                      // list ka item: "Email address"
                                      "Email address",
                                      // list ka item: "email"
                                      "email",
                                  // list (array) ka end
                                  ],
                                  // list ka item: [ "phone", "Phone (optional)", "tel", ]
                                  [
                                      // list ka item: "phone"
                                      "phone",
                                      // list ka item: "Phone (optional)"
                                      "Phone (optional)",
                                      // list ka item: "tel"
                                      "tel",
                                  // list (array) ka end
                                  ],
                              // list (array) ka end
                              ]
                            // ternary: shart galat ho to ye value / UI
                            : [
                                  // list ka item: [ "name", "Full name", "text", ]
                                  [
                                      // list ka item: "name"
                                      "name",
                                      // list ka item: "Full name"
                                      "Full name",
                                      // list ka item: "text"
                                      "text",
                                  // list (array) ka end
                                  ],
                                  // list ka item: [ "email", "Email address", "email", ]
                                  [
                                      // list ka item: "email"
                                      "email",
                                      // list ka item: "Email address"
                                      "Email address",
                                      // list ka item: "email"
                                      "email",
                                  // list (array) ka end
                                  ],
                                  // list ka item: [ "phone", "Phone number", "tel", ]
                                  [
                                      // list ka item: "phone"
                                      "phone",
                                      // list ka item: "Phone number"
                                      "Phone number",
                                      // list ka item: "tel"
                                      "tel",
                                  // list (array) ka end
                                  ],
                              // list (array) ka end
                              ]
                    // call ka end: .map(...) ke arguments yahan khatam
                    ).map(
                        // argument: ([n, l, t]) => n === "phone" ? ( <Pho...
                        ([n, l, t]) =>
                            // n (upar ke call / list ka hissa)
                            n ===
                            // value: "phone"
                            "phone" ? (
                                // <PhoneField> (self-closing) element: UI ka ek hissa
                                <PhoneField
                                    // key: list ke har item ki alag pehchaan
                                    key={
                                        // n (upar ke call / list ka hissa)
                                        n
                                    // JSX ke andar wale JS expression ka end
                                    }
                                    // props label = l dete hain
                                    label={
                                        // l (upar ke call / list ka hissa)
                                        l
                                    // JSX ke andar wale JS expression ka end
                                    }
                                    // props phone = form.phone dete hain
                                    phone={
                                        // form (upar ke call / list ka hissa)
                                        form.phone
                                    // JSX ke andar wale JS expression ka end
                                    }
                                    // props countryCode = form.countryCode dete hain
                                    countryCode={
                                        // form (upar ke call / list ka hissa)
                                        form.countryCode
                                    // JSX ke andar wale JS expression ka end
                                    }
                                    // prop onPhone: ye event hone par ye function chalta hai
                                    onPhone={(
                                        // parameter: v
                                        v,
                                    // function ka end
                                    ) =>
                                        // setForm (upar ke call / list ka hissa)
                                        setForm(
                                            // argument: ( prev, ) => ({ ...prev, phone: v, })
                                            (
                                                // parameter: prev
                                                prev,
                                            // function ka end
                                            ) => ({
                                                // spread (...): purane data ko yahan phailate hain
                                                ...prev,
                                                // phone = v
                                                phone: v,
                                            // object ka end
                                            }),
                                        // call ka end: setForm(...) ke arguments yahan khatam
                                        )
                                    // JSX ke andar wale JS expression ka end
                                    }
                                    // prop onCode: ye event hone par ye function chalta hai
                                    onCode={(
                                        // parameter: v
                                        v,
                                    // function ka end
                                    ) =>
                                        // setForm (upar ke call / list ka hissa)
                                        setForm(
                                            // argument: ( prev, ) => ({ ...prev, countryCode:...
                                            (
                                                // parameter: prev
                                                prev,
                                            // function ka end
                                            ) => ({
                                                // spread (...): purane data ko yahan phailate hain
                                                ...prev,
                                                // countryCode = v
                                                countryCode:
                                                    // v (upar ke call / list ka hissa)
                                                    v,
                                            // object ka end
                                            }),
                                        // call ka end: setForm(...) ke arguments yahan khatam
                                        )
                                    // JSX ke andar wale JS expression ka end
                                    }
                                // tag ka end: <PhoneField> ke props yahan khatam
                                />
                            // function ka end
                            ) : (
                                // <label> element: UI ka ek hissa
                                <label
                                    // key: list ke har item ki alag pehchaan
                                    key={
                                        // n (upar ke call / list ka hissa)
                                        n
                                    // JSX ke andar wale JS expression ka end
                                    }
                                // tag ka end: <label> ke props yahan khatam
                                >
                                    {/* JSX me value dikhate hain: l */}
                                    {l}
                                    {/* <input> (self-closing) element: UI ka ek hissa */}
                                    <input
                                        // props name = n dete hain
                                        name={
                                            // n (upar ke call / list ka hissa)
                                            n
                                        // JSX ke andar wale JS expression ka end
                                        }
                                        // type: element ka type (t)
                                        type={
                                            // t (upar ke call / list ka hissa)
                                            t
                                        // JSX ke andar wale JS expression ka end
                                        }
                                        // value: input ki value (form[ n ])
                                        value={
                                            // form (upar ke call / list ka hissa)
                                            form[
                                                // n (upar ke call / list ka hissa)
                                                n
                                            // ye bracket upar ke block / call ko band karta hai
                                            ]
                                        // JSX ke andar wale JS expression ka end
                                        }
                                        // prop onChange: ye event hone par ye function chalta hai
                                        onChange={
                                            // change (upar ke call / list ka hissa)
                                            change
                                        // JSX ke andar wale JS expression ka end
                                        }
                                        // props readOnly = slug === "profile" && n === "email" dete hain
                                        readOnly={
                                            // slug (upar ke call / list ka hissa)
                                            slug ===
                                                // value: "profile"
                                                "profile" &&
                                            // n (upar ke call / list ka hissa)
                                            n ===
                                                // value: "email"
                                                "email"
                                        // JSX ke andar wale JS expression ka end
                                        }
                                        // props required = n === "emergency1" || n === "name" ||... dete hain
                                        required={
                                            // n (upar ke call / list ka hissa)
                                            n ===
                                                // value: "emergency1"
                                                "emergency1" ||
                                            // n (upar ke call / list ka hissa)
                                            n ===
                                                // value: "name"
                                                "name" ||
                                            // n (upar ke call / list ka hissa)
                                            n ===
                                                // value: "email"
                                                "email"
                                        // JSX ke andar wale JS expression ka end
                                        }
                                    // tag ka end: <input> ke props yahan khatam
                                    />
                                {/* </label>: ye element yahan band hota hai */}
                                </label>
                            // ye bracket upar ke block / call ko band karta hai
                            ),
                    // call ka end: .map(...) ke arguments yahan khatam
                    )}
                    {/* agar slug === "profile" sach ho to hi aage ka UI dikhta hai */}
                    {slug ===
                        // value: "profile"
                        "profile" && (
                        // <div> element: UI ka ek hissa, class "pf-row"
                        <div className="pf-row">
                            {/* <label> element: UI ka ek hissa */}
                            <label>
                                Preferred
                                language
                                {/* <select> element: UI ka ek hissa */}
                                <select
                                    // props name = "preferredLanguage" dete hain
                                    name="preferredLanguage"
                                    // value: input ki value (form.preferredLanguage)
                                    value={
                                        // form (upar ke call / list ka hissa)
                                        form.preferredLanguage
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
                                    {/* <option> element: UI ka ek hissa */}
                                    <option value="en">
                                        English
                                    {/* </option>: ye element yahan band hota hai */}
                                    </option>
                                    {/* <option> element: UI ka ek hissa */}
                                    <option value="hi">
                                        Hindi
                                    {/* </option>: ye element yahan band hota hai */}
                                    </option>
                                    {/* <option> element: UI ka ek hissa */}
                                    <option value="es">
                                        Spanish
                                    {/* </option>: ye element yahan band hota hai */}
                                    </option>
                                    {/* <option> element: UI ka ek hissa */}
                                    <option value="fr">
                                        French
                                    {/* </option>: ye element yahan band hota hai */}
                                    </option>
                                    {/* <option> element: UI ka ek hissa */}
                                    <option value="de">
                                        German
                                    {/* </option>: ye element yahan band hota hai */}
                                    </option>
                                    {/* <option> element: UI ka ek hissa */}
                                    <option value="ar">
                                        Arabic
                                    {/* </option>: ye element yahan band hota hai */}
                                    </option>
                                {/* </select>: ye element yahan band hota hai */}
                                </select>
                            {/* </label>: ye element yahan band hota hai */}
                            </label>
                            {/* <label> element: UI ka ek hissa */}
                            <label>
                                Preferred
                                currency
                                {/* <select> element: UI ka ek hissa */}
                                <select
                                    // props name = "preferredCurrency" dete hain
                                    name="preferredCurrency"
                                    // value: input ki value (form.preferredCurrency)
                                    value={
                                        // form (upar ke call / list ka hissa)
                                        form.preferredCurrency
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
                                    {/* <option> element: UI ka ek hissa */}
                                    <option value="INR">
                                        INR
                                    {/* </option>: ye element yahan band hota hai */}
                                    </option>
                                    {/* <option> element: UI ka ek hissa */}
                                    <option value="USD">
                                        USD
                                    {/* </option>: ye element yahan band hota hai */}
                                    </option>
                                    {/* <option> element: UI ka ek hissa */}
                                    <option value="EUR">
                                        EUR
                                    {/* </option>: ye element yahan band hota hai */}
                                    </option>
                                    {/* <option> element: UI ka ek hissa */}
                                    <option value="GBP">
                                        GBP
                                    {/* </option>: ye element yahan band hota hai */}
                                    </option>
                                    {/* <option> element: UI ka ek hissa */}
                                    <option value="AED">
                                        AED
                                    {/* </option>: ye element yahan band hota hai */}
                                    </option>
                                {/* </select>: ye element yahan band hota hai */}
                                </select>
                            {/* </label>: ye element yahan band hota hai */}
                            </label>
                        {/* </div>: ye element yahan band hota hai */}
                        </div>
                    // ye bracket upar ke block / call ko band karta hai
                    )}
                    {/* agar [ "contact", "support", "custome... sach ho to hi aage ka UI dikhta hai */}
                    {[
                        // list ka item: "contact"
                        "contact",
                        // list ka item: "support"
                        "support",
                        // list ka item: "customer-service"
                        "customer-service",
                    // list (array) ka end
                    ].includes(
                        // argument: slug
                        slug,
                    // call ka end: .includes(...) ke arguments yahan khatam
                    ) && (
                        // <label> element: UI ka ek hissa
                        <label>
                            Your message
                            {/* <textarea> (self-closing) element: UI ka ek hissa */}
                            <textarea
                                // props name = "message" dete hain
                                name="message"
                                // value: input ki value (form.message)
                                value={
                                    // form (upar ke call / list ka hissa)
                                    form.message
                                // JSX ke andar wale JS expression ka end
                                }
                                // prop onChange: ye event hone par ye function chalta hai
                                onChange={
                                    // change (upar ke call / list ka hissa)
                                    change
                                // JSX ke andar wale JS expression ka end
                                }
                                // props required = true dete hain
                                required
                            // tag ka end: <textarea> ke props yahan khatam
                            />
                        {/* </label>: ye element yahan band hota hai */}
                        </label>
                    // ye bracket upar ke block / call ko band karta hai
                    )}
                    {/* agar slug === "safety" sach ho to hi aage ka UI dikhta hai */}
                    {slug ===
                        // value: "safety"
                        "safety" && (
                        // <p> element: UI ka ek hissa, class "form-note"
                        <p className="form-note">
                            SOS only
                            opens your
                            device's
                            call, SMS or
                            email app.
                            It does not
                            automatically
                            dispatch
                            emergency
                            services or
                            share your
                            location.
                        {/* </p>: ye element yahan band hota hai */}
                        </p>
                    // ye bracket upar ke block / call ko band karta hai
                    )}
                    {/* <button> element: UI ka ek hissa, class "primary-btn" */}
                    <button className="primary-btn">
                        {/* ternary: slug === "profile" ke hisaab se alag UI dikhta hai */}
                        {slug ===
                        // value: "profile"
                        "profile"
                            // ternary: shart sach ho to ye value / UI
                            ? "Save profile"
                            // ternary: shart galat ho to ye value / UI
                            : slug ===
                                // value: "safety"
                                "safety"
                              // ternary: shart sach ho to ye value / UI
                              ? "Save emergency contacts"
                              // ternary: shart galat ho to ye value / UI
                              : slug ===
                                  // value: "forgot-password"
                                  "forgot-password"
                                // ternary: shart sach ho to ye value / UI
                                ? "Request reset link"
                                // ternary: shart galat ho to ye value / UI
                                : "Send message"}{" "}
                        {/* <ArrowUpRight> (self-closing) element: UI ka ek hissa */}
                        <ArrowUpRight
                            // props size = 16 dete hain
                            size={16}
                        // tag ka end: <ArrowUpRight> ke props yahan khatam
                        />
                    {/* </button>: ye element yahan band hota hai */}
                    </button>
                {/* </form>: ye element yahan band hota hai */}
                </form>
            // ye bracket upar ke block / call ko band karta hai
            )}
            {/* agar slug === "profile" sach ho to hi aage ka UI dikhta hai */}
            {slug === "profile" && (
                // <DocumentsPanel> (self-closing) element: UI ka ek hissa
                <DocumentsPanel />
            // ye bracket upar ke block / call ko band karta hai
            )}
            {/* agar slug === "safety" sach ho to hi aage ka UI dikhta hai */}
            {slug === "safety" && (
                // <div> element: UI ka ek hissa, class "sos-quick-actions"
                <div className="sos-quick-actions">
                    {/* <a> element: UI ka ek hissa */}
                    <a href="tel:112">
                        Call emergency
                        number 112
                    {/* </a>: ye element yahan band hota hai */}
                    </a>
                    {/* <a> element: UI ka ek hissa */}
                    <a href="sms:">
                        Open SMS app
                    {/* </a>: ye element yahan band hota hai */}
                    </a>
                    {/* <a> element: UI ka ek hissa */}
                    <a href="mailto:">
                        Open email app
                    {/* </a>: ye element yahan band hota hai */}
                    </a>
                {/* </div>: ye element yahan band hota hai */}
                </div>
            // ye bracket upar ke block / call ko band karta hai
            )}
            {/* agar data.cards sach ho to hi aage ka UI dikhta hai */}
            {data.cards && (
                // <div> element: UI ka ek hissa, class "feature-cards-grid"
                <div className="feature-cards-grid">
                    {/* .map: list ke har item ke liye ye UI banta hai */}
                    {sortedCards.map(
                        // argument: (c, i) => ( <motion.div whileHover={{...
                        (c, i) => (
                            // <motion.div> element: UI ka ek hissa, class "feature-info-card"
                            <motion.div
                                // props whileHover = { y: -5, } dete hain
                                whileHover={{
                                    // y = -5
                                    y: -5,
                                // object ka end
                                }}
                                // className: is element par CSS class lagate hain ("feature-info-card")
                                className="feature-info-card"
                                // key: list ke har item ki alag pehchaan
                                key={
                                    // c (upar ke call / list ka hissa)
                                    c[0]
                                // JSX ke andar wale JS expression ka end
                                }
                            // tag ka end: <motion.div> ke props yahan khatam
                            >
                                {/* <span> element: UI ka ek hissa, class "card-number" */}
                                <span className="card-number">
                                    0
                                    {/* JSX me value dikhate hain: i + 1 */}
                                    {i +
                                        // value: 1
                                        1}
                                {/* </span>: ye element yahan band hota hai */}
                                </span>
                                {/* <h3> element: UI ka ek hissa */}
                                <h3>
                                    {/* JSX me value dikhate hain: c[0] */}
                                    {
                                        // c (upar ke call / list ka hissa)
                                        c[0]
                                    // JSX ke andar wale JS expression ka end
                                    }
                                {/* </h3>: ye element yahan band hota hai */}
                                </h3>
                                {/* <p> element: UI ka ek hissa */}
                                <p>
                                    {/* JSX me value dikhate hain: c[1] */}
                                    {
                                        // c (upar ke call / list ka hissa)
                                        c[1]
                                    // JSX ke andar wale JS expression ka end
                                    }
                                {/* </p>: ye element yahan band hota hai */}
                                </p>
                                {/* <span> element: UI ka ek hissa, class "card-price" */}
                                <span className="card-price">
                                    {/* JSX me value dikhate hain: c[2] */}
                                    {
                                        // c (upar ke call / list ka hissa)
                                        c[2]
                                    // JSX ke andar wale JS expression ka end
                                    }
                                {/* </span>: ye element yahan band hota hai */}
                                </span>
                                {/* <NavLink> element: UI ka ek hissa */}
                                <NavLink
                                    // href: link ka address (c[2]?.startsWith( "/", ) ? c[2] ...)
                                    href={
                                        // c (upar ke call / list ka hissa)
                                        c[2]?.startsWith(
                                            // argument: "/"
                                            "/",
                                        // call ka end: c.2.startsWith(...) ke arguments yahan khatam
                                        )
                                            // ternary: shart sach ho to ye value / UI
                                            ? c[2]
                                            // ternary: shart galat ho to ye value / UI
                                            : "/planner"
                                    // JSX ke andar wale JS expression ka end
                                    }
                                // tag ka end: <NavLink> ke props yahan khatam
                                >
                                    Explore{" "}
                                    {/* <ArrowUpRight> (self-closing) element: UI ka ek hissa */}
                                    <ArrowUpRight
                                        // props size = 14 dete hain
                                        size={
                                            // value: 14
                                            14
                                        // JSX ke andar wale JS expression ka end
                                        }
                                    // tag ka end: <ArrowUpRight> ke props yahan khatam
                                    />
                                {/* </NavLink>: ye element yahan band hota hai */}
                                </NavLink>
                            {/* </motion.div>: ye element yahan band hota hai */}
                            </motion.div>
                        // function ka end
                        ),
                    // call ka end: sortedCards.map(...) ke arguments yahan khatam
                    )}
                {/* </div>: ye element yahan band hota hai */}
                </div>
            // ye bracket upar ke block / call ko band karta hai
            )}
            {/* <div> element: UI ka ek hissa, class "feature-lower-grid" */}
            <div className="feature-lower-grid">
                {/* <div> element: UI ka ek hissa, class "feature-list-panel" */}
                <div className="feature-list-panel">
                    {/* <span> element: UI ka ek hissa, class "eyebrow" */}
                    <span className="eyebrow">
                        MADE FOR YOUR
                        JOURNEY
                    {/* </span>: ye element yahan band hota hai */}
                    </span>
                    {/* <h2> element: UI ka ek hissa */}
                    <h2>
                        What you can do
                        here
                    {/* </h2>: ye element yahan band hota hai */}
                    </h2>
                    {/* JSX me value dikhate hain: data.features?.map( (f, i) => ( <div ... */}
                    {data.features?.map(
                        // argument: (f, i) => ( <div className="feature-c...
                        (f, i) => (
                            // <div> element: UI ka ek hissa, class "feature-check"
                            <div
                                // className: is element par CSS class lagate hain ("feature-check")
                                className="feature-check"
                                // key: list ke har item ki alag pehchaan
                                key={f}
                            // tag ka end: <div> ke props yahan khatam
                            >
                                {/* <CheckCircle2> (self-closing) element: UI ka ek hissa */}
                                <CheckCircle2
                                    // props size = 17 dete hain
                                    size={
                                        // value: 17
                                        17
                                    // JSX ke andar wale JS expression ka end
                                    }
                                // tag ka end: <CheckCircle2> ke props yahan khatam
                                />
                                {/* <span> element: UI ka ek hissa */}
                                <span>
                                    {/* JSX me value dikhate hain: f */}
                                    {f}
                                {/* </span>: ye element yahan band hota hai */}
                                </span>
                            {/* </div>: ye element yahan band hota hai */}
                            </div>
                        // function ka end
                        ),
                    // call ka end: data.features.map(...) ke arguments yahan khatam
                    )}
                {/* </div>: ye element yahan band hota hai */}
                </div>
                {/* <div> element: UI ka ek hissa, class "feature-help-panel" */}
                <div className="feature-help-panel">
                    {/* <div> element: UI ka ek hissa, class "help-orb" */}
                    <div className="help-orb">
                        ✦
                    {/* </div>: ye element yahan band hota hai */}
                    </div>
                    {/* <span> element: UI ka ek hissa, class "eyebrow" */}
                    <span className="eyebrow">
                        NEED A HAND?
                    {/* </span>: ye element yahan band hota hai */}
                    </span>
                    {/* <h2> element: UI ka ek hissa */}
                    <h2>
                        Ask your travel
                        assistant.
                    {/* </h2>: ye element yahan band hota hai */}
                    </h2>
                    {/* <p> element: UI ka ek hissa */}
                    <p>
                        Get suggestions,
                        clarify details
                        and make a plan
                        that fits your
                        journey.
                    {/* </p>: ye element yahan band hota hai */}
                    </p>
                    {/* <NavLink> element: UI ka ek hissa, class "primary-btn" */}
                    <NavLink
                        // className: is element par CSS class lagate hain ("primary-btn")
                        className="primary-btn"
                        // href: link ka address ("/assistant")
                        href="/assistant"
                    // tag ka end: <NavLink> ke props yahan khatam
                    >
                        Chat with AI{" "}
                        {/* <ArrowUpRight> (self-closing) element: UI ka ek hissa */}
                        <ArrowUpRight
                            // props size = 15 dete hain
                            size={15}
                        // tag ka end: <ArrowUpRight> ke props yahan khatam
                        />
                    {/* </NavLink>: ye element yahan band hota hai */}
                    </NavLink>
                {/* </div>: ye element yahan band hota hai */}
                </div>
            {/* </div>: ye element yahan band hota hai */}
            </div>
            {/* agar status sach ho to hi aage ka UI dikhta hai */}
            {status && (
                // <div> element: UI ka ek hissa, class "status-message"
                <div className="status-message">
                    {/* <CheckCircle2> (self-closing) element: UI ka ek hissa */}
                    <CheckCircle2
                        // props size = 17 dete hain
                        size={17}
                    // tag ka end: <CheckCircle2> ke props yahan khatam
                    />
                    {/* JSX me value dikhate hain: status */}
                    {status}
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
// Kahan call hota hai: SparklesIcon: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// Component SparklesIcon: koi props nahi
function SparklesIcon() {
    // return: screen par ye UI (JSX) dikhate hain
    return <span>✦</span>;
// function ka end (yahan function band hota hai)
}
