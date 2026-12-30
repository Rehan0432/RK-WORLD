// File: frontend/lib/places.js
// Kaam: Helper functions (toDestination, fetchAdminPlaces, fetchAdminPlace): kai jagah kaam aate hain.
// Kahan call hoti hai: frontend/app/destinations/[slug]/page.js, frontend/app/destinations/page.js
// Export: named exports: toDestination, fetchAdminPlaces, fetchAdminPlace.

// API naam ka variable banate hain: process.env.NEXT_PUBLIC_API_URL || "http://loca...
const API =
    // process (upar ke call / list ka hissa)
    process.env.NEXT_PUBLIC_API_URL ||
    // value: "http://localhost:5000"
    "http://localhost:5000";

// Kahan call hota hai: toDestination: sirf isi file ke andar call hota hai; export hota hai aur frontend/app/destinations/[slug]/page.js, frontend/app/destinations/page.js me import / require hota hai
// Admin panel ke database se aaye place ko website ke destination card jaisa banata hai
export function toDestination(place) {
    // return: { slug: place.slug, name: place.name, country: ... wapas bhejte hain
    return {
        // slug = place.slug
        slug: place.slug,
        // name = place.name
        name: place.name,
        // country = place.country || ""
        country: place.country || "",
        // region = place.region || "Asia"
        region: place.region || "Asia",
        // categories = place.categories && place.categories....
        categories:
            // place (upar ke call / list ka hissa)
            place.categories &&
            // place (upar ke call / list ka hissa)
            place.categories.length > 0
                // ternary: shart sach ho to ye value / UI
                ? place.categories
                // ternary: shart galat ho to ye value / UI
                : ["City"],
        // bestTime = place.bestTime || "Year round"
        bestTime:
            // place (upar ke call / list ka hissa)
            place.bestTime ||
            // value: "Year round"
            "Year round",
        // blurb = place.tagline || ( place.description ...
        blurb:
            // place (upar ke call / list ka hissa)
            place.tagline ||
            // (
            (
                // place (upar ke call / list ka hissa)
                place.description || ""
            // call ka end: .slice(...) ke arguments yahan khatam
            ).slice(0, 120),
        // description = place.description || ""
        description:
            // place (upar ke call / list ka hissa)
            place.description || "",
        // img = place.image || ""
        img: place.image || "",
        // lat = place.lat
        lat: place.lat,
        // lon = place.lon
        lon: place.lon,
        // tone: list (array) shuru
        tone: ["#2a2f3a", "#a98248"],
        // fromAdmin = true
        fromAdmin: true,
    // object ka end
    };
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: fetchAdminPlaces: dusri files me call hota hai -> frontend/app/destinations/page.js; export hota hai aur frontend/app/destinations/[slug]/page.js, frontend/app/destinations/page.js me import / require hota hai
// export: ye dusri files me import ho sakta hai
export async function fetchAdminPlaces() {
    // try: yahan error aa sakta hai, isliye try me chalate hain
    try {
        // fetch: server (API) ko request bhejte hain (async/await: jawab aane tak ruk kar response me rakhte hain)
        const response = await fetch(
            // API (upar ke call / list ka hissa)
            API + "/api/public/places",
        // call ka end: fetch(...) ke arguments yahan khatam
        );
        // json: data ko JSON ki tarah bhejte / padhte hain (async/await: jawab aane tak ruk kar data me rakhte hain)
        const data =
            // await response.json() ki value yahan se aati hai
            await response.json();
        // return: (data.places || []).map( toDestination, ) wapas bhejte hain
        return (data.places || []).map(
            // argument: toDestination
            toDestination,
        // call ka end: .map(...) ke arguments yahan khatam
        );
    // catch: try me error aaye to yahan aata hai
    } catch (error) {
        // return: [] wapas bhejte hain
        return [];
    // catch block ka end
    }
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: fetchAdminPlace: dusri files me call hota hai -> frontend/app/destinations/[slug]/page.js; export hota hai aur frontend/app/destinations/[slug]/page.js, frontend/app/destinations/page.js me import / require hota hai
// export: ye dusri files me import ho sakta hai
export async function fetchAdminPlace(
    // parameter: slug
    slug,
// function ka end
) {
    // try: yahan error aa sakta hai, isliye try me chalate hain
    try {
        // fetch: server (API) ko request bhejte hain (async/await: jawab aane tak ruk kar response me rakhte hain)
        const response = await fetch(
            // API (upar ke call / list ka hissa)
            API +
                // value: "/api/public/places/"
                "/api/public/places/" +
                // encodeURIComponent (upar ke call / list ka hissa)
                encodeURIComponent(
                    // argument: slug
                    slug,
                // call ka end: encodeURIComponent(...) ke arguments yahan khatam
                ),
        // call ka end: fetch(...) ke arguments yahan khatam
        );

        // if: agar !response.ok to neeche ka kaam hota hai
        if (!response.ok) {
            // return: null wapas bhejte hain
            return null;
        // if block ka end
        }

        // json: data ko JSON ki tarah bhejte / padhte hain (async/await: jawab aane tak ruk kar data me rakhte hain)
        const data =
            // await response.json() ki value yahan se aati hai
            await response.json();
        // return: data.place ? toDestination(data.place) : null wapas bhejte hain
        return data.place
            // ternary: shart sach ho to ye value / UI
            ? toDestination(data.place)
            // ternary: shart galat ho to ye value / UI
            : null;
    // catch: try me error aaye to yahan aata hai
    } catch (error) {
        // return: null wapas bhejte hain
        return null;
    // catch block ka end
    }
// function ka end (yahan function band hota hai)
}
