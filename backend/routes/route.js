// File: backend/routes/route.js
// Kaam: Do jagah ke beech ka driving route, doori, time aur approximate kiraya (cab, bus, train) batata hai.
// Kahan call hoti hai: server.js me app.use("/api/route", require("./routes/route")) se lagayi jati hai.
// Kya export karti hai: router (express Router) - ye server.js me /api/route par use hota hai.

// express package se express aata hai, router banane ke liye
const express = require("express");

// services/geo.js se geocode (jagah ka naam -> lat/lon) aur drivingRoute (route nikalna) aa rahe hain
const { geocode, drivingRoute } = require("../services/geo");

// services/rates.js se getRates (kiraye ki rates) aur priceFor (doori se price nikalna) aa rahe hain
const { getRates, priceFor } = require("../services/rates");

// router: is file ke saare routes yaha jodenge
const router = express.Router();

// Chhota cache, taaki same route par baar-baar free server ko tang na karein
const cache = new Map();

// Kahan call hota hai: readPoint: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// readPoint: lat aur lon ko number me badalta hai aur check karta hai ki sahi hain ya nahi
function readPoint(lat, lon) {
    // lat ko number banao
    const a = parseFloat(lat);
    // lon ko number banao
    const b = parseFloat(lon);

    // if: dono sahi number hain aur lat 90 tak, lon 180 tak hai
    if (
        // Number (upar ke call / list ka hissa)
        Number.isFinite(a) &&
        // Number (upar ke call / list ka hissa)
        Number.isFinite(b) &&
        // Math (upar ke call / list ka hissa)
        Math.abs(a) <= 90 &&
        // Math (upar ke call / list ka hissa)
        Math.abs(b) <= 180
    // if ka end
    ) {
        // point object wapas bhejo
        return { lat: a, lon: b };
    // if block ka end
    }

    // warna null bhejo
    return null;
// function ka end (yahan function band hota hai)
}

// GET /api/route?from=Jaipur&to=Delhi
// ya  /api/route?fromLat=..&fromLon=..&toLat=..&toLon=..
// async/await: route aur rates aane tak ruk kar kaam karta hai
router.get("/", async (req, res) => {
    // try: yaha error aa sakta hai isliye try me rakha
    try {
        // from point: query se lat/lon padho
        let from = readPoint(
            // req (upar ke call / list ka hissa)
            req.query.fromLat,
            // req (upar ke call / list ka hissa)
            req.query.fromLon,
        // call ka end: readPoint(...) ke arguments yahan khatam
        );
        // to point: query se lat/lon padho
        let to = readPoint(req.query.toLat, req.query.toLon);

        // if: agar from point nahi mila aur from ka naam diya hai
        if (!from && req.query.from) {
            // naam se jagah dhundho (max 120 characters)
            from = await geocode(
                // String (upar ke call / list ka hissa)
                String(req.query.from).slice(0, 120),
            // call ka end: geocode(...) ke arguments yahan khatam
            );
        // if block ka end
        }

        // if: agar to point nahi mila aur to ka naam diya hai
        if (!to && req.query.to) {
            // naam se jagah dhundho (max 120 characters)
            to = await geocode(
                // String (upar ke call / list ka hissa)
                String(req.query.to).slice(0, 120),
            // call ka end: geocode(...) ke arguments yahan khatam
            );
        // if block ka end
        }

        // if: agar from ya to me se koi nahi mila
        if (!from || !to) {
            // 400 status ke saath json message bhejo
            res.status(400).json({
                // message = "Could not find one of the places. Ch...
                message:
                    // value: "Could not find one of the places. Ch...
                    "Could not find one of the places. Check the spelling.",
            // object ka end
            });
            // function yahin rok do
            return;
        // if block ka end
        }

        // key: cache ke liye chaaron numbers se ek text banao
        const key = [from.lat, from.lon, to.lat, to.lon]
            // .map: list ke items par kaam karta hai
            .map((item) => item.toFixed(4))
            // chain: pichle result par .join call karte hain
            .join(",");

        // cache me ye route pehle se hai kya dekho
        let route = cache.get(key);

        // if: agar cache me route nahi hai
        if (!route) {
            // driving route nikalo
            route = await drivingRoute(from, to);

            // if: agar route nahi mila
            if (!route) {
                // 404 status ke saath json message bhejo
                res.status(404).json({
                    // message = "No driving route found between these...
                    message:
                        // value: "No driving route found between these...
                        "No driving route found between these places.",
                // object ka end
                });
                // function yahin rok do
                return;
            // if block ka end
            }

            // if: agar cache 200 se bada ho gaya
            if (cache.size > 200) {
                // cache saaf kar do
                cache.clear();
            // if block ka end
            }

            // route ko cache me rakh do
            cache.set(key, route);
        // if block ka end
        }

        // kiraye ki rates lao
        const rates = await getRates();

        // json: route, doori, time aur prices wapas bhejo
        res.json({
            // from = from
            from: from,
            // to = to
            to: to,
            // distanceKm = route.distanceKm
            distanceKm: route.distanceKm,
            // durationMin = route.durationMin
            durationMin: route.durationMin,
            // points = route.points
            points: route.points,
            // steps = route.steps
            steps: route.steps,
            // prices: har vahan ka approximate kiraya
            prices: {
                // cabMini = priceFor( route.distanceKm, rates.cab...
                cabMini: priceFor(
                    // route (upar ke call / list ka hissa)
                    route.distanceKm,
                    // rates (upar ke call / list ka hissa)
                    rates.cabMini,
                // call ka end: priceFor(...) ke arguments yahan khatam
                ),
                // cabSedan = priceFor( route.distanceKm, rates.cab...
                cabSedan: priceFor(
                    // route (upar ke call / list ka hissa)
                    route.distanceKm,
                    // rates (upar ke call / list ka hissa)
                    rates.cabSedan,
                // call ka end: priceFor(...) ke arguments yahan khatam
                ),
                // cabSuv = priceFor( route.distanceKm, rates.cab...
                cabSuv: priceFor(
                    // route (upar ke call / list ka hissa)
                    route.distanceKm,
                    // rates (upar ke call / list ka hissa)
                    rates.cabSuv,
                // call ka end: priceFor(...) ke arguments yahan khatam
                ),
                // bus = priceFor(route.distanceKm, rates.bus)
                bus: priceFor(route.distanceKm, rates.bus),
                // train = priceFor(route.distanceKm, rates.train)
                train: priceFor(route.distanceKm, rates.train),
            // object ka end
            },
            // rates = rates
            rates: rates,
            // note = "Prices are approximate estimates bas...
            note: "Prices are approximate estimates based on road distance. Final fare depends on the provider, time and demand.",
        // object ka end
        });
    // catch: try me error aaye to yahan aata hai
    } catch (error) {
        // catch: koi error aaye to yaha aayega
        // error ka message terminal me dikhao
        console.log("Route failed: " + error.message);
        // 502 status ke saath json message bhejo
        res.status(502).json({
            // message = "Route service is busy right now. Ple...
            message:
                // value: "Route service is busy right now. Ple...
                "Route service is busy right now. Please try again in a moment.",
        // object ka end
        });
    // catch block ka end
    }
// function ka end (yahan function band hota hai)
});

// Ye export hoti hai, ab ise server.js me require kiya jata hai
module.exports = router;
