"use client";
// File: frontend/components/MembershipPage.js
// Kaam: React component MembershipPage: screen ka ek hissa dikhata hai.
// Kahan call hoti hai: frontend/app/membership/page.js
// Export: export default MembershipPage.

// import: AmbientScene ko project ki file "./motion/AmbientScene" se laate hain
import AmbientScene from "./motion/AmbientScene";
// import: ExpressiveText ko project ki file "./motion/ExpressiveText" se laate hain
import ExpressiveText from "./motion/ExpressiveText";

// import: NavLink ko project ki file "./NavLink" se laate hain
import NavLink from "./NavLink";
// import: Sparkles, Compass, Bookmark, Headphones, ShieldCheck, Gift, Check ko package "lucide-react" se laate hain
import {
    // Sparkles (upar ke call / list ka hissa)
    Sparkles,
    // Compass (upar ke call / list ka hissa)
    Compass,
    // Bookmark (upar ke call / list ka hissa)
    Bookmark,
    // Headphones (upar ke call / list ka hissa)
    Headphones,
    // ShieldCheck (upar ke call / list ka hissa)
    ShieldCheck,
    // Gift (upar ke call / list ka hissa)
    Gift,
    // Check (upar ke call / list ka hissa)
    Check,
// ye bracket upar ke block / call ko band karta hai
} from "lucide-react";
// import: tiers, benefits, faqs ko project ki file "../data/membership" se laate hain
import {
    // tiers (upar ke call / list ka hissa)
    tiers,
    // benefits (upar ke call / list ka hissa)
    benefits,
    // faqs (upar ke call / list ka hissa)
    faqs,
// ye bracket upar ke block / call ko band karta hai
} from "../data/membership";
// import: ToolWorkspace ko project ki file "./ToolWorkspace" se laate hain
import ToolWorkspace from "./ToolWorkspace";
// import: side effect ko project ki file "./rk.css" se laate hain
import "./rk.css";

// icons naam ka object (key: value ka data) banate hain
const icons = {
    // Sparkles = Sparkles
    Sparkles,
    // Compass = Compass
    Compass,
    // Bookmark = Bookmark
    Bookmark,
    // Headphones = Headphones
    Headphones,
    // ShieldCheck = ShieldCheck
    ShieldCheck,
    // Gift = Gift
    Gift,
// object ka end
};

// Kahan call hota hai: MembershipPage: dusri files me call hota hai -> frontend/app/membership/page.js; export hota hai aur frontend/app/membership/page.js me import / require hota hai
// export default: dusri files isse import kar sakti hain
export default function MembershipPage() {
    // return: screen par ye UI (JSX) dikhate hain
    return (
        // <div> element: UI ka ek hissa, class "content-wrap rk-member"
        <div className="content-wrap rk-member">
            {/* <div> element: UI ka ek hissa, class "page-heading" */}
            <div className="page-heading">
                {/* <AmbientScene> (self-closing) element: UI ka ek hissa */}
                <AmbientScene />
                {/* <div> element: UI ka ek hissa */}
                <div>
                    {/* <span> element: UI ka ek hissa, class "eyebrow" */}
                    <span className="eyebrow">
                        RK WORLD CIRCLE
                    {/* </span>: ye element yahan band hota hai */}
                    </span>
                    {/* <ExpressiveText> (self-closing) element: UI ka ek hissa */}
                    <ExpressiveText
                        // props as = "h1" dete hain
                        as="h1"
                        // props lines = [ "Membership for those", "who travel... dete hain
                        lines={[
                            // list ka item: "Membership for those"
                            "Membership for those",
                            // list ka item: "who travel well."
                            "who travel well.",
                        // list (array) ka end
                        ]}
                        // props size = 84 dete hain
                        size={84}
                    // tag ka end: <ExpressiveText> ke props yahan khatam
                    />
                    {/* <p> element: UI ka ek hissa */}
                    <p>
                        Join free, or
                        step up to
                        Premium for
                        deeper AI
                        planning,
                        priority support
                        and early access
                        to everything
                        new.
                    {/* </p>: ye element yahan band hota hai */}
                    </p>
                {/* </div>: ye element yahan band hota hai */}
                </div>
            {/* </div>: ye element yahan band hota hai */}
            </div>

            {/* <section> element: UI ka ek hissa, class "rk-tiers" */}
            <section
                // className: is element par CSS class lagate hain ("rk-tiers")
                className="rk-tiers"
                // props aria-label = "Membership plans" dete hain
                aria-label="Membership plans"
            // tag ka end: <section> ke props yahan khatam
            >
                {/* .map: list ke har item ke liye ye UI banta hai */}
                {tiers.map((tier) => (
                    // <article> element: UI ka ek hissa
                    <article
                        // key: list ke har item ki alag pehchaan
                        key={tier.name}
                        // className: is element par CSS class lagate hain ("rk-tier" + (tier.highlight ? " ...)
                        className={
                            // value: "rk-tier"
                            "rk-tier" +
                            // (tier.highlight
                            (tier.highlight
                                // ternary: shart sach ho to ye value / UI
                                ? " highlight"
                                // ternary: shart galat ho to ye value / UI
                                : "")
                        // JSX ke andar wale JS expression ka end
                        }
                    // tag ka end: <article> ke props yahan khatam
                    >
                        {/* ternary: tier.highlight ke hisaab se alag UI dikhta hai */}
                        {tier.highlight ? (
                            // <span> element: UI ka ek hissa, class "rk-tier-flag"
                            <span className="rk-tier-flag">
                                Best
                                value
                            {/* </span>: ye element yahan band hota hai */}
                            </span>
                        // JSX ke andar wale JS expression ka end
                        ) : null}
                        {/* <h3> element: UI ka ek hissa */}
                        <h3>
                            {/* JSX me value dikhate hain: tier.name */}
                            {tier.name}
                        {/* </h3>: ye element yahan band hota hai */}
                        </h3>
                        {/* <div> element: UI ka ek hissa, class "rk-tier-price" */}
                        <div className="rk-tier-price">
                            {/* <b> element: UI ka ek hissa */}
                            <b>
                                {/* JSX me value dikhate hain: tier.price */}
                                {
                                    // tier (upar ke call / list ka hissa)
                                    tier.price
                                // JSX ke andar wale JS expression ka end
                                }
                            {/* </b>: ye element yahan band hota hai */}
                            </b>
                            {/* <small> element: UI ka ek hissa */}
                            <small>
                                {/* JSX me value dikhate hain: tier.note */}
                                {
                                    // tier (upar ke call / list ka hissa)
                                    tier.note
                                // JSX ke andar wale JS expression ka end
                                }
                            {/* </small>: ye element yahan band hota hai */}
                            </small>
                        {/* </div>: ye element yahan band hota hai */}
                        </div>
                        {/* <ul> element: UI ka ek hissa */}
                        <ul>
                            {/* .map: list ke har item ke liye ye UI banta hai */}
                            {tier.features.map(
                                // argument: ( feature, ) => ( <li key={ feature }...
                                (
                                    // parameter: feature
                                    feature,
                                // function ka end
                                ) => (
                                    // <li> element: UI ka ek hissa
                                    <li
                                        // key: list ke har item ki alag pehchaan
                                        key={
                                            // feature (upar ke call / list ka hissa)
                                            feature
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
                                        {/* JSX me value dikhate hain: feature */}
                                        {
                                            // feature (upar ke call / list ka hissa)
                                            feature
                                        // JSX ke andar wale JS expression ka end
                                        }
                                    {/* </li>: ye element yahan band hota hai */}
                                    </li>
                                // function ka end
                                ),
                            // call ka end: tier.features.map(...) ke arguments yahan khatam
                            )}
                        {/* </ul>: ye element yahan band hota hai */}
                        </ul>
                        {/* ternary: tier.href ke hisaab se alag UI dikhta hai */}
                        {tier.href ? (
                            // <NavLink> element: UI ka ek hissa, class "primary-btn"
                            <NavLink
                                // href: link ka address (tier.href)
                                href={
                                    // tier (upar ke call / list ka hissa)
                                    tier.href
                                // JSX ke andar wale JS expression ka end
                                }
                                // className: is element par CSS class lagate hain ("primary-btn")
                                className="primary-btn"
                            // tag ka end: <NavLink> ke props yahan khatam
                            >
                                {/* JSX me value dikhate hain: tier.cta */}
                                {
                                    // tier (upar ke call / list ka hissa)
                                    tier.cta
                                // JSX ke andar wale JS expression ka end
                                }
                            {/* </NavLink>: ye element yahan band hota hai */}
                            </NavLink>
                        // JSX ke andar wale JS expression ka end
                        ) : (
                            // <a> element: UI ka ek hissa, class "primary-btn"
                            <a
                                // href: link ka address ("#checkout")
                                href="#checkout"
                                // className: is element par CSS class lagate hain ("primary-btn")
                                className="primary-btn"
                            // tag ka end: <a> ke props yahan khatam
                            >
                                {/* JSX me value dikhate hain: tier.cta */}
                                {
                                    // tier (upar ke call / list ka hissa)
                                    tier.cta
                                // JSX ke andar wale JS expression ka end
                                }
                            {/* </a>: ye element yahan band hota hai */}
                            </a>
                        // ye bracket upar ke block / call ko band karta hai
                        )}
                    {/* </article>: ye element yahan band hota hai */}
                    </article>
                // function ka end
                ))}
            {/* </section>: ye element yahan band hota hai */}
            </section>

            {/* <section> element: UI ka ek hissa, class "rk-block" */}
            <section className="rk-block">
                {/* <div> element: UI ka ek hissa, class "rk-block-head" */}
                <div className="rk-block-head">
                    {/* <span> element: UI ka ek hissa, class "eyebrow" */}
                    <span className="eyebrow">
                        MEMBER BENEFITS
                    {/* </span>: ye element yahan band hota hai */}
                    </span>
                    {/* <h2> element: UI ka ek hissa */}
                    <h2>
                        Everything in
                        one refined
                        place.
                    {/* </h2>: ye element yahan band hota hai */}
                    </h2>
                {/* </div>: ye element yahan band hota hai */}
                </div>
                {/* <div> element: UI ka ek hissa, class "rk-benefits" */}
                <div className="rk-benefits">
                    {/* .map: list ke har item ke liye ye UI banta hai */}
                    {benefits.map(
                        // argument: ([ icon, title, text, ]) => { const I...
                        ([
                            // icon (upar ke call / list ka hissa)
                            icon,
                            // title (upar ke call / list ka hissa)
                            title,
                            // text (upar ke call / list ka hissa)
                            text,
                        // list (array) ka end
                        ]) => {
                            // Icon naam ka variable banate hain: icons[ icon ]
                            const Icon =
                                // icons (upar ke call / list ka hissa)
                                icons[
                                    // icon (upar ke call / list ka hissa)
                                    icon
                                // ye bracket upar ke block / call ko band karta hai
                                ];
                            // return: screen par ye UI (JSX) dikhate hain
                            return (
                                // <article> element: UI ka ek hissa, class "rk-benefit"
                                <article
                                    // key: list ke har item ki alag pehchaan
                                    key={
                                        // title (upar ke call / list ka hissa)
                                        title
                                    // JSX ke andar wale JS expression ka end
                                    }
                                    // className: is element par CSS class lagate hain ("rk-benefit")
                                    className="rk-benefit"
                                // tag ka end: <article> ke props yahan khatam
                                >
                                    {/* <span> element: UI ka ek hissa */}
                                    <span>
                                        {/* <Icon> (self-closing) element: UI ka ek hissa */}
                                        <Icon
                                            // props size = 20 dete hain
                                            size={
                                                // value: 20
                                                20
                                            // JSX ke andar wale JS expression ka end
                                            }
                                        // tag ka end: <Icon> ke props yahan khatam
                                        />
                                    {/* </span>: ye element yahan band hota hai */}
                                    </span>
                                    {/* <h3> element: UI ka ek hissa */}
                                    <h3>
                                        {/* JSX me value dikhate hain: title */}
                                        {
                                            // title (upar ke call / list ka hissa)
                                            title
                                        // JSX ke andar wale JS expression ka end
                                        }
                                    {/* </h3>: ye element yahan band hota hai */}
                                    </h3>
                                    {/* <p> element: UI ka ek hissa */}
                                    <p>
                                        {/* JSX me value dikhate hain: text */}
                                        {
                                            // text (upar ke call / list ka hissa)
                                            text
                                        // JSX ke andar wale JS expression ka end
                                        }
                                    {/* </p>: ye element yahan band hota hai */}
                                    </p>
                                {/* </article>: ye element yahan band hota hai */}
                                </article>
                            // return ke UI / value ka end
                            );
                        // function ka end (yahan function band hota hai)
                        },
                    // call ka end: benefits.map(...) ke arguments yahan khatam
                    )}
                {/* </div>: ye element yahan band hota hai */}
                </div>
            {/* </section>: ye element yahan band hota hai */}
            </section>

            {/* <section> element: UI ka ek hissa, class "rk-block" */}
            <section
                // className: is element par CSS class lagate hain ("rk-block")
                className="rk-block"
                // id: element ki alag pehchaan
                id="checkout"
            // tag ka end: <section> ke props yahan khatam
            >
                {/* <div> element: UI ka ek hissa, class "rk-block-head" */}
                <div className="rk-block-head">
                    {/* <span> element: UI ka ek hissa, class "eyebrow" */}
                    <span className="eyebrow">
                        JOIN PREMIUM
                    {/* </span>: ye element yahan band hota hai */}
                    </span>
                    {/* <h2> element: UI ka ek hissa */}
                    <h2>
                        Choose your
                        plan.
                    {/* </h2>: ye element yahan band hota hai */}
                    </h2>
                {/* </div>: ye element yahan band hota hai */}
                </div>
                {/* <ToolWorkspace> (self-closing) element: UI ka ek hissa */}
                <ToolWorkspace tool="pricing" />
            {/* </section>: ye element yahan band hota hai */}
            </section>

            {/* <section> element: UI ka ek hissa, class "rk-block" */}
            <section className="rk-block">
                {/* <div> element: UI ka ek hissa, class "rk-block-head" */}
                <div className="rk-block-head">
                    {/* <span> element: UI ka ek hissa, class "eyebrow" */}
                    <span className="eyebrow">
                        QUESTIONS
                    {/* </span>: ye element yahan band hota hai */}
                    </span>
                    {/* <h2> element: UI ka ek hissa */}
                    <h2>
                        Good to know.
                    {/* </h2>: ye element yahan band hota hai */}
                    </h2>
                {/* </div>: ye element yahan band hota hai */}
                </div>
                {/* <div> element: UI ka ek hissa, class "rk-faq" */}
                <div className="rk-faq">
                    {/* .map: list ke har item ke liye ye UI banta hai */}
                    {faqs.map(
                        // argument: ([q, a]) => ( <details key={q} > <sum...
                        ([q, a]) => (
                            // <details> element: UI ka ek hissa
                            <details
                                // key: list ke har item ki alag pehchaan
                                key={q}
                            // tag ka end: <details> ke props yahan khatam
                            >
                                {/* <summary> element: UI ka ek hissa */}
                                <summary>
                                    {/* JSX me value dikhate hain: q */}
                                    {q}
                                {/* </summary>: ye element yahan band hota hai */}
                                </summary>
                                {/* <p> element: UI ka ek hissa */}
                                <p>
                                    {/* JSX me value dikhate hain: a */}
                                    {a}
                                {/* </p>: ye element yahan band hota hai */}
                                </p>
                            {/* </details>: ye element yahan band hota hai */}
                            </details>
                        // function ka end
                        ),
                    // call ka end: faqs.map(...) ke arguments yahan khatam
                    )}
                {/* </div>: ye element yahan band hota hai */}
                </div>
            {/* </section>: ye element yahan band hota hai */}
            </section>
        {/* </div>: ye element yahan band hota hai */}
        </div>
    // return ke UI / value ka end
    );
// function ka end (yahan function band hota hai)
}
