"use client";
// File: frontend/components/vx/DestinationImage.js
// Kaam: React component DestinationImage: screen ka ek hissa dikhata hai.
// Kahan call hoti hai: frontend/app/destinations/[slug]/page.js, frontend/app/destinations/page.js, frontend/app/page.js, frontend/components/vx/DestinationModal.js
// Export: export default DestinationImage.

// import: useEffect, useState ko package "react" se laate hain
import {
    // useEffect (upar ke call / list ka hissa)
    useEffect,
    // useState (upar ke call / list ka hissa)
    useState,
// ye bracket upar ke block / call ko band karta hai
} from "react";
// import: serpGet ko project ki file "../../lib/serp" se laate hain
import { serpGet } from "../../lib/serp";
// import: useMedia ko project ki file "../../context/MediaContext" se laate hain
import { useMedia } from "../../context/MediaContext";

// memo naam ka object (key: value ka data) banate hain
const memo = {};

// Kahan call hota hai: DestinationImage: dusri files me call hota hai -> frontend/app/destinations/[slug]/page.js, frontend/app/destinations/page.js, frontend/app/page.js, frontend/components/vx/DestinationModal.js; export hota hai aur frontend/app/destinations/[slug]/page.js, frontend/app/destinations/page.js, frontend/app/page.js ... me import / require hota hai
// Pehle fallback image dikhata hai. Fallback na ho to SerpApi Google Images se laata hai.
// Kuch bhi na mile to destination ke rang ka gradient dikhata hai (page kabhi toot-ta nahi).
export default function DestinationImage({
    // dest ko object se nikal kar variable banate hain
    dest,
    // className ko object se nikal kar variable banate hain
    className,
// object ka end
}) {
    // useMedia: custom hook se data/function milta hai
    const media = useMedia();
    // chosen naam ka variable banate hain: (media.destinationImages && media.destinationIm...
    const chosen =
        // (media.destinationImages && media.des... ki value yahan se aati hai
        (media.destinationImages &&
            // media (upar ke call / list ka hissa)
            media.destinationImages[
                // dest (upar ke call / list ka hissa)
                dest.slug
            // ye bracket upar ke block / call ko band karta hai
            ]) ||
        // dest (upar ke call / list ka hissa)
        dest.img;
    // useState: src, setSrc (state value aur use badalne wala function)
    const [src, setSrc] = useState(
        // chosen (upar ke call / list ka hissa)
        chosen || memo[dest.slug] || "",
    // call ka end: useState(...) ke arguments yahan khatam
    );
    // useState: failed, setFailed (state value aur use badalne wala function)
    const [failed, setFailed] =
        // useState (upar ke call / list ka hissa)
        useState(false);

    // Admin ne photo badli to turant dikhao
    useEffect(() => {
        // if: agar chosen to neeche ka kaam hota hai
        if (chosen) {
            // setSrc: Src state ki value badalte hain (screen dobara banti hai)
            setSrc(chosen);
            // setFailed: Failed state ki value badalte hain (screen dobara banti hai)
            setFailed(false);
        // if block ka end
        }
    // function ka end (yahan function band hota hai)
    }, [chosen]);

    // useEffect: component dikhne par (ya dependency badalne par) ye code chalta hai
    useEffect(() => {
        // if: agar chosen || memo[dest.slug] to neeche ka kaam hota hai
        if (chosen || memo[dest.slug])
            // return: undefined wapas bhejte hain
            return undefined;
        // cancelled naam ka variable banate hain: false
        let cancelled = false;
        // .then: promise ka jawab aane par ye kaam chalta hai
        serpGet("images", {
            // q = dest.name + " " + dest.country + " tr...
            q:
                // dest (upar ke call / list ka hissa)
                dest.name +
                // value: " "
                " " +
                // dest (upar ke call / list ka hissa)
                dest.country +
                // value: " travel"
                " travel",
            // limit = 1
            limit: 1,
        // object ka end
        })
            // .then: promise ka jawab aane par ye kaam chalta hai
            .then((data) => {
                // image naam ka variable banate hain: data.images && data.images[0]
                const image =
                    // data (upar ke call / list ka hissa)
                    data.images &&
                    // data (upar ke call / list ka hissa)
                    data.images[0];
                // url naam ka variable banate hain: image && (image.original || image.thumbnail)
                const url =
                    // image (upar ke call / list ka hissa)
                    image &&
                    // image && (image.original || image.thu... ki value yahan se aati hai
                    (image.original ||
                        // image (upar ke call / list ka hissa)
                        image.thumbnail);
                // if: agar url && !cancelled to neeche ka kaam hota hai
                if (url && !cancelled) {
                    // memo[dest.slug] me nayi value rakhte hain
                    memo[dest.slug] =
                        // url (upar ke call / list ka hissa)
                        url;
                    // setSrc: Src state ki value badalte hain (screen dobara banti hai)
                    setSrc(url);
                // if block ka end
                }
            // function ka end (yahan function band hota hai)
            })
            // .catch: promise ka jawab aane par ye kaam chalta hai
            .catch(() => {});
        // return: () => { cancelled = true; } wapas bhejte hain
        return () => {
            // cancelled me nayi value rakhte hain
            cancelled = true;
        // function ka end (yahan function band hota hai)
        };
    // function ka end (yahan function band hota hai)
    }, [dest.slug]);

    // if: agar !src || failed to neeche ka kaam hota hai
    if (!src || failed) {
        // return: screen par ye UI (JSX) dikhate hain
        return (
            // <div> element: UI ka ek hissa
            <div
                // className: is element par CSS class lagate hain ((className || "") + " vx-img-fal...)
                className={
                    // (className || "") +
                    (className || "") +
                    // value: " vx-img-fallback"
                    " vx-img-fallback"
                // JSX ke andar wale JS expression ka end
                }
                // style: seedha CSS style dete hain
                style={{
                    // background = "linear-gradient(145deg," + dest.tone...
                    background:
                        // value: "linear-gradient(145deg,"
                        "linear-gradient(145deg," +
                        // dest (upar ke call / list ka hissa)
                        dest.tone[0] +
                        // value: ","
                        "," +
                        // dest (upar ke call / list ka hissa)
                        dest.tone[1] +
                        // value: ")"
                        ")",
                // object ka end
                }}
            // tag ka end: <div> ke props yahan khatam
            >
                {/* <span> element: UI ka ek hissa */}
                <span>
                    {/* JSX me value dikhate hain: dest.name.charAt( 0, ) */}
                    {dest.name.charAt(
                        // argument: 0
                        0,
                    // call ka end: dest.name.charAt(...) ke arguments yahan khatam
                    )}
                {/* </span>: ye element yahan band hota hai */}
                </span>
            {/* </div>: ye element yahan band hota hai */}
            </div>
        // return ke UI / value ka end
        );
    // if block ka end
    }

    // return: screen par ye UI (JSX) dikhate hain
    return (
        // <img> (self-closing) element: UI ka ek hissa
        <img
            // className: is element par CSS class lagate hain (className)
            className={className}
            // src: image / video ka path (src)
            src={src}
            // alt: image ka naam (screen reader ke liye)
            alt={
                // dest (upar ke call / list ka hissa)
                dest.name +
                // value: ", "
                ", " +
                // dest (upar ke call / list ka hissa)
                dest.country
            // JSX ke andar wale JS expression ka end
            }
            // props loading = "lazy" dete hain
            loading="lazy"
            // prop onError: ye event hone par ye function chalta hai
            onError={() =>
                // setFailed (upar ke call / list ka hissa)
                setFailed(true)
            // JSX ke andar wale JS expression ka end
            }
        // tag ka end: <img> ke props yahan khatam
        />
    // return ke UI / value ka end
    );
// function ka end (yahan function band hota hai)
}
