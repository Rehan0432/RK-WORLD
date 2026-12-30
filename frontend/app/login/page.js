"use client";
// File: frontend/app/login/page.js
// Kaam: Next.js page: browser me /login URL kholne par ye page dikhta hai.
// Kahan call hoti hai: Next.js App Router isse /login URL par khud load karta hai (koi file isse import nahi karti).
// Export: export default Login.

// import: useRouter ko package "next/navigation" se laate hain
import { useRouter } from "next/navigation";
// import: AmbientScene ko project ki file "../../components/motion/AmbientScene" se laate hain
import AmbientScene from "../../components/motion/AmbientScene";
// import: NavLink ko project ki file "../../components/NavLink" se laate hain
import NavLink from "../../components/NavLink";
// import: Check ko package "lucide-react" se laate hain
import { Check } from "lucide-react";
// import: SignInFlow ko project ki file "../../components/SignInFlow" se laate hain
import SignInFlow from "../../components/SignInFlow";
// import: useMedia ko project ki file "../../context/MediaContext" se laate hain
import { useMedia } from "../../context/MediaContext";
// import: perks ko project ki file "../../data/membership" se laate hain
import { perks } from "../../data/membership";

// Kahan call hota hai: Login: sirf isi file ke andar call hota hai; export hota hai
// export default: dusri files isse import kar sakti hain
export default function Login() {
    // useMedia: custom hook se data/function milta hai
    const media = useMedia();
    // useRouter: page badalne (navigate) ke liye router
    const router = useRouter();

    // background naam ka variable banate hain: media.authImage ? { backgroundImage: "linear-gr...
    const background = media.authImage
        // ternary: shart sach ho to ye value / UI
        ? {
              // backgroundImage = "linear-gradient(rgba(15,32,22,.72),r...
              backgroundImage:
                  // value: "linear-gradient(rgba(15,32,22,.72),r...
                  "linear-gradient(rgba(15,32,22,.72),rgba(15,32,22,.85)),url(" +
                  // media (upar ke call / list ka hissa)
                  media.authImage +
                  // value: ")"
                  ")",
          // object ka end
          }
        // ternary: shart galat ho to ye value / UI
        : undefined;

    // return: screen par ye UI (JSX) dikhate hain
    return (
        // <div> element: UI ka ek hissa, class "rk-auth"
        <div className="rk-auth">
            {/* <aside> element: UI ka ek hissa, class "rk-auth-visual" */}
            <aside
                // className: is element par CSS class lagate hain ("rk-auth-visual")
                className="rk-auth-visual"
                // style: seedha CSS style dete hain
                style={background}
            // tag ka end: <aside> ke props yahan khatam
            >
                {/* <AmbientScene> (self-closing) element: UI ka ek hissa */}
                <AmbientScene />
                {/* <div> element: UI ka ek hissa */}
                <div>
                    {/* <span> element: UI ka ek hissa, class "eyebrow" */}
                    <span className="eyebrow">
                        RK WORLD CIRCLE
                    {/* </span>: ye element yahan band hota hai */}
                    </span>
                    {/* <h2> element: UI ka ek hissa */}
                    <h2>
                        Journeys,{" "}
                        {/* <em> element: UI ka ek hissa */}
                        <em>
                            remembered.
                        {/* </em>: ye element yahan band hota hai */}
                        </em>
                    {/* </h2>: ye element yahan band hota hai */}
                    </h2>
                    {/* <ul> element: UI ka ek hissa */}
                    <ul>
                        {/* .map: list ke har item ke liye ye UI banta hai */}
                        {perks.map(
                            // argument: (perk) => ( <li key={ perk } > <Check...
                            (perk) => (
                                // <li> element: UI ka ek hissa
                                <li
                                    // key: list ke har item ki alag pehchaan
                                    key={
                                        // perk (upar ke call / list ka hissa)
                                        perk
                                    // JSX ke andar wale JS expression ka end
                                    }
                                // tag ka end: <li> ke props yahan khatam
                                >
                                    {/* <Check> (self-closing) element: UI ka ek hissa */}
                                    <Check
                                        // props size = 15 dete hain
                                        size={
                                            // value: 15
                                            15
                                        // JSX ke andar wale JS expression ka end
                                        }
                                    // tag ka end: <Check> ke props yahan khatam
                                    />
                                    {/* JSX me value dikhate hain: perk */}
                                    {
                                        // perk (upar ke call / list ka hissa)
                                        perk
                                    // JSX ke andar wale JS expression ka end
                                    }
                                {/* </li>: ye element yahan band hota hai */}
                                </li>
                            // function ka end
                            ),
                        // call ka end: perks.map(...) ke arguments yahan khatam
                        )}
                    {/* </ul>: ye element yahan band hota hai */}
                    </ul>
                    {/* <NavLink> element: UI ka ek hissa, class "rk-auth-link" */}
                    <NavLink
                        // href: link ka address ("/membership")
                        href="/membership"
                        // className: is element par CSS class lagate hain ("rk-auth-link")
                        className="rk-auth-link"
                    // tag ka end: <NavLink> ke props yahan khatam
                    >
                        Explore
                        membership →
                    {/* </NavLink>: ye element yahan band hota hai */}
                    </NavLink>
                {/* </div>: ye element yahan band hota hai */}
                </div>
            {/* </aside>: ye element yahan band hota hai */}
            </aside>

            {/* <SignInFlow> element: UI ka ek hissa, class "rk-auth-form" */}
            <SignInFlow
                // className: is element par CSS class lagate hain ("rk-auth-form")
                className="rk-auth-form"
                // prop onDone: ye event hone par ye function chalta hai
                onDone={() =>
                    // router (upar ke call / list ka hissa)
                    router.push(
                        // argument: "/trips"
                        "/trips",
                    // call ka end: router.push(...) ke arguments yahan khatam
                    )
                // JSX ke andar wale JS expression ka end
                }
            // tag ka end: <SignInFlow> ke props yahan khatam
            >
                {/* <span> element: UI ka ek hissa, class "eyebrow" */}
                <span className="eyebrow">
                    WELCOME BACK
                {/* </span>: ye element yahan band hota hai */}
                </span>
                {/* <h1> element: UI ka ek hissa */}
                <h1>
                    Sign in to{" "}
                    {/* <em> element: UI ka ek hissa */}
                    <em>RK World.</em>
                {/* </h1>: ye element yahan band hota hai */}
                </h1>
            {/* </SignInFlow>: ye element yahan band hota hai */}
            </SignInFlow>
        {/* </div>: ye element yahan band hota hai */}
        </div>
    // return ke UI / value ka end
    );
// function ka end (yahan function band hota hai)
}
