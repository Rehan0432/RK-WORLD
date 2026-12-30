// ======================================================================
// File: backend/services/geo.js
// Kaam: Map ka kaam. Jagah ke naam se coordinates (geocode) aur do jagah ke
//       beech gaadi ka route (drivingRoute) nikalta hai. OpenStreetMap
//       (Nominatim) aur OSRM use hote hain, dono free hain.
// Kahan call hoti hai: backend/routes/route.js me
//       const { geocode, drivingRoute } = require("../services/geo");
// Kya export karti hai: module.exports = { getJson, geocode, drivingRoute, osmHeaders }
//       Abhi routes/route.js geocode aur drivingRoute use karti hai.
// ======================================================================

// Map ka kaam: jagah ka naam -> coordinates, aur do jagah ke beech route (OpenStreetMap / OSRM, free)

// Map server ko bheje jaane wale headers (unko batana padta hai ki app kaun si hai)
const osmHeaders = {
    // app ka naam aur support email
    "User-Agent": "RKWorld-Travel-App/1.0 (" + (process.env.SUPPORT_EMAIL || "support@rkworld.example") + ")",
    // humein JSON jawab chahiye
    "Accept": "application/json"
// object ka end
};

// Kahan call hota hai: getJson: sirf isi file ke andar call hota hai; export hota hai aur backend/routes/route.js, backend/services/fare.js me import / require hota hai
// URL se JSON laata hai. Server ne error page bheja to saaf error deta hai
async function getJson(url, options) {
    // request beech me rokne ke liye controller
    const controller = new AbortController();

    // 20 second baad request apne aap band ho jayegi
    const timer = setTimeout(() => controller.abort(), 20000);

    // try: network ya map server me error aa sakta hai isliye try me rakha
    try {
        // async/await: URL se data mangwata hai
        const response = await fetch(url, { ...options, signal: controller.signal });

        // jawab ko text me padhta hai
        const body = await response.text();

        // if: server ne success nahi bheja
        if (!response.ok) {
            // error phenkta hai status ke saath
            throw new Error("Map server answered " + response.status);
        // if block ka end
        }

        // try: text JSON na ho to error aayega isliye try me rakha
        try {
            // text ko JSON object me badal kar return karta hai
            return JSON.parse(body);
        // catch: try me error aaye to yahan aata hai
        } catch (parseError) {
            // catch: JSON galat ho to saaf error phenkta hai
            throw new Error("Map server sent an invalid answer");
        // catch block ka end
        }
    // finally: error aaye ya na aaye, ye hamesha chalta hai
    } finally {
        // finally: chahe sab sahi ho ya error, timer band kar deta hai
        clearTimeout(timer);
    // finally block ka end
    }
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: geocode: dusri files me call hota hai -> backend/routes/route.js, backend/services/fare.js; export hota hai aur backend/routes/route.js, backend/services/fare.js me import / require hota hai
// "Jaipur" -> { lat, lon, name }
async function geocode(text) {
    // Nominatim se jagah ka naam search karta hai (sirf 1 result)
    const list = await getJson(
        // value: "https://nominatim.openstreetmap.org/...
        "https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&q=" + encodeURIComponent(text),
        // argument: { headers: osmHeaders }
        { headers: osmHeaders }
    // call ka end: getJson(...) ke arguments yahan khatam
    );

    // if: list nahi hai ya khaali hai, matlab jagah nahi mili
    if (!Array.isArray(list) || list.length === 0) {
        // null return, kuch nahi mila
        return null;
    // if block ka end
    }

    // coordinates aur chhota naam wapas deta hai
    return {
        // latitude number me
        lat: Number(list[0].lat),
        // longitude number me
        lon: Number(list[0].lon),
        // lamba naam hai to pehle 2 hisse hi rakhta hai
        name: String(list[0].display_name || text).split(",").slice(0, 2).join(",").trim()
    // object ka end
    };
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: stepText: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// OSRM step ko simple English line me badalta hai
function stepText(step) {
    // maneuver nahi hai to khaali object
    const maneuver = step.maneuver || {};

    // road ka naam ho to " onto <naam>" banata hai
    const road = step.name ? " onto " + step.name : "";

    // left/right jaisi disha
    const side = maneuver.modifier ? maneuver.modifier : "";

    // if: safar shuru hua
    if (maneuver.type === "depart") {
        // start ki line
        return "Start" + (step.name ? " on " + step.name : "");
    // if block ka end
    }

    // if: manzil aa gayi
    if (maneuver.type === "arrive") {
        // pahunchne ki line
        return "You have arrived at your destination";
    // if block ka end
    }

    // if: mod hai
    if (maneuver.type === "turn") {
        // turn ki line
        return "Turn " + side + road;
    // if block ka end
    }

    // if: chakkar (roundabout) hai
    if (maneuver.type === "roundabout" || maneuver.type === "rotary") {
        // roundabout ki line
        return "Take the roundabout" + (step.name ? " towards " + step.name : "");
    // if block ka end
    }

    // if: road me merge hona hai
    if (maneuver.type === "merge") {
        // merge ki line
        return "Merge " + side + road;
    // if block ka end
    }

    // if: road do hisso me bat rahi hai
    if (maneuver.type === "fork") {
        // fork ki line
        return "Keep " + side + " at the fork" + road;
    // if block ka end
    }

    // if: road ka end aa gaya
    if (maneuver.type === "end of road") {
        // end of road ki line
        return "At the end of the road turn " + side + road;
    // if block ka end
    }

    // baaki sab me seedha chalte raho
    return "Continue" + (step.name ? " on " + step.name : "");
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: drivingRoute: dusri files me call hota hai -> backend/routes/route.js, backend/services/fare.js; export hota hai aur backend/routes/route.js, backend/services/fare.js me import / require hota hai
// Gaadi ka route: distance, time, line ke points aur turn-by-turn steps
async function drivingRoute(from, to) {
    // OSRM ka URL banata hai (lon,lat ka order OSRM me aisa hi hota hai)
    const url =
        // value: "https://router.project-osrm.org/rout...
        "https://router.project-osrm.org/route/v1/driving/" +
        // from (upar ke call / list ka hissa)
        from.lon + "," + from.lat + ";" + to.lon + "," + to.lat +
        // value: "?overview=full&geometries=geojson&st...
        "?overview=full&geometries=geojson&steps=true";

    // async/await: OSRM se route ka data laata hai
    const data = await getJson(url, { headers: osmHeaders });

    // if: koi route nahi mila
    if (!data.routes || data.routes.length === 0) {
        // null return, route nahi hai
        return null;
    // if block ka end
    }

    // pehla (sabse accha) route
    const route = data.routes[0];

    // route ka pehla leg, nahi hai to khaali steps wala object
    const leg = route.legs && route.legs[0] ? route.legs[0] : { steps: [] };

    // route ki poori jankari wapas deta hai
    return {
        // meter ko km me badal kar 1 decimal tak rakhta hai
        distanceKm: Math.round((route.distance / 1000) * 10) / 10,
        // second ko minute me badalta hai
        durationMin: Math.round(route.duration / 60),
        // GeoJSON [lon, lat] ko map ke [lat, lon] me ulta karta hai
        points: route.geometry.coordinates.map((pair) => [pair[1], pair[0]]),
        // har step ko simple text aur location ke saath badalta hai
        steps: leg.steps.map((step) => {
            // ek step ka object
            return {
                // step ki English line
                text: stepText(step),
                // step ki doori meter me
                distanceM: Math.round(step.distance),
                // step ka latitude, location na ho to undefined
                lat: step.maneuver && step.maneuver.location ? step.maneuver.location[1] : undefined,
                // step ka longitude, location na ho to undefined
                lon: step.maneuver && step.maneuver.location ? step.maneuver.location[0] : undefined
            // object ka end
            };
        // function ka end (yahan function band hota hai)
        })
    // object ka end
    };
// function ka end (yahan function band hota hai)
}

// Ye export hoti hain, ab inhe routes/route.js me require kiya jata hai
// module.exports: getJson, geocode, drivingRoute aur osmHeaders bahar bhejta hai
module.exports = { getJson, geocode, drivingRoute, osmHeaders };
