"use client";
// File: frontend/components/FlightDocuments.js
// Kaam: React component FlightDocuments: screen ka ek hissa dikhata hai.
// Kahan call hoti hai: frontend/components/FeaturePage.js
// Export: export default FlightDocuments.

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
// import: typeInfo ko project ki file "../data/documentTypes" se laate hain
import { typeInfo } from "../data/documentTypes";

// API naam ka variable banate hain: process.env.NEXT_PUBLIC_API_URL || "http://loca...
const API =
    // process (upar ke call / list ka hissa)
    process.env.NEXT_PUBLIC_API_URL ||
    // value: "http://localhost:5000"
    "http://localhost:5000";

// Domestic me in me se koi bhi ek ID chalegi
const domesticTypes = [
    // list ka item: "aadhaar"
    "aadhaar",
    // list ka item: "passport"
    "passport",
    // list ka item: "driving_licence"
    "driving_licence",
    // list ka item: "voter_id"
    "voter_id",
    // list ka item: "pan"
    "pan",
    // list ka item: "national_id"
    "national_id",
    // list ka item: "id_card"
    "id_card",
// list (array) ka end
];

// Kahan call hota hai: monthsBetween: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// Din ginna: travel date se passport kitne mahine valid hai
function monthsBetween(
    // parameter: fromDate
    fromDate,
    // parameter: toDate
    toDate,
// function ka end
) {
    // return: (new Date(toDate).getTime() - new Date( fromDat... wapas bhejte hain
    return (
        // (new Date(toDate).getTime() -
        (new Date(toDate).getTime() -
            // new Date(
            new Date(
                // argument: fromDate
                fromDate,
            // new object banane ke arguments ka end
            ).getTime()) /
        // (86400000 * 30)
        (86400000 * 30)
    // return ke UI / value ka end
    );
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: FlightDocuments: dusri files me call hota hai -> frontend/components/FeaturePage.js; export hota hai aur frontend/components/FeaturePage.js me import / require hota hai
// Flight booking me passport / visa / ID chunne ka section.
// onChange({ scope, documents, problem }) parent ko deta hai.
export default function FlightDocuments(
    // parameter: props
    props,
// function ka end
) {
    // travelDate naam ka variable banate hain: props.travelDate
    const travelDate = props.travelDate;
    // useState: documents, setDocuments (state value aur use badalne wala function)
    const [documents, setDocuments] =
        // useState (upar ke call / list ka hissa)
        useState([]);
    // useState: signedIn, setSignedIn (state value aur use badalne wala function)
    const [signedIn, setSignedIn] =
        // useState (upar ke call / list ka hissa)
        useState(true);
    // useState: loaded, setLoaded (state value aur use badalne wala function)
    const [loaded, setLoaded] =
        // useState (upar ke call / list ka hissa)
        useState(false);
    // useState: scope, setScope (state value aur use badalne wala function)
    const [scope, setScope] =
        // useState (upar ke call / list ka hissa)
        useState("domestic");
    // useState: idDoc, setIdDoc (state value aur use badalne wala function)
    const [idDoc, setIdDoc] =
        // useState (upar ke call / list ka hissa)
        useState("");
    // useState: passportDoc, setPassportDoc (state value aur use badalne wala function)
    const [
        // passportDoc (upar ke call / list ka hissa)
        passportDoc,
        // setPassportDoc (upar ke call / list ka hissa)
        setPassportDoc,
    // list (array) ka end
    ] = useState("");
    // useState: visaDoc, setVisaDoc (state value aur use badalne wala function)
    const [visaDoc, setVisaDoc] =
        // useState (upar ke call / list ka hissa)
        useState("");
    // useState: noVisaNeeded, setNoVisaNeeded (state value aur use badalne wala function)
    const [
        // noVisaNeeded (upar ke call / list ka hissa)
        noVisaNeeded,
        // setNoVisaNeeded (upar ke call / list ka hissa)
        setNoVisaNeeded,
    // list (array) ka end
    ] = useState(false);

    // useEffect: component dikhne par (ya dependency badalne par) ye code chalta hai
    useEffect(() => {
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
                    response.status ===
                    // value: 401
                    401
                // if ka end
                ) {
                    // setSignedIn: SignedIn state ki value badalte hain (screen dobara banti hai)
                    setSignedIn(false);
                // else: agar upar ki shart galat ho to ye chalta hai
                } else {
                    // json: data ko JSON ki tarah bhejte / padhte hain (async/await: jawab aane tak ruk kar data me rakhte hain)
                    const data =
                        // await response.json() ki value yahan se aati hai
                        await response.json();
                    // setDocuments: Documents state ki value badalte hain (screen dobara banti hai)
                    setDocuments(
                        // data (upar ke call / list ka hissa)
                        data.documents ||
                            // [],
                            [],
                    // call ka end: setDocuments(...) ke arguments yahan khatam
                    );
                // if block ka end
                }
            // catch: try me error aaye to yahan aata hai
            } catch (error) {
                // setSignedIn: SignedIn state ki value badalte hain (screen dobara banti hai)
                setSignedIn(true);
            // catch block ka end
            }

            // setLoaded: Loaded state ki value badalte hain (screen dobara banti hai)
            setLoaded(true);
        // function ka end (yahan function band hota hai)
        }

        // load ko call karte hain
        load();
    // function ka end (yahan function band hota hai)
    }, []);

    // passports naam ka variable banate hain: documents.filter( (doc) => doc.type === "passpo...
    const passports = documents.filter(
        // argument: (doc) => doc.type === "passport"
        (doc) =>
            // doc (upar ke call / list ka hissa)
            doc.type === "passport",
    // call ka end: documents.filter(...) ke arguments yahan khatam
    );
    // visas naam ka variable banate hain: documents.filter( (doc) => doc.type === "visa", )
    const visas = documents.filter(
        // argument: (doc) => doc.type === "visa"
        (doc) => doc.type === "visa",
    // call ka end: documents.filter(...) ke arguments yahan khatam
    );
    // ids naam ka variable banate hain: documents.filter( (doc) => domesticTypes.includ...
    const ids = documents.filter(
        // argument: (doc) => domesticTypes.includes( doc....
        (doc) =>
            // domesticTypes (upar ke call / list ka hissa)
            domesticTypes.includes(
                // doc (upar ke call / list ka hissa)
                doc.type,
            // call ka end: domesticTypes.includes(...) ke arguments yahan khatam
            ),
    // call ka end: documents.filter(...) ke arguments yahan khatam
    );

    // Function find(id): ye kaam karta hai
    function find(id) {
        // return: documents.find( (doc) => doc.id === id, ) wapas bhejte hain
        return documents.find(
            // argument: (doc) => doc.id === id
            (doc) => doc.id === id,
        // call ka end: documents.find(...) ke arguments yahan khatam
        );
    // function ka end (yahan function band hota hai)
    }

    // Galti / chetavni nikalna
    let problem = "";
    // warning naam ka variable banate hain: ""
    let warning = "";

    // if: agar loaded && signedIn to neeche ka kaam hota hai
    if (loaded && signedIn) {
        // if: agar scope === "domestic" to neeche ka kaam hota hai
        if (scope === "domestic") {
            // if: agar !idDoc to neeche ka kaam hota hai
            if (!idDoc) {
                // problem me nayi value rakhte hain
                problem =
                    // value: "Choose one ID proof (Aadhaar, passpo...
                    "Choose one ID proof (Aadhaar, passport, driving licence...).";
            // if block ka end
            }
        // else: agar upar ki shart galat ho to ye chalta hai
        } else {
            // passport naam ka variable banate hain: find( passportDoc, )
            const passport = find(
                // argument: passportDoc
                passportDoc,
            // call ka end: find(...) ke arguments yahan khatam
            );
            // visa naam ka variable banate hain: find(visaDoc)
            const visa = find(visaDoc);

            // if: agar !passport to neeche ka kaam hota hai
            if (!passport) {
                // problem me nayi value rakhte hain
                problem =
                    // value: "A passport is required for an intern...
                    "A passport is required for an international flight.";
            // else: agar upar ki shart galat ho to ye chalta hai
            } else if (
                // passport (upar ke call / list ka hissa)
                passport.expiryDate &&
                // travelDate (upar ke call / list ka hissa)
                travelDate
            // if ka end
            ) {
                // months naam ka variable banate hain: monthsBetween( travelDate, passport.expiryDate, )
                const months =
                    // monthsBetween (upar ke call / list ka hissa)
                    monthsBetween(
                        // argument: travelDate
                        travelDate,
                        // passport (upar ke call / list ka hissa)
                        passport.expiryDate,
                    // call ka end: monthsBetween(...) ke arguments yahan khatam
                    );

                // if: agar months < 0 to neeche ka kaam hota hai
                if (months < 0) {
                    // problem me nayi value rakhte hain
                    problem =
                        // value: "This passport will already be expire...
                        "This passport will already be expired on your travel date.";
                // else: agar upar ki shart galat ho to ye chalta hai
                } else if (months < 6) {
                    // warning me nayi value rakhte hain
                    warning =
                        // value: "Many countries need a passport valid...
                        "Many countries need a passport valid for 6 months after you arrive. This one is valid for only about " +
                        // Math (upar ke call / list ka hissa)
                        Math.floor(
                            // argument: months
                            months,
                        // call ka end: Math.floor(...) ke arguments yahan khatam
                        ) +
                        // value: " month(s) after your travel date."
                        " month(s) after your travel date.";
                // if block ka end
                }
            // if block ka end
            }

            // if: agar !problem && !visa && !noVisaNeeded to neeche ka kaam hota hai
            if (
                // !problem &&
                !problem &&
                // !visa &&
                !visa &&
                // !noVisaNeeded
                !noVisaNeeded
            // if ka end
            ) {
                // problem me nayi value rakhte hain
                problem =
                    // value: "Choose a visa, or tick 'No visa need...
                    "Choose a visa, or tick 'No visa needed for this trip'.";
            // if block ka end
            }

            // if: agar !problem && visa && visa.expiryDate && travelDate to neeche ka kaam hota hai
            if (
                // !problem &&
                !problem &&
                // visa (upar ke call / list ka hissa)
                visa &&
                // visa (upar ke call / list ka hissa)
                visa.expiryDate &&
                // travelDate (upar ke call / list ka hissa)
                travelDate
            // if ka end
            ) {
                // if: agar new Date( visa.expiryDate, ).getTime() < new Date( travelDate, ).ge... to neeche ka kaam hota hai
                if (
                    // new Date(
                    new Date(
                        // visa (upar ke call / list ka hissa)
                        visa.expiryDate,
                    // new object banane ke arguments ka end
                    ).getTime() <
                    // new Date(
                    new Date(
                        // argument: travelDate
                        travelDate,
                    // new object banane ke arguments ka end
                    ).getTime()
                // if ka end
                ) {
                    // problem me nayi value rakhte hain
                    problem =
                        // value: "The selected visa expires before you...
                        "The selected visa expires before your travel date.";
                // if block ka end
                }
            // if block ka end
            }
        // if block ka end
        }
    // if block ka end
    }

    // Parent ko batao (sirf masked details jaati hain, poora number kabhi nahi)
    useEffect(() => {
        // chosen naam ki list (array) banate hain
        const chosen = [];

        // Function add(doc): ye kaam karta hai
        function add(doc) {
            // if: agar doc to neeche ka kaam hota hai
            if (doc) {
                // chosen.push ko call karte hain
                chosen.push({
                    // id = doc.id
                    id: doc.id,
                    // type = doc.type
                    type: doc.type,
                    // label = typeInfo( doc.type, ).name
                    label: typeInfo(
                        // doc (upar ke call / list ka hissa)
                        doc.type,
                    // call ka end: typeInfo(...) ke arguments yahan khatam
                    ).name,
                    // masked = doc.maskedNumber
                    masked: doc.maskedNumber,
                    // expiryDate = doc.expiryDate || ""
                    expiryDate:
                        // doc (upar ke call / list ka hissa)
                        doc.expiryDate ||
                        // value: ""
                        "",
                // object ka end
                });
            // if block ka end
            }
        // function ka end (yahan function band hota hai)
        }

        // if: agar scope === "domestic" to neeche ka kaam hota hai
        if (scope === "domestic") {
            // add ko call karte hain
            add(find(idDoc));
        // else: agar upar ki shart galat ho to ye chalta hai
        } else {
            // add ko call karte hain
            add(find(passportDoc));

            // if: agar !noVisaNeeded to neeche ka kaam hota hai
            if (!noVisaNeeded) {
                // add ko call karte hain
                add(find(visaDoc));
            // if block ka end
            }
        // if block ka end
        }

        // props.onChange ko call karte hain
        props.onChange({
            // scope = scope
            scope: scope,
            // documents = chosen
            documents: chosen,
            // problem = loaded && signedIn ? problem : ""
            problem:
                // loaded (upar ke call / list ka hissa)
                loaded && signedIn
                    // ternary: shart sach ho to ye value / UI
                    ? problem
                    // ternary: shart galat ho to ye value / UI
                    : "",
        // object ka end
        });
    // function ka end (yahan function band hota hai)
    }, [
        // list ka item: scope
        scope,
        // list ka item: idDoc
        idDoc,
        // list ka item: passportDoc
        passportDoc,
        // list ka item: visaDoc
        visaDoc,
        // list ka item: noVisaNeeded
        noVisaNeeded,
        // list ka item: documents
        documents,
        // list ka item: travelDate
        travelDate,
        // list ka item: loaded
        loaded,
        // list ka item: signedIn
        signedIn,
    // list (array) ka end
    ]);

    // Function option(doc): ye kaam karta hai
    function option(doc) {
        // return: screen par ye UI (JSX) dikhate hain
        return (
            // <option> element: UI ka ek hissa
            <option
                // key: list ke har item ki alag pehchaan
                key={doc.id}
                // value: input ki value (doc.id)
                value={doc.id}
            // tag ka end: <option> ke props yahan khatam
            >
                {/* JSX me value dikhate hain: typeInfo(doc.type) .name */}
                {
                    // typeInfo (upar ke call / list ka hissa)
                    typeInfo(doc.type)
                        // chain: pichle result par .name call karte hain
                        .name
                // JSX ke andar wale JS expression ka end
                }{" "}
                · {doc.maskedNumber}
                {/* ternary: doc.expiryDate ke hisaab se alag UI dikhta hai */}
                {doc.expiryDate
                    // ternary: shart sach ho to ye value / UI
                    ? " · exp " +
                      // doc (upar ke call / list ka hissa)
                      doc.expiryDate
                    // ternary: shart galat ho to ye value / UI
                    : ""}
            {/* </option>: ye element yahan band hota hai */}
            </option>
        // return ke UI / value ka end
        );
    // function ka end (yahan function band hota hai)
    }

    // if: agar loaded && !signedIn to neeche ka kaam hota hai
    if (loaded && !signedIn) {
        // return: screen par ye UI (JSX) dikhate hain
        return (
            // <div> element: UI ka ek hissa, class "fd"
            <div className="fd">
                {/* <h3> element: UI ka ek hissa */}
                <h3>
                    Passport and visa
                {/* </h3>: ye element yahan band hota hai */}
                </h3>
                {/* <p> element: UI ka ek hissa */}
                <p>
                    {/* <NavLink> element: UI ka ek hissa */}
                    <NavLink href="/login">
                        Sign in
                    {/* </NavLink>: ye element yahan band hota hai */}
                    </NavLink>{" "}
                    to pick your saved
                    passport, visa or ID
                    for this flight. You
                    can also continue
                    without it and add
                    the details later.
                {/* </p>: ye element yahan band hota hai */}
                </p>
            {/* </div>: ye element yahan band hota hai */}
            </div>
        // return ke UI / value ka end
        );
    // if block ka end
    }

    // return: screen par ye UI (JSX) dikhate hain
    return (
        // <div> element: UI ka ek hissa, class "fd"
        <div className="fd">
            {/* <h3> element: UI ka ek hissa */}
            <h3>
                Travel documents for
                this flight
            {/* </h3>: ye element yahan band hota hai */}
            </h3>
            {/* <p> element: UI ka ek hissa */}
            <p>
                Airlines need your ID
                (domestic) or passport
                and visa
                (international). Pick
                them from your profile.
                Only the last 4
                characters are sent with
                the request. The full
                number is used only when
                the airline issues your
                ticket.
            {/* </p>: ye element yahan band hota hai */}
            </p>

            {/* <div> element: UI ka ek hissa, class "fd-scope" */}
            <div className="fd-scope">
                {/* <label> element: UI ka ek hissa */}
                <label
                    // className: is element par CSS class lagate hain (scope === "domestic" ? "on" : "")
                    className={
                        // scope (upar ke call / list ka hissa)
                        scope ===
                        // value: "domestic"
                        "domestic"
                            // ternary: shart sach ho to ye value / UI
                            ? "on"
                            // ternary: shart galat ho to ye value / UI
                            : ""
                    // JSX ke andar wale JS expression ka end
                    }
                // tag ka end: <label> ke props yahan khatam
                >
                    {/* <input> (self-closing) element: UI ka ek hissa */}
                    <input
                        // type: element ka type ("radio")
                        type="radio"
                        // props name = "flightScope" dete hain
                        name="flightScope"
                        // props checked = scope === "domestic" dete hain
                        checked={
                            // scope (upar ke call / list ka hissa)
                            scope ===
                            // value: "domestic"
                            "domestic"
                        // JSX ke andar wale JS expression ka end
                        }
                        // prop onChange: ye event hone par ye function chalta hai
                        onChange={() =>
                            // setScope (upar ke call / list ka hissa)
                            setScope(
                                // argument: "domestic"
                                "domestic",
                            // call ka end: setScope(...) ke arguments yahan khatam
                            )
                        // JSX ke andar wale JS expression ka end
                        }
                    // tag ka end: <input> ke props yahan khatam
                    />
                    Domestic flight
                {/* </label>: ye element yahan band hota hai */}
                </label>
                {/* <label> element: UI ka ek hissa */}
                <label
                    // className: is element par CSS class lagate hain (scope === "international" ? "on"...)
                    className={
                        // scope (upar ke call / list ka hissa)
                        scope ===
                        // value: "international"
                        "international"
                            // ternary: shart sach ho to ye value / UI
                            ? "on"
                            // ternary: shart galat ho to ye value / UI
                            : ""
                    // JSX ke andar wale JS expression ka end
                    }
                // tag ka end: <label> ke props yahan khatam
                >
                    {/* <input> (self-closing) element: UI ka ek hissa */}
                    <input
                        // type: element ka type ("radio")
                        type="radio"
                        // props name = "flightScope" dete hain
                        name="flightScope"
                        // props checked = scope === "international" dete hain
                        checked={
                            // scope (upar ke call / list ka hissa)
                            scope ===
                            // value: "international"
                            "international"
                        // JSX ke andar wale JS expression ka end
                        }
                        // prop onChange: ye event hone par ye function chalta hai
                        onChange={() =>
                            // setScope (upar ke call / list ka hissa)
                            setScope(
                                // argument: "international"
                                "international",
                            // call ka end: setScope(...) ke arguments yahan khatam
                            )
                        // JSX ke andar wale JS expression ka end
                        }
                    // tag ka end: <input> ke props yahan khatam
                    />
                    International flight
                {/* </label>: ye element yahan band hota hai */}
                </label>
            {/* </div>: ye element yahan band hota hai */}
            </div>

            {/* ternary: scope === "domestic" ke hisaab se alag UI dikhta hai */}
            {scope === "domestic" ? (
                // <div> element: UI ka ek hissa, class "fd-grid"
                <div className="fd-grid">
                    {/* <label> element: UI ka ek hissa */}
                    <label>
                        ID proof (any
                        one)
                        {/* <select> element: UI ka ek hissa */}
                        <select
                            // value: input ki value (idDoc)
                            value={
                                // idDoc (upar ke call / list ka hissa)
                                idDoc
                            // JSX ke andar wale JS expression ka end
                            }
                            // prop onChange: ye event hone par ye function chalta hai
                            onChange={(
                                // parameter: event
                                event,
                            // function ka end
                            ) =>
                                // setIdDoc (upar ke call / list ka hissa)
                                setIdDoc(
                                    // event (upar ke call / list ka hissa)
                                    event
                                        // chain: pichle result par .target call karte hain
                                        .target
                                        // chain: pichle result par .value call karte hain
                                        .value,
                                // call ka end: setIdDoc(...) ke arguments yahan khatam
                                )
                            // JSX ke andar wale JS expression ka end
                            }
                        // tag ka end: <select> ke props yahan khatam
                        >
                            {/* <option> element: UI ka ek hissa */}
                            <option value="">
                                Select a
                                saved ID
                            {/* </option>: ye element yahan band hota hai */}
                            </option>
                            {/* .map: list ke har item ke liye ye UI banta hai */}
                            {ids.map(
                                // argument: option
                                option,
                            // call ka end: ids.map(...) ke arguments yahan khatam
                            )}
                        {/* </select>: ye element yahan band hota hai */}
                        </select>
                    {/* </label>: ye element yahan band hota hai */}
                    </label>
                {/* </div>: ye element yahan band hota hai */}
                </div>
            // JSX ke andar wale JS expression ka end
            ) : (
                // <div> element: UI ka ek hissa, class "fd-grid"
                <div className="fd-grid">
                    {/* <label> element: UI ka ek hissa */}
                    <label>
                        Passport
                        (required)
                        {/* <select> element: UI ka ek hissa */}
                        <select
                            // value: input ki value (passportDoc)
                            value={
                                // passportDoc (upar ke call / list ka hissa)
                                passportDoc
                            // JSX ke andar wale JS expression ka end
                            }
                            // prop onChange: ye event hone par ye function chalta hai
                            onChange={(
                                // parameter: event
                                event,
                            // function ka end
                            ) =>
                                // setPassportDoc (upar ke call / list ka hissa)
                                setPassportDoc(
                                    // event (upar ke call / list ka hissa)
                                    event
                                        // chain: pichle result par .target call karte hain
                                        .target
                                        // chain: pichle result par .value call karte hain
                                        .value,
                                // call ka end: setPassportDoc(...) ke arguments yahan khatam
                                )
                            // JSX ke andar wale JS expression ka end
                            }
                        // tag ka end: <select> ke props yahan khatam
                        >
                            {/* <option> element: UI ka ek hissa */}
                            <option value="">
                                Select
                                your
                                passport
                            {/* </option>: ye element yahan band hota hai */}
                            </option>
                            {/* .map: list ke har item ke liye ye UI banta hai */}
                            {passports.map(
                                // argument: option
                                option,
                            // call ka end: passports.map(...) ke arguments yahan khatam
                            )}
                        {/* </select>: ye element yahan band hota hai */}
                        </select>
                    {/* </label>: ye element yahan band hota hai */}
                    </label>
                    {/* <label> element: UI ka ek hissa */}
                    <label>
                        Visa
                        {/* <select> element: UI ka ek hissa */}
                        <select
                            // value: input ki value (visaDoc)
                            value={
                                // visaDoc (upar ke call / list ka hissa)
                                visaDoc
                            // JSX ke andar wale JS expression ka end
                            }
                            // disabled: band hone ki shart (noVisaNeeded)
                            disabled={
                                // noVisaNeeded (upar ke call / list ka hissa)
                                noVisaNeeded
                            // JSX ke andar wale JS expression ka end
                            }
                            // prop onChange: ye event hone par ye function chalta hai
                            onChange={(
                                // parameter: event
                                event,
                            // function ka end
                            ) =>
                                // setVisaDoc (upar ke call / list ka hissa)
                                setVisaDoc(
                                    // event (upar ke call / list ka hissa)
                                    event
                                        // chain: pichle result par .target call karte hain
                                        .target
                                        // chain: pichle result par .value call karte hain
                                        .value,
                                // call ka end: setVisaDoc(...) ke arguments yahan khatam
                                )
                            // JSX ke andar wale JS expression ka end
                            }
                        // tag ka end: <select> ke props yahan khatam
                        >
                            {/* <option> element: UI ka ek hissa */}
                            <option value="">
                                Select
                                your
                                visa
                            {/* </option>: ye element yahan band hota hai */}
                            </option>
                            {/* .map: list ke har item ke liye ye UI banta hai */}
                            {visas.map(
                                // argument: option
                                option,
                            // call ka end: visas.map(...) ke arguments yahan khatam
                            )}
                        {/* </select>: ye element yahan band hota hai */}
                        </select>
                    {/* </label>: ye element yahan band hota hai */}
                    </label>
                    {/* <label> element: UI ka ek hissa, class "fd-novisa" */}
                    <label className="fd-novisa">
                        {/* <span> element: UI ka ek hissa */}
                        <span>
                            {/* <input> (self-closing) element: UI ka ek hissa */}
                            <input
                                // type: element ka type ("checkbox")
                                type="checkbox"
                                // props checked = noVisaNeeded dete hain
                                checked={
                                    // noVisaNeeded (upar ke call / list ka hissa)
                                    noVisaNeeded
                                // JSX ke andar wale JS expression ka end
                                }
                                // prop onChange: ye event hone par ye function chalta hai
                                onChange={(
                                    // parameter: event
                                    event,
                                // function ka end
                                ) =>
                                    // setNoVisaNeeded (upar ke call / list ka hissa)
                                    setNoVisaNeeded(
                                        // event (upar ke call / list ka hissa)
                                        event
                                            // chain: pichle result par .target call karte hain
                                            .target
                                            // chain: pichle result par .checked call karte hain
                                            .checked,
                                    // call ka end: setNoVisaNeeded(...) ke arguments yahan khatam
                                    )
                                // JSX ke andar wale JS expression ka end
                                }
                            // tag ka end: <input> ke props yahan khatam
                            />{" "}
                            No visa
                            needed for
                            this trip
                            (visa-free
                            or visa on
                            arrival)
                        {/* </span>: ye element yahan band hota hai */}
                        </span>
                    {/* </label>: ye element yahan band hota hai */}
                    </label>
                {/* </div>: ye element yahan band hota hai */}
                </div>
            // ye bracket upar ke block / call ko band karta hai
            )}

            {/* ternary: loaded && scope === "domestic" &... ke hisaab se alag UI dikhta hai */}
            {loaded &&
            // scope (upar ke call / list ka hissa)
            scope === "domestic" &&
            // ids (upar ke call / list ka hissa)
            ids.length === 0 ? (
                // <div> element: UI ka ek hissa, class "fd-warn"
                <div className="fd-warn">
                    You have no ID saved
                    yet.{" "}
                    {/* <NavLink> element: UI ka ek hissa */}
                    <NavLink href="/profile">
                        Add it in your
                        profile
                    {/* </NavLink>: ye element yahan band hota hai */}
                    </NavLink>
                    .
                {/* </div>: ye element yahan band hota hai */}
                </div>
            // JSX ke andar wale JS expression ka end
            ) : null}

            {/* ternary: loaded && scope === "internation... ke hisaab se alag UI dikhta hai */}
            {loaded &&
            // scope (upar ke call / list ka hissa)
            scope === "international" &&
            // passports (upar ke call / list ka hissa)
            passports.length === 0 ? (
                // <div> element: UI ka ek hissa, class "fd-warn"
                <div className="fd-warn">
                    You have no passport
                    saved yet.{" "}
                    {/* <NavLink> element: UI ka ek hissa */}
                    <NavLink href="/profile">
                        Add your
                        passport and
                        visa in your
                        profile
                    {/* </NavLink>: ye element yahan band hota hai */}
                    </NavLink>
                    .
                {/* </div>: ye element yahan band hota hai */}
                </div>
            // JSX ke andar wale JS expression ka end
            ) : null}

            {/* ternary: warning ke hisaab se alag UI dikhta hai */}
            {warning ? (
                // <div> element: UI ka ek hissa, class "fd-warn"
                <div className="fd-warn">
                    {/* JSX me value dikhate hain: warning */}
                    {warning}
                {/* </div>: ye element yahan band hota hai */}
                </div>
            // JSX ke andar wale JS expression ka end
            ) : null}
            {/* ternary: problem && loaded ke hisaab se alag UI dikhta hai */}
            {problem && loaded ? (
                // <div> element: UI ka ek hissa, class "fd-warn fd-bad"
                <div className="fd-warn fd-bad">
                    {/* JSX me value dikhate hain: problem */}
                    {problem}
                {/* </div>: ye element yahan band hota hai */}
                </div>
            // JSX ke andar wale JS expression ka end
            ) : null}
            {/* ternary: !problem && loaded && documents.... ke hisaab se alag UI dikhta hai */}
            {!problem &&
            // loaded (upar ke call / list ka hissa)
            loaded &&
            // documents (upar ke call / list ka hissa)
            documents.length > 0 ? (
                // <div> element: UI ka ek hissa, class "fd-ok"
                <div className="fd-ok">
                    Your documents look
                    fine for this trip.
                {/* </div>: ye element yahan band hota hai */}
                </div>
            // JSX ke andar wale JS expression ka end
            ) : null}
        {/* </div>: ye element yahan band hota hai */}
        </div>
    // return ke UI / value ka end
    );
// function ka end (yahan function band hota hai)
}
