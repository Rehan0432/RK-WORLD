// File: admin-panel/lib/api.js
// Kaam: Admin panel se backend ko call karne ka ek hi helper (api) aur date ko sundar dikhane ka helper (formatDate).
// Kahan call hoti hai: admin-panel/components ki files (Overview.js, Messages.js, SeoManager.js, Activity.js, Login.js wagairah) isse import karti hain.
// Kya export karti hai: API (backend ka base URL), api (fetch wrapper) aur formatDate (date format). Teeno components me import hokar use hote hain.

// API: backend ka base URL, env me na ho to localhost:5000 use hota hai. Ye export hota hai aur components me import hota hai
export const API =
    // process (upar ke call / list ka hissa)
    process.env.NEXT_PUBLIC_API_URL ||
    // value: "http://localhost:5000"
    "http://localhost:5000";

// Kahan call hota hai: api: dusri files me call hota hai -> admin-panel/app/page.js, admin-panel/components/Activity.js, admin-panel/components/Bookings.js, admin-panel/components/Content.js aur 7 files; export hota hai aur admin-panel/app/page.js, admin-panel/components/Activity.js, admin-panel/components/Bookings.js ... me import / require hota hai
// Backend ko call karne ka ek hi function
// async/await: backend ka jawab aane tak ruk kar kaam karta hai
export async function api(
    // parameter: path
    path,
    // parameter: method
    method,
    // parameter: body
    body,
// function ka end
) {
    // try: yaha network error aa sakta hai isliye try me rakha
    try {
        // options: fetch ko dene wali settings (method, cookies, headers)
        const options = {
            // method nahi diya to GET use hoga
            method: method || "GET",
            // cookies: login cookie har request ke saath bhejne ke liye
            credentials: "include",
            // headers: batata hai ki body JSON hai
            headers: {
                // Content-Type = "application/json"
                "Content-Type":
                    // value: "application/json"
                    "application/json",
            // object ka end
            },
        // object ka end
        };

        // agar body mili hai to use JSON text bana kar options me daalo
        if (body) {
            // req.body: backend ko jaane wala data JSON string ban kar jata hai
            options.body =
                // JSON (upar ke call / list ka hissa)
                JSON.stringify(body);
        // if block ka end
        }

        // fetch: backend ko request bhejta hai aur jawab ka intezar karta hai
        const response = await fetch(
            // API (upar ke call / list ka hissa)
            API + path,
            // argument: options
            options,
        // call ka end: fetch(...) ke arguments yahan khatam
        );
        // json: jawab ko JSON data me badalta hai
        const data =
            // await response.json() ki value yahan se aati hai
            await response.json();

        // ok (success ya nahi) aur data waapas bhejo
        return {
            // ok = response.ok
            ok: response.ok,
            // data = data
            data: data,
        // object ka end
        };
    // catch: try me error aaye to yahan aata hai
    } catch (error) {
        // catch: server band ho ya error aaye to ye chalta hai
        // error ka friendly message waapas bhejo
        return {
            // ok = false
            ok: false,
            // data: andar ka object shuru
            data: {
                // message = "Server not reachable. Is the backend...
                message:
                    // value: "Server not reachable. Is the backend...
                    "Server not reachable. Is the backend running on port 5000?",
            // object ka end
            },
        // object ka end
        };
    // catch block ka end
    }
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: formatDate: dusri files me call hota hai -> admin-panel/components/Activity.js, admin-panel/components/Bookings.js, admin-panel/components/Messages.js, admin-panel/components/Overview.js aur 1 files; export hota hai aur admin-panel/app/page.js, admin-panel/components/Activity.js, admin-panel/components/Bookings.js ... me import / require hota hai
// formatDate: date ko "21 Dec 2026, 10:30 AM" jaise text me badalta hai. Ye export hota hai aur components me use hota hai
export function formatDate(value) {
    // agar date nahi hai to "-" dikhao
    if (!value) {
        // khaali date ke liye "-" return
        return "-";
    // if block ka end
    }

    // Date bana kar Indian format (en-IN) me text banao
    return new Date(
        // argument: value
        value,
    // new object banane ke arguments ka end
    ).toLocaleString("en-IN", {
        // din: 2 digit
        day: "2-digit",
        // mahina: chhota naam
        month: "short",
        // saal: poora number
        year: "numeric",
        // ghanta: 2 digit
        hour: "2-digit",
        // minute: 2 digit
        minute: "2-digit",
    // object ka end
    });
// function ka end (yahan function band hota hai)
}
