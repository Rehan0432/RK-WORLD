"use client";
// File: frontend/context/MediaContext.js
// Kaam: React Context (createContext/useContext): data ko poori app me share karta hai.
// Kahan call hoti hai: frontend/app/layout.js, frontend/app/login/page.js, frontend/app/page.js, frontend/app/register/page.js, frontend/components/AppShell.js, frontend/components/FeaturePage.js aur 2 files
// Export: named exports: MediaProvider, useMedia.

// import: createContext, useContext, useEffect, useState ko package "react" se laate hain
import {
    // createContext (upar ke call / list ka hissa)
    createContext,
    // useContext (upar ke call / list ka hissa)
    useContext,
    // useEffect (upar ke call / list ka hissa)
    useEffect,
    // useState (upar ke call / list ka hissa)
    useState,
// ye bracket upar ke block / call ko band karta hai
} from "react";
// import: defaults ko project ki file "../data/media" se laate hain
import { media as defaults } from "../data/media";

// API naam ka variable banate hain: process.env.NEXT_PUBLIC_API_URL || "http://loca...
const API =
    // process (upar ke call / list ka hissa)
    process.env.NEXT_PUBLIC_API_URL ||
    // value: "http://localhost:5000"
    "http://localhost:5000";
// createContext: shared data ke liye context banate hain
const MediaContext =
    // createContext (upar ke call / list ka hissa)
    createContext(defaults);

// Kahan call hota hai: fullLink: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// Admin panel se upload hui file (/uploads/...) ko backend ke poore link me badalta hai
function fullLink(value) {
    // text naam ka variable banate hain: String(value || "")
    const text = String(value || "");

    // if: agar text.startsWith("/uploads/") to neeche ka kaam hota hai
    if (text.startsWith("/uploads/")) {
        // return: API + text wapas bhejte hain
        return API + text;
    // if block ka end
    }

    // return: text wapas bhejte hain
    return text;
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: mergeMedia: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// Admin ne jo bhara wahi lo, khaali ho to data/media.js wala default rakho
function mergeMedia(saved) {
    // result naam ka object (key: value ka data) banate hain
    const result = { ...defaults };
    // linkKeys naam ki list (array) banate hain
    const linkKeys = [
        // list ka item: "heroVideo"
        "heroVideo",
        // list ka item: "heroImage"
        "heroImage",
        // list ka item: "bandVideo"
        "bandVideo",
        // list ka item: "bandImage"
        "bandImage",
        // list ka item: "storyVideo"
        "storyVideo",
        // list ka item: "storyImage"
        "storyImage",
        // list ka item: "busVideo"
        "busVideo",
        // list ka item: "carVideo"
        "carVideo",
        // list ka item: "flightVideo"
        "flightVideo",
        // list ka item: "pageBanner"
        "pageBanner",
        // list ka item: "authImage"
        "authImage",
        // list ka item: "logo"
        "logo",
    // list (array) ka end
    ];
    // textKeys naam ki list (array) banate hain
    const textKeys = [
        // list ka item: "brandName"
        "brandName",
        // list ka item: "brandTagline"
        "brandTagline",
        // list ka item: "heroEyebrow"
        "heroEyebrow",
        // list ka item: "heroLine1"
        "heroLine1",
        // list ka item: "heroLine2"
        "heroLine2",
        // list ka item: "heroSubtext"
        "heroSubtext",
        // list ka item: "statement"
        "statement",
        // list ka item: "bandLine1"
        "bandLine1",
        // list ka item: "bandLine2"
        "bandLine2",
        // list ka item: "storyEyebrow"
        "storyEyebrow",
        // list ka item: "storyLine1"
        "storyLine1",
        // list ka item: "storyLine2"
        "storyLine2",
    // list (array) ka end
    ];

    // linkKeys.forEach ko call karte hain
    linkKeys.forEach((key) => {
        // if: agar saved[key] to neeche ka kaam hota hai
        if (saved[key]) {
            // result[key] me nayi value rakhte hain
            result[key] = fullLink(
                // saved (upar ke call / list ka hissa)
                saved[key],
            // call ka end: fullLink(...) ke arguments yahan khatam
            );
        // if block ka end
        }
    // function ka end (yahan function band hota hai)
    });

    // textKeys.forEach ko call karte hain
    textKeys.forEach((key) => {
        // if: agar saved[key] to neeche ka kaam hota hai
        if (saved[key]) {
            // result[key] me nayi value rakhte hain
            result[key] = saved[key];
        // if block ka end
        }
    // function ka end (yahan function band hota hai)
    });

    // if: agar Array.isArray( saved.heroImages, ) && saved.heroImages.length > 0 to neeche ka kaam hota hai
    if (
        // Array (upar ke call / list ka hissa)
        Array.isArray(
            // saved (upar ke call / list ka hissa)
            saved.heroImages,
        // call ka end: Array.isArray(...) ke arguments yahan khatam
        ) &&
        // saved (upar ke call / list ka hissa)
        saved.heroImages.length > 0
    // if ka end
    ) {
        // result.heroImages me nayi value rakhte hain
        result.heroImages =
            // saved (upar ke call / list ka hissa)
            saved.heroImages.map(
                // argument: fullLink
                fullLink,
            // call ka end: saved.heroImages.map(...) ke arguments yahan khatam
            );
    // if block ka end
    }

    // if: agar saved.social to neeche ka kaam hota hai
    if (saved.social) {
        // result.social me nayi value rakhte hain
        result.social = {
            // spread (...): purane data ko yahan phailate hain
            ...defaults.social,
            // spread (...): purane data ko yahan phailate hain
            ...saved.social,
        // object ka end
        };
    // if block ka end
    }

    // if: agar Array.isArray( saved.experiences, ) && saved.experiences.length > 0 to neeche ka kaam hota hai
    if (
        // Array (upar ke call / list ka hissa)
        Array.isArray(
            // saved (upar ke call / list ka hissa)
            saved.experiences,
        // call ka end: Array.isArray(...) ke arguments yahan khatam
        ) &&
        // saved (upar ke call / list ka hissa)
        saved.experiences.length > 0
    // if ka end
    ) {
        // result.experiences me nayi value rakhte hain
        result.experiences =
            // saved (upar ke call / list ka hissa)
            saved.experiences;
    // if block ka end
    }

    // if: agar Array.isArray( saved.featuredSlugs, ) && saved.featuredSlugs.length... to neeche ka kaam hota hai
    if (
        // Array (upar ke call / list ka hissa)
        Array.isArray(
            // saved (upar ke call / list ka hissa)
            saved.featuredSlugs,
        // call ka end: Array.isArray(...) ke arguments yahan khatam
        ) &&
        // saved (upar ke call / list ka hissa)
        saved.featuredSlugs.length > 0
    // if ka end
    ) {
        // result.featuredSlugs me nayi value rakhte hain
        result.featuredSlugs =
            // saved (upar ke call / list ka hissa)
            saved.featuredSlugs;
    // if block ka end
    }

    // result.destinationImages me nayi value rakhte hain
    result.destinationImages = {};
    // Object.keys().forEach ko call karte hain
    Object.keys(
        // saved (upar ke call / list ka hissa)
        saved.destinationImages || {},
    // call ka end: Object.keys(...) ke arguments yahan khatam
    ).forEach((slug) => {
        // result.destinationImages[slug] me nayi value rakhte hain
        result.destinationImages[slug] =
            // fullLink (upar ke call / list ka hissa)
            fullLink(
                // saved (upar ke call / list ka hissa)
                saved.destinationImages[
                    // slug (upar ke call / list ka hissa)
                    slug
                // ye bracket upar ke block / call ko band karta hai
                ],
            // call ka end: fullLink(...) ke arguments yahan khatam
            );
    // function ka end (yahan function band hota hai)
    });

    // return: result wapas bhejte hain
    return result;
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: MediaProvider: dusri files me call hota hai -> frontend/app/layout.js; export hota hai aur frontend/app/layout.js, frontend/app/login/page.js, frontend/app/page.js ... me import / require hota hai
// export: ye dusri files me import ho sakta hai
export function MediaProvider({
    // children ko object se nikal kar variable banate hain
    children,
// object ka end
}) {
    // useState: media, setMedia (state value aur use badalne wala function)
    const [media, setMedia] =
        // useState (upar ke call / list ka hissa)
        useState(defaults);

    // useEffect: component dikhne par (ya dependency badalne par) ye code chalta hai
    useEffect(() => {
        // stop naam ka variable banate hain: false
        let stop = false;

        // .then: promise ka jawab aane par ye kaam chalta hai
        fetch(API + "/api/public/media")
            // .then: promise ka jawab aane par ye kaam chalta hai
            .then((response) =>
                // response (upar ke call / list ka hissa)
                response.json(),
            // call ka end: fetch().then(...) ke arguments yahan khatam
            )
            // .then: promise ka jawab aane par ye kaam chalta hai
            .then((data) => {
                // if: agar !stop && data.media to neeche ka kaam hota hai
                if (
                    // !stop &&
                    !stop &&
                    // data (upar ke call / list ka hissa)
                    data.media
                // if ka end
                ) {
                    // setMedia: Media state ki value badalte hain (screen dobara banti hai)
                    setMedia(
                        // mergeMedia (upar ke call / list ka hissa)
                        mergeMedia(
                            // data (upar ke call / list ka hissa)
                            data.media,
                        // call ka end: mergeMedia(...) ke arguments yahan khatam
                        ),
                    // call ka end: setMedia(...) ke arguments yahan khatam
                    );
                // if block ka end
                }
            // function ka end (yahan function band hota hai)
            })
            // .catch: promise ka jawab aane par ye kaam chalta hai
            .catch(() => {});

        // return: () => { stop = true; } wapas bhejte hain
        return () => {
            // stop me nayi value rakhte hain
            stop = true;
        // function ka end (yahan function band hota hai)
        };
    // function ka end (yahan function band hota hai)
    }, []);

    // return: screen par ye UI (JSX) dikhate hain
    return (
        // <MediaContext.Provider> element: UI ka ek hissa
        <MediaContext.Provider
            // value: input ki value (media)
            value={media}
        // tag ka end: <MediaContext.Provider> ke props yahan khatam
        >
            {/* JSX me value dikhate hain: children */}
            {children}
        {/* </MediaContext.Provider>: ye element yahan band hota hai */}
        </MediaContext.Provider>
    // return ke UI / value ka end
    );
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: useMedia: dusri files me call hota hai -> frontend/app/login/page.js, frontend/app/page.js, frontend/app/register/page.js, frontend/components/AppShell.js aur 3 files; export hota hai aur frontend/app/layout.js, frontend/app/login/page.js, frontend/app/page.js ... me import / require hota hai
// export: ye dusri files me import ho sakta hai
export function useMedia() {
    // return: useContext(MediaContext) wapas bhejte hain
    return useContext(MediaContext);
// function ka end (yahan function band hota hai)
}
