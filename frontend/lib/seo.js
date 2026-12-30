// File: frontend/lib/seo.js
// Kaam: Helper functions (getSeo): kai jagah kaam aate hain.
// Kahan call hoti hai: frontend/app/about/layout.js, frontend/app/activities/layout.js, frontend/app/admin/layout.js, frontend/app/ar/layout.js, frontend/app/assistant/layout.js, frontend/app/auth/forgot-password/layout.js aur 66 files
// Export: named exports: getSeo.

// import: seoDefaults ko project ki file "../data/seoDefaults" se laate hain
import { seoDefaults } from "../data/seoDefaults";

// API naam ka variable banate hain: process.env.NEXT_PUBLIC_API_URL || "http://loca...
const API =
    // process (upar ke call / list ka hissa)
    process.env.NEXT_PUBLIC_API_URL ||
    // value: "http://localhost:5000"
    "http://localhost:5000";

// fallback naam ka object (key: value ka data) banate hain
const fallback = {
    // metaTitle = "RK World | Premium Travel Super App"
    metaTitle:
        // value: "RK World | Premium Travel Super App"
        "RK World | Premium Travel Super App",
    // metaDescription = "Discover destinations, plan with AI,...
    metaDescription:
        // value: "Discover destinations, plan with AI,...
        "Discover destinations, plan with AI, compare travel services and organise every journey in one place.",
// object ka end
};

// Kahan call hota hai: getSeo: dusri files me call hota hai -> frontend/app/about/layout.js, frontend/app/activities/layout.js, frontend/app/admin/layout.js, frontend/app/ar/layout.js aur 68 files; export hota hai aur frontend/app/about/layout.js, frontend/app/activities/layout.js, frontend/app/admin/layout.js ... me import / require hota hai
// Page ka meta title aur meta description laata hai.
// Pehle admin panel (database) se, nahi mila to default list se.
export async function getSeo(path) {
    // cleanPath naam ka variable banate hain: path && path.length > 1 ? path.replace(/\/$/, "...
    const cleanPath =
        // path (upar ke call / list ka hissa)
        path && path.length > 1
            // ternary: shart sach ho to ye value / UI
            ? path.replace(/\/$/, "")
            // ternary: shart galat ho to ye value / UI
            : "/";

    // try: yahan error aa sakta hai, isliye try me chalate hain
    try {
        // fetch: server (API) ko request bhejte hain (async/await: jawab aane tak ruk kar response me rakhte hain)
        const response = await fetch(
            // API (upar ke call / list ka hissa)
            API +
                // value: "/api/public/seo?path="
                "/api/public/seo?path=" +
                // encodeURIComponent (upar ke call / list ka hissa)
                encodeURIComponent(
                    // argument: cleanPath
                    cleanPath,
                // call ka end: encodeURIComponent(...) ke arguments yahan khatam
                ),
            // argument: { next: { revalidate: 30, }, }
            {
                // next: andar ka object shuru
                next: {
                    // revalidate = 30
                    revalidate: 30,
                // object ka end
                },
            // object ka end
            },
        // call ka end: fetch(...) ke arguments yahan khatam
        );
        // json: data ko JSON ki tarah bhejte / padhte hain (async/await: jawab aane tak ruk kar data me rakhte hain)
        const data =
            // await response.json() ki value yahan se aati hai
            await response.json();

        // if: agar data.found && data.metaTitle && data.metaDescription to neeche ka kaam hota hai
        if (
            // data (upar ke call / list ka hissa)
            data.found &&
            // data (upar ke call / list ka hissa)
            data.metaTitle &&
            // data (upar ke call / list ka hissa)
            data.metaDescription
        // if ka end
        ) {
            // return: { metaTitle: data.metaTitle, metaDescription: d... wapas bhejte hain
            return {
                // metaTitle = data.metaTitle
                metaTitle:
                    // data (upar ke call / list ka hissa)
                    data.metaTitle,
                // metaDescription = data.metaDescription
                metaDescription:
                    // data (upar ke call / list ka hissa)
                    data.metaDescription,
            // object ka end
            };
        // if block ka end
        }
    // catch: try me error aaye to yahan aata hai
    } catch (error) {
        // console: terminal / browser console me likhte hain
        console.log(
            // argument: "SEO service unavailable, using defau...
            "SEO service unavailable, using defaults",
        // call ka end: console.log(...) ke arguments yahan khatam
        );
    // catch block ka end
    }

    // local naam ka variable banate hain: seoDefaults.find( (item) => item.path === clean...
    const local = seoDefaults.find(
        // argument: (item) => item.path === cleanPath
        (item) =>
            // item (upar ke call / list ka hissa)
            item.path === cleanPath,
    // call ka end: seoDefaults.find(...) ke arguments yahan khatam
    );

    // if: agar local to neeche ka kaam hota hai
    if (local) {
        // return: { metaTitle: local.metaTitle, metaDescription: ... wapas bhejte hain
        return {
            // metaTitle = local.metaTitle
            metaTitle: local.metaTitle,
            // metaDescription = local.metaDescription
            metaDescription:
                // local (upar ke call / list ka hissa)
                local.metaDescription,
        // object ka end
        };
    // if block ka end
    }

    // return: fallback wapas bhejte hain
    return fallback;
// function ka end (yahan function band hota hai)
}
