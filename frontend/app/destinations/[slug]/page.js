"use client";
// File: frontend/app/destinations/[slug]/page.js
// Kaam: Next.js page: browser me /destinations/[slug] URL kholne par ye page dikhta hai.
// Kahan call hoti hai: Next.js App Router isse /destinations/[slug] URL par khud load karta hai (koi file isse import nahi karti).
// Export: export default DestinationPage.

// import: useEffect, useState ko package "react" se laate hain
import {
    // useEffect (upar ke call / list ka hissa)
    useEffect,
    // useState (upar ke call / list ka hissa)
    useState,
// ye bracket upar ke block / call ko band karta hai
} from "react";
// import: useParams ko package "next/navigation" se laate hain
import { useParams } from "next/navigation";
// import: AmbientScene ko project ki file "../../../components/motion/AmbientScene" se laate hain
import AmbientScene from "../../../components/motion/AmbientScene";
// import: ExpressiveText ko project ki file "../../../components/motion/ExpressiveText" se laate hain
import ExpressiveText from "../../../components/motion/ExpressiveText";

// import: NavLink ko project ki file "../../../components/NavLink" se laate hain
import NavLink from "../../../components/NavLink";
// import: Spinner ko project ki file "../../../components/Spinner" se laate hain
import Spinner from "../../../components/Spinner";
// import: RouteMap ko project ki file "../../../components/RouteMap" se laate hain
import RouteMap from "../../../components/RouteMap";
// import: DestinationImage ko project ki file "../../../components/vx/DestinationImage" se laate hain
import DestinationImage from "../../../components/vx/DestinationImage";
// import: destinations ko project ki file "../../../data/destinations" se laate hain
import { destinations } from "../../../data/destinations";
// import: fetchAdminPlace ko project ki file "../../../lib/places" se laate hain
import { fetchAdminPlace } from "../../../lib/places";
// import: side effect ko project ki file "../../../components/vx/vx.css" se laate hain
import "../../../components/vx/vx.css";

// Kahan call hota hai: DestinationPage: sirf isi file ke andar call hota hai; export hota hai
// Ek destination ka apna page: photo, jaankari, aur wahan tak ka distance map
export default function DestinationPage() {
    // useParams: URL ke params (jaise slug) padhte hain
    const params = useParams();
    // slug naam ka variable banate hain: params.slug
    const slug = params.slug;
    // useState: dest, setDest (state value aur use badalne wala function)
    const [dest, setDest] =
        // useState (upar ke call / list ka hissa)
        useState(null);
    // useState: missing, setMissing (state value aur use badalne wala function)
    const [missing, setMissing] =
        // useState (upar ke call / list ka hissa)
        useState(false);

    // useEffect: component dikhne par (ya dependency badalne par) ye code chalta hai
    useEffect(() => {
        // known naam ka variable banate hain: destinations.find( (item) => item.slug === slug, )
        const known = destinations.find(
            // argument: (item) => item.slug === slug
            (item) =>
                // item (upar ke call / list ka hissa)
                item.slug === slug,
        // call ka end: destinations.find(...) ke arguments yahan khatam
        );

        // if: agar known to neeche ka kaam hota hai
        if (known) {
            // setDest: Dest state ki value badalte hain (screen dobara banti hai)
            setDest(known);
            // return: function yahin rok dete hain
            return;
        // if block ka end
        }

        // .then: promise ka jawab aane par ye kaam chalta hai
        fetchAdminPlace(slug).then(
            // argument: (found) => { if (found) { setDest(fou...
            (found) => {
                // if: agar found to neeche ka kaam hota hai
                if (found) {
                    // setDest: Dest state ki value badalte hain (screen dobara banti hai)
                    setDest(found);
                // else: agar upar ki shart galat ho to ye chalta hai
                } else {
                    // setMissing: Missing state ki value badalte hain (screen dobara banti hai)
                    setMissing(true);
                // if block ka end
                }
            // function ka end (yahan function band hota hai)
            },
        // call ka end: fetchAdminPlace().then(...) ke arguments yahan khatam
        );
    // function ka end (yahan function band hota hai)
    }, [slug]);

    // if: agar missing to neeche ka kaam hota hai
    if (missing) {
        // return: screen par ye UI (JSX) dikhate hain
        return (
            // <div> element: UI ka ek hissa, class "vx vx-container"
            <div className="vx vx-container">
                {/* <h1> element: UI ka ek hissa */}
                <h1>Place not found</h1>
                {/* <NavLink> element: UI ka ek hissa, class "vx-btn gold" */}
                <NavLink
                    // href: link ka address ("/destinations")
                    href="/destinations"
                    // className: is element par CSS class lagate hain ("vx-btn gold")
                    className="vx-btn gold"
                // tag ka end: <NavLink> ke props yahan khatam
                >
                    See all destinations
                {/* </NavLink>: ye element yahan band hota hai */}
                </NavLink>
            {/* </div>: ye element yahan band hota hai */}
            </div>
        // return ke UI / value ka end
        );
    // if block ka end
    }

    // if: agar !dest to neeche ka kaam hota hai
    if (!dest) {
        // return: screen par ye UI (JSX) dikhate hain
        return (
            // <Spinner> (self-closing) element: UI ka ek hissa
            <Spinner text="Loading place..." />
        // return ke UI / value ka end
        );
    // if block ka end
    }

    // return: screen par ye UI (JSX) dikhate hain
    return (
        // <div> element: UI ka ek hissa, class "vx"
        <div className="vx">
            {/* <section> element: UI ka ek hissa, class "vx-page-hero" */}
            <section className="vx-page-hero">
                {/* <AmbientScene> (self-closing) element: UI ka ek hissa */}
                <AmbientScene />
                {/* <div> element: UI ka ek hissa, class "vx-container" */}
                <div className="vx-container">
                    {/* <span> element: UI ka ek hissa, class "vx-eyebrow light" */}
                    <span className="vx-eyebrow light">
                        {/* JSX me value dikhate hain: dest.country.toUpperCase() */}
                        {dest.country.toUpperCase()}
                    {/* </span>: ye element yahan band hota hai */}
                    </span>
                    {/* <ExpressiveText> (self-closing) element: UI ka ek hissa */}
                    <ExpressiveText
                        // props as = "h1" dete hain
                        as="h1"
                        // props text = dest.name dete hain
                        text={dest.name}
                        // props size = 110 dete hain
                        size={110}
                    // tag ka end: <ExpressiveText> ke props yahan khatam
                    />
                    {/* <p> element: UI ka ek hissa */}
                    <p>{dest.blurb}</p>
                {/* </div>: ye element yahan band hota hai */}
                </div>
            {/* </section>: ye element yahan band hota hai */}
            </section>

            {/* <div> element: UI ka ek hissa, class "vx-container" */}
            <div className="vx-container">
                {/* <div> element: UI ka ek hissa */}
                <div
                    // style: seedha CSS style dete hain
                    style={{
                        // height = 320
                        height: 320,
                        // position = "relative"
                        position:
                            // value: "relative"
                            "relative",
                        // borderRadius = 18
                        borderRadius: 18,
                        // overflow = "hidden"
                        overflow:
                            // value: "hidden"
                            "hidden",
                        // margin = "18px 0"
                        margin: "18px 0",
                    // object ka end
                    }}
                // tag ka end: <div> ke props yahan khatam
                >
                    {/* <DestinationImage> (self-closing) element: UI ka ek hissa, class "vx-dest-img" */}
                    <DestinationImage
                        // props dest = dest dete hain
                        dest={dest}
                        // className: is element par CSS class lagate hain ("vx-dest-img")
                        className="vx-dest-img"
                    // tag ka end: <DestinationImage> ke props yahan khatam
                    />
                {/* </div>: ye element yahan band hota hai */}
                </div>

                {/* <p> element: UI ka ek hissa */}
                <p>
                    {/* dest.description khali ho to dusri value (default) dikhate hain */}
                    {dest.description ||
                        // dest (upar ke call / list ka hissa)
                        dest.blurb}
                {/* </p>: ye element yahan band hota hai */}
                </p>
                {/* <p> element: UI ka ek hissa */}
                <p>
                    {/* <b> element: UI ka ek hissa */}
                    <b>Best time:</b>{" "}
                    {/* JSX me value dikhate hain: dest.bestTime */}
                    {dest.bestTime}
                {/* </p>: ye element yahan band hota hai */}
                </p>

                {/* <RouteMap> (self-closing) element: UI ka ek hissa */}
                <RouteMap
                    // props title = "Distance map to " + dest.name dete hain
                    title={
                        // value: "Distance map to "
                        "Distance map to " +
                        // dest (upar ke call / list ka hissa)
                        dest.name
                    // JSX ke andar wale JS expression ka end
                    }
                    // props initialTo = dest.name + (dest.country ? ", " + de... dete hain
                    initialTo={
                        // dest (upar ke call / list ka hissa)
                        dest.name +
                        // (dest.country
                        (dest.country
                            // ternary: shart sach ho to ye value / UI
                            ? ", " +
                              // dest (upar ke call / list ka hissa)
                              dest.country
                            // ternary: shart galat ho to ye value / UI
                            : "")
                    // JSX ke andar wale JS expression ka end
                    }
                    // props showPlaces = true dete hain
                    showPlaces
                    // props showPrices = true dete hain
                    showPrices
                // tag ka end: <RouteMap> ke props yahan khatam
                />

                {/* <NavLink> element: UI ka ek hissa, class "vx-btn outline" */}
                <NavLink
                    // href: link ka address ("/destinations")
                    href="/destinations"
                    // className: is element par CSS class lagate hain ("vx-btn outline")
                    className="vx-btn outline"
                // tag ka end: <NavLink> ke props yahan khatam
                >
                    Back to destinations
                {/* </NavLink>: ye element yahan band hota hai */}
                </NavLink>
            {/* </div>: ye element yahan band hota hai */}
            </div>
        {/* </div>: ye element yahan band hota hai */}
        </div>
    // return ke UI / value ka end
    );
// function ka end (yahan function band hota hai)
}
