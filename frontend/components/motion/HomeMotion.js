"use client";
// File: frontend/components/motion/HomeMotion.js
// Kaam: React component HomeMotion: screen ka ek hissa dikhata hai.
// Kahan call hoti hai: frontend/app/page.js
// Export: export default HomeMotion.

// import: useEffect ko package "react" se laate hain
import { useEffect } from "react";

// Kahan call hota hai: HomeMotion: dusri files me call hota hai -> frontend/app/page.js; export hota hai aur frontend/app/page.js me import / require hota hai
// Home page ki scroll animation (GSAP ScrollTrigger):
//  - shabdon ka ek ek karke jagna
//  - destinations ki pinned horizontal gallery
//  - video band ka phail jaana
//  - photos ka parallax
export default function HomeMotion() {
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

        // stop naam ka variable banate hain: false
        let stop = false;
        // context naam ka variable banate hain: null
        let context = null;
        // refresher naam ka variable banate hain: null
        let refresher = null;

        // Function onLoad(): ye kaam karta hai
        function onLoad() {
            // if: agar refresher to neeche ka kaam hota hai
            if (refresher) {
                // refresher.refresh ko call karte hain
                refresher.refresh();
            // if block ka end
            }
        // function ka end (yahan function band hota hai)
        }

        // .then: promise ka jawab aane par ye kaam chalta hai
        Promise.all([
            // list ka item: import("gsap")
            import("gsap"),
            // list ka item: import("gsap/ScrollTrigger")
            import("gsap/ScrollTrigger"),
        // list (array) ka end
        ]).then((loaded) => {
            // if: agar stop to neeche ka kaam hota hai
            if (stop) {
                // return: function yahin rok dete hain
                return;
            // if block ka end
            }

            // gsap naam ka variable banate hain: loaded[0].gsap || loaded[0].default
            const gsap =
                // loaded (upar ke call / list ka hissa)
                loaded[0].gsap ||
                // loaded (upar ke call / list ka hissa)
                loaded[0].default;
            // ScrollTrigger naam ka variable banate hain: loaded[1] .ScrollTrigger || loaded[1].default
            const ScrollTrigger =
                // loaded (upar ke call / list ka hissa)
                loaded[1]
                    // chain: pichle result par .ScrollTrigger call karte hain
                    .ScrollTrigger ||
                // loaded (upar ke call / list ka hissa)
                loaded[1].default;
            // gsap.registerPlugin ko call karte hain
            gsap.registerPlugin(
                // argument: ScrollTrigger
                ScrollTrigger,
            // call ka end: gsap.registerPlugin(...) ke arguments yahan khatam
            );
            // refresher me nayi value rakhte hain
            refresher = ScrollTrigger;

            // context me nayi value rakhte hain
            context = gsap.context(
                // argument: () => { // 1. Statement ke shabd cons...
                () => {
                    // 1. Statement ke shabd
                    const words =
                        // gsap (upar ke call / list ka hissa)
                        gsap.utils.toArray(
                            // argument: ".pm-word"
                            ".pm-word",
                        // call ka end: gsap.utils.toArray(...) ke arguments yahan khatam
                        );

                    // if: agar words.length > 0 to neeche ka kaam hota hai
                    if (
                        // words (upar ke call / list ka hissa)
                        words.length > 0
                    // if ka end
                    ) {
                        // gsap.fromTo ko call karte hain
                        gsap.fromTo(
                            // argument: words
                            words,
                            // argument: { opacity: 0.25, }
                            {
                                // opacity = 0.25
                                opacity: 0.25,
                            // object ka end
                            },
                            // argument: { opacity: 1, stagger: 0.08, ease: "n...
                            {
                                // opacity = 1
                                opacity: 1,
                                // stagger = 0.08
                                stagger: 0.08,
                                // ease = "none"
                                ease: "none",
                                // scrollTrigger: andar ka object shuru
                                scrollTrigger:
                                    // {
                                    {
                                        // trigger = ".pm-statement"
                                        trigger:
                                            // value: ".pm-statement"
                                            ".pm-statement",
                                        // start = "top 78%"
                                        start: "top 78%",
                                        // end = "bottom 55%"
                                        end: "bottom 55%",
                                        // scrub = true
                                        scrub: true,
                                    // object ka end
                                    },
                            // object ka end
                            },
                        // call ka end: gsap.fromTo(...) ke arguments yahan khatam
                        );
                    // if block ka end
                    }

                    // 2. Horizontal gallery (sirf bade screen par)
                    const track =
                        // document (upar ke call / list ka hissa)
                        document.querySelector(
                            // argument: ".pm-track"
                            ".pm-track",
                        // call ka end: document.querySelector(...) ke arguments yahan khatam
                        );

                    // if: agar track && window.innerWidth > 900 to neeche ka kaam hota hai
                    if (
                        // track (upar ke call / list ka hissa)
                        track &&
                        // window (upar ke call / list ka hissa)
                        window.innerWidth >
                            // value: 900
                            900
                    // if ka end
                    ) {
                        // gsap.to ko call karte hain
                        gsap.to(track, {
                            // x: function (method)
                            x: () =>
                                // hisaab / jodne ka agla hissa
                                -(
                                    // track (upar ke call / list ka hissa)
                                    track.scrollWidth -
                                    // window (upar ke call / list ka hissa)
                                    window.innerWidth +
                                    // value: 80
                                    80
                                // ye bracket upar ke block / call ko band karta hai
                                ),
                            // ease = "none"
                            ease: "none",
                            // scrollTrigger: andar ka object shuru
                            scrollTrigger:
                                // {
                                {
                                    // trigger = ".pm-hscroll"
                                    trigger:
                                        // value: ".pm-hscroll"
                                        ".pm-hscroll",
                                    // pin = true
                                    pin: true,
                                    // scrub = 1
                                    scrub: 1,
                                    // start = "top top"
                                    start: "top top",
                                    // end: function (method)
                                    end: () =>
                                        // value: "+="
                                        "+=" +
                                        // (track.scrollWidth -
                                        (track.scrollWidth -
                                            // window (upar ke call / list ka hissa)
                                            window.innerWidth),
                                    // invalidateOnRefresh = true
                                    invalidateOnRefresh: true,
                                    // anticipatePin = 1
                                    anticipatePin: 1,
                                // object ka end
                                },
                        // object ka end
                        });

                        // gsap.utils.toArray().forEach ko call karte hain
                        gsap.utils
                            // chain: pichle result par .toArray call karte hain
                            .toArray(
                                // argument: ".pm-card-img"
                                ".pm-card-img",
                            // call ka end: gsap.utils.toArray(...) ke arguments yahan khatam
                            )
                            // .forEach: list ke items par kaam karta hai
                            .forEach(
                                // argument: ( image, ) => { gsap.fromTo( image, {...
                                (
                                    // parameter: image
                                    image,
                                // function ka end
                                ) => {
                                    // gsap.fromTo ko call karte hain
                                    gsap.fromTo(
                                        // argument: image
                                        image,
                                        // argument: { scale: 1.25, }
                                        {
                                            // scale = 1.25
                                            scale: 1.25,
                                        // object ka end
                                        },
                                        // argument: { scale: 1, ease: "none", scrollTrigg...
                                        {
                                            // scale = 1
                                            scale: 1,
                                            // ease = "none"
                                            ease: "none",
                                            // scrollTrigger: andar ka object shuru
                                            scrollTrigger:
                                                // {
                                                {
                                                    // trigger = ".pm-hscroll"
                                                    trigger:
                                                        // value: ".pm-hscroll"
                                                        ".pm-hscroll",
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
                                    // call ka end: gsap.fromTo(...) ke arguments yahan khatam
                                    );
                                // function ka end (yahan function band hota hai)
                                },
                            // call ka end: gsap.utils.toArray().forEach(...) ke arguments yahan khatam
                            );
                    // if block ka end
                    }

                    // 3. Video band phailta hai
                    gsap.fromTo(
                        // argument: ".pm-band-media"
                        ".pm-band-media",
                        // argument: { clipPath: "inset(14% 10% 14% 10% ro...
                        {
                            // clipPath = "inset(14% 10% 14% 10% round 28px)"
                            clipPath:
                                // value: "inset(14% 10% 14% 10% round 28px)"
                                "inset(14% 10% 14% 10% round 28px)",
                            // scale = 1.08
                            scale: 1.08,
                        // object ka end
                        },
                        // argument: { clipPath: "inset(0% 0% 0% 0% round ...
                        {
                            // clipPath = "inset(0% 0% 0% 0% round 0px)"
                            clipPath:
                                // value: "inset(0% 0% 0% 0% round 0px)"
                                "inset(0% 0% 0% 0% round 0px)",
                            // scale = 1
                            scale: 1,
                            // ease = "none"
                            ease: "none",
                            // scrollTrigger: andar ka object shuru
                            scrollTrigger:
                                // {
                                {
                                    // trigger = ".pm-band"
                                    trigger:
                                        // value: ".pm-band"
                                        ".pm-band",
                                    // start = "top 85%"
                                    start: "top 85%",
                                    // end = "top 15%"
                                    end: "top 15%",
                                    // scrub = true
                                    scrub: true,
                                // object ka end
                                },
                        // object ka end
                        },
                    // call ka end: gsap.fromTo(...) ke arguments yahan khatam
                    );

                    // 4. Photos ka parallax
                    gsap.utils
                        // chain: pichle result par .toArray call karte hain
                        .toArray(
                            // argument: ".pm-parallax"
                            ".pm-parallax",
                        // call ka end: gsap.utils.toArray(...) ke arguments yahan khatam
                        )
                        // .forEach: list ke items par kaam karta hai
                        .forEach(
                            // argument: (image) => { gsap.fromTo( image, { yP...
                            (image) => {
                                // gsap.fromTo ko call karte hain
                                gsap.fromTo(
                                    // argument: image
                                    image,
                                    // argument: { yPercent: -10, }
                                    {
                                        // yPercent = -10
                                        yPercent:
                                            // hisaab / jodne ka agla hissa
                                            -10,
                                    // object ka end
                                    },
                                    // argument: { yPercent: 10, ease: "none", scrollT...
                                    {
                                        // yPercent = 10
                                        yPercent: 10,
                                        // ease = "none"
                                        ease: "none",
                                        // scrollTrigger: andar ka object shuru
                                        scrollTrigger:
                                            // {
                                            {
                                                // trigger = image.parentNode
                                                trigger:
                                                    // image (upar ke call / list ka hissa)
                                                    image.parentNode,
                                                // start = "top bottom"
                                                start: "top bottom",
                                                // end = "bottom top"
                                                end: "bottom top",
                                                // scrub = true
                                                scrub: true,
                                            // object ka end
                                            },
                                    // object ka end
                                    },
                                // call ka end: gsap.fromTo(...) ke arguments yahan khatam
                                );
                            // function ka end (yahan function band hota hai)
                            },
                        // call ka end: gsap.utils.toArray().forEach(...) ke arguments yahan khatam
                        );

                    // 5. Experiences ki rows
                    gsap.utils
                        // chain: pichle result par .toArray call karte hain
                        .toArray(
                            // argument: ".pm-exp"
                            ".pm-exp",
                        // call ka end: gsap.utils.toArray(...) ke arguments yahan khatam
                        )
                        // .forEach: list ke items par kaam karta hai
                        .forEach(
                            // argument: (row) => { gsap.from( row, { y: 40, o...
                            (row) => {
                                // gsap.from ko call karte hain
                                gsap.from(
                                    // argument: row
                                    row,
                                    // argument: { y: 40, opacity: 0, duration: 0.9, e...
                                    {
                                        // y = 40
                                        y: 40,
                                        // opacity = 0
                                        opacity: 0,
                                        // duration = 0.9
                                        duration: 0.9,
                                        // ease = "power3.out"
                                        ease: "power3.out",
                                        // scrollTrigger: andar ka object shuru
                                        scrollTrigger:
                                            // {
                                            {
                                                // trigger = row
                                                trigger:
                                                    // row (upar ke call / list ka hissa)
                                                    row,
                                                // start = "top 90%"
                                                start: "top 90%",
                                            // object ka end
                                            },
                                    // object ka end
                                    },
                                // call ka end: gsap.from(...) ke arguments yahan khatam
                                );
                            // function ka end (yahan function band hota hai)
                            },
                        // call ka end: gsap.utils.toArray().forEach(...) ke arguments yahan khatam
                        );
                // function ka end (yahan function band hota hai)
                },
            // call ka end: gsap.context(...) ke arguments yahan khatam
            );

            // Pin ke baad sab triggers ki jagah dobara naapo
            ScrollTrigger.refresh();
            // window.addEventListener ko call karte hain
            window.addEventListener(
                // argument: "load"
                "load",
                // argument: onLoad
                onLoad,
            // call ka end: window.addEventListener(...) ke arguments yahan khatam
            );
        // function ka end (yahan function band hota hai)
        });

        // return: () => { stop = true; window.removeEventListener... wapas bhejte hain
        return () => {
            // stop me nayi value rakhte hain
            stop = true;
            // window.removeEventListener ko call karte hain
            window.removeEventListener(
                // argument: "load"
                "load",
                // argument: onLoad
                onLoad,
            // call ka end: window.removeEventListener(...) ke arguments yahan khatam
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
    }, []);

    // return: null wapas bhejte hain
    return null;
// function ka end (yahan function band hota hai)
}
