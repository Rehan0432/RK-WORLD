"use client";
// File: frontend/components/motion/SmoothScroll.js
// Kaam: React component SmoothScroll: screen ka ek hissa dikhata hai.
// Kahan call hoti hai: frontend/components/AppShell.js
// Export: export default SmoothScroll.

// import: useEffect ko package "react" se laate hain
import { useEffect } from "react";

// Kahan call hota hai: SmoothScroll: dusri files me call hota hai -> frontend/components/AppShell.js; export hota hai aur frontend/components/AppShell.js me import / require hota hai
// Makkhan jaisa smooth scroll (Lenis) aur GSAP ScrollTrigger ka milan
export default function SmoothScroll() {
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
        // lenis naam ka variable banate hain: null
        let lenis = null;
        // tick naam ka variable banate hain: null
        let tick = null;
        // gsapRef naam ka variable banate hain: null
        let gsapRef = null;

        // .then: promise ka jawab aane par ye kaam chalta hai
        Promise.all([
            // list ka item: import("lenis")
            import("lenis"),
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

            // Lenis naam ka variable banate hain: loaded[0].default || loaded[0].Lenis
            const Lenis =
                // loaded (upar ke call / list ka hissa)
                loaded[0].default ||
                // loaded (upar ke call / list ka hissa)
                loaded[0].Lenis;
            // gsap naam ka variable banate hain: loaded[1].gsap || loaded[1].default
            const gsap =
                // loaded (upar ke call / list ka hissa)
                loaded[1].gsap ||
                // loaded (upar ke call / list ka hissa)
                loaded[1].default;
            // ScrollTrigger naam ka variable banate hain: loaded[2] .ScrollTrigger || loaded[2].default
            const ScrollTrigger =
                // loaded (upar ke call / list ka hissa)
                loaded[2]
                    // chain: pichle result par .ScrollTrigger call karte hain
                    .ScrollTrigger ||
                // loaded (upar ke call / list ka hissa)
                loaded[2].default;
            // gsap.registerPlugin ko call karte hain
            gsap.registerPlugin(
                // argument: ScrollTrigger
                ScrollTrigger,
            // call ka end: gsap.registerPlugin(...) ke arguments yahan khatam
            );
            // gsapRef me nayi value rakhte hain
            gsapRef = gsap;

            // lenis me nayi value rakhte hain
            // prevent: jis element ke andar apna scroll ho (popup, list, chat box) wahan page scroll nahi hota, wahi element scroll hota hai
            const prevent = (node) => {
                // agar node hi nahi hai to page scroll chalne do
                if (!node || !node.closest) {
                    // return: page scroll nahi rokna
                    return false;
                // if block ka end
                }
                // popup / modal / menu ke andar ho to Lenis band, element khud scroll karega
                if (node.closest("[data-lenis-prevent], .vx-modal-backdrop, .rk-popup-back, .dp-photo, .rk-mega, .bk-back")) {
                    // return: yahan page scroll rokna hai
                    return true;
                // if block ka end
                }
                // node se upar tak har parent ko check karte hain
                for (let el = node; el && el !== document.body && el !== document.documentElement; el = el.parentElement) {
                    // element ka computed style
                    const style = window.getComputedStyle(el);
                    // agar element khud scroll hota hai (overflow auto/scroll) aur uska content bada hai
                    if ((style.overflowY === "auto" || style.overflowY === "scroll") && el.scrollHeight > el.clientHeight + 1 && el.clientHeight < window.innerHeight - 4) {
                        // return: is element ko khud scroll hone do
                        return true;
                    // if block ka end
                    }
                // loop ka end
                }
                // return: normal page scroll
                return false;
            // function ka end
            };
            // lenis me nayi value rakhte hain
            lenis = new Lenis({
                // duration = 1.25
                duration: 1.25,
                // smoothWheel = true
                smoothWheel: true,
                // prevent: upar wala function
                prevent: prevent,
            // object ka end
            });
            // lenis.on ko call karte hain
            lenis.on(
                // argument: "scroll"
                "scroll",
                // ScrollTrigger (upar ke call / list ka hissa)
                ScrollTrigger.update,
            // call ka end: lenis.on(...) ke arguments yahan khatam
            );

            // tick me nayi value rakhte hain
            tick = (time) => {
                // lenis.raf ko call karte hain
                lenis.raf(time * 1000);
            // function ka end (yahan function band hota hai)
            };

            // gsap.ticker.add ko call karte hain
            gsap.ticker.add(tick);
            // gsap.ticker.lagSmoothing ko call karte hain
            gsap.ticker.lagSmoothing(0);
        // function ka end (yahan function band hota hai)
        });

        // return: () => { stop = true; if (gsapRef && tick) { gsa... wapas bhejte hain
        return () => {
            // stop me nayi value rakhte hain
            stop = true;

            // if: agar gsapRef && tick to neeche ka kaam hota hai
            if (gsapRef && tick) {
                // gsapRef.ticker.remove ko call karte hain
                gsapRef.ticker.remove(
                    // argument: tick
                    tick,
                // call ka end: gsapRef.ticker.remove(...) ke arguments yahan khatam
                );
            // if block ka end
            }

            // if: agar lenis to neeche ka kaam hota hai
            if (lenis) {
                // lenis.destroy ko call karte hain
                lenis.destroy();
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
