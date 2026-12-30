"use client";
// File: frontend/components/motion/ExpressiveText.js
// Kaam: React component ExpressiveText: screen ka ek hissa dikhata hai.
// Kahan call hoti hai: frontend/app/destinations/[slug]/page.js, frontend/app/destinations/page.js, frontend/app/page.js, frontend/components/FeaturePage.js, frontend/components/MembershipPage.js, frontend/components/PageHeader.js aur 2 files
// Export: export default ExpressiveText.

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

// Lettra jaisa expressive 3D text (Three.js):
//  - har akshar alag 3D plane hai
//  - khulte waqt har akshar neeche se ghoom ke aata hai (GSAP)
//  - mouse paas laane par akshar door hatte aur lehrate hain, RGB split dikhta hai
//  - scroll karne par akshar bikhar ke upar uthte hain
//
// props.text      : ek line ka text            (ya)
// props.lines     : kai line ka text, jaise ["Travel beyond", "the ordinary"]
// props.as        : "h1" / "h2" / "div"  (SEO ke liye asli text screen-reader ko milta hai)
// props.tone      : "light" (andhere background par) ya "dark" (halke background par)
// props.align     : "center" ya "left"
// props.size      : sabse bada font px (default 120)
const vertex = `
uniform float uTime;
uniform float uHover;
uniform float uSeed;
varying vec2 vUv;
void main() {
    vUv = uv;
    vec3 p = position;
    float wave = sin(uTime * 2.2 + uSeed + position.x * 0.04) * uHover * 10.0;
    p.y += wave;
    p.z += uHover * 24.0;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}
`;

// fragment naam ka variable banate hain: ` uniform sampler2D uTex; uniform float uReveal...
const fragment = `
uniform sampler2D uTex;
uniform float uReveal;
uniform float uHover;
uniform float uFade;
uniform vec3 uBase;
uniform vec3 uGold;
varying vec2 vUv;
void main() {
    float split = 0.004 + uHover * 0.012;
    float r = texture2D(uTex, vUv + vec2(split, 0.0)).a;
    float g = texture2D(uTex, vUv).a;
    float b = texture2D(uTex, vUv - vec2(split, 0.0)).a;
    float shape = max(g, max(r, b) * uHover);
    vec3 tint = mix(uBase, uGold, clamp(vUv.y * 0.9 + uHover, 0.0, 1.0));
    vec3 color = vec3(tint.r + r * uHover * 0.15, tint.g, tint.b + b * uHover * 0.2);
    float wipe = smoothstep(uReveal * 1.25 - 0.25, uReveal * 1.25, 1.0 - vUv.y);
    float alpha = shape * (1.0 - wipe) * uFade;
    gl_FragColor = vec4(color, alpha);
}
`;

// Kahan call hota hai: splitLines: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// Lamba text ho to do line me tod deta hai
function splitLines(text) {
    // words naam ka variable banate hain: text.split(" ")
    const words = text.split(" ");

    // if: agar text.length <= 22 || words.length < 2 to neeche ka kaam hota hai
    if (
        // text (upar ke call / list ka hissa)
        text.length <= 22 ||
        // words (upar ke call / list ka hissa)
        words.length < 2
    // if ka end
    ) {
        // return: [text] wapas bhejte hain
        return [text];
    // if block ka end
    }

    // best naam ka variable banate hain: 1
    let best = 1;
    // gap naam ka variable banate hain: text.length
    let gap = text.length;

    // loop: baar baar chalta hai
    for (
        // i naam ka variable banate hain: 1
        let i = 1;
        // i (upar ke call / list ka hissa)
        i < words.length;
        // i (upar ke call / list ka hissa)
        i++
    // function ka end (yahan function band hota hai)
    ) {
        // left naam ka variable banate hain: words .slice(0, i) .join(" ").length
        const left = words
            // .slice: list ke items par kaam karta hai
            .slice(0, i)
            // chain: pichle result par .join call karte hain
            .join(" ").length;
        // right naam ka variable banate hain: words .slice(i) .join(" ").length
        const right = words
            // .slice: list ke items par kaam karta hai
            .slice(i)
            // chain: pichle result par .join call karte hain
            .join(" ").length;

        // if: agar Math.abs(left - right) < gap to neeche ka kaam hota hai
        if (
            // Math (upar ke call / list ka hissa)
            Math.abs(left - right) < gap
        // if ka end
        ) {
            // gap me nayi value rakhte hain
            gap = Math.abs(
                // left (upar ke call / list ka hissa)
                left - right,
            // call ka end: Math.abs(...) ke arguments yahan khatam
            );
            // best me nayi value rakhte hain
            best = i;
        // if block ka end
        }
    // loop ka end
    }

    // return: [ words.slice(0, best).join(" "), words.slice(b... wapas bhejte hain
    return [
        // words (upar ke call / list ka hissa)
        words.slice(0, best).join(" "),
        // words (upar ke call / list ka hissa)
        words.slice(best).join(" "),
    // list (array) ka end
    ];
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: ExpressiveText: dusri files me call hota hai -> frontend/app/destinations/[slug]/page.js, frontend/app/destinations/page.js, frontend/app/page.js, frontend/components/FeaturePage.js aur 4 files; export hota hai aur frontend/app/destinations/[slug]/page.js, frontend/app/destinations/page.js, frontend/app/page.js ... me import / require hota hai
// export default: dusri files isse import kar sakti hain
export default function ExpressiveText(
    // parameter: props
    props,
// function ka end
) {
    // lines naam ka variable banate hain: props.lines || splitLines(props.text || "")
    const lines =
        // props (upar ke call / list ka hissa)
        props.lines ||
        // splitLines (upar ke call / list ka hissa)
        splitLines(props.text || "");
    // full naam ka variable banate hain: lines.join(" ")
    const full = lines.join(" ");
    // Tag naam ka variable banate hain: props.as || "div"
    const Tag = props.as || "div";
    // useState: box, setBox (state value aur use badalne wala function)
    const [box, setBox] =
        // useState (upar ke call / list ka hissa)
        useState(null);
    // useState: failed, setFailed (state value aur use badalne wala function)
    const [failed, setFailed] =
        // useState (upar ke call / list ka hissa)
        useState(false);
    // useRef: element ya value ko yaad rakhne ke liye ref
    const holder = useRef(null);

    // useEffect: component dikhne par (ya dependency badalne par) ye code chalta hai
    useEffect(() => {
        // if: agar !box to neeche ka kaam hota hai
        if (!box) {
            // return: undefined wapas bhejte hain
            return undefined;
        // if block ka end
        }

        // stop naam ka variable banate hain: false
        let stop = false;
        // frameId naam ka variable banate hain: 0
        let frameId = 0;
        // cleanup naam ka variable banate hain: null
        let cleanup = null;
        // calm naam ka variable banate hain: window.matchMedia( "(prefers-reduced-motion: re...
        const calm = window.matchMedia(
            // argument: "(prefers-reduced-motion: reduce)"
            "(prefers-reduced-motion: reduce)",
        // call ka end: window.matchMedia(...) ke arguments yahan khatam
        ).matches;

        // fontReady naam ka variable banate hain: document.fonts && document.fonts.load ? documen...
        const fontReady =
            // document (upar ke call / list ka hissa)
            document.fonts &&
            // document (upar ke call / list ka hissa)
            document.fonts.load
                // ternary: shart sach ho to ye value / UI
                ? document.fonts.load(
                      // argument: '500 100px "Cormorant Garamond"'
                      '500 100px "Cormorant Garamond"',
                  // call ka end: document.fonts.load(...) ke arguments yahan khatam
                  )
                // ternary: shart galat ho to ye value / UI
                : Promise.resolve();

        // .then: promise ka jawab aane par ye kaam chalta hai
        Promise.all([
            // list ka item: import("three")
            import("three"),
            // list ka item: import("gsap")
            import("gsap"),
            // list ka item: fontReady
            fontReady,
        // list (array) ka end
        ]).then((loaded) => {
            // if: agar stop to neeche ka kaam hota hai
            if (stop) {
                // return: function yahin rok dete hain
                return;
            // if block ka end
            }

            // THREE naam ka variable banate hain: loaded[0]
            const THREE = loaded[0];
            // gsap naam ka variable banate hain: loaded[1].gsap || loaded[1].default
            const gsap =
                // loaded (upar ke call / list ka hissa)
                loaded[1].gsap ||
                // loaded (upar ke call / list ka hissa)
                loaded[1].default;

            // renderer naam ka variable banate hain: null
            let renderer = null;

            // try: yahan error aa sakta hai, isliye try me chalate hain
            try {
                // renderer me nayi value rakhte hain
                renderer =
                    // new THREE.WebGLRenderer(
                    new THREE.WebGLRenderer(
                        // argument: { alpha: true, antialias: true, }
                        {
                            // alpha = true
                            alpha: true,
                            // antialias = true
                            antialias: true,
                        // object ka end
                        },
                    // new object banane ke arguments ka end
                    );
            // catch: try me error aaye to yahan aata hai
            } catch (error) {
                // setFailed: Failed state ki value badalte hain (screen dobara banti hai)
                setFailed(true);
                // return: function yahin rok dete hain
                return;
            // catch block ka end
            }

            // dpr naam ka variable banate hain: Math.min( window.devicePixelRatio || 1, 2, )
            const dpr = Math.min(
                // window (upar ke call / list ka hissa)
                window.devicePixelRatio ||
                    // value: 1
                    1,
                // argument: 2
                2,
            // call ka end: Math.min(...) ke arguments yahan khatam
            );
            // width naam ka variable banate hain: box.clientWidth
            const width =
                // box (upar ke call / list ka hissa)
                box.clientWidth;
            // longest naam ka variable banate hain: lines.reduce( (best, line) => line.length > bes...
            const longest =
                // lines (upar ke call / list ka hissa)
                lines.reduce(
                    // argument: (best, line) => line.length > best.le...
                    (best, line) =>
                        // line (upar ke call / list ka hissa)
                        line.length >
                        // best (upar ke call / list ka hissa)
                        best.length
                            // ternary: shart sach ho to ye value / UI
                            ? line
                            // ternary: shart galat ho to ye value / UI
                            : best,
                    // argument: ""
                    "",
                // call ka end: lines.reduce(...) ke arguments yahan khatam
                );
            // maxSize naam ka variable banate hain: props.size || 120
            const maxSize =
                // props (upar ke call / list ka hissa)
                props.size || 120;
            // fontSize naam ka variable banate hain: Math.min( maxSize, (width / Math.max( longest.l...
            const fontSize = Math.min(
                // argument: maxSize
                maxSize,
                // argument: (width / Math.max( longest.length, 4,...
                (width /
                    // Math (upar ke call / list ka hissa)
                    Math.max(
                        // longest (upar ke call / list ka hissa)
                        longest.length,
                        // argument: 4
                        4,
                    // call ka end: Math.max(...) ke arguments yahan khatam
                    )) *
                    // value: 1.85
                    1.85,
            // call ka end: Math.min(...) ke arguments yahan khatam
            );
            // lineHeight naam ka variable banate hain: fontSize * 1.08
            const lineHeight =
                // fontSize (upar ke call / list ka hissa)
                fontSize * 1.08;
            // Math.ceil: number ko upar ki taraf round karte hain
            const height = Math.ceil(
                // lineHeight (upar ke call / list ka hissa)
                lineHeight *
                    // lines (upar ke call / list ka hissa)
                    lines.length +
                    // fontSize (upar ke call / list ka hissa)
                    fontSize * 0.5,
            // call ka end: Math.ceil(...) ke arguments yahan khatam
            );

            // box.style.height me nayi value rakhte hain
            box.style.height =
                // height (upar ke call / list ka hissa)
                height + "px";

            // Text ki height set hone se page ki lambai badalti hai, scroll animations ko dobara naapo
            import("gsap/ScrollTrigger").then(
                // argument: (trigger) => { const ScrollTrigger = ...
                (trigger) => {
                    // ScrollTrigger naam ka variable banate hain: trigger.ScrollTrigger || trigger.default
                    const ScrollTrigger =
                        // trigger (upar ke call / list ka hissa)
                        trigger.ScrollTrigger ||
                        // trigger (upar ke call / list ka hissa)
                        trigger.default;
                    // ScrollTrigger.refresh ko call karte hain
                    ScrollTrigger.refresh();
                // function ka end (yahan function band hota hai)
                },
            // call ka end: .then(...) ke arguments yahan khatam
            );
            // renderer.setPixelRatio ko call karte hain
            renderer.setPixelRatio(dpr);
            // renderer.setSize ko call karte hain
            renderer.setSize(
                // argument: width
                width,
                // argument: height
                height,
            // call ka end: renderer.setSize(...) ke arguments yahan khatam
            );
            // box.appendChild ko call karte hain
            box.appendChild(
                // renderer (upar ke call / list ka hissa)
                renderer.domElement,
            // call ka end: box.appendChild(...) ke arguments yahan khatam
            );

            // scene ke liye naya THREE.Scene object banate hain
            const scene =
                // new THREE.Scene() ki value yahan se aati hai
                new THREE.Scene();
            // camera ke liye naya THREE.OrthographicCamera object banate hain
            const camera =
                // new THREE.OrthographicCamera( -width ... ki value yahan se aati hai
                new THREE.OrthographicCamera(
                    // hisaab / jodne ka agla hissa
                    -width / 2,
                    // width (upar ke call / list ka hissa)
                    width / 2,
                    // height (upar ke call / list ka hissa)
                    height / 2,
                    // hisaab / jodne ka agla hissa
                    -height / 2,
                    // hisaab / jodne ka agla hissa
                    -500,
                    // argument: 500
                    500,
                // new object banane ke arguments ka end
                );
            // camera.position.z me nayi value rakhte hain
            camera.position.z = 100;

            // baseColor naam ka variable banate hain: props.tone === "dark" ? new THREE.Color( "#1420...
            const baseColor =
                // props (upar ke call / list ka hissa)
                props.tone === "dark"
                    // ternary: shart sach ho to ye value / UI
                    ? new THREE.Color(
                          // argument: "#14201a"
                          "#14201a",
                      // new object banane ke arguments ka end
                      )
                    // ternary: shart galat ho to ye value / UI
                    : new THREE.Color(
                          // argument: "#f7f0e0"
                          "#f7f0e0",
                      // new object banane ke arguments ka end
                      );
            // goldColor ke liye naya THREE.Color object banate hain
            const goldColor =
                // new THREE.Color( "#d8b46a", ) ki value yahan se aati hai
                new THREE.Color(
                    // argument: "#d8b46a"
                    "#d8b46a",
                // new object banane ke arguments ka end
                );
            // measure naam ka variable banate hain: document .createElement("canvas") .getContext("...
            const measure = document
                // chain: pichle result par .createElement call karte hain
                .createElement("canvas")
                // chain: pichle result par .getContext call karte hain
                .getContext("2d");
            // family naam ka variable banate hain: "500 " + fontSize + 'px "Cormorant Garamond", "...
            const family =
                // value: "500 "
                "500 " +
                // fontSize (upar ke call / list ka hissa)
                fontSize +
                // value: 'px "Cormorant Garamond", "Playfair D...
                'px "Cormorant Garamond", "Playfair Display", Georgia, serif';
            // measure.font me nayi value rakhte hain
            measure.font = family;

            // letters naam ki list (array) banate hain
            const letters = [];
            // textures naam ki list (array) banate hain
            const textures = [];
            // geometries naam ki list (array) banate hain
            const geometries = [];
            // materials naam ki list (array) banate hain
            const materials = [];
            // align naam ka variable banate hain: props.align === "left" ? "left" : "center"
            const align =
                // props (upar ke call / list ka hissa)
                props.align === "left"
                    // ternary: shart sach ho to ye value / UI
                    ? "left"
                    // ternary: shart galat ho to ye value / UI
                    : "center";

            // lines.forEach ko call karte hain
            lines.forEach(
                // argument: (line, lineIndex) => { const chars = ...
                (line, lineIndex) => {
                    // chars naam ka variable banate hain: line.split("")
                    const chars =
                        // line (upar ke call / list ka hissa)
                        line.split("");
                    // widths naam ka variable banate hain: chars.map( (char) => measure.measureText( char ...
                    const widths =
                        // chars (upar ke call / list ka hissa)
                        chars.map(
                            // argument: (char) => measure.measureText( char =...
                            (char) =>
                                // measure (upar ke call / list ka hissa)
                                measure.measureText(
                                    // char (upar ke call / list ka hissa)
                                    char ===
                                        // value: " "
                                        " "
                                        // ternary: shart sach ho to ye value / UI
                                        ? "n"
                                        // ternary: shart galat ho to ye value / UI
                                        : char,
                                // call ka end: measure.measureText(...) ke arguments yahan khatam
                                ).width,
                        // call ka end: chars.map(...) ke arguments yahan khatam
                        );
                    // total naam ka variable banate hain: widths.reduce( ( sum, item, ) => sum + item, 0, )
                    const total =
                        // widths (upar ke call / list ka hissa)
                        widths.reduce(
                            // argument: ( sum, item, ) => sum + item
                            (
                                // parameter: sum
                                sum,
                                // parameter: item
                                item,
                            // function ka end
                            ) =>
                                // sum (upar ke call / list ka hissa)
                                sum +
                                // item (upar ke call / list ka hissa)
                                item,
                            // argument: 0
                            0,
                        // call ka end: widths.reduce(...) ke arguments yahan khatam
                        );
                    // x naam ka variable banate hain: align === "left" ? -width / 2 : -total / 2
                    let x =
                        // align (upar ke call / list ka hissa)
                        align === "left"
                            // ternary: shart sach ho to ye value / UI
                            ? -width / 2
                            // ternary: shart galat ho to ye value / UI
                            : -total /
                              // value: 2
                              2;
                    // y naam ka variable banate hain: height / 2 - fontSize * 0.5 - lineIndex * lineH...
                    const y =
                        // height (upar ke call / list ka hissa)
                        height / 2 -
                        // fontSize (upar ke call / list ka hissa)
                        fontSize * 0.5 -
                        // lineIndex (upar ke call / list ka hissa)
                        lineIndex *
                            // lineHeight (upar ke call / list ka hissa)
                            lineHeight -
                        // fontSize (upar ke call / list ka hissa)
                        fontSize * 0.1;

                    // chars.forEach ko call karte hain
                    chars.forEach(
                        // argument: ( char, index, ) => { const charWidth...
                        (
                            // parameter: char
                            char,
                            // parameter: index
                            index,
                        // function ka end
                        ) => {
                            // charWidth naam ka variable banate hain: widths[ index ]
                            const charWidth =
                                // widths (upar ke call / list ka hissa)
                                widths[
                                    // index (upar ke call / list ka hissa)
                                    index
                                // ye bracket upar ke block / call ko band karta hai
                                ];

                            // if: agar char !== " " to neeche ka kaam hota hai
                            if (
                                // char (upar ke call / list ka hissa)
                                char !==
                                // value: " "
                                " "
                            // if ka end
                            ) {
                                // Math.ceil: number ko upar ki taraf round karte hain
                                const pad =
                                    // Math (upar ke call / list ka hissa)
                                    Math.ceil(
                                        // fontSize (upar ke call / list ka hissa)
                                        fontSize *
                                            // value: 0.25
                                            0.25,
                                    // call ka end: Math.ceil(...) ke arguments yahan khatam
                                    );
                                // Math.ceil: number ko upar ki taraf round karte hain
                                const cw =
                                    // Math (upar ke call / list ka hissa)
                                    Math.ceil(
                                        // charWidth (upar ke call / list ka hissa)
                                        charWidth +
                                            // pad (upar ke call / list ka hissa)
                                            pad *
                                                // value: 2
                                                2,
                                    // call ka end: Math.ceil(...) ke arguments yahan khatam
                                    );
                                // Math.ceil: number ko upar ki taraf round karte hain
                                const ch =
                                    // Math (upar ke call / list ka hissa)
                                    Math.ceil(
                                        // fontSize (upar ke call / list ka hissa)
                                        fontSize *
                                            // value: 1.5
                                            1.5,
                                    // call ka end: Math.ceil(...) ke arguments yahan khatam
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
                                canvas.width =
                                    // cw (upar ke call / list ka hissa)
                                    cw *
                                    // dpr (upar ke call / list ka hissa)
                                    dpr;
                                // canvas.height me nayi value rakhte hain
                                canvas.height =
                                    // ch (upar ke call / list ka hissa)
                                    ch *
                                    // dpr (upar ke call / list ka hissa)
                                    dpr;
                                // ctx naam ka variable banate hain: canvas.getContext( "2d", )
                                const ctx =
                                    // canvas (upar ke call / list ka hissa)
                                    canvas.getContext(
                                        // argument: "2d"
                                        "2d",
                                    // call ka end: canvas.getContext(...) ke arguments yahan khatam
                                    );
                                // ctx.scale ko call karte hain
                                ctx.scale(
                                    // argument: dpr
                                    dpr,
                                    // argument: dpr
                                    dpr,
                                // call ka end: ctx.scale(...) ke arguments yahan khatam
                                );
                                // ctx.font me nayi value rakhte hain
                                ctx.font =
                                    // family (upar ke call / list ka hissa)
                                    family;
                                // ctx.fillStyle me nayi value rakhte hain
                                ctx.fillStyle =
                                    // value: "#ffffff"
                                    "#ffffff";
                                // ctx.textBaseline me nayi value rakhte hain
                                ctx.textBaseline =
                                    // value: "middle"
                                    "middle";
                                // ctx.fillText ko call karte hain
                                ctx.fillText(
                                    // argument: char
                                    char,
                                    // argument: pad
                                    pad,
                                    // ch (upar ke call / list ka hissa)
                                    ch /
                                        // value: 2
                                        2,
                                // call ka end: ctx.fillText(...) ke arguments yahan khatam
                                );

                                // texture ke liye naya THREE.CanvasTexture object banate hain
                                const texture =
                                    // new THREE.CanvasTexture( canvas, ) ki value yahan se aati hai
                                    new THREE.CanvasTexture(
                                        // argument: canvas
                                        canvas,
                                    // new object banane ke arguments ka end
                                    );
                                // texture.minFilter me nayi value rakhte hain
                                texture.minFilter =
                                    // THREE (upar ke call / list ka hissa)
                                    THREE.LinearFilter;
                                // geometry ke liye naya THREE.PlaneGeometry object banate hain
                                const geometry =
                                    // new THREE.PlaneGeometry( cw, ch, 8, 8, ) ki value yahan se aati hai
                                    new THREE.PlaneGeometry(
                                        // argument: cw
                                        cw,
                                        // argument: ch
                                        ch,
                                        // argument: 8
                                        8,
                                        // argument: 8
                                        8,
                                    // new object banane ke arguments ka end
                                    );
                                // material ke liye naya THREE.ShaderMaterial object banate hain
                                const material =
                                    // new THREE.ShaderMaterial( { transpare... ki value yahan se aati hai
                                    new THREE.ShaderMaterial(
                                        // argument: { transparent: true, depthTest: false...
                                        {
                                            // transparent = true
                                            transparent: true,
                                            // depthTest = false
                                            depthTest: false,
                                            // vertexShader = vertex
                                            vertexShader:
                                                // vertex (upar ke call / list ka hissa)
                                                vertex,
                                            // fragmentShader = fragment
                                            fragmentShader:
                                                // fragment (upar ke call / list ka hissa)
                                                fragment,
                                            // uniforms: andar ka object shuru
                                            uniforms:
                                                // {
                                                {
                                                    // uTex: andar ka object shuru
                                                    uTex: {
                                                        // value = texture
                                                        value: texture,
                                                    // object ka end
                                                    },
                                                    // uTime: andar ka object shuru
                                                    uTime: {
                                                        // value = 0
                                                        value: 0,
                                                    // object ka end
                                                    },
                                                    // uHover: andar ka object shuru
                                                    uHover: {
                                                        // value = 0
                                                        value: 0,
                                                    // object ka end
                                                    },
                                                    // uSeed: andar ka object shuru
                                                    uSeed: {
                                                        // value = Math.random() * 6
                                                        value:
                                                            // Math (upar ke call / list ka hissa)
                                                            Math.random() *
                                                            // value: 6
                                                            6,
                                                    // object ka end
                                                    },
                                                    // uReveal: andar ka object shuru
                                                    uReveal:
                                                        // {
                                                        {
                                                            // value = calm ? 1 : 0
                                                            value: calm
                                                                // ternary: shart sach ho to ye value / UI
                                                                ? 1
                                                                // ternary: shart galat ho to ye value / UI
                                                                : 0,
                                                        // object ka end
                                                        },
                                                    // uFade: andar ka object shuru
                                                    uFade: {
                                                        // value = 1
                                                        value: 1,
                                                    // object ka end
                                                    },
                                                    // uBase: andar ka object shuru
                                                    uBase: {
                                                        // value = baseColor
                                                        value: baseColor,
                                                    // object ka end
                                                    },
                                                    // uGold: andar ka object shuru
                                                    uGold: {
                                                        // value = goldColor
                                                        value: goldColor,
                                                    // object ka end
                                                    },
                                                // object ka end
                                                },
                                        // object ka end
                                        },
                                    // new object banane ke arguments ka end
                                    );
                                // mesh ke liye naya THREE.Mesh object banate hain
                                const mesh =
                                    // new THREE.Mesh( geometry, material, ) ki value yahan se aati hai
                                    new THREE.Mesh(
                                        // argument: geometry
                                        geometry,
                                        // argument: material
                                        material,
                                    // new object banane ke arguments ka end
                                    );
                                // homeX naam ka variable banate hain: x + charWidth / 2
                                const homeX =
                                    // x (upar ke call / list ka hissa)
                                    x +
                                    // charWidth (upar ke call / list ka hissa)
                                    charWidth /
                                        // value: 2
                                        2;
                                // mesh.position.set ko call karte hain
                                mesh.position.set(
                                    // argument: homeX
                                    homeX,
                                    // argument: y
                                    y,
                                    // argument: 0
                                    0,
                                // call ka end: mesh.position.set(...) ke arguments yahan khatam
                                );
                                // scene.add ko call karte hain
                                scene.add(
                                    // argument: mesh
                                    mesh,
                                // call ka end: scene.add(...) ke arguments yahan khatam
                                );

                                // textures.push ko call karte hain
                                textures.push(
                                    // argument: texture
                                    texture,
                                // call ka end: textures.push(...) ke arguments yahan khatam
                                );
                                // geometries.push ko call karte hain
                                geometries.push(
                                    // argument: geometry
                                    geometry,
                                // call ka end: geometries.push(...) ke arguments yahan khatam
                                );
                                // materials.push ko call karte hain
                                materials.push(
                                    // argument: material
                                    material,
                                // call ka end: materials.push(...) ke arguments yahan khatam
                                );
                                // letters.push ko call karte hain
                                letters.push(
                                    // argument: { mesh: mesh, material: material, hom...
                                    {
                                        // mesh = mesh
                                        mesh: mesh,
                                        // material = material
                                        material:
                                            // material (upar ke call / list ka hissa)
                                            material,
                                        // homeX = homeX
                                        homeX: homeX,
                                        // homeY = y
                                        homeY: y,
                                        // hover = 0
                                        hover: 0,
                                        // dx = 0
                                        dx: 0,
                                        // dy = 0
                                        dy: 0,
                                        // fly = (Math.random() - 0.5) * 2
                                        fly:
                                            // (Math.random() -
                                            (Math.random() -
                                                // value: 0.5
                                                0.5) *
                                            // value: 2
                                            2,
                                        // spin = (Math.random() - 0.5) * 2
                                        spin:
                                            // (Math.random() -
                                            (Math.random() -
                                                // value: 0.5
                                                0.5) *
                                            // value: 2
                                            2,
                                        // intro: andar ka object shuru
                                        intro: {
                                            // y = calm ? 0 : -fontSize * 0.9
                                            y: calm
                                                // ternary: shart sach ho to ye value / UI
                                                ? 0
                                                // ternary: shart galat ho to ye value / UI
                                                : -fontSize *
                                                  // value: 0.9
                                                  0.9,
                                            // rot = calm ? 0 : -1.1
                                            rot: calm
                                                // ternary: shart sach ho to ye value / UI
                                                ? 0
                                                // ternary: shart galat ho to ye value / UI
                                                : -1.1,
                                        // object ka end
                                        },
                                    // object ka end
                                    },
                                // call ka end: letters.push(...) ke arguments yahan khatam
                                );
                            // if block ka end
                            }

                            // x me nayi value rakhte hain
                            x +=
                                // charWidth (upar ke call / list ka hissa)
                                charWidth;
                        // function ka end (yahan function band hota hai)
                        },
                    // call ka end: chars.forEach(...) ke arguments yahan khatam
                    );
                // function ka end (yahan function band hota hai)
                },
            // call ka end: lines.forEach(...) ke arguments yahan khatam
            );

            // Mouse ki position (is canvas ke hisab se)
            const mouse = {
                // x = -9999
                x: -9999,
                // y = -9999
                y: -9999,
            // object ka end
            };

            // Function onMove(event): ye kaam karta hai
            function onMove(event) {
                // rect naam ka variable banate hain: box.getBoundingClientRect()
                const rect =
                    // box (upar ke call / list ka hissa)
                    box.getBoundingClientRect();
                // mouse.x me nayi value rakhte hain
                mouse.x =
                    // event (upar ke call / list ka hissa)
                    event.clientX -
                    // rect (upar ke call / list ka hissa)
                    rect.left -
                    // width (upar ke call / list ka hissa)
                    width / 2;
                // mouse.y me nayi value rakhte hain
                mouse.y = -(
                    // event (upar ke call / list ka hissa)
                    event.clientY -
                    // rect (upar ke call / list ka hissa)
                    rect.top -
                    // height (upar ke call / list ka hissa)
                    height / 2
                // ye bracket upar ke block / call ko band karta hai
                );
            // function ka end (yahan function band hota hai)
            }

            // Function onLeave(): ye kaam karta hai
            function onLeave() {
                // mouse.x me nayi value rakhte hain
                mouse.x = -9999;
                // mouse.y me nayi value rakhte hain
                mouse.y = -9999;
            // function ka end (yahan function band hota hai)
            }

            // window.addEventListener ko call karte hain
            window.addEventListener(
                // argument: "pointermove"
                "pointermove",
                // argument: onMove
                onMove,
            // call ka end: window.addEventListener(...) ke arguments yahan khatam
            );
            // document.addEventListener ko call karte hain
            document.addEventListener(
                // argument: "pointerleave"
                "pointerleave",
                // argument: onLeave
                onLeave,
            // call ka end: document.addEventListener(...) ke arguments yahan khatam
            );

            // Dikhne par akshar ek ke baad ek ghoom ke aate hain
            let visible = false;
            // revealed naam ka variable banate hain: false
            let revealed = false;

            // watcher ke liye naya IntersectionObserver object banate hain
            const watcher =
                // new IntersectionObserver( (entries) =... ki value yahan se aati hai
                new IntersectionObserver(
                    // argument: (entries) => { visible = entries[0] ....
                    (entries) => {
                        // visible me nayi value rakhte hain
                        visible =
                            // entries (upar ke call / list ka hissa)
                            entries[0]
                                // chain: pichle result par .isIntersecting call karte hain
                                .isIntersecting;

                        // if: agar visible && !revealed to neeche ka kaam hota hai
                        if (
                            // visible (upar ke call / list ka hissa)
                            visible &&
                            // !revealed
                            !revealed
                        // if ka end
                        ) {
                            // revealed me nayi value rakhte hain
                            revealed = true;

                            // if: agar !calm to neeche ka kaam hota hai
                            if (!calm) {
                                // letters.forEach ko call karte hain
                                letters.forEach(
                                    // argument: ( letter, index, ) => { gsap.to( lett...
                                    (
                                        // parameter: letter
                                        letter,
                                        // parameter: index
                                        index,
                                    // function ka end
                                    ) => {
                                        // gsap.to ko call karte hain
                                        gsap.to(
                                            // letter (upar ke call / list ka hissa)
                                            letter
                                                // chain: pichle result par .material call karte hain
                                                .material
                                                // chain: pichle result par .uniforms call karte hain
                                                .uniforms
                                                // chain: pichle result par .uReveal call karte hain
                                                .uReveal,
                                            // argument: { value: 1, duration: 1.3, delay: 0.0...
                                            {
                                                // value = 1
                                                value: 1,
                                                // duration = 1.3
                                                duration: 1.3,
                                                // delay = 0.05 * index
                                                delay:
                                                    // value: 0.05
                                                    0.05 *
                                                    // index (upar ke call / list ka hissa)
                                                    index,
                                                // ease = "power3.out"
                                                ease: "power3.out",
                                            // object ka end
                                            },
                                        // call ka end: gsap.to(...) ke arguments yahan khatam
                                        );
                                        // gsap.to ko call karte hain
                                        gsap.to(
                                            // letter (upar ke call / list ka hissa)
                                            letter.intro,
                                            // argument: { y: 0, rot: 0, duration: 1.4, delay:...
                                            {
                                                // y = 0
                                                y: 0,
                                                // rot = 0
                                                rot: 0,
                                                // duration = 1.4
                                                duration: 1.4,
                                                // delay = 0.05 * index
                                                delay:
                                                    // value: 0.05
                                                    0.05 *
                                                    // index (upar ke call / list ka hissa)
                                                    index,
                                                // ease = "expo.out"
                                                ease: "expo.out",
                                            // object ka end
                                            },
                                        // call ka end: gsap.to(...) ke arguments yahan khatam
                                        );
                                    // function ka end (yahan function band hota hai)
                                    },
                                // call ka end: letters.forEach(...) ke arguments yahan khatam
                                );
                            // if block ka end
                            }
                        // if block ka end
                        }
                    // function ka end (yahan function band hota hai)
                    },
                    // argument: { threshold: 0.05 }
                    { threshold: 0.05 },
                // new object banane ke arguments ka end
                );

            // watcher.observe ko call karte hain
            watcher.observe(box);

            // clock ke liye naya THREE.Clock object banate hain
            const clock =
                // new THREE.Clock() ki value yahan se aati hai
                new THREE.Clock();

            // Function draw(): ye kaam karta hai
            function draw() {
                // if: agar stop to neeche ka kaam hota hai
                if (stop) {
                    // return: function yahin rok dete hain
                    return;
                // if block ka end
                }

                // if: agar visible to neeche ka kaam hota hai
                if (visible) {
                    // time naam ka variable banate hain: clock.getElapsedTime()
                    const time =
                        // clock (upar ke call / list ka hissa)
                        clock.getElapsedTime();
                    // rect naam ka variable banate hain: box.getBoundingClientRect()
                    const rect =
                        // box (upar ke call / list ka hissa)
                        box.getBoundingClientRect();
                    // Scroll se kitna upar nikal gaya (0 se 1)
                    const away =
                        // Math (upar ke call / list ka hissa)
                        Math.min(
                            // Math (upar ke call / list ka hissa)
                            Math.max(
                                // hisaab / jodne ka agla hissa
                                -rect.top /
                                    // argument: -rect.top / (rect.height + 200)
                                    (rect.height +
                                        // value: 200
                                        200),
                                // argument: 0
                                0,
                            // call ka end: Math.max(...) ke arguments yahan khatam
                            ),
                            // argument: 1
                            1,
                        // call ka end: Math.min(...) ke arguments yahan khatam
                        );

                    // letters.forEach ko call karte hain
                    letters.forEach(
                        // argument: (letter) => { const gapX = letter.hom...
                        (letter) => {
                            // gapX naam ka variable banate hain: letter.homeX - mouse.x
                            const gapX =
                                // letter (upar ke call / list ka hissa)
                                letter.homeX -
                                // mouse (upar ke call / list ka hissa)
                                mouse.x;
                            // gapY naam ka variable banate hain: letter.homeY - mouse.y
                            const gapY =
                                // letter (upar ke call / list ka hissa)
                                letter.homeY -
                                // mouse (upar ke call / list ka hissa)
                                mouse.y;
                            // distance naam ka variable banate hain: Math.sqrt( gapX * gapX + gapY * gapY, )
                            const distance =
                                // Math (upar ke call / list ka hissa)
                                Math.sqrt(
                                    // gapX (upar ke call / list ka hissa)
                                    gapX *
                                        // gapX (upar ke call / list ka hissa)
                                        gapX +
                                        // gapY (upar ke call / list ka hissa)
                                        gapY *
                                            // gapY (upar ke call / list ka hissa)
                                            gapY,
                                // call ka end: Math.sqrt(...) ke arguments yahan khatam
                                );
                            // near naam ka variable banate hain: distance < 170 ? 1 - distance / 170 : 0
                            const near =
                                // distance (upar ke call / list ka hissa)
                                distance <
                                // value: 170
                                170
                                    // ternary: shart sach ho to ye value / UI
                                    ? 1 -
                                      // distance (upar ke call / list ka hissa)
                                      distance /
                                          // value: 170
                                          170
                                    // ternary: shart galat ho to ye value / UI
                                    : 0;

                            // letter.hover me nayi value rakhte hain
                            letter.hover +=
                                // (near -
                                (near -
                                    // letter (upar ke call / list ka hissa)
                                    letter.hover) *
                                // value: 0.12
                                0.12;
                            // letter.dx me nayi value rakhte hain
                            letter.dx +=
                                // (near >
                                (near >
                                // value: 0
                                0
                                    // ternary: shart sach ho to ye value / UI
                                    ? (gapX /
                                          // (distance +
                                          (distance +
                                              // value: 1
                                              1)) *
                                          // near (upar ke call / list ka hissa)
                                          near *
                                          // value: 26
                                          26 -
                                      // letter (upar ke call / list ka hissa)
                                      letter.dx
                                    // ternary: shart galat ho to ye value / UI
                                    : -letter.dx) *
                                // value: 0.12
                                0.12;
                            // letter.dy me nayi value rakhte hain
                            letter.dy +=
                                // (near >
                                (near >
                                // value: 0
                                0
                                    // ternary: shart sach ho to ye value / UI
                                    ? (gapY /
                                          // (distance +
                                          (distance +
                                              // value: 1
                                              1)) *
                                          // near (upar ke call / list ka hissa)
                                          near *
                                          // value: 26
                                          26 -
                                      // letter (upar ke call / list ka hissa)
                                      letter.dy
                                    // ternary: shart galat ho to ye value / UI
                                    : -letter.dy) *
                                // value: 0.12
                                0.12;

                            // letter.mesh.position.x me nayi value rakhte hain
                            letter.mesh.position.x =
                                // letter (upar ke call / list ka hissa)
                                letter.homeX +
                                // letter (upar ke call / list ka hissa)
                                letter.dx +
                                // letter (upar ke call / list ka hissa)
                                letter.fly *
                                    // away (upar ke call / list ka hissa)
                                    away *
                                    // value: 160
                                    160;
                            // letter.mesh.position.y me nayi value rakhte hain
                            letter.mesh.position.y =
                                // letter (upar ke call / list ka hissa)
                                letter.homeY +
                                // letter (upar ke call / list ka hissa)
                                letter.dy +
                                // letter (upar ke call / list ka hissa)
                                letter
                                    // chain: pichle result par .intro call karte hain
                                    .intro
                                    // chain: pichle result par .y call karte hain
                                    .y +
                                // away (upar ke call / list ka hissa)
                                away *
                                    // (120 +
                                    (120 +
                                        // letter (upar ke call / list ka hissa)
                                        letter.spin *
                                            // value: 80
                                            80);
                            // letter.mesh.rotation.x me nayi value rakhte hain
                            letter.mesh.rotation.x =
                                // letter (upar ke call / list ka hissa)
                                letter
                                    // chain: pichle result par .intro call karte hain
                                    .intro
                                    // chain: pichle result par .rot call karte hain
                                    .rot +
                                // away (upar ke call / list ka hissa)
                                away *
                                    // letter (upar ke call / list ka hissa)
                                    letter.spin *
                                    // value: 1.4
                                    1.4;
                            // letter.mesh.rotation.z me nayi value rakhte hain
                            letter.mesh.rotation.z =
                                // letter (upar ke call / list ka hissa)
                                letter.hover *
                                    // letter (upar ke call / list ka hissa)
                                    letter.spin *
                                    // value: 0.35
                                    0.35 +
                                // away (upar ke call / list ka hissa)
                                away *
                                    // letter (upar ke call / list ka hissa)
                                    letter.fly *
                                    // value: 0.8
                                    0.8;

                            // letter.material.uniforms.uTime.value me nayi value rakhte hain
                            letter.material.uniforms.uTime.value =
                                // time (upar ke call / list ka hissa)
                                time;
                            // letter.material.uniforms.uHover.value me nayi value rakhte hain
                            letter.material.uniforms.uHover.value =
                                // letter (upar ke call / list ka hissa)
                                letter.hover;
                            // letter.material.uniforms.uFade.value me nayi value rakhte hain
                            letter.material.uniforms.uFade.value =
                                // value: 1
                                1 -
                                // away (upar ke call / list ka hissa)
                                away *
                                    // value: 0.9
                                    0.9;
                        // function ka end (yahan function band hota hai)
                        },
                    // call ka end: letters.forEach(...) ke arguments yahan khatam
                    );

                    // renderer.render ko call karte hain
                    renderer.render(
                        // argument: scene
                        scene,
                        // argument: camera
                        camera,
                    // call ka end: renderer.render(...) ke arguments yahan khatam
                    );
                // if block ka end
                }

                // frameId me nayi value rakhte hain
                frameId =
                    // window (upar ke call / list ka hissa)
                    window.requestAnimationFrame(
                        // argument: draw
                        draw,
                    // call ka end: window.requestAnimationFrame(...) ke arguments yahan khatam
                    );
            // function ka end (yahan function band hota hai)
            }

            // draw ko call karte hain
            draw();

            // cleanup me nayi value rakhte hain
            cleanup = () => {
                // window.removeEventListener ko call karte hain
                window.removeEventListener(
                    // argument: "pointermove"
                    "pointermove",
                    // argument: onMove
                    onMove,
                // call ka end: window.removeEventListener(...) ke arguments yahan khatam
                );
                // document.removeEventListener ko call karte hain
                document.removeEventListener(
                    // argument: "pointerleave"
                    "pointerleave",
                    // argument: onLeave
                    onLeave,
                // call ka end: document.removeEventListener(...) ke arguments yahan khatam
                );
                // window.cancelAnimationFrame ko call karte hain
                window.cancelAnimationFrame(
                    // argument: frameId
                    frameId,
                // call ka end: window.cancelAnimationFrame(...) ke arguments yahan khatam
                );
                // watcher.disconnect ko call karte hain
                watcher.disconnect();
                // textures.forEach ko call karte hain
                textures.forEach(
                    // argument: (item) => item.dispose()
                    (item) =>
                        // item (upar ke call / list ka hissa)
                        item.dispose(),
                // call ka end: textures.forEach(...) ke arguments yahan khatam
                );
                // geometries.forEach ko call karte hain
                geometries.forEach(
                    // argument: (item) => item.dispose()
                    (item) =>
                        // item (upar ke call / list ka hissa)
                        item.dispose(),
                // call ka end: geometries.forEach(...) ke arguments yahan khatam
                );
                // materials.forEach ko call karte hain
                materials.forEach(
                    // argument: (item) => item.dispose()
                    (item) =>
                        // item (upar ke call / list ka hissa)
                        item.dispose(),
                // call ka end: materials.forEach(...) ke arguments yahan khatam
                );
                // renderer.dispose ko call karte hain
                renderer.dispose();

                // if: agar renderer.domElement .parentNode === box to neeche ka kaam hota hai
                if (
                    // renderer (upar ke call / list ka hissa)
                    renderer.domElement
                        // chain: pichle result par .parentNode call karte hain
                        .parentNode ===
                    // box (upar ke call / list ka hissa)
                    box
                // if ka end
                ) {
                    // box.removeChild ko call karte hain
                    box.removeChild(
                        // renderer (upar ke call / list ka hissa)
                        renderer.domElement,
                    // call ka end: box.removeChild(...) ke arguments yahan khatam
                    );
                // if block ka end
                }
            // function ka end (yahan function band hota hai)
            };
        // function ka end (yahan function band hota hai)
        });

        // return: () => { stop = true; window.cancelAnimationFram... wapas bhejte hain
        return () => {
            // stop me nayi value rakhte hain
            stop = true;
            // window.cancelAnimationFrame ko call karte hain
            window.cancelAnimationFrame(
                // argument: frameId
                frameId,
            // call ka end: window.cancelAnimationFrame(...) ke arguments yahan khatam
            );

            // if: agar cleanup to neeche ka kaam hota hai
            if (cleanup) {
                // cleanup ko call karte hain
                cleanup();
            // if block ka end
            }
        // function ka end (yahan function band hota hai)
        };
    // function ka end (yahan function band hota hai)
    }, [box, full]);

    // return: screen par ye UI (JSX) dikhate hain
    return (
        // <Tag> element: UI ka ek hissa
        <Tag
            // className: is element par CSS class lagate hain ("xt xt-" + (props.tone === "dark...)
            className={
                // value: "xt xt-"
                "xt xt-" +
                // (props.tone === "dark"
                (props.tone === "dark"
                    // ternary: shart sach ho to ye value / UI
                    ? "dark"
                    // ternary: shart galat ho to ye value / UI
                    : "light")
            // JSX ke andar wale JS expression ka end
            }
            // ref: is element ko code me pakadne ke liye ref
            ref={holder}
        // tag ka end: <Tag> ke props yahan khatam
        >
            {/* <span> element: UI ka ek hissa, class "sr-only" */}
            <span className="sr-only">
                {/* JSX me value dikhate hain: full */}
                {full}
            {/* </span>: ye element yahan band hota hai */}
            </span>
            {/* ternary: failed ke hisaab se alag UI dikhta hai */}
            {failed ? (
                // <span> element: UI ka ek hissa, class "xt-fallback"
                <span
                    // className: is element par CSS class lagate hain ("xt-fallback")
                    className="xt-fallback"
                    // props aria-hidden = "true" dete hain
                    aria-hidden="true"
                // tag ka end: <span> ke props yahan khatam
                >
                    {/* .map: list ke har item ke liye ye UI banta hai */}
                    {lines.map(
                        // argument: (line) => ( <span key={ line } > {lin...
                        (line) => (
                            // <span> element: UI ka ek hissa
                            <span
                                // key: list ke har item ki alag pehchaan
                                key={
                                    // line (upar ke call / list ka hissa)
                                    line
                                // JSX ke andar wale JS expression ka end
                                }
                            // tag ka end: <span> ke props yahan khatam
                            >
                                {/* JSX me value dikhate hain: line */}
                                {line}
                            {/* </span>: ye element yahan band hota hai */}
                            </span>
                        // function ka end
                        ),
                    // call ka end: lines.map(...) ke arguments yahan khatam
                    )}
                {/* </span>: ye element yahan band hota hai */}
                </span>
            // JSX ke andar wale JS expression ka end
            ) : (
                // <span> (self-closing) element: UI ka ek hissa, class "xt-canvas"
                <span
                    // className: is element par CSS class lagate hain ("xt-canvas")
                    className="xt-canvas"
                    // ref: is element ko code me pakadne ke liye ref
                    ref={setBox}
                    // props aria-hidden = "true" dete hain
                    aria-hidden="true"
                // tag ka end: <span> ke props yahan khatam
                />
            // ye bracket upar ke block / call ko band karta hai
            )}
        {/* </Tag>: ye element yahan band hota hai */}
        </Tag>
    // return ke UI / value ka end
    );
// function ka end (yahan function band hota hai)
}
