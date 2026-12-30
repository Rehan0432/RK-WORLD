// ============================================================
// File: backend/routes/tools.js
//
// Kaam: Travel ke chhote tools ki API: weather (mausam), currency (paise badalna)
//       aur places (aas-paas ki jagah: restaurant, hospital, tourist spot etc.).
//       Places ke liye pehle SerpApi (Google Maps) try hota hai, na chale to
//       OpenStreetMap (Overpass / Nominatim) se data aata hai.
//
// Kahan call hoti hai: backend/server.js me
//       app.use("/api/tools", require("./routes/tools"));
//
// Export: module.exports = router (Express Router).
//       Ye export hota hai, aur server.js me require karke "/api/tools" par lagaya jata hai.
// ============================================================

// express: server framework, Router banane ke liye. (npm package)
const express = require("express");

// ../services/serpApi.js se aa raha hai: serp (SerpApi ko call karta hai) aur isConfigured (key set hai ya nahi check karta hai).
const { serp, isConfigured } = require("../services/serpApi");

// Naya Express router banaya, saare routes isi par lagenge.
const router = express.Router();

// GET /api/tools/weather?city=Jaipur : shehar ka mausam batata hai (Open-Meteo se).
router.get("/weather", async (req, res) => {
    // try: yaha error aa sakta hai (internet / API fail) isliye try me rakha.
    try {
        // Query se city li, string banayi aur extra space hataya.
        const city = String(req.query.city || "").trim();

        // Agar city khaali hai to.
        if (!city) {
            // 400 status ke saath json me message bhejo.
            res.status(400).json({ message: "Enter a city." });

            // Yahin function band, aage ka code na chale.
            return;
        // if block ka end
        }

        // async/await: city ka naam dekar uski latitude-longitude (geocoding) maangi.
        const geo = await fetch(
            // value: "https://geocoding-api.open-meteo.com...
            "https://geocoding-api.open-meteo.com/v1/search?name=" +
                // encodeURIComponent (upar ke call / list ka hissa)
                encodeURIComponent(city) +
                // value: "&count=1&language=en&format=json"
                "&count=1&language=en&format=json",
        // call ka end: fetch(...) ke arguments yahan khatam
        );

        // Geocoding ka jawab json me badla.
        const gd = await geo.json();

        // Pehla milne wala place liya (na mile to undefined).
        const place = gd.results?.[0];

        // Agar koi place nahi mila to.
        if (!place) {
            // 404 status ke saath json me message bhejo.
            res.status(404).json({ message: "Location not found." });

            // Yahin function band.
            return;
        // if block ka end
        }

        // async/await: us place ka current aur 5 din ka forecast maanga.
        const response = await fetch(
            // value: "https://api.open-meteo.com/v1/foreca...
            "https://api.open-meteo.com/v1/forecast?latitude=" +
                // place (upar ke call / list ka hissa)
                place.latitude +
                // value: "&longitude="
                "&longitude=" +
                // place (upar ke call / list ka hissa)
                place.longitude +
                // value: "&current=temperature_2m,relative_hum...
                "&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=auto&forecast_days=5",
        // call ka end: fetch(...) ke arguments yahan khatam
        );

        // Forecast ka jawab json me badla.
        const data = await response.json();

        // json: mausam ka data browser ko bheja.
        res.json({
            // Place ka naam aur country.
            place: place.name + ", " + (place.country || ""),

            // Abhi ka mausam.
            current: data.current,

            // Aane wale din ka mausam.
            daily: data.daily,

            // Data kahan se aaya.
            source: "Open-Meteo",

            // Chetavani ki line.
            disclaimer:
                // value: "Forecast guidance only; check local ...
                "Forecast guidance only; check local authorities for severe weather.",
        // object ka end
        });
    // try block ka end
    }

    // catch: error aaya to yaha pakda jayega.
    catch (error) {
        // 502 status ke saath json me error message bheja.
        res.status(502).json({
            // message = "Weather service is temporarily unava...
            message: "Weather service is temporarily unavailable.",
        // object ka end
        });
    // catch block ka end
    }
// function ka end (yahan function band hota hai)
});

// GET /api/tools/currency?from=INR&to=USD&amount=100 : ek currency ko dusri me badalta hai (Frankfurter se).
router.get("/currency", async (req, res) => {
    // try: yaha error aa sakta hai (internet / API fail) isliye try me rakha.
    try {
        // From currency li (default INR) aur capital letters me ki.
        const from = String(req.query.from || "INR").toUpperCase();

        // To currency li (default USD) aur capital letters me ki.
        const to = String(req.query.to || "USD").toUpperCase();

        // Amount liya (default 1), minus value 0 ban jayegi.
        const amount = Math.max(0, Number(req.query.amount) || 1);

        // Agar code 3 letter ka nahi hai ya capital letters me nahi hai to.
        if (from.length !== 3 || to.length !== 3 || from.toUpperCase() !== from || to.toUpperCase() !== to) {
            // 400 status ke saath json me message bhejo.
            res.status(400).json({
                // message = "Use three-letter currency codes."
                message: "Use three-letter currency codes.",
            // object ka end
            });

            // Yahin function band.
            return;
        // if block ka end
        }

        // async/await: dono currency ka latest rate maanga.
        const response = await fetch(
            // value: "https://api.frankfurter.app/latest?f...
            "https://api.frankfurter.app/latest?from=" + from + "&to=" + to,
        // call ka end: fetch(...) ke arguments yahan khatam
        );

        // Rate ka jawab json me badla.
        const data = await response.json();

        // Agar jawab sahi nahi aaya ya rate nahi mila to.
        if (!response.ok || !data.rates?.[to]) {
            // 400 status ke saath json me message bhejo.
            res.status(400).json({ message: "Currency pair is unavailable." });

            // Yahin function band.
            return;
        // if block ka end
        }

        // json: converted amount browser ko bheja.
        res.json({
            // Kis currency se.
            from,

            // Kis currency me.
            to,

            // Kitna amount.
            amount,

            // 1 unit ka rate.
            rate: data.rates[to],

            // Amount ko rate se guna karke converted value.
            converted: amount * data.rates[to],

            // Rate ki date.
            date: data.date,

            // Data kahan se aaya.
            source: "Frankfurter reference rates",

            // Chetavani ki line.
            disclaimer:
                // value: "Indicative reference rate; bank/card...
                "Indicative reference rate; bank/card fees and cash rates may differ.",
        // object ka end
        });
    // try block ka end
    }

    // catch: error aaya to yaha pakda jayega.
    catch (error) {
        // 502 status ke saath json me error message bheja.
        res.status(502).json({
            // message = "Currency service is temporarily unav...
            message: "Currency service is temporarily unavailable.",
        // object ka end
        });
    // catch block ka end
    }
// function ka end (yahan function band hota hai)
});

// Category -> Google Maps search text aur OpenStreetMap tags
const placeTypes = {
    // ----- Nearby / Explore -----
    // Tourist attractions
    tourism: {
        // label = "tourist attractions"
        label: "tourist attractions",
        // tags: list (array) shuru
        tags: ['"tourism"~"attraction|museum|viewpoint|zoo|theme_park"']
    // object ka end
    },

    // Historic jagah aur monuments
    historic: {
        // label = "historic sites and monuments"
        label: "historic sites and monuments",
        // tags: list (array) shuru
        tags: ['"historic"~"monument|castle|fort|memorial|ruins|archaeological_site"', '"tourism"="attraction"']
    // object ka end
    },

    // Museums
    museum: {
        // label = "museums"
        label: "museums",
        // tags: list (array) shuru
        tags: ['"tourism"="museum"']
    // object ka end
    },

    // Parks aur gardens
    park: {
        // label = "parks and gardens"
        label: "parks and gardens",
        // tags: list (array) shuru
        tags: ['"leisure"~"park|garden"']
    // object ka end
    },

    // Mandir aur puja ki jagah
    temple: {
        // label = "temples and places of worship"
        label: "temples and places of worship",
        // tags: list (array) shuru
        tags: ['"amenity"="place_of_worship"']
    // object ka end
    },

    // Shopping malls aur markets
    shopping: {
        // label = "shopping malls and markets"
        label: "shopping malls and markets",
        // tags: list (array) shuru
        tags: ['"shop"~"mall|department_store"', '"amenity"="marketplace"']
    // object ka end
    },

    // Hospitals
    hospital: {
        // label = "hospitals"
        label: "hospitals",
        // tags: list (array) shuru
        tags: ['"amenity"~"hospital|clinic"']
    // object ka end
    },

    // Pharmacies
    pharmacy: {
        // label = "pharmacies"
        label: "pharmacies",
        // tags: list (array) shuru
        tags: ['"amenity"="pharmacy"']
    // object ka end
    },

    // ATM aur bank
    atm: {
        // label = "ATMs"
        label: "ATMs",
        // tags: list (array) shuru
        tags: ['"amenity"~"atm|bank"']
    // object ka end
    },

    // Petrol pumps
    petrol: {
        // label = "petrol pumps"
        label: "petrol pumps",
        // tags: list (array) shuru
        tags: ['"amenity"="fuel"']
    // object ka end
    },

    // Police stations
    police: {
        // label = "police stations"
        label: "police stations",
        // tags: list (array) shuru
        tags: ['"amenity"="police"']
    // object ka end
    },

    // ----- Food -----
    // Restaurants
    restaurant: {
        // label = "restaurants"
        label: "restaurants",
        // tags: list (array) shuru
        tags: ['"amenity"="restaurant"']
    // object ka end
    },

    // Pure vegetarian restaurants
    veg: {
        // label = "pure vegetarian restaurants"
        label: "pure vegetarian restaurants",
        // tags: list (array) shuru
        tags: ['"amenity"="restaurant"]["diet:vegetarian"~"yes|only"']
    // object ka end
    },

    // Cafes
    cafe: {
        // label = "cafes"
        label: "cafes",
        // tags: list (array) shuru
        tags: ['"amenity"="cafe"']
    // object ka end
    },

    // Street food aur fast food
    fastfood: {
        // label = "street food and fast food"
        label: "street food and fast food",
        // tags: list (array) shuru
        tags: ['"amenity"~"fast_food|food_court"']
    // object ka end
    },

    // Bakeries
    bakery: {
        // label = "bakeries"
        label: "bakeries",
        // tags: list (array) shuru
        tags: ['"shop"~"bakery|pastry"']
    // object ka end
    },

    // Mithai ki dukaane
    sweets: {
        // label = "sweet shops"
        label: "sweet shops",
        // tags: list (array) shuru
        tags: ['"shop"~"confectionery|pastry"']
    // object ka end
    },

    // ----- Activities -----
    // Theme parks, zoo, aquarium
    themepark: {
        // label = "theme parks, zoos and aquariums"
        label: "theme parks, zoos and aquariums",
        // tags: list (array) shuru
        tags: ['"tourism"~"theme_park|zoo|aquarium"']
    // object ka end
    },

    // Adventure activities
    adventure: {
        // label = "adventure activities"
        label: "adventure activities",
        // tags: list (array) shuru
        tags: ['"leisure"~"water_park|sports_centre"', '"sport"~"climbing|paragliding|diving|surfing"']
    // object ka end
    },

    // Sightseeing tours
    tours: {
        // label = "sightseeing tours"
        label: "sightseeing tours",
        // tags: list (array) shuru
        tags: ['"tourism"~"information|attraction"']
    // object ka end
    },
// object ka end
};

// OpenStreetMap servers ko bheje jane wale headers (unko pata chale ye kaun hai).
const osmHeaders = {
    // App ka naam aur support email.
    "User-Agent": "RKWorld-Travel-App/1.0 (" + (process.env.SUPPORT_EMAIL || "support@rkworld.example") + ")",

    // Hume json jawab chahiye.
    "Accept": "application/json",
// object ka end
};

// Kahan call hota hai: distanceKm: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// Do jagah ke beech doori (km)
function distanceKm(lat1, lon1, lat2, lon2) {
    // Degree ko radian me badalne wala chhota function.
    const toRad = (value) => (value * Math.PI) / 180;

    // Latitude ka antar radian me.
    const dLat = toRad(lat2 - lat1);

    // Longitude ka antar radian me.
    const dLon = toRad(lon2 - lon1);

    // Haversine formula ka beech ka hissa.
    const x =
        // Math (upar ke call / list ka hissa)
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        // Math (upar ke call / list ka hissa)
        Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);

    // Earth ke radius (6371 km) se guna karke doori km me wapas di.
    return 6371 * 2 * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x));
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: addDistance: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// Results me doori jodta hai aur paas wala pehle rakhta hai
function addDistance(list, center) {
    // Agar center (user ki location) nahi hai to.
    if (!center) {
        // List jaisi thi waisi hi wapas.
        return list;
    // if block ka end
    }

    // Har item me doori jodi.
    const withDistance = list.map((item) => {
        // Item ki latitude number me.
        const lat = Number(item.lat);

        // Item ki longitude number me.
        const lon = Number(item.lon);

        // Agar dono sahi number hain to.
        if (Number.isFinite(lat) && Number.isFinite(lon)) {
            // Item ke saath distanceKm (1 decimal tak) jodkar wapas.
            return {
                // spread (...): purane data ko yahan phailate hain
                ...item,
                // distanceKm = Math.round(distanceKm(center.lat, cen...
                distanceKm: Math.round(distanceKm(center.lat, center.lon, lat, lon) * 10) / 10
            // object ka end
            };
        // if block ka end
        }

        // Nahi to item jaisa tha waisa hi wapas.
        return item;
    // function ka end (yahan function band hota hai)
    });

    // Paas wala pehle: doori ke hisaab se sort (doori na ho to 999 maana).
    return withDistance.sort((a, b) => (a.distanceKm ?? 999) - (b.distanceKm ?? 999));
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: getJson: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// URL se JSON laata hai. Server ne error page bheja to saaf error deta hai
async function getJson(url, options) {
    // Request rokne ke liye controller banaya.
    const controller = new AbortController();

    // 15 second baad request cancel ho jayegi.
    const timer = setTimeout(() => controller.abort(), 15000);

    // try: yaha error aa sakta hai (network / galat jawab) isliye try me rakha.
    try {
        // async/await: URL ko call kiya, controller ka signal saath me.
        const response = await fetch(url, { ...options, signal: controller.signal });

        // Jawab ko text ke roop me padha.
        const body = await response.text();

        // Agar server ne error status diya to.
        if (!response.ok) {
            // Error banakar throw kiya.
            throw new Error("Map server answered " + response.status);
        // if block ka end
        }

        // Andar wala try: text ko json me badalne ki koshish.
        try {
            // Text ko JSON object banakar wapas.
            return JSON.parse(body);
        // try block ka end
        }

        // Andar wala catch: json galat ho to.
        catch (parseError) {
            // Saaf error throw kiya.
            throw new Error("Map server sent an invalid answer");
        // catch block ka end
        }
    // try block ka end
    }

    // finally: error aaye ya na aaye, timer band karna hai.
    finally {
        // Timer saaf kiya.
        clearTimeout(timer);
    // finally block ka end
    }
// function ka end (yahan function band hota hai)
}

// Overpass ke kai free servers hain. Ek band ho to agla try hota hai.
const overpassServers = [
    // Pehla server.
    "https://overpass-api.de/api/interpreter",

    // Dusra server.
    "https://overpass.kumi.systems/api/interpreter",

    // Teesra server.
    "https://overpass.private.coffee/api/interpreter",

    // Chautha server.
    "https://overpass.openstreetmap.fr/api/interpreter",

    // Paanchwa server.
    "https://maps.mail.ru/osm/tools/overpass/api/interpreter",
// list (array) ka end
];

// Kahan call hota hai: overpassSearch: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// Overpass server par query bhejta hai; fail ho to agle server (index + 1) par jata hai.
async function overpassSearch(query, index) {
    // Agar saare servers try ho chuke to.
    if (index >= overpassServers.length) {
        // Error throw kiya.
        throw new Error("All map servers are busy");
    // if block ka end
    }

    // try: yaha error aa sakta hai (server band) isliye try me rakha.
    try {
        // async/await: is index wale server par POST request bheji.
        return await getJson(overpassServers[index], {
            // POST method.
            method: "POST",

            // Headers aur form wala content type.
            headers: { ...osmHeaders, "Content-Type": "application/x-www-form-urlencoded" },

            // Query ko encode karke body me bheja.
            body: "data=" + encodeURIComponent(query),
        // object ka end
        });
    // try block ka end
    }

    // catch: ye server fail hua to.
    catch (error) {
        // Console me batao kaun sa server fail hua.
        console.log("Overpass server " + (index + 1) + " failed: " + error.message);

        // Agla server try karo.
        return overpassSearch(query, index + 1);
    // catch block ka end
    }
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: placesFromSerp: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// Google Maps (SerpApi): city ya GPS location dono chalte hain
async function placesFromSerp(city, type, center) {
    // async/await: SerpApi ke google_maps engine se jagah maangi (6 ghante cache).
    const data = await serp("google_maps", {
        // Search type.
        type: "search",

        // Center ho to sirf label, nahi to "label in city".
        q: center ? type.label : type.label + " in " + city,

        // Center ho to us location par zoom 14 ke saath search.
        ll: center ? "@" + center.lat + "," + center.lon + ",14z" : "",

        // Language English.
        hl: "en",

        // Country India.
        gl: "in",
    // object ka end
    }, 6 * 3600);

    // Local results ki list (na mile to khaali list).
    let list = data.local_results || [];

    // Agar list khaali hai lekin ek place_results mila hai to.
    if (list.length === 0 && data.place_results) {
        // Us ek place ki list bana li.
        list = [data.place_results];
    // if block ka end
    }

    // Pehle 15 results lekar apne format me badle.
    return list.slice(0, 15).map((item) => {
        // GPS coordinates (na ho to khaali object).
        const gps = item.gps_coordinates || {};

        // Apne format ka object wapas.
        return {
            // Jagah ka naam.
            name: item.title,

            // Pata.
            address: item.address || "",

            // Latitude.
            lat: gps.latitude,

            // Longitude.
            lon: gps.longitude,

            // Jagah ka type.
            type: item.type || "",

            // Rating.
            rating: item.rating,

            // Reviews ki ginti.
            reviews: item.reviews,

            // Chhoti photo.
            thumbnail: item.thumbnail,

            // Khulne ka time: hours string ho to wahi, nahi to open_state.
            open: typeof item.hours === "string" ? item.hours : item.open_state || "",
        // object ka end
        };
    // function ka end (yahan function band hota hai)
    });
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: placesFromNominatim: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// Aakhri rasta: Nominatim se seedha "restaurants in Jaipur" jaisa search
async function placesFromNominatim(city, type, center) {
    // Nominatim search ka basic URL.
    let url = "https://nominatim.openstreetmap.org/search?format=jsonv2&limit=15&q=";

    // Agar user ki location (center) hai to.
    if (center) {
        // Center ke aas-paas ka chhota box (viewbox) banaya.
        const box = [center.lon - 0.08, center.lat + 0.08, center.lon + 0.08, center.lat - 0.08].join(",");

        // URL me label, viewbox aur bounded joda.
        url += encodeURIComponent(type.label) + "&viewbox=" + box + "&bounded=1";
    // if block ka end
    }

    // Nahi to (city se search).
    else {
        // URL me "label in city" joda.
        url += encodeURIComponent(type.label + " in " + city);
    // if block ka end
    }

    // async/await: URL se list maangi.
    const list = await getJson(url, { headers: osmHeaders });

    // Agar jawab list nahi hai to.
    if (!Array.isArray(list)) {
        // Khaali list wapas.
        return [];
    // if block ka end
    }

    // Har item ko apne format me badla.
    return list.map((item) => {
        // Apne format ka object wapas.
        return {
            // Naam: item ka naam, nahi to display_name ka pehla hissa.
            name: item.name || String(item.display_name || "").split(",")[0],

            // Pata.
            address: item.display_name || city,

            // Latitude.
            lat: item.lat,

            // Longitude.
            lon: item.lon,

            // Type.
            type: item.type || "",
        // object ka end
        };
    // function ka end (yahan function band hota hai)
    });
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: placesFromOsm: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// OpenStreetMap (Overpass) se jagah dhoondhta hai; fail ho to Nominatim par jata hai.
async function placesFromOsm(city, type, center) {
    // Search ka point: pehle center maana.
    let point = center;

    // Agar center nahi hai to.
    if (!point) {
        // async/await: city ka naam dekar uski location maangi.
        const geo = await getJson(
            // value: "https://nominatim.openstreetmap.org/...
            "https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&q=" + encodeURIComponent(city),
            // argument: { headers: osmHeaders }
            { headers: osmHeaders },
        // call ka end: getJson(...) ke arguments yahan khatam
        );

        // Agar kuch nahi mila to.
        if (!Array.isArray(geo) || geo.length === 0) {
            // Khaali list wapas.
            return [];
        // if block ka end
        }

        // Pehle result ki lat-lon ko point banaya.
        point = { lat: Number(geo[0].lat), lon: Number(geo[0].lon) };
    // if block ka end
    }

    // Radius ke hisaab se Overpass query banane wala function.
    function makeQuery(radius) {
        // Har tag ke liye query ka ek hissa.
        const parts = type.tags.map((tag) => {
            // Is tag ki query line.
            return "nwr[" + tag + "][name](around:" + radius + "," + point.lat + "," + point.lon + ");";
        // function ka end (yahan function band hota hai)
        });

        // Saare hisse jodkar poori query.
        return "[out:json][timeout:20];(" + parts.join("") + ");out center 40;";
    // function ka end (yahan function band hota hai)
    }

    // Overpass ke elements ki list, shuru me khaali.
    let elements = [];

    // try: yaha error aa sakta hai (saare servers busy) isliye try me rakha.
    try {
        // async/await: 5 km radius me search.
        const data = await overpassSearch(makeQuery(5000), 0);

        // Elements list li (list na ho to khaali).
        elements = Array.isArray(data.elements) ? data.elements : [];

        // 5 km me kuch na mile to 20 km tak dhoondho
        if (elements.length === 0) {
            // async/await: 20 km radius me search.
            const wider = await overpassSearch(makeQuery(20000), 0);

            // Elements list li (list na ho to khaali).
            elements = Array.isArray(wider.elements) ? wider.elements : [];
        // if block ka end
        }
    // try block ka end
    }

    // catch: Overpass fail hua to.
    catch (error) {
        // Console me error likha.
        console.log("Overpass failed, trying Nominatim search: " + error.message);

        // Nominatim se search karke wapas.
        return placesFromNominatim(city, type, center);
    // catch block ka end
    }

    // Agar abhi bhi kuch nahi mila to.
    if (elements.length === 0) {
        // Nominatim se search karke wapas.
        return placesFromNominatim(city, type, center);
    // if block ka end
    }

    // Pehle 30 elements ko apne format me badla.
    const list = elements.slice(0, 30).map((item) => {
        // Item ke tags (na ho to khaali object).
        const tags = item.tags || {};

        // Item ka center (na ho to khaali object).
        const middle = item.center || {};

        // Pata: street aur city jodkar (jo khaali ho wo hata do).
        const address = [tags["addr:street"], tags["addr:city"]].filter(Boolean).join(", ");

        // Apne format ka object wapas.
        return {
            // Naam.
            name: tags.name,

            // Pata, nahi to city, nahi to "Near you".
            address: address || city || "Near you",

            // Latitude.
            lat: item.lat || middle.lat,

            // Longitude.
            lon: item.lon || middle.lon,

            // Type: cuisine, tourism, amenity, historic ya shop me se jo mile.
            type: tags.cuisine || tags.tourism || tags.amenity || tags.historic || tags.shop || "",
        // object ka end
        };
    // function ka end (yahan function band hota hai)
    });

    // Doori jodkar paas wale pehle, sirf 20 wapas.
    return addDistance(list, point).slice(0, 20);
// function ka end (yahan function band hota hai)
}

// GET /api/tools/places?category=restaurant&city=Jaipur
// ya  /api/tools/places?category=restaurant&lat=26.9&lon=75.8  (user ki location)
router.get("/places", async (req, res) => {
    // try: yaha error aa sakta hai (map servers) isliye try me rakha.
    try {
        // Query se city li aur space hataya.
        const city = String(req.query.city || "").trim();

        // Category ke hisaab se type chuna (na mile to tourism).
        const type = placeTypes[String(req.query.category || "tourism")] || placeTypes.tourism;

        // Query se latitude number me.
        const lat = parseFloat(req.query.lat);

        // Query se longitude number me.
        const lon = parseFloat(req.query.lon);

        // Center shuru me khaali (null).
        let center = null;

        // Agar lat-lon sahi number hain aur range ke andar hain to.
        if (Number.isFinite(lat) && Number.isFinite(lon) && Math.abs(lat) <= 90 && Math.abs(lon) <= 180) {
            // Center bana liya.
            center = { lat: lat, lon: lon };
        // if block ka end
        }

        // Agar na city hai na location to.
        if (!city && !center) {
            // 400 status ke saath json me message bhejo.
            res.status(400).json({ message: "Enter a destination or allow your location." });

            // Yahin function band.
            return;
        // if block ka end
        }

        // Results ki list, shuru me khaali.
        let results = [];

        // Source ka naam, shuru me khaali.
        let source = "";

        // Agar SerpApi ki key set hai to.
        if (isConfigured()) {
            // Andar wala try: SerpApi fail ho sakti hai.
            try {
                // async/await: Google Maps se jagah li.
                results = await placesFromSerp(city, type, center);

                // Doori jodi.
                results = addDistance(results, center);

                // Source ka naam likha.
                source = "Google Maps (SerpApi)";
            // try block ka end
            }

            // Andar wala catch: SerpApi fail hui to sirf console me likha, aage OSM chalega.
            catch (error) {
                // Console me error likha.
                console.log("Places via SerpApi failed: " + error.message);
            // catch block ka end
            }
        // if block ka end
        }

        // Agar abhi tak koi result nahi to.
        if (results.length === 0) {
            // async/await: OpenStreetMap se jagah li.
            results = await placesFromOsm(city, type, center);

            // Source ka naam likha.
            source = "OpenStreetMap";
        // if block ka end
        }

        // json: results browser ko bheje.
        res.json({
            // Jagah ki list.
            results: results,

            // Data kahan se aaya.
            source: source,

            // User ki location se search hui ya nahi.
            nearYou: Boolean(center),

            // Chetavani ki line.
            disclaimer: "Search results may be incomplete. Confirm opening hours and access with the venue.",
        // object ka end
        });
    // try block ka end
    }

    // catch: error aaya to yaha pakda jayega.
    catch (error) {
        // Console me error likha.
        console.log("Places failed: " + error.message);

        // 502 status ke saath json me error message bheja.
        res.status(502).json({
            // message = "Places could not be loaded: " + erro...
            message: "Places could not be loaded: " + error.message + ". The backend terminal shows more details. Check that the backend computer has internet, then try again.",
        // object ka end
        });
    // catch block ka end
    }
// function ka end (yahan function band hota hai)
});

// Ye export hoti hai, ab ise backend/server.js me require kiya jata hai ("/api/tools" par lagta hai).
module.exports = router;
