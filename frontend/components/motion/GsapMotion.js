"use client";
// File: frontend/components/motion/GsapMotion.js
// Kaam: React component GsapMotion: screen ka ek hissa dikhata hai.
// Kahan call hoti hai: frontend/components/AppShell.js
// Export: export default GsapMotion.

// import: useEffect ko package "react" se laate hain
import { useEffect } from "react";
// import: usePathname ko package "next/navigation" se laate hain
import { usePathname } from "next/navigation";

// In sab par scroll karte hi GSAP se halka "reveal" animation chalta hai
const revealList = [
    // list ka item: ".vx-section-head"
    ".vx-section-head",
    // list ka item: ".vx-dest-card"
    ".vx-dest-card",
    // list ka item: ".vx-service"
    ".vx-service",
    // list ka item: ".vx-trust li"
    ".vx-trust li",
    // list ka item: ".vx-step"
    ".vx-step",
    // list ka item: ".vx-page-hero h1"
    ".vx-page-hero h1",
    // list ka item: ".vx-page-hero p"
    ".vx-page-hero p",
    // list ka item: ".feature-info-card"
    ".feature-info-card",
    // list ka item: ".rk-footer-col"
    ".rk-footer-col",
    // list ka item: ".rv"
    ".rv",
    // list ka item: ".docs-panel"
    ".docs-panel",
    // list ka item: ".page-heading > div:not(.rk-ambient)"
    ".page-heading > div:not(.rk-ambient)",
    // list ka item: ".rk-tier"
    ".rk-tier",
    // list ka item: ".rk-benefit"
    ".rk-benefit",
    // list ka item: ".rk-block-head"
    ".rk-block-head",
    // list ka item: ".booking-panel"
    ".booking-panel",
    // list ka item: ".feature-form"
    ".feature-form",
    // list ka item: ".feature-list-panel"
    ".feature-list-panel",
    // list ka item: ".tool-list article"
    ".tool-list article",
    // list ka item: ".rk-auth-form > *"
    ".rk-auth-form > *",
// list (array) ka end
];

// Kahan call hota hai: GsapMotion: dusri files me call hota hai -> frontend/components/AppShell.js; export hota hai aur frontend/components/AppShell.js me import / require hota hai
// Poori website ka motion: scroll progress, reveal, hero ki entry, magnetic buttons, card tilt
export default function GsapMotion() {
    // usePathname: custom hook se data/function milta hai
    const path = usePathname();

    // useEffect: component dikhne par (ya dependency badalne par) ye code chalta hai
    useEffect(() => {
        // calm naam ka variable banate hain: window.matchMedia( "(prefers-reduced-motion: re...
        const calm = window.matchMedia(
            // argument: "(prefers-reduced-motion: reduce)"
            "(prefers-reduced-motion: reduce)",
        // call ka end: window.matchMedia(...) ke arguments yahan khatam
        ).matches;

        // if: agar calm to neeche ka kaam hota hai
        if (calm) {
            // return: undefined wapas bhejte hain
            return undefined;
        // if block ka end
        }

        // context naam ka variable banate hain: null
        let context = null;
        // stop naam ka variable banate hain: false
        let stop = false;
        // removers naam ki list (array) banate hain
        const removers = [];

        // .then: promise ka jawab aane par ye kaam chalta hai
        Promise.all([
            // list ka item: import("gsap")
            import("gsap"),
            // list ka item: import("gsap/ScrollTrigger")
            import("gsap/ScrollTrigger"),
        // list (array) ka end
        ]).then((modules) => {
            // if: agar stop to neeche ka kaam hota hai
            if (stop) {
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

            // context me nayi value rakhte hain
            context = gsap.context(
                // argument: () => { // Upar ki sone jaisi progres...
                () => {
                    // Upar ki sone jaisi progress line
                    gsap.fromTo(
                        // argument: ".rk-progress"
                        ".rk-progress",
                        // argument: { scaleX: 0 }
                        { scaleX: 0 },
                        // argument: { scaleX: 1, ease: "none", scrollTrig...
                        {
                            // scaleX = 1
                            scaleX: 1,
                            // ease = "none"
                            ease: "none",
                            // scrollTrigger: andar ka object shuru
                            scrollTrigger:
                                // {
                                {
                                    // trigger = document.body
                                    trigger:
                                        // document (upar ke call / list ka hissa)
                                        document.body,
                                    // start = "top top"
                                    start: "top top",
                                    // end = "bottom bottom"
                                    end: "bottom bottom",
                                    // scrub = 0.3
                                    scrub: 0.3,
                                // object ka end
                                },
                        // object ka end
                        },
                    // call ka end: gsap.fromTo(...) ke arguments yahan khatam
                    );

                    // Hero ki entry
                    const heroTimeline =
                        // gsap (upar ke call / list ka hissa)
                        gsap.timeline({
                            // defaults: andar ka object shuru
                            defaults: {
                                // ease = "power3.out"
                                ease: "power3.out",
                            // object ka end
                            },
                        // object ka end
                        });
                    // heroTimeline.from().from().from().from().from ko call karte hain
                    heroTimeline
                        // chain: pichle result par .from call karte hain
                        .from(
                            // argument: ".vx-hero-eyebrow"
                            ".vx-hero-eyebrow",
                            // argument: { y: 20, opacity: 0, duration: 0.8, }
                            {
                                // y = 20
                                y: 20,
                                // opacity = 0
                                opacity: 0,
                                // duration = 0.8
                                duration: 0.8,
                            // object ka end
                            },
                        // call ka end: heroTimeline.from(...) ke arguments yahan khatam
                        )
                        // chain: pichle result par .from call karte hain
                        .from(
                            // argument: ".vx-hero h1"
                            ".vx-hero h1",
                            // argument: { y: 60, opacity: 0, duration: 1.1, s...
                            {
                                // y = 60
                                y: 60,
                                // opacity = 0
                                opacity: 0,
                                // duration = 1.1
                                duration: 1.1,
                                // skewY = 3
                                skewY: 3,
                            // object ka end
                            },
                            // argument: "-=0.4"
                            "-=0.4",
                        // call ka end: heroTimeline.from().from(...) ke arguments yahan khatam
                        )
                        // chain: pichle result par .from call karte hain
                        .from(
                            // argument: ".vx-hero p"
                            ".vx-hero p",
                            // argument: { y: 30, opacity: 0, duration: 0.9, }
                            {
                                // y = 30
                                y: 30,
                                // opacity = 0
                                opacity: 0,
                                // duration = 0.9
                                duration: 0.9,
                            // object ka end
                            },
                            // argument: "-=0.7"
                            "-=0.7",
                        // call ka end: heroTimeline.from().from()....(...) ke arguments yahan khatam
                        )
                        // chain: pichle result par .from call karte hain
                        .from(
                            // argument: ".vx-hero-actions > *"
                            ".vx-hero-actions > *",
                            // argument: { y: 24, opacity: 0, duration: 0.7, s...
                            {
                                // y = 24
                                y: 24,
                                // opacity = 0
                                opacity: 0,
                                // duration = 0.7
                                duration: 0.7,
                                // stagger = 0.12
                                stagger: 0.12,
                            // object ka end
                            },
                            // argument: "-=0.6"
                            "-=0.6",
                        // call ka end: heroTimeline.from().from()....(...) ke arguments yahan khatam
                        )
                        // chain: pichle result par .from call karte hain
                        .from(
                            // argument: ".vx-search-wrap"
                            ".vx-search-wrap",
                            // argument: { y: 40, opacity: 0, duration: 0.9, }
                            {
                                // y = 40
                                y: 40,
                                // opacity = 0
                                opacity: 0,
                                // duration = 0.9
                                duration: 0.9,
                            // object ka end
                            },
                            // argument: "-=0.5"
                            "-=0.5",
                        // call ka end: heroTimeline.from().from()....(...) ke arguments yahan khatam
                        );

                    // Scroll par reveal
                    revealList.forEach(
                        // argument: (selector) => { const items = gsap.ut...
                        (selector) => {
                            // items naam ka variable banate hain: gsap.utils.toArray( selector, )
                            const items =
                                // gsap (upar ke call / list ka hissa)
                                gsap.utils.toArray(
                                    // argument: selector
                                    selector,
                                // call ka end: gsap.utils.toArray(...) ke arguments yahan khatam
                                );

                            // items.forEach ko call karte hain
                            items.forEach(
                                // argument: ( item, index, ) => { gsap.fromTo( it...
                                (
                                    // parameter: item
                                    item,
                                    // parameter: index
                                    index,
                                // function ka end
                                ) => {
                                    // gsap.fromTo ko call karte hain
                                    gsap.fromTo(
                                        // argument: item
                                        item,
                                        // argument: { y: 50, opacity: 0, }
                                        {
                                            // y = 50
                                            y: 50,
                                            // opacity = 0
                                            opacity: 0,
                                        // object ka end
                                        },
                                        // argument: { y: 0, opacity: 1, duration: 0.9, ea...
                                        {
                                            // y = 0
                                            y: 0,
                                            // opacity = 1
                                            opacity: 1,
                                            // duration = 0.9
                                            duration: 0.9,
                                            // ease = "power3.out"
                                            ease: "power3.out",
                                            // delay = (index % 4) * 0.06
                                            delay:
                                                // (index %
                                                (index %
                                                    // value: 4
                                                    4) *
                                                // value: 0.06
                                                0.06,
                                            // immediateRender = false
                                            immediateRender: false,
                                            // clearProps = "opacity,transform"
                                            clearProps:
                                                // value: "opacity,transform"
                                                "opacity,transform",
                                            // scrollTrigger: andar ka object shuru
                                            scrollTrigger:
                                                // {
                                                {
                                                    // trigger = item
                                                    trigger:
                                                        // item (upar ke call / list ka hissa)
                                                        item,
                                                    // start = "top 92%"
                                                    start: "top 92%",
                                                    // once = true
                                                    once: true,
                                                // object ka end
                                                },
                                        // object ka end
                                        },
                                    // call ka end: gsap.fromTo(...) ke arguments yahan khatam
                                    );
                                // function ka end (yahan function band hota hai)
                                },
                            // call ka end: items.forEach(...) ke arguments yahan khatam
                            );
                        // function ka end (yahan function band hota hai)
                        },
                    // call ka end: revealList.forEach(...) ke arguments yahan khatam
                    );

                    // Hero ka background halka alag speed se (parallax)
                    gsap.to(
                        // argument: ".vx-hero-slides, .vx-hero-bg"
                        ".vx-hero-slides, .vx-hero-bg",
                        // argument: { yPercent: 14, ease: "none", scrollT...
                        {
                            // yPercent = 14
                            yPercent: 14,
                            // ease = "none"
                            ease: "none",
                            // scrollTrigger: andar ka object shuru
                            scrollTrigger:
                                // {
                                {
                                    // trigger = ".vx-hero"
                                    trigger:
                                        // value: ".vx-hero"
                                        ".vx-hero",
                                    // start = "top top"
                                    start: "top top",
                                    // end = "bottom top"
                                    end: "bottom top",
                                    // scrub = true
                                    scrub: true,
                                // object ka end
                                },
                        // object ka end
                        },
                    // call ka end: gsap.to(...) ke arguments yahan khatam
                    );
                // function ka end (yahan function band hota hai)
                },
            // call ka end: gsap.context(...) ke arguments yahan khatam
            );

            // Gold buttons magnet ki tarah mouse ki taraf khinchte hain
            gsap.utils
                // chain: pichle result par .toArray call karte hain
                .toArray(
                    // argument: ".vx-btn.gold, .primary-btn"
                    ".vx-btn.gold, .primary-btn",
                // call ka end: gsap.utils.toArray(...) ke arguments yahan khatam
                )
                // .forEach: list ke items par kaam karta hai
                .forEach((button) => {
                    // Function move(event): ye kaam karta hai
                    function move(
                        // parameter: event
                        event,
                    // function ka end
                    ) {
                        // box naam ka variable banate hain: button.getBoundingClientRect()
                        const box =
                            // button (upar ke call / list ka hissa)
                            button.getBoundingClientRect();
                        // x naam ka variable banate hain: event.clientX - (box.left + box.width / 2)
                        const x =
                            // event (upar ke call / list ka hissa)
                            event.clientX -
                            // event.clientX - (box.left + box.width... ki value yahan se aati hai
                            (box.left +
                                // box (upar ke call / list ka hissa)
                                box.width /
                                    // value: 2
                                    2);
                        // y naam ka variable banate hain: event.clientY - (box.top + box.height / 2)
                        const y =
                            // event (upar ke call / list ka hissa)
                            event.clientY -
                            // event.clientY - (box.top + box.height... ki value yahan se aati hai
                            (box.top +
                                // box (upar ke call / list ka hissa)
                                box.height /
                                    // value: 2
                                    2);
                        // gsap.to ko call karte hain
                        gsap.to(
                            // argument: button
                            button,
                            // argument: { x: x * 0.2, y: y * 0.3, duration: 0...
                            {
                                // x = x * 0.2
                                x:
                                    // x (upar ke call / list ka hissa)
                                    x *
                                    // value: 0.2
                                    0.2,
                                // y = y * 0.3
                                y:
                                    // y (upar ke call / list ka hissa)
                                    y *
                                    // value: 0.3
                                    0.3,
                                // duration = 0.3
                                duration: 0.3,
                                // ease = "power2.out"
                                ease: "power2.out",
                            // object ka end
                            },
                        // call ka end: gsap.to(...) ke arguments yahan khatam
                        );
                    // function ka end (yahan function band hota hai)
                    }

                    // Function leave(): ye kaam karta hai
                    function leave() {
                        // gsap.to ko call karte hain
                        gsap.to(
                            // argument: button
                            button,
                            // argument: { x: 0, y: 0, duration: 0.6, ease: "e...
                            {
                                // x = 0
                                x: 0,
                                // y = 0
                                y: 0,
                                // duration = 0.6
                                duration: 0.6,
                                // ease = "elastic.out(1, 0.4)"
                                ease: "elastic.out(1, 0.4)",
                            // object ka end
                            },
                        // call ka end: gsap.to(...) ke arguments yahan khatam
                        );
                    // function ka end (yahan function band hota hai)
                    }

                    // button.addEventListener ko call karte hain
                    button.addEventListener(
                        // argument: "mousemove"
                        "mousemove",
                        // argument: move
                        move,
                    // call ka end: button.addEventListener(...) ke arguments yahan khatam
                    );
                    // button.addEventListener ko call karte hain
                    button.addEventListener(
                        // argument: "mouseleave"
                        "mouseleave",
                        // argument: leave
                        leave,
                    // call ka end: button.addEventListener(...) ke arguments yahan khatam
                    );
                    // removers.push ko call karte hain
                    removers.push(
                        // argument: () => { button.removeEventListener( "...
                        () => {
                            // button.removeEventListener ko call karte hain
                            button.removeEventListener(
                                // argument: "mousemove"
                                "mousemove",
                                // argument: move
                                move,
                            // call ka end: button.removeEventListener(...) ke arguments yahan khatam
                            );
                            // button.removeEventListener ko call karte hain
                            button.removeEventListener(
                                // argument: "mouseleave"
                                "mouseleave",
                                // argument: leave
                                leave,
                            // call ka end: button.removeEventListener(...) ke arguments yahan khatam
                            );
                        // function ka end (yahan function band hota hai)
                        },
                    // call ka end: removers.push(...) ke arguments yahan khatam
                    );
                // function ka end (yahan function band hota hai)
                });

            // Destination cards par halka 3D tilt
            gsap.utils
                // chain: pichle result par .toArray call karte hain
                .toArray(
                    // argument: ".vx-dest-card, .rk-tier, .feature-in...
                    ".vx-dest-card, .rk-tier, .feature-info-card",
                // call ka end: gsap.utils.toArray(...) ke arguments yahan khatam
                )
                // .forEach: list ke items par kaam karta hai
                .forEach((card) => {
                    // Function tilt(event): ye kaam karta hai
                    function tilt(
                        // parameter: event
                        event,
                    // function ka end
                    ) {
                        // box naam ka variable banate hain: card.getBoundingClientRect()
                        const box =
                            // card (upar ke call / list ka hissa)
                            card.getBoundingClientRect();
                        // x naam ka variable banate hain: (event.clientX - box.left) / box.width - 0.5
                        const x =
                            // (event.clientX -
                            (event.clientX -
                                // box (upar ke call / list ka hissa)
                                box.left) /
                                // box (upar ke call / list ka hissa)
                                box.width -
                            // value: 0.5
                            0.5;
                        // y naam ka variable banate hain: (event.clientY - box.top) / box.height - 0.5
                        const y =
                            // (event.clientY -
                            (event.clientY -
                                // box (upar ke call / list ka hissa)
                                box.top) /
                                // box (upar ke call / list ka hissa)
                                box.height -
                            // value: 0.5
                            0.5;
                        // gsap.to ko call karte hain
                        gsap.to(card, {
                            // rotationY = x * 8
                            rotationY:
                                // x (upar ke call / list ka hissa)
                                x * 8,
                            // rotationX = -y * 8
                            rotationX:
                                // hisaab / jodne ka agla hissa
                                -y * 8,
                            // transformPerspective = 900
                            transformPerspective: 900,
                            // duration = 0.4
                            duration: 0.4,
                            // ease = "power2.out"
                            ease: "power2.out",
                        // object ka end
                        });
                    // function ka end (yahan function band hota hai)
                    }

                    // Function reset(): ye kaam karta hai
                    function reset() {
                        // gsap.to ko call karte hain
                        gsap.to(card, {
                            // rotationY = 0
                            rotationY: 0,
                            // rotationX = 0
                            rotationX: 0,
                            // duration = 0.6
                            duration: 0.6,
                            // ease = "power3.out"
                            ease: "power3.out",
                        // object ka end
                        });
                    // function ka end (yahan function band hota hai)
                    }

                    // card.addEventListener ko call karte hain
                    card.addEventListener(
                        // argument: "mousemove"
                        "mousemove",
                        // argument: tilt
                        tilt,
                    // call ka end: card.addEventListener(...) ke arguments yahan khatam
                    );
                    // card.addEventListener ko call karte hain
                    card.addEventListener(
                        // argument: "mouseleave"
                        "mouseleave",
                        // argument: reset
                        reset,
                    // call ka end: card.addEventListener(...) ke arguments yahan khatam
                    );
                    // removers.push ko call karte hain
                    removers.push(
                        // argument: () => { card.removeEventListener( "mo...
                        () => {
                            // card.removeEventListener ko call karte hain
                            card.removeEventListener(
                                // argument: "mousemove"
                                "mousemove",
                                // argument: tilt
                                tilt,
                            // call ka end: card.removeEventListener(...) ke arguments yahan khatam
                            );
                            // card.removeEventListener ko call karte hain
                            card.removeEventListener(
                                // argument: "mouseleave"
                                "mouseleave",
                                // argument: reset
                                reset,
                            // call ka end: card.removeEventListener(...) ke arguments yahan khatam
                            );
                        // function ka end (yahan function band hota hai)
                        },
                    // call ka end: removers.push(...) ke arguments yahan khatam
                    );
                // function ka end (yahan function band hota hai)
                });
        // function ka end (yahan function band hota hai)
        });

        // return: () => { stop = true; removers.forEach((remove) ... wapas bhejte hain
        return () => {
            // stop me nayi value rakhte hain
            stop = true;
            // removers.forEach ko call karte hain
            removers.forEach((remove) =>
                // remove (upar ke call / list ka hissa)
                remove(),
            // call ka end: removers.forEach(...) ke arguments yahan khatam
            );

            // if: agar context to neeche ka kaam hota hai
            if (context) {
                // context.revert ko call karte hain
                context.revert();
            // if block ka end
            }
        // function ka end (yahan function band hota hai)
        };
    // function ka end (yahan function band hota hai)
    }, [path]);

    // return: screen par ye UI (JSX) dikhate hain
    return (
        // <div> (self-closing) element: UI ka ek hissa, class "rk-progress"
        <div
            // className: is element par CSS class lagate hain ("rk-progress")
            className="rk-progress"
            // props aria-hidden = "true" dete hain
            aria-hidden="true"
        // tag ka end: <div> ke props yahan khatam
        />
    // return ke UI / value ka end
    );
// function ka end (yahan function band hota hai)
}
