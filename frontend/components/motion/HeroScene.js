"use client";
// File: frontend/components/motion/HeroScene.js
// Kaam: React component HeroScene: screen ka ek hissa dikhata hai.
// Kahan call hoti hai: Kisi dusri file se import nahi hoti (ya Next.js / browser khud load karta hai).
// Export: export default HeroScene.

// import: useEffect, useState ko package "react" se laate hain
import {
    // useEffect (upar ke call / list ka hissa)
    useEffect,
    // useState (upar ke call / list ka hissa)
    useState,
// ye bracket upar ke block / call ko band karta hai
} from "react";

// Kahan call hota hai: HeroScene: sirf isi file ke andar call hota hai; export hota hai
// Home page ke hero ka 3D scene (Three.js): sone jaisa globe, ghoomta ring, taare aur mouse se halka hilna
export default function HeroScene() {
    // useState: box, setBox (state value aur use badalne wala function)
    const [box, setBox] =
        // useState (upar ke call / list ka hissa)
        useState(null);

    // useEffect: component dikhne par (ya dependency badalne par) ye code chalta hai
    useEffect(() => {
        // if: agar !box to neeche ka kaam hota hai
        if (!box) {
            // return: undefined wapas bhejte hain
            return undefined;
        // if block ka end
        }

        // Jo log "reduce motion" chahte hain unko animation nahi dikhate
        const calm = window.matchMedia(
            // argument: "(prefers-reduced-motion: reduce)"
            "(prefers-reduced-motion: reduce)",
        // call ka end: window.matchMedia(...) ke arguments yahan khatam
        ).matches;
        // stop naam ka variable banate hain: false
        let stop = false;
        // frameId naam ka variable banate hain: 0
        let frameId = 0;
        // cleanup naam ka variable banate hain: null
        let cleanup = null;

        // .then: promise ka jawab aane par ye kaam chalta hai
        import("three").then(
            // argument: (THREE) => { if (stop) { return; } co...
            (THREE) => {
                // if: agar stop to neeche ka kaam hota hai
                if (stop) {
                    // return: function yahin rok dete hain
                    return;
                // if block ka end
                }

                // width naam ka variable banate hain: box.clientWidth
                const width =
                    // box (upar ke call / list ka hissa)
                    box.clientWidth;
                // height naam ka variable banate hain: box.clientHeight
                const height =
                    // box (upar ke call / list ka hissa)
                    box.clientHeight;

                // renderer ke liye naya THREE.WebGLRenderer object banate hain
                const renderer =
                    // new THREE.WebGLRenderer( { alpha: tru... ki value yahan se aati hai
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
                // renderer.setPixelRatio ko call karte hain
                renderer.setPixelRatio(
                    // Math (upar ke call / list ka hissa)
                    Math.min(
                        // window (upar ke call / list ka hissa)
                        window.devicePixelRatio,
                        // argument: 2
                        2,
                    // call ka end: Math.min(...) ke arguments yahan khatam
                    ),
                // call ka end: renderer.setPixelRatio(...) ke arguments yahan khatam
                );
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
                // camera ke liye naya THREE.PerspectiveCamera object banate hain
                const camera =
                    // new THREE.PerspectiveCamera( 45, widt... ki value yahan se aati hai
                    new THREE.PerspectiveCamera(
                        // argument: 45
                        45,
                        // width (upar ke call / list ka hissa)
                        width / height,
                        // argument: 0.1
                        0.1,
                        // argument: 100
                        100,
                    // new object banane ke arguments ka end
                    );
                // camera.position.set ko call karte hain
                camera.position.set(
                    // argument: 0
                    0,
                    // argument: 0
                    0,
                    // argument: 9
                    9,
                // call ka end: camera.position.set(...) ke arguments yahan khatam
                );

                // gold ke liye naya THREE.Color object banate hain
                const gold =
                    // new THREE.Color( "#d8b46a", ) ki value yahan se aati hai
                    new THREE.Color(
                        // argument: "#d8b46a"
                        "#d8b46a",
                    // new object banane ke arguments ka end
                    );

                // Globe (wireframe)
                const globe =
                    // new THREE.Mesh( new THREE.SphereGeome... ki value yahan se aati hai
                    new THREE.Mesh(
                        // argument: new THREE.SphereGeometry( 2.2, 40, 28, )
                        new THREE.SphereGeometry(
                            // argument: 2.2
                            2.2,
                            // argument: 40
                            40,
                            // argument: 28
                            28,
                        // new object banane ke arguments ka end
                        ),
                        // argument: new THREE.MeshBasicMaterial( { color:...
                        new THREE.MeshBasicMaterial(
                            // argument: { color: gold, wireframe: true, trans...
                            {
                                // color = gold
                                color: gold,
                                // wireframe = true
                                wireframe: true,
                                // transparent = true
                                transparent: true,
                                // opacity = 0.22
                                opacity: 0.22,
                            // object ka end
                            },
                        // new object banane ke arguments ka end
                        ),
                    // new object banane ke arguments ka end
                    );
                // core ke liye naya THREE.Mesh object banate hain
                const core =
                    // new THREE.Mesh( new THREE.SphereGeome... ki value yahan se aati hai
                    new THREE.Mesh(
                        // argument: new THREE.SphereGeometry( 2.12, 32, 2...
                        new THREE.SphereGeometry(
                            // argument: 2.12
                            2.12,
                            // argument: 32
                            32,
                            // argument: 24
                            24,
                        // new object banane ke arguments ka end
                        ),
                        // argument: new THREE.MeshBasicMaterial( { color:...
                        new THREE.MeshBasicMaterial(
                            // argument: { color: "#0d1c14", transparent: true...
                            {
                                // color = "#0d1c14"
                                color: "#0d1c14",
                                // transparent = true
                                transparent: true,
                                // opacity = 0.55
                                opacity: 0.55,
                            // object ka end
                            },
                        // new object banane ke arguments ka end
                        ),
                    // new object banane ke arguments ka end
                    );

                // Ghoomta ring aur uske upar chhota "plane" bindu
                const ring =
                    // new THREE.Mesh( new THREE.TorusGeomet... ki value yahan se aati hai
                    new THREE.Mesh(
                        // argument: new THREE.TorusGeometry( 3.2, 0.012, ...
                        new THREE.TorusGeometry(
                            // argument: 3.2
                            3.2,
                            // argument: 0.012
                            0.012,
                            // argument: 8
                            8,
                            // argument: 160
                            160,
                        // new object banane ke arguments ka end
                        ),
                        // argument: new THREE.MeshBasicMaterial( { color:...
                        new THREE.MeshBasicMaterial(
                            // argument: { color: gold, transparent: true, opa...
                            {
                                // color = gold
                                color: gold,
                                // transparent = true
                                transparent: true,
                                // opacity = 0.8
                                opacity: 0.8,
                            // object ka end
                            },
                        // new object banane ke arguments ka end
                        ),
                    // new object banane ke arguments ka end
                    );
                // ring.rotation.x me nayi value rakhte hain
                ring.rotation.x =
                    // Math (upar ke call / list ka hissa)
                    Math.PI / 2.6;

                // plane ke liye naya THREE.Mesh object banate hain
                const plane =
                    // new THREE.Mesh( new THREE.OctahedronG... ki value yahan se aati hai
                    new THREE.Mesh(
                        // argument: new THREE.OctahedronGeometry( 0.09, )
                        new THREE.OctahedronGeometry(
                            // argument: 0.09
                            0.09,
                        // new object banane ke arguments ka end
                        ),
                        // argument: new THREE.MeshBasicMaterial( { color:...
                        new THREE.MeshBasicMaterial(
                            // argument: { color: "#ffffff", }
                            {
                                // color = "#ffffff"
                                color: "#ffffff",
                            // object ka end
                            },
                        // new object banane ke arguments ka end
                        ),
                    // new object banane ke arguments ka end
                    );

                // Taare
                const count = 700;
                // positions ke liye naya Float32Array object banate hain
                const positions =
                    // new Float32Array( count * 3, ) ki value yahan se aati hai
                    new Float32Array(
                        // count (upar ke call / list ka hissa)
                        count * 3,
                    // new object banane ke arguments ka end
                    );

                // loop: baar baar chalta hai
                for (
                    // i naam ka variable banate hain: 0
                    let i = 0;
                    // i (upar ke call / list ka hissa)
                    i < count;
                    // i (upar ke call / list ka hissa)
                    i++
                // function ka end (yahan function band hota hai)
                ) {
                    // radius naam ka variable banate hain: 6 + Math.random() * 10
                    const radius =
                        // value: 6
                        6 +
                        // Math (upar ke call / list ka hissa)
                        Math.random() *
                            // value: 10
                            10;
                    // angle naam ka variable banate hain: Math.random() * Math.PI * 2
                    const angle =
                        // Math (upar ke call / list ka hissa)
                        Math.random() *
                        // Math (upar ke call / list ka hissa)
                        Math.PI *
                        // value: 2
                        2;
                    // lift naam ka variable banate hain: (Math.random() - 0.5) * 12
                    const lift =
                        // (Math.random() - 0.5) * 12 ki value yahan se aati hai
                        (Math.random() -
                            // value: 0.5
                            0.5) *
                        // value: 12
                        12;
                    // positions[i * 3] me nayi value rakhte hain
                    positions[i * 3] =
                        // Math (upar ke call / list ka hissa)
                        Math.cos(
                            // argument: angle
                            angle,
                        // call ka end: Math.cos(...) ke arguments yahan khatam
                        ) * radius;
                    // positions[ i * 3 + 1 ] me nayi value rakhte hain
                    positions[
                        // i (upar ke call / list ka hissa)
                        i * 3 + 1
                    // ye bracket upar ke block / call ko band karta hai
                    ] = lift;
                    // positions[ i * 3 + 2 ] me nayi value rakhte hain
                    positions[
                        // i (upar ke call / list ka hissa)
                        i * 3 + 2
                    // ye bracket upar ke block / call ko band karta hai
                    ] =
                        // Math (upar ke call / list ka hissa)
                        Math.sin(
                            // argument: angle
                            angle,
                        // call ka end: Math.sin(...) ke arguments yahan khatam
                        ) *
                            // radius (upar ke call / list ka hissa)
                            radius -
                        // value: 4
                        4;
                // loop ka end
                }

                // starGeometry ke liye naya THREE.BufferGeometry object banate hain
                const starGeometry =
                    // new THREE.BufferGeometry() ki value yahan se aati hai
                    new THREE.BufferGeometry();
                // starGeometry.setAttribute ko call karte hain
                starGeometry.setAttribute(
                    // argument: "position"
                    "position",
                    // argument: new THREE.BufferAttribute( positions,...
                    new THREE.BufferAttribute(
                        // argument: positions
                        positions,
                        // argument: 3
                        3,
                    // new object banane ke arguments ka end
                    ),
                // call ka end: starGeometry.setAttribute(...) ke arguments yahan khatam
                );

                // stars ke liye naya THREE.Points object banate hain
                const stars =
                    // new THREE.Points( starGeometry, new T... ki value yahan se aati hai
                    new THREE.Points(
                        // argument: starGeometry
                        starGeometry,
                        // argument: new THREE.PointsMaterial( { color: "#...
                        new THREE.PointsMaterial(
                            // argument: { color: "#f3e3bd", size: 0.04, trans...
                            {
                                // color = "#f3e3bd"
                                color: "#f3e3bd",
                                // size = 0.04
                                size: 0.04,
                                // transparent = true
                                transparent: true,
                                // opacity = 0.85
                                opacity: 0.85,
                            // object ka end
                            },
                        // new object banane ke arguments ka end
                        ),
                    // new object banane ke arguments ka end
                    );

                // group ke liye naya THREE.Group object banate hain
                const group =
                    // new THREE.Group() ki value yahan se aati hai
                    new THREE.Group();
                // group.add ko call karte hain
                group.add(
                    // argument: core
                    core,
                    // argument: globe
                    globe,
                    // argument: ring
                    ring,
                    // argument: plane
                    plane,
                // call ka end: group.add(...) ke arguments yahan khatam
                );
                // group.position.x me nayi value rakhte hain
                group.position.x =
                    // width (upar ke call / list ka hissa)
                    width > 900
                        // ternary: shart sach ho to ye value / UI
                        ? 3.2
                        // ternary: shart galat ho to ye value / UI
                        : 0;
                // scene.add ko call karte hain
                scene.add(group, stars);

                // Mouse ke hisab se halka sa hilna
                const mouse = {
                    // x = 0
                    x: 0,
                    // y = 0
                    y: 0,
                // object ka end
                };

                // Function onMove(event): ye kaam karta hai
                function onMove(event) {
                    // mouse.x me nayi value rakhte hain
                    mouse.x =
                        // (event.clientX /
                        (event.clientX /
                            // window (upar ke call / list ka hissa)
                            window.innerWidth -
                            // value: 0.5
                            0.5) *
                        // value: 2
                        2;
                    // mouse.y me nayi value rakhte hain
                    mouse.y =
                        // (event.clientY /
                        (event.clientY /
                            // window (upar ke call / list ka hissa)
                            window.innerHeight -
                            // value: 0.5
                            0.5) *
                        // value: 2
                        2;
                // function ka end (yahan function band hota hai)
                }

                // Function onResize(): ye kaam karta hai
                function onResize() {
                    // w naam ka variable banate hain: box.clientWidth
                    const w =
                        // box (upar ke call / list ka hissa)
                        box.clientWidth;
                    // h naam ka variable banate hain: box.clientHeight
                    const h =
                        // box (upar ke call / list ka hissa)
                        box.clientHeight;
                    // renderer.setSize ko call karte hain
                    renderer.setSize(
                        // argument: w
                        w,
                        // argument: h
                        h,
                    // call ka end: renderer.setSize(...) ke arguments yahan khatam
                    );
                    // camera.aspect me nayi value rakhte hain
                    camera.aspect =
                        // w (upar ke call / list ka hissa)
                        w / h;
                    // camera.updateProjectionMatrix ko call karte hain
                    camera.updateProjectionMatrix();
                    // group.position.x me nayi value rakhte hain
                    group.position.x =
                        // w (upar ke call / list ka hissa)
                        w > 900
                            // ternary: shart sach ho to ye value / UI
                            ? 3.2
                            // ternary: shart galat ho to ye value / UI
                            : 0;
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
                // window.addEventListener ko call karte hain
                window.addEventListener(
                    // argument: "resize"
                    "resize",
                    // argument: onResize
                    onResize,
                // call ka end: window.addEventListener(...) ke arguments yahan khatam
                );

                // time naam ka variable banate hain: 0
                let time = 0;

                // Function draw(): ye kaam karta hai
                function draw() {
                    // if: agar stop to neeche ka kaam hota hai
                    if (stop) {
                        // return: function yahin rok dete hain
                        return;
                    // if block ka end
                    }

                    // time me nayi value rakhte hain
                    time += 0.01;

                    // if: agar !calm to neeche ka kaam hota hai
                    if (!calm) {
                        // globe.rotation.y me nayi value rakhte hain
                        globe.rotation.y += 0.0025;
                        // core.rotation.y me nayi value rakhte hain
                        core.rotation.y =
                            // globe (upar ke call / list ka hissa)
                            globe.rotation.y;
                        // stars.rotation.y me nayi value rakhte hain
                        stars.rotation.y += 0.0004;
                    // if block ka end
                    }

                    // plane.position.set ko call karte hain
                    plane.position.set(
                        // Math (upar ke call / list ka hissa)
                        Math.cos(
                            // time (upar ke call / list ka hissa)
                            time * 1.4,
                        // call ka end: Math.cos(...) ke arguments yahan khatam
                        ) * 3.2,
                        // Math (upar ke call / list ka hissa)
                        Math.sin(
                            // time (upar ke call / list ka hissa)
                            time * 1.4,
                        // call ka end: Math.sin(...) ke arguments yahan khatam
                        ) *
                            // Math (upar ke call / list ka hissa)
                            Math.sin(
                                // ring (upar ke call / list ka hissa)
                                ring
                                    // chain: pichle result par .rotation call karte hain
                                    .rotation
                                    // chain: pichle result par .x call karte hain
                                    .x,
                            // call ka end: Math.sin(...) ke arguments yahan khatam
                            ) *
                            // value: 3.2
                            3.2,
                        // Math (upar ke call / list ka hissa)
                        Math.sin(
                            // time (upar ke call / list ka hissa)
                            time * 1.4,
                        // call ka end: Math.sin(...) ke arguments yahan khatam
                        ) *
                            // Math (upar ke call / list ka hissa)
                            Math.cos(
                                // ring (upar ke call / list ka hissa)
                                ring
                                    // chain: pichle result par .rotation call karte hain
                                    .rotation
                                    // chain: pichle result par .x call karte hain
                                    .x,
                            // call ka end: Math.cos(...) ke arguments yahan khatam
                            ) *
                            // value: 3.2
                            3.2,
                    // call ka end: plane.position.set(...) ke arguments yahan khatam
                    );

                    // group.rotation.x me nayi value rakhte hain
                    group.rotation.x +=
                        // (mouse.y *
                        (mouse.y *
                            // value: 0.25
                            0.25 -
                            // group (upar ke call / list ka hissa)
                            group
                                // chain: pichle result par .rotation call karte hain
                                .rotation
                                // chain: pichle result par .x call karte hain
                                .x) *
                        // value: 0.04
                        0.04;
                    // group.rotation.z me nayi value rakhte hain
                    group.rotation.z +=
                        // (-mouse.x *
                        (-mouse.x *
                            // value: 0.12
                            0.12 -
                            // group (upar ke call / list ka hissa)
                            group
                                // chain: pichle result par .rotation call karte hain
                                .rotation
                                // chain: pichle result par .z call karte hain
                                .z) *
                        // value: 0.04
                        0.04;
                    // camera.position.x me nayi value rakhte hain
                    camera.position.x +=
                        // (mouse.x * 0.6 -
                        (mouse.x * 0.6 -
                            // camera (upar ke call / list ka hissa)
                            camera
                                // chain: pichle result par .position call karte hain
                                .position
                                // chain: pichle result par .x call karte hain
                                .x) *
                        // value: 0.04
                        0.04;

                    // renderer.render ko call karte hain
                    renderer.render(
                        // argument: scene
                        scene,
                        // argument: camera
                        camera,
                    // call ka end: renderer.render(...) ke arguments yahan khatam
                    );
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
                    // window.removeEventListener ko call karte hain
                    window.removeEventListener(
                        // argument: "resize"
                        "resize",
                        // argument: onResize
                        onResize,
                    // call ka end: window.removeEventListener(...) ke arguments yahan khatam
                    );
                    // window.cancelAnimationFrame ko call karte hain
                    window.cancelAnimationFrame(
                        // argument: frameId
                        frameId,
                    // call ka end: window.cancelAnimationFrame(...) ke arguments yahan khatam
                    );
                    // renderer.dispose ko call karte hain
                    renderer.dispose();
                    // starGeometry.dispose ko call karte hain
                    starGeometry.dispose();

                    // if: agar renderer .domElement .parentNode === box to neeche ka kaam hota hai
                    if (
                        // renderer (upar ke call / list ka hissa)
                        renderer
                            // chain: pichle result par .domElement call karte hain
                            .domElement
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
            },
        // call ka end: .then(...) ke arguments yahan khatam
        );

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
    }, [box]);

    // return: screen par ye UI (JSX) dikhate hain
    return (
        // <div> (self-closing) element: UI ka ek hissa, class "rk-hero-scene"
        <div
            // className: is element par CSS class lagate hain ("rk-hero-scene")
            className="rk-hero-scene"
            // ref: is element ko code me pakadne ke liye ref
            ref={setBox}
            // props aria-hidden = "true" dete hain
            aria-hidden="true"
        // tag ka end: <div> ke props yahan khatam
        />
    // return ke UI / value ka end
    );
// function ka end (yahan function band hota hai)
}
