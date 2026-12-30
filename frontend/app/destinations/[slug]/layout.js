// File: frontend/app/destinations/[slug]/layout.js
// Kaam: Next.js layout: /destinations/[slug] ke pages ko wrap karta hai aur meta title / meta description set karta hai.
// Kahan call hoti hai: Next.js App Router isse khud load karta hai.
// Export: export default Layout; named exports: generateMetadata.

// API naam ka variable banate hain: process.env.NEXT_PUBLIC_API_URL || "http://loca...
const API =
    // process (upar ke call / list ka hissa)
    process.env.NEXT_PUBLIC_API_URL ||
    // value: "http://localhost:5000"
    "http://localhost:5000";

// Kahan call hota hai: generateMetadata: sirf isi file ke andar call hota hai; export hota hai
// Admin ne jo meta title / description diya hai wahi page par lagta hai
export async function generateMetadata(
    // parameter: props
    props,
// function ka end
) {
    // async/await: jawab aane tak ruk kar params me rakhte hain
    const params = await props.params;
    // name naam ka variable banate hain: String( params.slug, ).replaceAll("-", " ")
    const name = String(
        // params (upar ke call / list ka hissa)
        params.slug,
    // call ka end: String(...) ke arguments yahan khatam
    ).replaceAll("-", " ");
    // fallback naam ka object (key: value ka data) banate hain
    const fallback = {
        // title: andar ka object shuru
        title: {
            // absolute = name + " travel guide | RK World"
            absolute:
                // name (upar ke call / list ka hissa)
                name +
                // value: " travel guide | RK World"
                " travel guide | RK World",
        // object ka end
        },
        // description = "Plan your trip to " + name + " with ...
        description:
            // value: "Plan your trip to "
            "Plan your trip to " +
            // name (upar ke call / list ka hissa)
            name +
            // value: " with maps, distance, fares and plac...
            " with maps, distance, fares and places to visit.",
    // object ka end
    };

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
                    // params (upar ke call / list ka hissa)
                    params.slug,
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

        // if: agar !response.ok to neeche ka kaam hota hai
        if (!response.ok) {
            // return: fallback wapas bhejte hain
            return fallback;
        // if block ka end
        }

        // json: data ko JSON ki tarah bhejte / padhte hain (async/await: jawab aane tak ruk kar data me rakhte hain)
        const data =
            // await response.json() ki value yahan se aati hai
            await response.json();
        // place naam ka variable banate hain: data.place
        const place = data.place;

        // return: { title: { absolute: place.metaTitle || place.n... wapas bhejte hain
        return {
            // title: andar ka object shuru
            title: {
                // absolute = place.metaTitle || place.name + " tra...
                absolute:
                    // place (upar ke call / list ka hissa)
                    place.metaTitle ||
                    // place (upar ke call / list ka hissa)
                    place.name +
                        // value: " travel guide | RK World"
                        " travel guide | RK World",
            // object ka end
            },
            // description = place.metaDescription || place.taglin...
            description:
                // place (upar ke call / list ka hissa)
                place.metaDescription ||
                // place (upar ke call / list ka hissa)
                place.tagline ||
                // fallback (upar ke call / list ka hissa)
                fallback.description,
        // object ka end
        };
    // catch: try me error aaye to yahan aata hai
    } catch (error) {
        // return: fallback wapas bhejte hain
        return fallback;
    // catch block ka end
    }
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: Layout: sirf isi file ke andar call hota hai; export hota hai
// export default: dusri files isse import kar sakti hain
export default function Layout({
    // children ko object se nikal kar variable banate hain
    children,
// object ka end
}) {
    // return: children wapas bhejte hain
    return children;
// function ka end (yahan function band hota hai)
}
