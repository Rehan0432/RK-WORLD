"use client";
// File: frontend/components/motion/AmbientScene.js
// Kaam: React component AmbientScene: screen ka ek hissa dikhata hai.
// Kahan call hoti hai: frontend/app/destinations/[slug]/page.js, frontend/app/destinations/page.js, frontend/app/login/page.js, frontend/app/register/page.js, frontend/components/FeaturePage.js, frontend/components/MembershipPage.js aur 2 files
// Export: export default AmbientScene.

// import: useEffect, useState ko package "react" se laate hain
import {
    // useEffect (upar ke call / list ka hissa)
    useEffect,
    // useState (upar ke call / list ka hissa)
    useState,
// ye bracket upar ke block / call ko band karta hai
} from "react";

// Kahan call hota hai: AmbientScene: dusri files me call hota hai -> frontend/app/destinations/[slug]/page.js, frontend/app/destinations/page.js, frontend/app/login/page.js, frontend/app/register/page.js aur 4 files; export hota hai aur frontend/app/destinations/[slug]/page.js, frontend/app/destinations/page.js, frontend/app/login/page.js ... me import / require hota hai
// Page ke hero ke peeche halka 3D: ghoomti sone ki "knot" aur tairte kan (Three.js)
export default function AmbientScene() {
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

        // calm naam ka variable banate hain: window.matchMedia( "(prefers-reduced-motion: re...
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

                // width naam ka variable banate hain: box.clientWidth || 600
                const width =
                    // box (upar ke call / list ka hissa)
                    box.clientWidth ||
                    // value: 600
                    600;
                // height naam ka variable banate hain: box.clientHeight || 300
                const height =
                    // box (upar ke call / list ka hissa)
                    box.clientHeight ||
                    // value: 300
                    300;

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
                        // argument: 1.5
                        1.5,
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
                    // new THREE.PerspectiveCamera( 50, widt... ki value yahan se aati hai
                    new THREE.PerspectiveCamera(
                        // argument: 50
                        50,
                        // width (upar ke call / list ka hissa)
                        width / height,
                        // argument: 0.1
                        0.1,
                        // argument: 100
                        100,
                    // new object banane ke arguments ka end
                    );
                // camera.position.z me nayi value rakhte hain
                camera.position.z = 8;

                // knot ke liye naya THREE.Mesh object banate hain
                const knot =
                    // new THREE.Mesh( new THREE.TorusKnotGe... ki value yahan se aati hai
                    new THREE.Mesh(
                        // argument: new THREE.TorusKnotGeometry( 1.5, 0.3...
                        new THREE.TorusKnotGeometry(
                            // argument: 1.5
                            1.5,
                            // argument: 0.35
                            0.35,
                            // argument: 120
                            120,
                            // argument: 14
                            14,
                            // argument: 2
                            2,
                            // argument: 3
                            3,
                        // new object banane ke arguments ka end
                        ),
                        // argument: new THREE.MeshBasicMaterial( { color:...
                        new THREE.MeshBasicMaterial(
                            // argument: { color: "#d8b46a", wireframe: true, ...
                            {
                                // color = "#d8b46a"
                                color: "#d8b46a",
                                // wireframe = true
                                wireframe: true,
                                // transparent = true
                                transparent: true,
                                // opacity = 0.2
                                opacity: 0.2,
                            // object ka end
                            },
                        // new object banane ke arguments ka end
                        ),
                    // new object banane ke arguments ka end
                    );
                // knot.position.x me nayi value rakhte hain
                knot.position.x =
                    // width (upar ke call / list ka hissa)
                    width > 800
                        // ternary: shart sach ho to ye value / UI
                        ? 4.6
                        // ternary: shart galat ho to ye value / UI
                        : 0;

                // count naam ka variable banate hain: 260
                const count = 260;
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
                    // positions[i * 3] me nayi value rakhte hain
                    positions[i * 3] =
                        // (Math.random() -
                        (Math.random() -
                            // value: 0.5
                            0.5) *
                        // value: 22
                        22;
                    // positions[ i * 3 + 1 ] me nayi value rakhte hain
                    positions[
                        // i (upar ke call / list ka hissa)
                        i * 3 + 1
                    // ye bracket upar ke block / call ko band karta hai
                    ] =
                        // (Math.random() -
                        (Math.random() -
                            // value: 0.5
                            0.5) *
                        // value: 9
                        9;
                    // positions[ i * 3 + 2 ] me nayi value rakhte hain
                    positions[
                        // i (upar ke call / list ka hissa)
                        i * 3 + 2
                    // ye bracket upar ke block / call ko band karta hai
                    ] =
                        // (Math.random() -
                        (Math.random() -
                            // value: 0.5
                            0.5) *
                        // value: 6
                        6;
                // loop ka end
                }

                // dustGeometry ke liye naya THREE.BufferGeometry object banate hain
                const dustGeometry =
                    // new THREE.BufferGeometry() ki value yahan se aati hai
                    new THREE.BufferGeometry();
                // dustGeometry.setAttribute ko call karte hain
                dustGeometry.setAttribute(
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
                // call ka end: dustGeometry.setAttribute(...) ke arguments yahan khatam
                );

                // dust ke liye naya THREE.Points object banate hain
                const dust =
                    // new THREE.Points( dustGeometry, new T... ki value yahan se aati hai
                    new THREE.Points(
                        // argument: dustGeometry
                        dustGeometry,
                        // argument: new THREE.PointsMaterial( { color: "#...
                        new THREE.PointsMaterial(
                            // argument: { color: "#f3e3bd", size: 0.045, tran...
                            {
                                // color = "#f3e3bd"
                                color: "#f3e3bd",
                                // size = 0.045
                                size: 0.045,
                                // transparent = true
                                transparent: true,
                                // opacity = 0.7
                                opacity: 0.7,
                            // object ka end
                            },
                        // new object banane ke arguments ka end
                        ),
                    // new object banane ke arguments ka end
                    );

                // scene.add ko call karte hain
                scene.add(knot, dust);

                // Function onResize(): ye kaam karta hai
                function onResize() {
                    // w naam ka variable banate hain: box.clientWidth || 600
                    const w =
                        // box (upar ke call / list ka hissa)
                        box.clientWidth ||
                        // value: 600
                        600;
                    // h naam ka variable banate hain: box.clientHeight || 300
                    const h =
                        // box (upar ke call / list ka hissa)
                        box.clientHeight ||
                        // value: 300
                        300;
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
                    // knot.position.x me nayi value rakhte hain
                    knot.position.x =
                        // w (upar ke call / list ka hissa)
                        w > 800
                            // ternary: shart sach ho to ye value / UI
                            ? 4.6
                            // ternary: shart galat ho to ye value / UI
                            : 0;
                // function ka end (yahan function band hota hai)
                }

                // window.addEventListener ko call karte hain
                window.addEventListener(
                    // argument: "resize"
                    "resize",
                    // argument: onResize
                    onResize,
                // call ka end: window.addEventListener(...) ke arguments yahan khatam
                );

                // Function draw(): ye kaam karta hai
                function draw() {
                    // if: agar stop to neeche ka kaam hota hai
                    if (stop) {
                        // return: function yahin rok dete hain
                        return;
                    // if block ka end
                    }

                    // if: agar !calm to neeche ka kaam hota hai
                    if (!calm) {
                        // knot.rotation.x me nayi value rakhte hain
                        knot.rotation.x += 0.003;
                        // knot.rotation.y me nayi value rakhte hain
                        knot.rotation.y += 0.004;
                        // dust.rotation.y me nayi value rakhte hain
                        dust.rotation.y += 0.0007;
                        // dust.position.y me nayi value rakhte hain
                        dust.position.y =
                            // Math (upar ke call / list ka hissa)
                            Math.sin(
                                // Date (upar ke call / list ka hissa)
                                Date.now() /
                                    // value: 2400
                                    2400,
                            // call ka end: Math.sin(...) ke arguments yahan khatam
                            ) * 0.15;
                    // if block ka end
                    }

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
                    // dustGeometry.dispose ko call karte hain
                    dustGeometry.dispose();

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
        // <div> (self-closing) element: UI ka ek hissa, class "rk-ambient"
        <div
            // className: is element par CSS class lagate hain ("rk-ambient")
            className="rk-ambient"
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
