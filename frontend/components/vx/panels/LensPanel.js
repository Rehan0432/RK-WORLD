"use client";
// File: frontend/components/vx/panels/LensPanel.js
// Kaam: React component LensPanel: screen ka ek hissa dikhata hai.
// Kahan call hoti hai: frontend/components/vx/LiveSearch.js
// Export: export default LensPanel.

// import: useState ko package "react" se laate hain
import { useState } from "react";
// import: NavLink ko project ki file "../../NavLink" se laate hain
import NavLink from "../../NavLink";
// import: Search ko package "lucide-react" se laate hain
import { Search } from "lucide-react";
// import: Loading, ErrorNotice, Empty, useSerp ko project ki file "../ui" se laate hain
import {
    // Loading (upar ke call / list ka hissa)
    Loading,
    // ErrorNotice (upar ke call / list ka hissa)
    ErrorNotice,
    // Empty (upar ke call / list ka hissa)
    Empty,
    // useSerp (upar ke call / list ka hissa)
    useSerp,
// ye bracket upar ke block / call ko band karta hai
} from "../ui";

// Kahan call hota hai: LensPanel: dusri files me call hota hai -> frontend/components/vx/LiveSearch.js; export hota hai aur frontend/components/vx/LiveSearch.js me import / require hota hai
// export default: dusri files isse import kar sakti hain
export default function LensPanel() {
    // useState: url, setUrl (state value aur use badalne wala function)
    const [url, setUrl] = useState("");
    // useSerp: custom hook se data/function milta hai
    const {
        // data ko object se nikal kar variable banate hain
        data,
        // loading ko object se nikal kar variable banate hain
        loading,
        // error ko object se nikal kar variable banate hain
        error,
        // run ko object se nikal kar variable banate hain
        run,
    // object ka end
    } = useSerp();

    // Function search(event): ye kaam karta hai
    function search(event) {
        // event.preventDefault ko call karte hain
        event.preventDefault();
        // if: agar !url.trim() to neeche ka kaam hota hai
        if (!url.trim()) return;
        // run ko call karte hain
        run("lens", {
            // url = url.trim()
            url: url.trim(),
        // object ka end
        });
    // function ka end (yahan function band hota hai)
    }

    // hasAny naam ka variable banate hain: data && (data.knowledge.length > 0 || data.matc...
    const hasAny =
        // data (upar ke call / list ka hissa)
        data &&
        // data && (data.knowledge.length > 0 ||... ki value yahan se aati hai
        (data.knowledge.length > 0 ||
            // data (upar ke call / list ka hissa)
            data.matches.length > 0);

    // return: screen par ye UI (JSX) dikhate hain
    return (
        // <div> element: UI ka ek hissa
        <div>
            {/* <form> element: UI ka ek hissa, class "vx-form single" */}
            <form
                // className: is element par CSS class lagate hain ("vx-form single")
                className="vx-form single"
                // prop onSubmit: ye event hone par ye function chalta hai
                onSubmit={search}
            // tag ka end: <form> ke props yahan khatam
            >
                {/* <label> element: UI ka ek hissa, class "vx-field" */}
                <label className="vx-field">
                    {/* <span> element: UI ka ek hissa */}
                    <span>
                        PUBLIC IMAGE
                        LINK
                    {/* </span>: ye element yahan band hota hai */}
                    </span>
                    {/* <input> (self-closing) element: UI ka ek hissa */}
                    <input
                        // type: element ka type ("url")
                        type="url"
                        // value: input ki value (url)
                        value={url}
                        // prop onChange: ye event hone par ye function chalta hai
                        onChange={(e) =>
                            // setUrl (upar ke call / list ka hissa)
                            setUrl(
                                // e (upar ke call / list ka hissa)
                                e.target
                                    // chain: pichle result par .value call karte hain
                                    .value,
                            // call ka end: setUrl(...) ke arguments yahan khatam
                            )
                        // JSX ke andar wale JS expression ka end
                        }
                        // placeholder: input khali ho to ye text dikhta hai
                        placeholder="https://example.com/photo.jpg"
                    // tag ka end: <input> ke props yahan khatam
                    />
                {/* </label>: ye element yahan band hota hai */}
                </label>
                {/* <button> element: UI ka ek hissa, class "vx-submit" */}
                <button
                    // className: is element par CSS class lagate hain ("vx-submit")
                    className="vx-submit"
                    // type: element ka type ("submit")
                    type="submit"
                // tag ka end: <button> ke props yahan khatam
                >
                    {/* <Search> (self-closing) element: UI ka ek hissa */}
                    <Search size={16} />{" "}
                    Identify landmark
                {/* </button>: ye element yahan band hota hai */}
                </button>
            {/* </form>: ye element yahan band hota hai */}
            </form>
            {/* <p> element: UI ka ek hissa, class "vx-note left" */}
            <p className="vx-note left">
                Paste a public image
                link (Google Lens needs
                a web address). To
                upload a photo from your
                device, use{" "}
                {/* <NavLink> element: UI ka ek hissa */}
                <NavLink href="/photo-ai">
                    Photo landmark AI
                {/* </NavLink>: ye element yahan band hota hai */}
                </NavLink>
                .
            {/* </p>: ye element yahan band hota hai */}
            </p>
            {/* ternary: url.trim() && /^https?:\/\//i.te... ke hisaab se alag UI dikhta hai */}
            {url.trim() &&
            // hisaab / jodne ka agla hissa
            /^https?:\/\//i.test(
                // url (upar ke call / list ka hissa)
                url.trim(),
            // call ka end: .test(...) ke arguments yahan khatam
            ) ? (
                // <img> (self-closing) element: UI ka ek hissa, class "vx-lens-preview"
                <img
                    // className: is element par CSS class lagate hain ("vx-lens-preview")
                    className="vx-lens-preview"
                    // src: image / video ka path (url.trim())
                    src={url.trim()}
                    // alt: image ka naam (screen reader ke liye)
                    alt="Preview"
                    // prop onError: ye event hone par ye function chalta hai
                    onError={(e) => {
                        // e.currentTarget.style.display me nayi value rakhte hain
                        e.currentTarget.style.display =
                            // value: "none"
                            "none";
                    // function ka end (yahan function band hota hai)
                    }}
                // tag ka end: <img> ke props yahan khatam
                />
            // JSX ke andar wale JS expression ka end
            ) : null}
            {/* ternary: loading ke hisaab se alag UI dikhta hai */}
            {loading ? (
                // <Loading> (self-closing) element: UI ka ek hissa
                <Loading text="Analysing image…" />
            // JSX ke andar wale JS expression ka end
            ) : null}
            {/* <ErrorNotice> (self-closing) element: UI ka ek hissa */}
            <ErrorNotice
                // props error = error dete hain
                error={error}
            // tag ka end: <ErrorNotice> ke props yahan khatam
            />
            {/* ternary: data ke hisaab se alag UI dikhta hai */}
            {data ? (
                // !hasAny ? (
                !hasAny ? (
                    // <Empty> (self-closing) element: UI ka ek hissa
                    <Empty text="No visual matches found for this image." />
                // JSX ke andar wale JS expression ka end
                ) : (
                    // <div> element: UI ka ek hissa
                    <div>
                        {/* ternary: data.knowledge .length > 0 ke hisaab se alag UI dikhta hai */}
                        {data.knowledge
                            // chain: pichle result par .length call karte hain
                            .length >
                        // value: 0
                        0 ? (
                            // <> fragment: bina extra tag ke bachchon ko group karta hai
                            <>
                                {/* <h3> element: UI ka ek hissa, class "vx-sub" */}
                                <h3 className="vx-sub">
                                    Best
                                    match
                                {/* </h3>: ye element yahan band hota hai */}
                                </h3>
                                {/* <div> element: UI ka ek hissa, class "vx-links" */}
                                <div className="vx-links">
                                    {/* .map: list ke har item ke liye ye UI banta hai */}
                                    {data.knowledge.map(
                                        // argument: ( k, i, ) => ( <a key={ i } href={ k....
                                        (
                                            // parameter: k
                                            k,
                                            // parameter: i
                                            i,
                                        // function ka end
                                        ) => (
                                            // <a> element: UI ka ek hissa
                                            <a
                                                // key: list ke har item ki alag pehchaan
                                                key={
                                                    // i (upar ke call / list ka hissa)
                                                    i
                                                // JSX ke andar wale JS expression ka end
                                                }
                                                // href: link ka address (k.link)
                                                href={
                                                    // k (upar ke call / list ka hissa)
                                                    k.link
                                                // JSX ke andar wale JS expression ka end
                                                }
                                                // props target = "_blank" dete hain
                                                target="_blank"
                                                // props rel = "noopener noreferrer" dete hain
                                                rel="noopener noreferrer"
                                            // tag ka end: <a> ke props yahan khatam
                                            >
                                                {/* <b> element: UI ka ek hissa */}
                                                <b>
                                                    {/* JSX me value dikhate hain: k.title */}
                                                    {
                                                        // k (upar ke call / list ka hissa)
                                                        k.title
                                                    // JSX ke andar wale JS expression ka end
                                                    }
                                                {/* </b>: ye element yahan band hota hai */}
                                                </b>
                                                {/* <span> element: UI ka ek hissa */}
                                                <span>
                                                    {/* JSX me value dikhate hain: k.subtitle */}
                                                    {
                                                        // k (upar ke call / list ka hissa)
                                                        k.subtitle
                                                    // JSX ke andar wale JS expression ka end
                                                    }
                                                {/* </span>: ye element yahan band hota hai */}
                                                </span>
                                            {/* </a>: ye element yahan band hota hai */}
                                            </a>
                                        // function ka end
                                        ),
                                    // call ka end: data.knowledge.map(...) ke arguments yahan khatam
                                    )}
                                {/* </div>: ye element yahan band hota hai */}
                                </div>
                            {/* </>: ye element yahan band hota hai */}
                            </>
                        // JSX ke andar wale JS expression ka end
                        ) : null}
                        {/* ternary: data.matches .length > 0 ke hisaab se alag UI dikhta hai */}
                        {data.matches
                            // chain: pichle result par .length call karte hain
                            .length >
                        // value: 0
                        0 ? (
                            // <> fragment: bina extra tag ke bachchon ko group karta hai
                            <>
                                {/* <h3> element: UI ka ek hissa, class "vx-sub" */}
                                <h3 className="vx-sub">
                                    Visual
                                    matches
                                {/* </h3>: ye element yahan band hota hai */}
                                </h3>
                                {/* <div> element: UI ka ek hissa, class "vx-card-grid" */}
                                <div className="vx-card-grid">
                                    {/* .map: list ke har item ke liye ye UI banta hai */}
                                    {data.matches.map(
                                        // argument: ( m, i, ) => ( <a className="vx-place...
                                        (
                                            // parameter: m
                                            m,
                                            // parameter: i
                                            i,
                                        // function ka end
                                        ) => (
                                            // <a> element: UI ka ek hissa, class "vx-place"
                                            <a
                                                // className: is element par CSS class lagate hain ("vx-place")
                                                className="vx-place"
                                                // key: list ke har item ki alag pehchaan
                                                key={
                                                    // i (upar ke call / list ka hissa)
                                                    i
                                                // JSX ke andar wale JS expression ka end
                                                }
                                                // href: link ka address (m.link)
                                                href={
                                                    // m (upar ke call / list ka hissa)
                                                    m.link
                                                // JSX ke andar wale JS expression ka end
                                                }
                                                // props target = "_blank" dete hain
                                                target="_blank"
                                                // props rel = "noopener noreferrer" dete hain
                                                rel="noopener noreferrer"
                                            // tag ka end: <a> ke props yahan khatam
                                            >
                                                {/* ternary: m.thumbnail ke hisaab se alag UI dikhta hai */}
                                                {m.thumbnail ? (
                                                    // <img> (self-closing) element: UI ka ek hissa
                                                    <img
                                                        // src: image / video ka path (m.thumbnail)
                                                        src={
                                                            // m (upar ke call / list ka hissa)
                                                            m.thumbnail
                                                        // JSX ke andar wale JS expression ka end
                                                        }
                                                        // alt: image ka naam (screen reader ke liye)
                                                        alt={
                                                            // m (upar ke call / list ka hissa)
                                                            m.title
                                                        // JSX ke andar wale JS expression ka end
                                                        }
                                                        // props loading = "lazy" dete hain
                                                        loading="lazy"
                                                    // tag ka end: <img> ke props yahan khatam
                                                    />
                                                // JSX ke andar wale JS expression ka end
                                                ) : null}
                                                {/* <div> element: UI ka ek hissa, class "vx-place-body" */}
                                                <div className="vx-place-body">
                                                    {/* <h4> element: UI ka ek hissa */}
                                                    <h4>
                                                        {/* JSX me value dikhate hain: m.title */}
                                                        {
                                                            // m (upar ke call / list ka hissa)
                                                            m.title
                                                        // JSX ke andar wale JS expression ka end
                                                        }
                                                    {/* </h4>: ye element yahan band hota hai */}
                                                    </h4>
                                                    {/* <small> element: UI ka ek hissa */}
                                                    <small>
                                                        {/* JSX me value dikhate hain: m.source */}
                                                        {
                                                            // m (upar ke call / list ka hissa)
                                                            m.source
                                                        // JSX ke andar wale JS expression ka end
                                                        }
                                                    {/* </small>: ye element yahan band hota hai */}
                                                    </small>
                                                {/* </div>: ye element yahan band hota hai */}
                                                </div>
                                            {/* </a>: ye element yahan band hota hai */}
                                            </a>
                                        // function ka end
                                        ),
                                    // call ka end: data.matches.map(...) ke arguments yahan khatam
                                    )}
                                {/* </div>: ye element yahan band hota hai */}
                                </div>
                            {/* </>: ye element yahan band hota hai */}
                            </>
                        // JSX ke andar wale JS expression ka end
                        ) : null}
                        {/* <p> element: UI ka ek hissa, class "vx-note" */}
                        <p className="vx-note">
                            Visual
                            search can
                            be wrong.
                            Verify the
                            landmark
                            before
                            relying on
                            it.
                        {/* </p>: ye element yahan band hota hai */}
                        </p>
                    {/* </div>: ye element yahan band hota hai */}
                    </div>
                // ye bracket upar ke block / call ko band karta hai
                )
            // JSX ke andar wale JS expression ka end
            ) : null}
        {/* </div>: ye element yahan band hota hai */}
        </div>
    // return ke UI / value ka end
    );
// function ka end (yahan function band hota hai)
}
