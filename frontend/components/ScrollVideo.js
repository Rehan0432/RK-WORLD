"use client";
// File: frontend/components/ScrollVideo.js
// Kaam: React component ScrollVideo: screen ka ek hissa dikhata hai.
// Kahan call hoti hai: frontend/components/FeaturePage.js
// Export: export default ScrollVideo.

// import: useEffect, useRef, useState ko package "react" se laate hain
import {
    // useEffect (upar ke call / list ka hissa)
    useEffect,
    // useRef (upar ke call / list ka hissa)
    useRef,
    // useState (upar ke call / list ka hissa)
    useState,
// ye bracket upar ke block / call ko band karta hai
} from "react";
// import: ExpressiveText ko project ki file "./motion/ExpressiveText" se laate hain
import ExpressiveText from "./motion/ExpressiveText";
// import: side effect ko project ki file "./scrollvideo.css" se laate hain
import "./scrollvideo.css";

// Kahan call hota hai: ScrollVideo: dusri files me call hota hai -> frontend/components/FeaturePage.js; export hota hai aur frontend/components/FeaturePage.js me import / require hota hai
// Scroll karne par video aage chalti hai aur side me text aate hain.
//
// props.video      : video ka link (mp4)
// props.eyebrow    : chhoti line
// props.title      : bada heading (Lettra jaisa 3D text)
// props.intro      : heading ke neeche ka text
// props.chapters   : [{ title, text }]  scroll ke saath ek ek karke aate hain
// props.light      : true = chhota aur halka version (kam scroll)
export default function ScrollVideo(
    // parameter: props
    props,
// function ka end
) {
    // chapters naam ka variable banate hain: props.chapters || []
    const chapters =
        // props (upar ke call / list ka hissa)
        props.chapters || [];
    // useRef: element ya value ko yaad rakhne ke liye ref
    const wrapRef = useRef(null);
    // useRef: element ya value ko yaad rakhne ke liye ref
    const videoRef = useRef(null);
    // useRef: element ya value ko yaad rakhne ke liye ref
    const backRef = useRef(null);
    // cover naam ka variable banate hain: props.fit === "cover"
    const cover = props.fit === "cover";
    // useRef: element ya value ko yaad rakhne ke liye ref
    const barRef = useRef(null);
    // useRef: element ya value ko yaad rakhne ke liye ref
    const chapterRefs = useRef([]);
    // useState: still, setStill (state value aur use badalne wala function)
    const [still, setStill] =
        // useState (upar ke call / list ka hissa)
        useState(false);

    // video naam ka variable banate hain: props.video || ""
    const video = props.video || "";
    // poster naam ka variable banate hain: video.startsWith( "/videos/", ) ? video.replace...
    const poster = video.startsWith(
        // argument: "/videos/"
        "/videos/",
    // call ka end: video.startsWith(...) ke arguments yahan khatam
    )
        // ternary: shart sach ho to ye value / UI
        ? video.replace(".mp4", ".jpg")
        // ternary: shart galat ho to ye value / UI
        : "";
    // height naam ka variable banate hain: (props.light ? 220 : 160 + chapters.length * 90...
    const height =
        // (props.light ? 220 : 160 + chapters.l... ki value yahan se aati hai
        (props.light
            // ternary: shart sach ho to ye value / UI
            ? 220
            // ternary: shart galat ho to ye value / UI
            : 160 +
              // chapters (upar ke call / list ka hissa)
              chapters.length * 90) +
        // value: "vh"
        "vh";

    // useEffect: component dikhne par (ya dependency badalne par) ye code chalta hai
    useEffect(() => {
        // reduce naam ka variable banate hain: window.matchMedia( "(prefers-reduced-motion: re...
        const reduce =
            // window (upar ke call / list ka hissa)
            window.matchMedia(
                // argument: "(prefers-reduced-motion: reduce)"
                "(prefers-reduced-motion: reduce)",
            // call ka end: window.matchMedia(...) ke arguments yahan khatam
            ).matches;
        // cancelled naam ka variable banate hain: false
        let cancelled = false;
        // context naam ka variable banate hain: null
        let context = null;

        // if: agar reduce to neeche ka kaam hota hai
        if (reduce) {
            // setStill: Still state ki value badalte hain (screen dobara banti hai)
            setStill(true);
            // return: undefined wapas bhejte hain
            return undefined;
        // if block ka end
        }

        // .then: promise ka jawab aane par ye kaam chalta hai
        Promise.all([
            // list ka item: import("gsap")
            import("gsap"),
            // list ka item: import("gsap/ScrollTrigger")
            import("gsap/ScrollTrigger"),
        // list (array) ka end
        ]).then((modules) => {
            // if: agar cancelled to neeche ka kaam hota hai
            if (cancelled) {
                // return: function yahin rok dete hain
                return;
            // if block ka end
            }

            // gsap naam ka variable banate hain: modules[0].gsap || modules[0].default
            const gsap =
                // modules (upar ke call / list ka hissa)
                modules[0].gsap ||
                // modules (upar ke call / list ka hissa)
                modules[0].default;
            // ScrollTrigger naam ka variable banate hain: modules[1] .ScrollTrigger || modules[1].default
            const ScrollTrigger =
                // modules (upar ke call / list ka hissa)
                modules[1]
                    // chain: pichle result par .ScrollTrigger call karte hain
                    .ScrollTrigger ||
                // modules (upar ke call / list ka hissa)
                modules[1].default;
            // gsap.registerPlugin ko call karte hain
            gsap.registerPlugin(
                // argument: ScrollTrigger
                ScrollTrigger,
            // call ka end: gsap.registerPlugin(...) ke arguments yahan khatam
            );

            // videoElement naam ka variable banate hain: videoRef.current
            const videoElement =
                // videoRef (upar ke call / list ka hissa)
                videoRef.current;

            // Header ke neeche se hero shuru hota hai. Page khulte hi hero ko wahan laga do,
            // taaki video poori dikhe aur page niche na sarke, sirf video chale.
            const header =
                // document (upar ke call / list ka hissa)
                document.querySelector(
                    // argument: ".rk-header"
                    ".rk-header",
                // call ka end: document.querySelector(...) ke arguments yahan khatam
                );
            // headerHeight naam ka variable banate hain: header ? header.offsetHeight : 85
            const headerHeight = header
                // ternary: shart sach ho to ye value / UI
                ? header.offsetHeight
                // ternary: shart galat ho to ye value / UI
                : 85;
            // wrapRef.current.style.setProperty ko call karte hain
            wrapRef.current.style.setProperty(
                // argument: "--sv-top"
                "--sv-top",
                // headerHeight (upar ke call / list ka hissa)
                headerHeight + "px",
            // call ka end: wrapRef.current.style.setPr...(...) ke arguments yahan khatam
            );
            // heroTop naam ka variable banate hain: wrapRef.current.getBoundingClientRect() .top + ...
            const heroTop =
                // wrapRef (upar ke call / list ka hissa)
                wrapRef.current.getBoundingClientRect()
                    // chain: pichle result par .top call karte hain
                    .top +
                // window (upar ke call / list ka hissa)
                window.scrollY -
                // headerHeight (upar ke call / list ka hissa)
                headerHeight;

            // if: agar window.scrollY < heroTop to neeche ka kaam hota hai
            if (
                // window (upar ke call / list ka hissa)
                window.scrollY < heroTop
            // if ka end
            ) {
                // window.scrollTo ko call karte hain
                window.scrollTo(
                    // argument: 0
                    0,
                    // argument: heroTop
                    heroTop,
                // call ka end: window.scrollTo(...) ke arguments yahan khatam
                );
            // if block ka end
            }

            // state naam ka object (key: value ka data) banate hain
            const state = {
                // progress = 0
                progress: 0,
            // object ka end
            };
            // active naam ka variable banate hain: -1
            let active = -1;

            // Ek chapter ke akshar neeche se ghoom ke aate hain
            function showChapter(
                // parameter: index
                index,
            // function ka end
            ) {
                // chapterRefs.current.forEach ko call karte hain
                chapterRefs.current.forEach(
                    // argument: ( element, number, ) => { if (!elemen...
                    (
                        // parameter: element
                        element,
                        // parameter: number
                        number,
                    // function ka end
                    ) => {
                        // if: agar !element to neeche ka kaam hota hai
                        if (!element) {
                            // return: function yahin rok dete hain
                            return;
                        // if block ka end
                        }

                        // if: agar number === index to neeche ka kaam hota hai
                        if (
                            // number (upar ke call / list ka hissa)
                            number ===
                            // index (upar ke call / list ka hissa)
                            index
                        // if ka end
                        ) {
                            // gsap.set ko call karte hain
                            gsap.set(
                                // argument: element
                                element,
                                // argument: { autoAlpha: 1, }
                                {
                                    // autoAlpha = 1
                                    autoAlpha: 1,
                                // object ka end
                                },
                            // call ka end: gsap.set(...) ke arguments yahan khatam
                            );
                            // gsap.fromTo ko call karte hain
                            gsap.fromTo(
                                // element (upar ke call / list ka hissa)
                                element.querySelectorAll(
                                    // argument: ".sv-letter"
                                    ".sv-letter",
                                // call ka end: element.querySelectorAll(...) ke arguments yahan khatam
                                ),
                                // argument: { yPercent: 115, rotateX: -80, opacit...
                                {
                                    // yPercent = 115
                                    yPercent: 115,
                                    // rotateX = -80
                                    rotateX:
                                        // hisaab / jodne ka agla hissa
                                        -80,
                                    // opacity = 0
                                    opacity: 0,
                                // object ka end
                                },
                                // argument: { yPercent: 0, rotateX: 0, opacity: 1...
                                {
                                    // yPercent = 0
                                    yPercent: 0,
                                    // rotateX = 0
                                    rotateX: 0,
                                    // opacity = 1
                                    opacity: 1,
                                    // duration = 0.8
                                    duration: 0.8,
                                    // stagger = 0.03
                                    stagger: 0.03,
                                    // ease = "power3.out"
                                    ease: "power3.out",
                                    // overwrite = true
                                    overwrite: true,
                                // object ka end
                                },
                            // call ka end: gsap.fromTo(...) ke arguments yahan khatam
                            );
                            // gsap.fromTo ko call karte hain
                            gsap.fromTo(
                                // element (upar ke call / list ka hissa)
                                element.querySelectorAll(
                                    // argument: ".sv-fade"
                                    ".sv-fade",
                                // call ka end: element.querySelectorAll(...) ke arguments yahan khatam
                                ),
                                // argument: { y: 26, opacity: 0, }
                                {
                                    // y = 26
                                    y: 26,
                                    // opacity = 0
                                    opacity: 0,
                                // object ka end
                                },
                                // argument: { y: 0, opacity: 1, duration: 0.8, de...
                                {
                                    // y = 0
                                    y: 0,
                                    // opacity = 1
                                    opacity: 1,
                                    // duration = 0.8
                                    duration: 0.8,
                                    // delay = 0.25
                                    delay: 0.25,
                                    // stagger = 0.12
                                    stagger: 0.12,
                                    // ease = "power2.out"
                                    ease: "power2.out",
                                    // overwrite = true
                                    overwrite: true,
                                // object ka end
                                },
                            // call ka end: gsap.fromTo(...) ke arguments yahan khatam
                            );
                        // else: agar upar ki shart galat ho to ye chalta hai
                        } else {
                            // gsap.to ko call karte hain
                            gsap.to(
                                // argument: element
                                element,
                                // argument: { autoAlpha: 0, y: -24, duration: 0.3...
                                {
                                    // autoAlpha = 0
                                    autoAlpha: 0,
                                    // y = -24
                                    y: -24,
                                    // duration = 0.35
                                    duration: 0.35,
                                    // overwrite = true
                                    overwrite: true,
                                    // onComplete: function (method)
                                    onComplete:
                                        // function shuru
                                        () =>
                                            // gsap (upar ke call / list ka hissa)
                                            gsap.set(
                                                // argument: element
                                                element,
                                                // argument: { y: 0, }
                                                {
                                                    // y = 0
                                                    y: 0,
                                                // object ka end
                                                },
                                            // call ka end: gsap.set(...) ke arguments yahan khatam
                                            ),
                                // object ka end
                                },
                            // call ka end: gsap.to(...) ke arguments yahan khatam
                            );
                        // if block ka end
                        }
                    // function ka end (yahan function band hota hai)
                    },
                // call ka end: chapterRefs.current.forEach(...) ke arguments yahan khatam
                );
            // function ka end (yahan function band hota hai)
            }

            // Function apply(): ye kaam karta hai
            function apply() {
                // progress naam ka variable banate hain: state.progress
                const progress =
                    // state (upar ke call / list ka hissa)
                    state.progress;

                // if: agar videoElement && videoElement.duration && isFinite( videoElement.dur... to neeche ka kaam hota hai
                if (
                    // videoElement (upar ke call / list ka hissa)
                    videoElement &&
                    // videoElement (upar ke call / list ka hissa)
                    videoElement.duration &&
                    // isFinite (upar ke call / list ka hissa)
                    isFinite(
                        // videoElement (upar ke call / list ka hissa)
                        videoElement.duration,
                    // call ka end: isFinite(...) ke arguments yahan khatam
                    )
                // if ka end
                ) {
                    // target naam ka variable banate hain: progress * (videoElement.duration - 0.05)
                    const target =
                        // progress (upar ke call / list ka hissa)
                        progress *
                        // progress * (videoElement.duration - 0... ki value yahan se aati hai
                        (videoElement.duration -
                            // value: 0.05
                            0.05);

                    // if: agar Math.abs( videoElement.currentTime - target, ) > 0.03 to neeche ka kaam hota hai
                    if (
                        // Math (upar ke call / list ka hissa)
                        Math.abs(
                            // videoElement (upar ke call / list ka hissa)
                            videoElement.currentTime -
                                // target (upar ke call / list ka hissa)
                                target,
                        // call ka end: Math.abs(...) ke arguments yahan khatam
                        ) > 0.03
                    // if ka end
                    ) {
                        // videoElement.currentTime me nayi value rakhte hain
                        videoElement.currentTime =
                            // target (upar ke call / list ka hissa)
                            target;
                    // if block ka end
                    }
                // if block ka end
                }

                // cover: video screen bharti hai aur scroll ke saath upar se neeche sarakti hai
                // contain: poori video bina crop ke, peeche dhundhla fill
                if (
                    // videoElement (upar ke call / list ka hissa)
                    videoElement &&
                    // cover (upar ke call / list ka hissa)
                    cover
                // if ka end
                ) {
                    // videoElement.style.objectPosition me nayi value rakhte hain
                    videoElement.style.objectPosition =
                        // value: "50% "
                        "50% " +
                        // (15 +
                        (15 +
                            // progress (upar ke call / list ka hissa)
                            progress *
                                // value: 70
                                70) +
                        // value: "%"
                        "%";
                // if block ka end
                }

                // if: agar backRef.current && videoElement to neeche ka kaam hota hai
                if (
                    // backRef (upar ke call / list ka hissa)
                    backRef.current &&
                    // videoElement (upar ke call / list ka hissa)
                    videoElement
                // if ka end
                ) {
                    // backRef.current.currentTime me nayi value rakhte hain
                    backRef.current.currentTime =
                        // videoElement (upar ke call / list ka hissa)
                        videoElement.currentTime;
                // if block ka end
                }

                // if: agar barRef.current to neeche ka kaam hota hai
                if (barRef.current) {
                    // gsap.set ko call karte hain
                    gsap.set(
                        // barRef (upar ke call / list ka hissa)
                        barRef.current,
                        // argument: { scaleX: progress, }
                        {
                            // scaleX = progress
                            scaleX: progress,
                        // object ka end
                        },
                    // call ka end: gsap.set(...) ke arguments yahan khatam
                    );
                // if block ka end
                }

                // if: agar chapters.length > 0 to neeche ka kaam hota hai
                if (
                    // chapters (upar ke call / list ka hissa)
                    chapters.length > 0
                // if ka end
                ) {
                    // index naam ka variable banate hain: Math.min( chapters.length - 1, Math.floor( prog...
                    const index =
                        // Math (upar ke call / list ka hissa)
                        Math.min(
                            // chapters (upar ke call / list ka hissa)
                            chapters.length -
                                // value: 1
                                1,
                            // Math (upar ke call / list ka hissa)
                            Math.floor(
                                // progress (upar ke call / list ka hissa)
                                progress *
                                    // chapters (upar ke call / list ka hissa)
                                    chapters.length,
                            // call ka end: Math.floor(...) ke arguments yahan khatam
                            ),
                        // call ka end: Math.min(...) ke arguments yahan khatam
                        );

                    // if: agar index !== active to neeche ka kaam hota hai
                    if (
                        // index (upar ke call / list ka hissa)
                        index !== active
                    // if ka end
                    ) {
                        // active me nayi value rakhte hain
                        active = index;
                        // showChapter ko call karte hain
                        showChapter(
                            // argument: index
                            index,
                        // call ka end: showChapter(...) ke arguments yahan khatam
                        );
                    // if block ka end
                    }
                // if block ka end
                }
            // function ka end (yahan function band hota hai)
            }

            // context me nayi value rakhte hain
            context = gsap.context(
                // argument: () => { gsap.to(state, { progress: 1,...
                () => {
                    // gsap.to ko call karte hain
                    gsap.to(state, {
                        // progress = 1
                        progress: 1,
                        // ease = "none"
                        ease: "none",
                        // onUpdate = apply
                        onUpdate: apply,
                        // scrollTrigger: andar ka object shuru
                        scrollTrigger: {
                            // trigger = wrapRef.current
                            trigger:
                                // wrapRef (upar ke call / list ka hissa)
                                wrapRef.current,
                            // start = "top top+=" + headerHeight
                            start:
                                // value: "top top+="
                                "top top+=" +
                                // headerHeight (upar ke call / list ka hissa)
                                headerHeight,
                            // end = "bottom bottom"
                            end: "bottom bottom",
                            // invalidateOnRefresh = true
                            invalidateOnRefresh: true,
                            // scrub = 0.6
                            scrub: 0.6,
                        // object ka end
                        },
                    // object ka end
                    });
                    // apply ko call karte hain
                    apply();
                // function ka end (yahan function band hota hai)
                },
                // argument: wrapRef
                wrapRef,
            // call ka end: gsap.context(...) ke arguments yahan khatam
            );

            // Video / text ki jagah set hone ke baad trigger ko dobara naapo
            window.setTimeout(
                // argument: () => ScrollTrigger.refresh()
                () =>
                    // ScrollTrigger (upar ke call / list ka hissa)
                    ScrollTrigger.refresh(),
                // argument: 400
                400,
            // call ka end: window.setTimeout(...) ke arguments yahan khatam
            );
        // function ka end (yahan function band hota hai)
        });

        // return: () => { cancelled = true; if (context) { contex... wapas bhejte hain
        return () => {
            // cancelled me nayi value rakhte hain
            cancelled = true;

            // if: agar context to neeche ka kaam hota hai
            if (context) {
                // context.revert ko call karte hain
                context.revert();
            // if block ka end
            }
        // function ka end (yahan function band hota hai)
        };
    // function ka end (yahan function band hota hai)
    }, [video, chapters.length, cover]);

    // Function goNext(): ye kaam karta hai
    function goNext() {
        // wrap naam ka variable banate hain: wrapRef.current
        const wrap = wrapRef.current;

        // if: agar wrap && wrap.nextElementSibling to neeche ka kaam hota hai
        if (
            // wrap (upar ke call / list ka hissa)
            wrap &&
            // wrap (upar ke call / list ka hissa)
            wrap.nextElementSibling
        // if ka end
        ) {
            // wrap.nextElementSibling.scrollIntoView ko call karte hain
            wrap.nextElementSibling.scrollIntoView(
                // argument: { behavior: "smooth" }
                { behavior: "smooth" },
            // call ka end: wrap.nextElementSibling.scr...(...) ke arguments yahan khatam
            );
        // if block ka end
        }
    // function ka end (yahan function band hota hai)
    }

    // return: screen par ye UI (JSX) dikhate hain
    return (
        // <section> element: UI ka ek hissa
        <section
            // className: is element par CSS class lagate hain ("sv" + (props.light ? " sv-light...)
            className={
                // value: "sv"
                "sv" +
                // (props.light
                (props.light
                    // ternary: shart sach ho to ye value / UI
                    ? " sv-light"
                    // ternary: shart galat ho to ye value / UI
                    : "") +
                // (cover
                (cover
                    // ternary: shart sach ho to ye value / UI
                    ? " sv-cover"
                    // ternary: shart galat ho to ye value / UI
                    : "")
            // JSX ke andar wale JS expression ka end
            }
            // ref: is element ko code me pakadne ke liye ref
            ref={wrapRef}
            // style: seedha CSS style dete hain
            style={{
                // height = still ? "auto" : height
                height: still
                    // ternary: shart sach ho to ye value / UI
                    ? "auto"
                    // ternary: shart galat ho to ye value / UI
                    : height,
            // object ka end
            }}
        // tag ka end: <section> ke props yahan khatam
        >
            {/* <div> element: UI ka ek hissa, class "sv-stage" */}
            <div className="sv-stage">
                {/* ternary: cover ke hisaab se alag UI dikhta hai */}
                {cover ? null : (
                    // <video> (self-closing) element: UI ka ek hissa, class "sv-back"
                    <video
                        // className: is element par CSS class lagate hain ("sv-back")
                        className="sv-back"
                        // ref: is element ko code me pakadne ke liye ref
                        ref={backRef}
                        // src: image / video ka path (video)
                        src={video}
                        // props poster = poster || undefined dete hain
                        poster={
                            // poster (upar ke call / list ka hissa)
                            poster ||
                            // undefined (upar ke call / list ka hissa)
                            undefined
                        // JSX ke andar wale JS expression ka end
                        }
                        // props muted = true dete hain
                        muted
                        // props playsInline = true dete hain
                        playsInline
                        // props preload = "auto" dete hain
                        preload="auto"
                        // props aria-hidden = "true" dete hain
                        aria-hidden="true"
                        // props tabIndex = -1 dete hain
                        tabIndex={-1}
                    // tag ka end: <video> ke props yahan khatam
                    />
                // ye bracket upar ke block / call ko band karta hai
                )}
                {/* <video> (self-closing) element: UI ka ek hissa, class "sv-video" */}
                <video
                    // className: is element par CSS class lagate hain ("sv-video")
                    className="sv-video"
                    // ref: is element ko code me pakadne ke liye ref
                    ref={videoRef}
                    // src: image / video ka path (video)
                    src={video}
                    // props poster = poster || undefined dete hain
                    poster={
                        // poster (upar ke call / list ka hissa)
                        poster ||
                        // undefined (upar ke call / list ka hissa)
                        undefined
                    // JSX ke andar wale JS expression ka end
                    }
                    // props muted = true dete hain
                    muted
                    // props playsInline = true dete hain
                    playsInline
                    // props preload = "auto" dete hain
                    preload="auto"
                    // props autoPlay = still dete hain
                    autoPlay={still}
                    // props loop = still dete hain
                    loop={still}
                    // props tabIndex = -1 dete hain
                    tabIndex={-1}
                // tag ka end: <video> ke props yahan khatam
                />
                {/* <div> (self-closing) element: UI ka ek hissa, class "sv-shade" */}
                <div className="sv-shade" />

                {/* <div> element: UI ka ek hissa, class "sv-text" */}
                <div className="sv-text">
                    {/* <span> element: UI ka ek hissa, class "sv-eyebrow" */}
                    <span className="sv-eyebrow">
                        {/* JSX me value dikhate hain: props.eyebrow */}
                        {props.eyebrow}
                    {/* </span>: ye element yahan band hota hai */}
                    </span>
                    {/* <ExpressiveText> (self-closing) element: UI ka ek hissa */}
                    <ExpressiveText
                        // props as = "h1" dete hain
                        as="h1"
                        // props text = String( props.title || "", ) dete hain
                        text={String(
                            // props (upar ke call / list ka hissa)
                            props.title ||
                                // value: ""
                                "",
                        // call ka end: String(...) ke arguments yahan khatam
                        )}
                        // props size = 78 dete hain
                        size={78}
                        // props align = "left" dete hain
                        align="left"
                        // props tone = "light" dete hain
                        tone="light"
                    // tag ka end: <ExpressiveText> ke props yahan khatam
                    />
                    {/* ternary: props.intro ke hisaab se alag UI dikhta hai */}
                    {props.intro ? (
                        // <p> element: UI ka ek hissa, class "sv-intro"
                        <p className="sv-intro">
                            {/* JSX me value dikhate hain: props.intro */}
                            {
                                // props (upar ke call / list ka hissa)
                                props.intro
                            // JSX ke andar wale JS expression ka end
                            }
                        {/* </p>: ye element yahan band hota hai */}
                        </p>
                    // JSX ke andar wale JS expression ka end
                    ) : null}

                    {/* <div> element: UI ka ek hissa, class "sv-chapters" */}
                    <div className="sv-chapters">
                        {/* .map: list ke har item ke liye ye UI banta hai */}
                        {chapters.map(
                            // argument: ( chapter, index, ) => ( <div classNa...
                            (
                                // parameter: chapter
                                chapter,
                                // parameter: index
                                index,
                            // function ka end
                            ) => (
                                // <div> element: UI ka ek hissa, class "sv-chapter"
                                <div
                                    // className: is element par CSS class lagate hain ("sv-chapter")
                                    className="sv-chapter"
                                    // key: list ke har item ki alag pehchaan
                                    key={
                                        // chapter (upar ke call / list ka hissa)
                                        chapter.title
                                    // JSX ke andar wale JS expression ka end
                                    }
                                    // ref: is element ko code me pakadne ke liye ref
                                    ref={(
                                        // parameter: element
                                        element,
                                    // function ka end
                                    ) => {
                                        // chapterRefs.current[ index ] me nayi value rakhte hain
                                        chapterRefs.current[
                                            // index (upar ke call / list ka hissa)
                                            index
                                        // ye bracket upar ke block / call ko band karta hai
                                        ] =
                                            // element (upar ke call / list ka hissa)
                                            element;
                                    // function ka end (yahan function band hota hai)
                                    }}
                                    // style: seedha CSS style dete hain
                                    style={{
                                        // opacity = index === 0 || still ? 1 : 0
                                        opacity:
                                            // index (upar ke call / list ka hissa)
                                            index ===
                                                // value: 0
                                                0 ||
                                            // still (upar ke call / list ka hissa)
                                            still
                                                // ternary: shart sach ho to ye value / UI
                                                ? 1
                                                // ternary: shart galat ho to ye value / UI
                                                : 0,
                                        // visibility = index === 0 || still ? "visible" : "h...
                                        visibility:
                                            // index (upar ke call / list ka hissa)
                                            index ===
                                                // value: 0
                                                0 ||
                                            // still (upar ke call / list ka hissa)
                                            still
                                                // ternary: shart sach ho to ye value / UI
                                                ? "visible"
                                                // ternary: shart galat ho to ye value / UI
                                                : "hidden",
                                    // object ka end
                                    }}
                                // tag ka end: <div> ke props yahan khatam
                                >
                                    {/* <span> element: UI ka ek hissa, class "sv-number sv-fade" */}
                                    <span className="sv-number sv-fade">
                                        {/* JSX me value dikhate hain: "0" + (index + 1) */}
                                        {"0" +
                                            // (index +
                                            (index +
                                                // value: 1
                                                1)}{" "}
                                        /{" "}
                                        {/* JSX me value dikhate hain: "0" + chapters.length */}
                                        {"0" +
                                            // chapters (upar ke call / list ka hissa)
                                            chapters.length}
                                    {/* </span>: ye element yahan band hota hai */}
                                    </span>
                                    {/* <h2> element: UI ka ek hissa, class "sv-title" */}
                                    <h2
                                        // className: is element par CSS class lagate hain ("sv-title")
                                        className="sv-title"
                                        // props aria-label = chapter.title dete hain
                                        aria-label={
                                            // chapter (upar ke call / list ka hissa)
                                            chapter.title
                                        // JSX ke andar wale JS expression ka end
                                        }
                                    // tag ka end: <h2> ke props yahan khatam
                                    >
                                        {/* .map: list ke har item ke liye ye UI banta hai */}
                                        {chapter.title
                                            // chain: pichle result par .split call karte hain
                                            .split(
                                                // argument: ""
                                                "",
                                            // call ka end: chapter.title.split(...) ke arguments yahan khatam
                                            )
                                            // .map: list ke items par kaam karta hai
                                            .map(
                                                // argument: ( letter, number, ) => ( <span classN...
                                                (
                                                    // parameter: letter
                                                    letter,
                                                    // parameter: number
                                                    number,
                                                // function ka end
                                                ) => (
                                                    // <span> element: UI ka ek hissa, class "sv-mask"
                                                    <span
                                                        // className: is element par CSS class lagate hain ("sv-mask")
                                                        className="sv-mask"
                                                        // key: list ke har item ki alag pehchaan
                                                        key={
                                                            // number (upar ke call / list ka hissa)
                                                            number
                                                        // JSX ke andar wale JS expression ka end
                                                        }
                                                        // props aria-hidden = "true" dete hain
                                                        aria-hidden="true"
                                                    // tag ka end: <span> ke props yahan khatam
                                                    >
                                                        {/* <span> element: UI ka ek hissa, class "sv-letter" */}
                                                        <span className="sv-letter">
                                                            {/* ternary: letter === " " ke hisaab se alag UI dikhta hai */}
                                                            {letter ===
                                                            // value: " "
                                                            " "
                                                                // ternary: shart sach ho to ye value / UI
                                                                ? "\u00A0"
                                                                // ternary: shart galat ho to ye value / UI
                                                                : letter}
                                                        {/* </span>: ye element yahan band hota hai */}
                                                        </span>
                                                    {/* </span>: ye element yahan band hota hai */}
                                                    </span>
                                                // function ka end
                                                ),
                                            // call ka end: chapter.title.split().map(...) ke arguments yahan khatam
                                            )}
                                    {/* </h2>: ye element yahan band hota hai */}
                                    </h2>
                                    {/* <p> element: UI ka ek hissa, class "sv-fade" */}
                                    <p className="sv-fade">
                                        {/* JSX me value dikhate hain: chapter.text */}
                                        {
                                            // chapter (upar ke call / list ka hissa)
                                            chapter.text
                                        // JSX ke andar wale JS expression ka end
                                        }
                                    {/* </p>: ye element yahan band hota hai */}
                                    </p>
                                {/* </div>: ye element yahan band hota hai */}
                                </div>
                            // function ka end
                            ),
                        // call ka end: chapters.map(...) ke arguments yahan khatam
                        )}
                    {/* </div>: ye element yahan band hota hai */}
                    </div>
                {/* </div>: ye element yahan band hota hai */}
                </div>

                {/* <div> element: UI ka ek hissa, class "sv-foot" */}
                <div className="sv-foot">
                    {/* <span> element: UI ka ek hissa, class "sv-hint" */}
                    <span className="sv-hint">
                        Scroll
                    {/* </span>: ye element yahan band hota hai */}
                    </span>
                    {/* <div> element: UI ka ek hissa, class "sv-track" */}
                    <div className="sv-track">
                        {/* <div> (self-closing) element: UI ka ek hissa, class "sv-bar" */}
                        <div
                            // className: is element par CSS class lagate hain ("sv-bar")
                            className="sv-bar"
                            // ref: is element ko code me pakadne ke liye ref
                            ref={barRef}
                        // tag ka end: <div> ke props yahan khatam
                        />
                    {/* </div>: ye element yahan band hota hai */}
                    </div>
                    {/* <button> element: UI ka ek hissa, class "sv-next" */}
                    <button
                        // type: element ka type ("button")
                        type="button"
                        // className: is element par CSS class lagate hain ("sv-next")
                        className="sv-next"
                        // prop onClick: ye event hone par ye function chalta hai
                        onClick={goNext}
                    // tag ka end: <button> ke props yahan khatam
                    >
                        Plan this
                        journey
                    {/* </button>: ye element yahan band hota hai */}
                    </button>
                {/* </div>: ye element yahan band hota hai */}
                </div>
            {/* </div>: ye element yahan band hota hai */}
            </div>
        {/* </section>: ye element yahan band hota hai */}
        </section>
    // return ke UI / value ka end
    );
// function ka end (yahan function band hota hai)
}
