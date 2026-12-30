// File: admin-panel/app/page.js
// Kaam: Admin panel ka main page. Login check karta hai, sidebar menu dikhata hai aur chuna hua section (Overview, Users, Bookings, etc.) dikhata hai.
// Kahan call hoti hai: Next.js apne aap call karta hai jab admin panel ka "/" page khulta hai.
// Kya export karti hai: AdminApp (default export) component, jise Next.js route "/" ke liye use karta hai.

// use client: ye component browser me chalta hai (useState/useEffect ke liye zaroori)
"use client";
// react se useEffect aur useState aa rahe hain, state aur page-load ka kaam karne ke liye
import {
    // useEffect (upar ke call / list ka hissa)
    useEffect,
    // useState (upar ke call / list ka hissa)
    useState,
// ye bracket upar ke block / call ko band karta hai
} from "react";
// lib/api.js se api function aa raha hai, backend ko request bhejne ke liye
import { api } from "../lib/api";
// components/Login.js se Login aa raha hai, login form dikhane ke liye
import Login from "../components/Login";
// components/Overview.js se Overview aa raha hai, business ka summary dikhane ke liye
import Overview from "../components/Overview";
// components/Users.js se Users aa raha hai, members ki list dikhane ke liye
import Users from "../components/Users";
// components/Bookings.js se Bookings aa raha hai, travel requests dikhane ke liye
import Bookings from "../components/Bookings";
// components/Messages.js se Messages aa raha hai, contact form inbox dikhane ke liye
import Messages from "../components/Messages";
// components/SeoManager.js se SeoManager aa raha hai, meta title aur meta description badalne ke liye
import SeoManager from "../components/SeoManager";
// components/Activity.js se Activity aa raha hai, admin ke changes ka log dikhane ke liye
import Activity from "../components/Activity";
// components/Places.js se Places aa raha hai, destinations add/edit karne ke liye
import Places from "../components/Places";
// components/Content.js se Content aa raha hai, website ki photos, videos aur text badalne ke liye
import Content from "../components/Content";
// components/Rates.js se Rates aa raha hai, cab/bus/train ke per km rate badalne ke liye
import Rates from "../components/Rates";
// naye sections
import Profile from "../components/Profile";
import Staff from "../components/Staff";
import Coupons from "../components/Coupons";
import Tickets from "../components/Tickets";
import Reviews from "../components/Reviews";
import Revenue from "../components/Revenue";
import ErrorLog from "../components/ErrorLog";

// sections: sidebar ke menu ki list [key, naam, chhota description]
const sections = [
    // Overview section
    [
        // list ka item: "overview"
        "overview",
        // list ka item: "Overview"
        "Overview",
        // list ka item: "Business at a glance"
        "Business at a glance",
    // list (array) ka end
    ],
    // Users section
    [
        // list ka item: "users"
        "users",
        // list ka item: "Users"
        "Users",
        // list ka item: "Members and accounts"
        "Members and accounts",
    // list (array) ka end
    ],
    // Bookings section
    [
        // list ka item: "bookings"
        "bookings",
        // list ka item: "Bookings"
        "Bookings",
        // list ka item: "Travel requests"
        "Travel requests",
    // list (array) ka end
    ],
    // Messages section
    [
        // list ka item: "messages"
        "messages",
        // list ka item: "Messages"
        "Messages",
        // list ka item: "Contact form inbox"
        "Contact form inbox",
    // list (array) ka end
    ],
    // Website content section
    [
        // list ka item: "content"
        "content",
        // list ka item: "Website content"
        "Website content",
        // list ka item: "Photos, videos and text"
        "Photos, videos and text",
    // list (array) ka end
    ],
    // Places section
    [
        // list ka item: "places"
        "places",
        // list ka item: "Places"
        "Places",
        // list ka item: "Add and edit destinations"
        "Add and edit destinations",
    // list (array) ka end
    ],
    // Fare rates section
    [
        // list ka item: "rates"
        "rates",
        // list ka item: "Fare rates"
        "Fare rates",
        // list ka item: "Cab, bus and train per km"
        "Cab, bus and train per km",
    // list (array) ka end
    ],
    // SEO section (meta title aur meta description)
    [
        // list ka item: "seo"
        "seo",
        // list ka item: "SEO Manager"
        "SEO Manager",
        // list ka item: "Meta title and description"
        "Meta title and description",
    // list (array) ka end
    ],
    // Activity log section
    [
        // list ka item: "activity"
        "activity",
        // list ka item: "Activity log"
        "Activity log",
        // list ka item: "What admins changed"
        "What admins changed",
    // list (array) ka end
    ],
    // naye sections: [key, naam, chhota text]
    ["tickets", "Support tickets", "User ke saath replies, SOS"],
    ["reviews", "Reviews", "Ratings aur reviews"],
    ["coupons", "Coupons", "Promo codes (website par dikhte hain)"],
    ["revenue", "Revenue & export", "Kamai ke charts, CSV / Excel"],
    ["staff", "Staff & roles", "Support, content, finance"],
    ["errors", "Error log", "Server ki galtiyan"],
    ["profile", "My profile", "Naam, photo, password"],
// list (array) ka end
];

// areas: har staff role ko kaun se section dikhenge (owner ko sab)
const areas = {
    support: ["overview", "users", "bookings", "messages", "tickets", "reviews", "profile"],
    content: ["content", "places", "rates", "seo", "profile"],
    finance: ["overview", "bookings", "coupons", "revenue", "profile"],
};

// canSee: role ke hisaab se section dikhna chahiye ya nahi
function canSee(role, key) {
    // owner ko sab kuch
    if (!role || role === "owner") return true;
    // staff ko sirf uske role ke sections
    return (areas[role] || []).includes(key);
}

// Kahan call hota hai: AdminApp: sirf isi file ke andar call hota hai; export hota hai
// AdminApp: ye export hota hai, ab ise Next.js route "/" me use karta hai
export default function AdminApp() {
    // useState: login hua admin yaha rakhte hain (null matlab login nahi)
    const [admin, setAdmin] =
        // useState (upar ke call / list ka hissa)
        useState(null);
    // useState: session check ho chuka ya nahi
    const [ready, setReady] =
        // useState (upar ke call / list ka hissa)
        useState(false);
    // useState: abhi kaun sa section khula hai
    const [active, setActive] =
        // useState (upar ke call / list ka hissa)
        useState("overview");
    // useState: mobile par menu khula hai ya band
    const [menu, setMenu] =
        // useState (upar ke call / list ka hissa)
        useState(false);
    // useState: khule tickets aur SOS ki ginti (badge ke liye)
    const [counts, setCounts] = useState({ openTickets: 0, sos: 0 });

    // loadCounts: badge ki ginti laata hai
    function loadCounts() {
        // .then: jawab aane par counts rakho
        api("/api/admin/counts").then((r) => {
            if (r.ok) setCounts(r.data);
        });
    }

    // handleLogin: login ke baad admin rakho aur pehla allowed section kholo
    function handleLogin(a) {
        // admin state
        setAdmin(a);
        // pehla allowed section
        const first = sections.find((x) => canSee(a.role, x[0]));
        if (first) setActive(first[0]);
        // badge
        loadCounts();
    }

    // useEffect: page khulte hi ek baar session check karta hai
    useEffect(() => {
        // .then: backend se session ka jawab aane ke baad ye chalta hai
        api("/api/admin/session").then(
            // argument: (result) => { // agar session sahi ha...
            (result) => {
                // agar session sahi hai
                if (result.ok) {
                    // json data se admin ko state me rakho
                    handleLogin(result.data.admin);
                // if block ka end
                }

                // check khatam, ab page dikha sakte hain
                setReady(true);
            // function ka end (yahan function band hota hai)
            },
        // call ka end: api().then(...) ke arguments yahan khatam
        );
    // function ka end (yahan function band hota hai)
    }, []);

    // logout: async/await, admin ko sign out karta hai
    async function logout() {
        // backend ko logout request bhejo (cookies hat jaati hain)
        await api(
            // argument: "/api/admin/logout"
            "/api/admin/logout",
            // argument: "POST"
            "POST",
        // call ka end: api(...) ke arguments yahan khatam
        );
        // admin state khali karo
        setAdmin(null);
    // function ka end (yahan function band hota hai)
    }

    // jab tak session check ho raha hai
    if (!ready) {
        // Loading text dikhao
        return (
            // <div> element: UI ka ek hissa, class "ad-loading"
            <div className="ad-loading">
                Loading...
            {/* </div>: ye element yahan band hota hai */}
            </div>
        // return ke UI / value ka end
        );
    // if block ka end
    }

    // agar admin login nahi hai
    if (!admin) {
        // Login form dikhao, props: onLogin
        return (
            // <Login> (self-closing) element: UI ka ek hissa
            <Login onLogin={handleLogin} />
        // return ke UI / value ka end
        );
    // if block ka end
    }

    // current: chune hue section ki details
    const current = sections.find(
        // argument: (item) => item[0] === active
        (item) => item[0] === active,
    // call ka end: sections.find(...) ke arguments yahan khatam
    );

    // page ka layout return karo
    return (
        // poora shell
        <div className="ad-shell">
            {/* sidebar: menu, mobile par open class lagti hai */}
            <aside
                // className: is element par CSS class lagate hain ("ad-side" + (menu ? " open" : ""))
                className={
                    // value: "ad-side"
                    "ad-side" +
                    // (menu
                    (menu
                        // ternary: shart sach ho to ye value / UI
                        ? " open"
                        // ternary: shart galat ho to ye value / UI
                        : "")
                // JSX ke andar wale JS expression ka end
                }
            // tag ka end: <aside> ke props yahan khatam
            >
                {/* brand: logo aur naam */}
                <div className="ad-brand">
                    {/* <img> (self-closing) element: UI ka ek hissa */}
                    <img
                        // src: image / video ka path ("/logo-round.png")
                        src="/logo-round.png"
                        // alt: image ka naam (screen reader ke liye)
                        alt="RK World"
                    // tag ka end: <img> ke props yahan khatam
                    />
                    {/* div: UI ka ek hissa */}
                    <div>
                        {/* <b> element: UI ka ek hissa */}
                        <b>RK World</b>
                        {/* <small> element: UI ka ek hissa */}
                        <small>
                            ADMIN
                            CONSOLE
                        {/* </small>: ye element yahan band hota hai */}
                        </small>
                    {/* </div>: ye element yahan band hota hai */}
                    </div>
                {/* </div>: ye element yahan band hota hai */}
                </div>

                {/* nav: sections ke buttons */}
                <nav>
                    {/* .map: list ke har item ke liye ye UI banta hai */}
                    {sections.filter((x) => canSee(admin.role, x[0])).map(
                        // argument: (item) => ( <button key={ item[0] } c...
                        (item) => (
                            // <button> element: UI ka ek hissa
                            <button
                                // key: list ke har item ki alag pehchaan
                                key={
                                    // item (upar ke call / list ka hissa)
                                    item[0]
                                // JSX ke andar wale JS expression ka end
                                }
                                // className: is element par CSS class lagate hain (active === item[0] ? "active" : "")
                                className={
                                    // active (upar ke call / list ka hissa)
                                    active ===
                                    // item (upar ke call / list ka hissa)
                                    item[0]
                                        // ternary: shart sach ho to ye value / UI
                                        ? "active"
                                        // ternary: shart galat ho to ye value / UI
                                        : ""
                                // JSX ke andar wale JS expression ka end
                                }
                                // prop onClick: ye event hone par ye function chalta hai
                                onClick={() => {
                                    // setActive: Active state ki value badalte hain (screen dobara banti hai)
                                    setActive(
                                        // item (upar ke call / list ka hissa)
                                        item[0],
                                    // call ka end: setActive(...) ke arguments yahan khatam
                                    );

                                    // setMenu: Menu state ki value badalte hain (screen dobara banti hai)
                                    setMenu(
                                        // argument: false
                                        false,
                                    // call ka end: setMenu(...) ke arguments yahan khatam
                                    );
                                // function ka end (yahan function band hota hai)
                                }}
                            // tag ka end: <button> ke props yahan khatam
                            >
                                {/* JSX me value dikhate hain: item[1] */}
                                {
                                    // item (upar ke call / list ka hissa)
                                    item[1]
                                // JSX ke andar wale JS expression ka end
                                }
                                {/* tickets par badge: SOS ho to laal, warna khule tickets */}
                                {item[0] === "tickets" && counts.openTickets > 0 ? (
                                    <span className={"ad-badge" + (counts.sos > 0 ? " sos" : "")}>
                                        {counts.sos > 0 ? "SOS " + counts.sos : counts.openTickets}
                                    </span>
                                ) : null}
                            {/* </button>: ye element yahan band hota hai */}
                            </button>
                        // function ka end
                        ),
                    // call ka end: sections.map(...) ke arguments yahan khatam
                    )}
                {/* </nav>: ye element yahan band hota hai */}
                </nav>

                {/* sidebar ka neeche wala hissa: admin email aur sign out */}
                <div className="ad-side-bottom">
                    {/* <small> element: UI ka ek hissa */}
                    <small>
                        Signed in as
                    {/* </small>: ye element yahan band hota hai */}
                    </small>
                    {/* <b> element: UI ka ek hissa */}
                    <b>{admin.name || admin.email}</b><small>{admin.email} ({admin.role || "owner"})</small>
                    {/* <button> element: UI ka ek hissa */}
                    <button
                        // prop onClick: ye event hone par ye function chalta hai
                        onClick={logout}
                    // tag ka end: <button> ke props yahan khatam
                    >
                        Sign out
                    {/* </button>: ye element yahan band hota hai */}
                    </button>
                {/* </div>: ye element yahan band hota hai */}
                </div>
            {/* </aside>: ye element yahan band hota hai */}
            </aside>

            {/* main: header aur section ka content */}
            <main className="ad-main">
                {/* header: menu button aur section ka title */}
                <header className="ad-top">
                    {/* <button> element: UI ka ek hissa, class "ad-burger" */}
                    <button
                        // className: is element par CSS class lagate hain ("ad-burger")
                        className="ad-burger"
                        // prop onClick: ye event hone par ye function chalta hai
                        onClick={() =>
                            // setMenu (upar ke call / list ka hissa)
                            setMenu(
                                // argument: !menu
                                !menu,
                            // call ka end: setMenu(...) ke arguments yahan khatam
                            )
                        // JSX ke andar wale JS expression ka end
                        }
                    // tag ka end: <button> ke props yahan khatam
                    >
                        Menu
                    {/* </button>: ye element yahan band hota hai */}
                    </button>
                    {/* div: UI ka ek hissa */}
                    <div>
                        {/* <span> element: UI ka ek hissa, class "ad-eyebrow dark" */}
                        <span className="ad-eyebrow dark">
                            {/* JSX me value dikhate hain: current[2].toUpperCase() */}
                            {current[2].toUpperCase()}
                        {/* </span>: ye element yahan band hota hai */}
                        </span>
                        {/* <h1> element: UI ka ek hissa */}
                        <h1>
                            {/* JSX me value dikhate hain: current[1] */}
                            {current[1]}
                        {/* </h1>: ye element yahan band hota hai */}
                        </h1>
                    {/* </div>: ye element yahan band hota hai */}
                    </div>
                {/* </header>: ye element yahan band hota hai */}
                </header>

                {/* sirf chuna hua section dikhao */}
                {active ===
                // value: "overview"
                "overview" ? (
                    // <Overview> (self-closing) element: UI ka ek hissa
                    <Overview />
                // JSX ke andar wale JS expression ka end
                ) : null}
                {/* ternary: active === "users" ke hisaab se alag UI dikhta hai */}
                {active === "users" ? (
                    // <Users> (self-closing) element: UI ka ek hissa
                    <Users />
                // JSX ke andar wale JS expression ka end
                ) : null}
                {/* ternary: active === "bookings" ke hisaab se alag UI dikhta hai */}
                {active ===
                // value: "bookings"
                "bookings" ? (
                    // <Bookings> (self-closing) element: UI ka ek hissa
                    <Bookings />
                // JSX ke andar wale JS expression ka end
                ) : null}
                {/* ternary: active === "messages" ke hisaab se alag UI dikhta hai */}
                {active ===
                // value: "messages"
                "messages" ? (
                    // <Messages> (self-closing) element: UI ka ek hissa
                    <Messages />
                // JSX ke andar wale JS expression ka end
                ) : null}
                {/* ternary: active === "content" ke hisaab se alag UI dikhta hai */}
                {active ===
                // value: "content"
                "content" ? (
                    // <Content> (self-closing) element: UI ka ek hissa
                    <Content />
                // JSX ke andar wale JS expression ka end
                ) : null}
                {/* ternary: active === "places" ke hisaab se alag UI dikhta hai */}
                {active === "places" ? (
                    // <Places> (self-closing) element: UI ka ek hissa
                    <Places />
                // JSX ke andar wale JS expression ka end
                ) : null}
                {/* ternary: active === "rates" ke hisaab se alag UI dikhta hai */}
                {active === "rates" ? (
                    // <Rates> (self-closing) element: UI ka ek hissa
                    <Rates />
                // JSX ke andar wale JS expression ka end
                ) : null}
                {/* ternary: active === "seo" ke hisaab se alag UI dikhta hai */}
                {active === "seo" ? (
                    // <SeoManager> (self-closing) element: UI ka ek hissa
                    <SeoManager />
                // JSX ke andar wale JS expression ka end
                ) : null}
                {/* ternary: active === "activity" ke hisaab se alag UI dikhta hai */}
                {active ===
                // value: "activity"
                "activity" ? (
                    // <Activity> (self-closing) element: UI ka ek hissa
                    <Activity />
                // JSX ke andar wale JS expression ka end
                ) : null}
                {/* naye sections */}
                {active === "tickets" ? <Tickets onChanged={loadCounts} /> : null}
                {active === "reviews" ? <Reviews /> : null}
                {active === "coupons" ? <Coupons /> : null}
                {active === "revenue" ? <Revenue /> : null}
                {active === "staff" ? <Staff /> : null}
                {active === "errors" ? <ErrorLog /> : null}
                {active === "profile" ? <Profile /> : null}
            {/* </main>: ye element yahan band hota hai */}
            </main>
        {/* </div>: ye element yahan band hota hai */}
        </div>
    // return ke UI / value ka end
    );
// function ka end (yahan function band hota hai)
}
