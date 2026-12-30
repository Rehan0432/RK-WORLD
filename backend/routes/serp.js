// ============================================================
// File: backend/routes/serp.js
//
// Kaam: SerpApi ki saari travel API yahan hain: flights (search, deals, autocomplete),
//       hotels (search, photos, reviews, autocomplete), maps places, directions,
//       images, Google Lens (landmark pehchaan), destination info aur events.
//       Har route me pehle input check hota hai, phir serp() se data aata hai
//       aur data ko chhote simple format me badalkar browser ko bheja jata hai.
//       Is file me ek simple rate limit bhi hai (SerpApi credits bachane ke liye).
//
// Kahan call hoti hai: backend/server.js me
//       app.use("/api/serp", require("./routes/serp"));
//
// Export: module.exports = router (Express Router).
//       Ye export hota hai, aur server.js me require karke "/api/serp" par lagaya jata hai.
// ============================================================

// express: server framework, Router banane ke liye. (npm package)
const express = require("express");

// ../services/serpApi.js se aa raha hai: serp (SerpApi call), SerpError (apna error class) aur isConfigured (key set hai ya nahi).
const {
    // serp ko object se nikal kar variable banate hain
    serp,
    // SerpError ko object se nikal kar variable banate hain
    SerpError,
    // isConfigured ko object se nikal kar variable banate hain
    isConfigured,
// object ka end
} = require("../services/serpApi");

// Naya Express router banaya, saare routes isi par lagenge.
const router = express.Router();

// Cache ka time seconds me: 1 minute.
const MIN = 60;

// Cache ka time seconds me: 1 ghanta.
const HOUR = 3600;

// Cache ka time seconds me: 1 din.
const DAY = 86400;

// Saare capital letters (airport code check ke liye).
const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

// Saare digits (date check ke liye).
const DIGITS = "0123456789";

// Kahan call hota hai: onlyFrom: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// Sirf diye gaye akshar / digits hain ya nahi
function onlyFrom(text, allowed) {
    // Text ke har akshar ko check karo ki wo allowed me hai, aur sab allowed hon to true.
    return (
        // String (upar ke call / list ka hissa)
        String(text)
            // chain: pichle result par .split call karte hain
            .split("")
            // .filter: list ke items par kaam karta hai
            .filter((letter) => allowed.includes(letter))
            // chain: pichle result par .length call karte hain
            .length === String(text).length
    // return ke UI / value ka end
    );
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: isAirportCodes: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// DEL ya DEL,BOM jaise airport code
function isAirportCodes(text) {
    // Comma se todke har part 3 letter ka aur capital letters ka hona chahiye, sab part sahi hon to true.
    return (
        // String (upar ke call / list ka hissa)
        String(text)
            // chain: pichle result par .split call karte hain
            .split(",")
            // .filter: list ke items par kaam karta hai
            .filter(
                // argument: (part) => part.length === 3 && onlyFr...
                (part) =>
                    // part (upar ke call / list ka hissa)
                    part.length === 3 &&
                    // onlyFrom (upar ke call / list ka hissa)
                    onlyFrom(part, LETTERS),
            // call ka end: String().split().filter(...) ke arguments yahan khatam
            ).length === String(text).split(",").length
    // return ke UI / value ka end
    );
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: isKgmid: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// /m/0dlv0 jaisa Google ID
function isKgmid(text) {
    // Text ko string bana liya.
    const value = String(text);

    // Shuru ke 3 akshar (/m/) hatakar baaki hissa liya.
    const body = value.slice(3);

    // Pehla /, dusra m ya g, teesra /, aur baaki hissa letters / digits / _ se bana ho to true.
    return (
        // value (upar ke call / list ka hissa)
        value.length > 3 &&
        // value (upar ke call / list ka hissa)
        value.charAt(0) === "/" &&
        // value: "mg"
        "mg".includes(value.charAt(1)) &&
        // value (upar ke call / list ka hissa)
        value.charAt(2) === "/" &&
        // onlyFrom (upar ke call / list ka hissa)
        onlyFrom(
            // argument: body
            body,
            // LETTERS (upar ke call / list ka hissa)
            LETTERS + LETTERS.toLowerCase() + DIGITS + "_",
        // call ka end: onlyFrom(...) ke arguments yahan khatam
        )
    // return ke UI / value ka end
    );
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: isDate: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// 2026-12-31 jaisi date
function isDate(text) {
    // Text ko string bana liya.
    const value = String(text);

    // Length 10, 5th aur 8th akshar "-", aur dono "-" hatane ke baad sirf digits ho to true.
    return (
        // value (upar ke call / list ka hissa)
        value.length === 10 &&
        // value (upar ke call / list ka hissa)
        value.charAt(4) === "-" &&
        // value (upar ke call / list ka hissa)
        value.charAt(7) === "-" &&
        // onlyFrom (upar ke call / list ka hissa)
        onlyFrom(
            // value (upar ke call / list ka hissa)
            value.replace("-", "").replace("-", ""),
            // argument: DIGITS
            DIGITS,
        // call ka end: onlyFrom(...) ke arguments yahan khatam
        )
    // return ke UI / value ka end
    );
// function ka end (yahan function band hota hai)
}

// ---------- simple rate limit (SerpApi credits bachane ke liye) ----------
// Har IP ki request ginti yaad rakhne ke liye Map.
const hits = new Map();

// Kahan call hota hai: rateLimit: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// Middleware: ek IP se 1 minute me 90 se zyada request aaye to rok deta hai.
function rateLimit(req, res, next) {
    // User ka IP liya (na mile to "unknown").
    const ip = req.ip || "unknown";

    // Abhi ka time (milliseconds me).
    const now = Date.now();

    // Is IP ki purani entry nikali.
    const entry = hits.get(ip);

    // Agar entry nahi hai ya uska 1 minute khatam ho gaya to.
    if (!entry || entry.reset < now) {
        // Nayi entry bana di: ginti 1, reset 1 minute baad.
        hits.set(ip, { count: 1, reset: now + 60000 });

        // Request ko aage jane do.
        return next();
    // if block ka end
    }

    // Ginti 1 badhayi.
    entry.count += 1;

    // Agar ginti 90 se zyada ho gayi to.
    if (entry.count > 90) {
        // 429 status ke saath json me message bhejo.
        return res
            // chain: pichle result par .status call karte hain
            .status(429)
            // chain: pichle result par .json call karte hain
            .json({
                // message = "Too many searches. Please wait a min...
                message:
                    // value: "Too many searches. Please wait a min...
                    "Too many searches. Please wait a minute.",
            // object ka end
            });
    // if block ka end
    }

    // Request ko aage jane do.
    next();
// function ka end (yahan function band hota hai)
}

// Is router ke saare routes par rateLimit lagaya.
router.use(rateLimit);

// Kahan call hota hai: text: dusri files me call hota hai -> backend/server.js; export nahi hota (sirf isi file me use)
// ---------- helpers ----------
// Value ko safe string banata hai: undefined/null ho to khaali, space hataye aur max length tak kaate.
function text(value, max) {
    // Value ko string banakar trim kiya aur max (default 120) tak kaata.
    return String(
        // value (upar ke call / list ka hissa)
        value === undefined || value === null ? "" : value,
    // call ka end: String(...) ke arguments yahan khatam
    )
        // chain: pichle result par .trim call karte hain
        .trim()
        // .slice: list ke items par kaam karta hai
        .slice(0, max || 120);
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: bad: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// 400 wala SerpError banata hai (galat input ke liye).
function bad(message) {
    // Naya SerpError: message, status 400, configured true.
    return new SerpError(message, 400, true);
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: airportCode: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// Airport code check karke sahi code wapas deta hai, galat ho to error throw.
function airportCode(value, label) {
    // Value ko capital letters me liya.
    const code = text(value, 40).toUpperCase();

    // Agar na airport code hai na Google ID (kgmid) to.
    if (!isAirportCodes(code) && !isKgmid(text(value, 40))) {
        // Galat input ka error throw kiya.
        throw bad(
            // label (upar ke call / list ka hissa)
            label +
                // value: " must be a 3-letter airport code lik...
                " must be a 3-letter airport code like DEL.",
        // call ka end: bad(...) ke arguments yahan khatam
        );
    // if block ka end
    }

    // Google ID ho to wahi (capital kiye bina), nahi to capital wala code wapas.
    return isKgmid(text(value, 40)) ? text(value, 40) : code;
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: dateValue: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// Date check karke wapas deta hai, galat ho to error throw.
function dateValue(value, label) {
    // Date ko 10 akshar tak liya.
    const date = text(value, 10);

    // Agar date YYYY-MM-DD format me nahi hai to.
    if (!isDate(date)) {
        // Galat input ka error throw kiya.
        throw bad(label + " must be in YYYY-MM-DD format.");
    // if block ka end
    }

    // Sahi date wapas.
    return date;
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: wrap: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// Har route ke handler ko wrap karta hai: result ko json me bhejta hai aur error ko pakadta hai.
function wrap(handler) {
    // Express ka async route function wapas diya.
    return async (req, res) => {
        // try: handler me error aa sakta hai isliye try me rakha.
        try {
            // async/await: handler chalaya aur result liya.
            const result = await handler(req);

            // json: result ke saath configured: true browser ko bheja.
            res.json({ configured: true, ...result });
        // catch: try me error aaye to yahan aata hai
        } catch (error) {
            // catch: error aaya to yaha pakda jayega.
            // Agar ye hamara SerpError hai to.
            if (error.isSerpError) {
                // Us error ka status aur message json me bheja.
                res.status(error.status).json({
                    // configured = error.configured
                    configured: error.configured,
                    // message = error.message
                    message: error.message,
                // object ka end
                });

                // Yahin function band.
                return;
            // if block ka end
            }

            // Dusra error hai to console me likha.
            console.log(
                // value: "SerpApi route error: "
                "SerpApi route error: " + error.message,
            // call ka end: console.log(...) ke arguments yahan khatam
            );

            // 500 status ke saath json me general message bheja.
            res.status(500).json({
                // configured = true
                configured: true,
                // message = "Could not load travel data right now."
                message:
                    // value: "Could not load travel data right now."
                    "Could not load travel data right now.",
            // object ka end
            });
        // catch block ka end
        }
    // function ka end (yahan function band hota hai)
    };
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: formatSeconds: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// Seconds ko "2 hr 30 min" jaise text me badalta hai.
function formatSeconds(seconds) {
    // Seconds ko number banaya.
    const total = Number(seconds);

    // Agar number nahi ya minus hai to khaali text wapas.
    if (!total || total < 0)
        // return: "" wapas bhejte hain
        return "";

    // Poore ghante nikale.
    const hours = Math.floor(total / 3600);

    // Bache hue minute nikale.
    const minutes = Math.round((total % 3600) / 60);

    // Ghante aur minute dono hain to "X hr Y min".
    if (hours && minutes)
        // return: hours + " hr " + minutes + " min" wapas bhejte hain
        return hours + " hr " + minutes + " min";

    // Sirf ghante hain to "X hr".
    if (hours)
        // return: hours + " hr" wapas bhejte hain
        return hours + " hr";

    // Nahi to sirf minute.
    return minutes + " min";
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: formatMeters: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// Meters ko "850 m" ya "12 km" jaise text me badalta hai.
function formatMeters(meters) {
    // Meters ko number banaya.
    const value = Number(meters);

    // Agar number nahi ya minus hai to khaali text wapas.
    if (!value || value < 0)
        // return: "" wapas bhejte hain
        return "";

    // 1000 se kam ho to meter me.
    if (value < 1000)
        // return: Math.round(value) + " m" wapas bhejte hain
        return Math.round(value) + " m";

    // Warna km me (10 km se kam ho to 1 decimal ke saath).
    return (
        // (value / 1000).toFixed(value < 10000 ? 1 : 0) +...
        (value / 1000).toFixed(value < 10000 ? 1 : 0) + " km"
    // return ke UI / value ka end
    );
// function ka end (yahan function band hota hai)
}

// ---------- status ----------
// GET /api/serp/status : SerpApi ki key set hai ya nahi batata hai.
router.get("/status", (req, res) => {
    // json: configured true/false bheja.
    res.json({ configured: isConfigured() });
// function ka end (yahan function band hota hai)
});

// ---------- 1. Flight autocomplete ----------
// GET /api/serp/flight-autocomplete?q=del : airport / shehar ke suggestions.
router.get(
    // argument: "/flight-autocomplete"
    "/flight-autocomplete",
    // wrap (upar ke call / list ka hissa)
    wrap(async (req) => {
        // Query ka text liya (max 60 akshar).
        const q = text(req.query.q, 60);

        // Agar 2 akshar se kam hai to khaali suggestions wapas.
        if (q.length < 2)
            // return: { suggestions: [] } wapas bhejte hain
            return { suggestions: [] };

        // async/await: SerpApi se flight autocomplete maanga (1 din cache).
        const data = await serp(
            // argument: "google_flights_autocomplete"
            "google_flights_autocomplete",
            // argument: { q, hl: "en", gl: "in" }
            { q, hl: "en", gl: "in" },
            // argument: DAY
            DAY,
        // call ka end: serp(...) ke arguments yahan khatam
        );

        // Pehle 8 suggestions apne format me badle.
        const suggestions = (data.suggestions || [])
            // .slice: list ke items par kaam karta hai
            .slice(0, 8)
            // .map: list ke items par kaam karta hai
            .map((item) => ({
                // Suggestion ka naam.
                name: item.name,

                // Type (shehar / airport).
                type: item.type,

                // Chhota description.
                description: item.description,

                // Google ID.
                id: item.id,

                // Is jagah ke pehle 6 airports.
                airports: (item.airports || [])
                    // .slice: list ke items par kaam karta hai
                    .slice(0, 6)
                    // .map: list ke items par kaam karta hai
                    .map((airport) => ({
                        // Airport code.
                        code: airport.id,

                        // Airport ka naam.
                        name: airport.name,

                        // Airport ka shehar.
                        city: airport.city,
                    // object ka end
                    })),
            // object ka end
            }));

        // Suggestions wapas.
        return { suggestions };
    // function ka end (yahan function band hota hai)
    }),
// call ka end: router.get(...) ke arguments yahan khatam
);

// Kahan call hota hai: mapItinerary: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// ---------- 2. Flight search ----------
// Ek itinerary (flight option) ko apne simple format me badalta hai.
function mapItinerary(item) {
    // Simple format ka object wapas.
    return {
        // Kimat.
        price: item.price,

        // Trip type.
        type: item.type,

        // Kul samay.
        totalDuration: item.total_duration,

        // Airline ka logo.
        airlineLogo: item.airline_logo,

        // Carbon emission (ho to), nahi to null.
        carbon: item.carbon_emissions
            // ternary: shart sach ho to ye value / UI
            ? item.carbon_emissions.this_flight
            // ternary: shart galat ho to ye value / UI
            : null,

        // Har flight leg ki detail.
        legs: (item.flights || []).map((leg) => ({
            // Airline ka naam.
            airline: leg.airline,

            // Airline ka logo.
            logo: leg.airline_logo,

            // Flight number.
            flightNumber: leg.flight_number,

            // Kahan se (airport code).
            from:
                // leg (upar ke call / list ka hissa)
                leg.departure_airport &&
                // leg (upar ke call / list ka hissa)
                leg.departure_airport.id,

            // Kahan se (airport naam).
            fromName:
                // leg (upar ke call / list ka hissa)
                leg.departure_airport &&
                // leg (upar ke call / list ka hissa)
                leg.departure_airport.name,

            // Jane ka time.
            depTime:
                // leg (upar ke call / list ka hissa)
                leg.departure_airport &&
                // leg (upar ke call / list ka hissa)
                leg.departure_airport.time,

            // Kahan tak (airport code).
            to: leg.arrival_airport && leg.arrival_airport.id,

            // Kahan tak (airport naam).
            toName:
                // leg (upar ke call / list ka hissa)
                leg.arrival_airport && leg.arrival_airport.name,

            // Pahunchne ka time.
            arrTime:
                // leg (upar ke call / list ka hissa)
                leg.arrival_airport && leg.arrival_airport.time,

            // Is leg ka samay.
            duration: leg.duration,

            // Travel class (economy etc.).
            travelClass: leg.travel_class,

            // Jahaaz ka model.
            airplane: leg.airplane,

            // Raat ki flight hai ya nahi (true/false).
            overnight: Boolean(leg.overnight),
        // object ka end
        })),

        // Beech ke layovers (ruknay ki jagah).
        layovers: (item.layovers || []).map((layover) => ({
            // Layover ki jagah ka naam.
            name: layover.name,

            // Layover ki id.
            id: layover.id,

            // Kitni der rukna hai.
            duration: layover.duration,

            // Raat ka layover hai ya nahi (true/false).
            overnight: Boolean(layover.overnight),
        // object ka end
        })),
    // object ka end
    };
// function ka end (yahan function band hota hai)
}

// GET /api/serp/flights?from=DEL&to=BOM&date=2026-12-31 : flights search karta hai.
router.get(
    // argument: "/flights"
    "/flights",
    // wrap (upar ke call / list ka hissa)
    wrap(async (req) => {
        // From airport code check karke liya.
        const from = airportCode(req.query.from, "From");

        // To airport code check karke liya.
        const to = airportCode(req.query.to, "To");

        // Jane ki date check karke li.
        const date = dateValue(
            // req (upar ke call / list ka hissa)
            req.query.date,
            // argument: "Departure date"
            "Departure date",
        // call ka end: dateValue(...) ke arguments yahan khatam
        );

        // Wapsi ki date (ho to check karke), nahi to khaali.
        const returnDate = req.query.returnDate
            // ternary: shart sach ho to ye value / UI
            ? dateValue(req.query.returnDate, "Return date")
            // ternary: shart galat ho to ye value / UI
            : "";

        // Adults 1 se 9 ke beech rakhe (default 1).
        const adults = Math.min(
            // argument: 9
            9,
            // Math (upar ke call / list ka hissa)
            Math.max(1, parseInt(req.query.adults, 10) || 1),
        // call ka end: Math.min(...) ke arguments yahan khatam
        );

        // Cabin 1 se 4 me se ho to wahi, nahi to "1".
        const cabin = ["1", "2", "3", "4"].includes(
            // String (upar ke call / list ka hissa)
            String(req.query.cabin),
        // call ka end: .includes(...) ke arguments yahan khatam
        )
            // ternary: shart sach ho to ye value / UI
            ? String(req.query.cabin)
            // ternary: shart galat ho to ye value / UI
            : "1";

        // async/await: SerpApi se flights maangi (10 minute cache).
        const data = await serp(
            // argument: "google_flights"
            "google_flights",
            // argument: { // Kahan se. departure_id: from, //...
            {
                // Kahan se.
                departure_id: from,

                // Kahan tak.
                arrival_id: to,

                // Jane ki date.
                outbound_date: date,

                // Wapsi ki date.
                return_date: returnDate,

                // Wapsi ki date ho to round trip (1), nahi to one way (2).
                type: returnDate ? 1 : 2,

                // Kitne adults.
                adults,

                // Cabin class.
                travel_class: cabin,

                // Currency INR.
                currency: "INR",

                // Language English.
                hl: "en",

                // Country India.
                gl: "in",
            // object ka end
            },
            // value: 10
            10 * MIN,
        // call ka end: serp(...) ke arguments yahan khatam
        );

        // Price insights liye (na ho to khaali object).
        const insights = data.price_insights || {};

        // Result wapas.
        return {
            // Sabse achhi flights.
            best: (data.best_flights || []).map(mapItinerary),

            // Baaki ki pehli 15 flights.
            other: (data.other_flights || [])
                // .slice: list ke items par kaam karta hai
                .slice(0, 15)
                // .map: list ke items par kaam karta hai
                .map(mapItinerary),

            // Price insights (ho to), nahi to null.
            priceInsights: data.price_insights
                // ternary: shart sach ho to ye value / UI
                ? {
                      // Sabse kam kimat.
                      lowest: insights.lowest_price,

                      // Kimat ka level.
                      level: insights.price_level,

                      // Aam kimat ki range.
                      typical: insights.typical_price_range,
                  // object ka end
                  }
                // ternary: shart galat ho to ye value / UI
                : null,

            // Google Flights ka link.
            googleFlightsUrl:
                // data (upar ke call / list ka hissa)
                data.search_metadata &&
                // data (upar ke call / list ka hissa)
                data.search_metadata.google_flights_url,
        // object ka end
        };
    // function ka end (yahan function band hota hai)
    }),
// call ka end: router.get(...) ke arguments yahan khatam
);

// ---------- 3. Flight deals ----------
// GET /api/serp/flight-deals?from=DEL : sasti flights ke deals.
router.get(
    // argument: "/flight-deals"
    "/flight-deals",
    // wrap (upar ke call / list ka hissa)
    wrap(async (req) => {
        // From airport code check karke liya (default DEL).
        const from = airportCode(
            // req (upar ke call / list ka hissa)
            req.query.from || "DEL",
            // argument: "From"
            "From",
        // call ka end: airportCode(...) ke arguments yahan khatam
        );

        // async/await: SerpApi se deals maangi (6 ghante cache).
        const data = await serp(
            // argument: "google_flights_deals"
            "google_flights_deals",
            // argument: { departure_id: from, currency: "INR"...
            { departure_id: from, currency: "INR", hl: "en" },
            // value: 6
            6 * HOUR,
        // call ka end: serp(...) ke arguments yahan khatam
        );

        // Currency li (na mile to USD).
        const currency =
            // (data.search_parameters && data.searc... ki value yahan se aati hai
            (data.search_parameters &&
                // data (upar ke call / list ka hissa)
                data.search_parameters.currency) ||
            // value: "USD"
            "USD";

        // Pehle 12 deals apne format me badle.
        const deals = (data.deals || [])
            // .slice: list ke items par kaam karta hai
            .slice(0, 12)
            // .map: list ke items par kaam karta hai
            .map((deal) => ({
                // Destination ki id.
                id: deal.destination_id,

                // Destination ka naam.
                name: deal.name,

                // Country.
                country: deal.country,

                // Kimat.
                price: deal.price,

                // Aam kimat.
                averagePrice: deal.average_price,

                // Kitna discount (percent).
                discount: deal.discount_percentage,

                // Jane ki date.
                outbound: deal.outbound_date,

                // Wapsi ki date.
                returnDate: deal.return_date,

                // Kahan se (airport code).
                from: deal.departure_airport_code,

                // Kahan tak (airport code).
                to: deal.arrival_airport_code,

                // Flight ka samay.
                duration: deal.flight_duration,

                // Kitne stops.
                stops: deal.stops,

                // Airline.
                airline: deal.airline,

                // Chhoti photo.
                thumbnail: deal.thumbnail,

                // Khaas baatein.
                highlights: deal.highlights,

                // Description.
                description: deal.description,

                // Booking ka link.
                link: deal.flight_link,
            // object ka end
            }));

        // Currency aur deals wapas.
        return { currency, deals };
    // function ka end (yahan function band hota hai)
    }),
// call ka end: router.get(...) ke arguments yahan khatam
);

// ---------- 4. Hotel autocomplete ----------
// GET /api/serp/hotel-autocomplete?q=jaipur : hotel / shehar ke suggestions.
router.get(
    // argument: "/hotel-autocomplete"
    "/hotel-autocomplete",
    // wrap (upar ke call / list ka hissa)
    wrap(async (req) => {
        // Query ka text liya (max 60 akshar).
        const q = text(req.query.q, 60);

        // Agar 2 akshar se kam hai to khaali suggestions wapas.
        if (q.length < 2)
            // return: { suggestions: [] } wapas bhejte hain
            return { suggestions: [] };

        // async/await: SerpApi se hotel autocomplete maanga (1 din cache).
        const data = await serp(
            // argument: "google_hotels_autocomplete"
            "google_hotels_autocomplete",
            // argument: { q, hl: "en", gl: "in" }
            { q, hl: "en", gl: "in" },
            // argument: DAY
            DAY,
        // call ka end: serp(...) ke arguments yahan khatam
        );

        // Pehle 8 suggestions apne format me badle.
        const suggestions = (data.suggestions || [])
            // .slice: list ke items par kaam karta hai
            .slice(0, 8)
            // .map: list ke items par kaam karta hai
            .map((item) => ({
                // Suggestion ki value.
                value: item.value,

                // Type.
                type: item.type,

                // Location.
                location: item.location,

                // Chhoti photo.
                thumbnail: item.thumbnail,

                // Hotel ka token (photos / reviews ke liye).
                propertyToken: item.property_token,
            // object ka end
            }));

        // Suggestions wapas.
        return { suggestions };
    // function ka end (yahan function band hota hai)
    }),
// call ka end: router.get(...) ke arguments yahan khatam
);

// ---------- 5. Hotel search ----------
// GET /api/serp/hotels?q=Jaipur&checkIn=...&checkOut=... : hotels search karta hai.
router.get(
    // argument: "/hotels"
    "/hotels",
    // wrap (upar ke call / list ka hissa)
    wrap(async (req) => {
        // Query ka text liya (max 100 akshar).
        const q = text(req.query.q, 100);

        // Agar query khaali hai to error throw.
        if (!q)
            // throw: error uthate hain, jo catch me pakda jata hai
            throw bad("Enter a city or hotel name.");

        // Check-in date check karke li.
        const checkIn = dateValue(
            // req (upar ke call / list ka hissa)
            req.query.checkIn,
            // argument: "Check-in date"
            "Check-in date",
        // call ka end: dateValue(...) ke arguments yahan khatam
        );

        // Check-out date check karke li.
        const checkOut = dateValue(
            // req (upar ke call / list ka hissa)
            req.query.checkOut,
            // argument: "Check-out date"
            "Check-out date",
        // call ka end: dateValue(...) ke arguments yahan khatam
        );

        // Adults 1 se 10 ke beech rakhe (default 2).
        const adults = Math.min(
            // argument: 10
            10,
            // Math (upar ke call / list ka hissa)
            Math.max(1, parseInt(req.query.adults, 10) || 2),
        // call ka end: Math.min(...) ke arguments yahan khatam
        );

        // Sort ke naam ko SerpApi ke code me badalne ka map.
        const sortMap = { price: 3, rating: 8, relevance: "" };

        // Sort code liya (na mile to khaali).
        const sort = sortMap[String(req.query.sort)] || "";

        // async/await: SerpApi se hotels maange (30 minute cache).
        const data = await serp(
            // argument: "google_hotels"
            "google_hotels",
            // argument: { // Search text. q, // Check-in date...
            {
                // Search text.
                q,

                // Check-in date.
                check_in_date: checkIn,

                // Check-out date.
                check_out_date: checkOut,

                // Kitne adults.
                adults,

                // Sort ka tarika.
                sort_by: sort,

                // Currency INR.
                currency: "INR",

                // Country India.
                gl: "in",

                // Language English.
                hl: "en",
            // object ka end
            },
            // value: 30
            30 * MIN,
        // call ka end: serp(...) ke arguments yahan khatam
        );

        // Pehle 20 hotels apne format me badle.
        const properties = (data.properties || [])
            // .slice: list ke items par kaam karta hai
            .slice(0, 20)
            // .map: list ke items par kaam karta hai
            .map((item) => ({
                // Hotel ka token.
                token: item.property_token,

                // Hotel ka naam.
                name: item.name,

                // Type.
                type: item.type,

                // Description.
                description: item.description,

                // Link.
                link: item.link,

                // Overall rating.
                rating: item.overall_rating,

                // Reviews ki ginti.
                reviews: item.reviews,

                // Hotel class (star).
                hotelClass: item.extracted_hotel_class,

                // Ek raat ka sabse kam rate.
                rate:
                    // item (upar ke call / list ka hissa)
                    item.rate_per_night &&
                    // item (upar ke call / list ka hissa)
                    item.rate_per_night.lowest,

                // Total sabse kam rate.
                total:
                    // item (upar ke call / list ka hissa)
                    item.total_rate && item.total_rate.lowest,

                // Latitude.
                lat:
                    // item (upar ke call / list ka hissa)
                    item.gps_coordinates &&
                    // item (upar ke call / list ka hissa)
                    item.gps_coordinates.latitude,

                // Longitude.
                lng:
                    // item (upar ke call / list ka hissa)
                    item.gps_coordinates &&
                    // item (upar ke call / list ka hissa)
                    item.gps_coordinates.longitude,

                // Badi photo (nahi to thumbnail), photo na ho to null.
                image:
                    // item (upar ke call / list ka hissa)
                    item.images && item.images[0]
                        // ternary: shart sach ho to ye value / UI
                        ? item.images[0].original_image ||
                          // item (upar ke call / list ka hissa)
                          item.images[0].thumbnail
                        // ternary: shart galat ho to ye value / UI
                        : null,

                // Chhoti photo, na ho to null.
                thumbnail:
                    // item (upar ke call / list ka hissa)
                    item.images && item.images[0]
                        // ternary: shart sach ho to ye value / UI
                        ? item.images[0].thumbnail
                        // ternary: shart galat ho to ye value / UI
                        : null,

                // Pehli 8 suvidhayein.
                amenities: (item.amenities || []).slice(0, 8),

                // Check-in ka time.
                checkInTime: item.check_in_time,

                // Check-out ka time.
                checkOutTime: item.check_out_time,
            // object ka end
            }));

        // Hotels wapas.
        return { properties };
    // function ka end (yahan function band hota hai)
    }),
// call ka end: router.get(...) ke arguments yahan khatam
);

// ---------- 6. Hotel photos ----------
// GET /api/serp/hotel-photos?token=... : hotel ki photos.
router.get(
    // argument: "/hotel-photos"
    "/hotel-photos",
    // wrap (upar ke call / list ka hissa)
    wrap(async (req) => {
        // Hotel ka token liya (max 200 akshar).
        const token = text(req.query.token, 200);

        // Agar token nahi hai to error throw.
        if (!token)
            // throw: error uthate hain, jo catch me pakda jata hai
            throw bad("Hotel token is required.");

        // async/await: SerpApi se photos maangi (1 din cache).
        const data = await serp(
            // argument: "google_hotels_photos"
            "google_hotels_photos",
            // argument: { property_token: token, hl: "en" }
            { property_token: token, hl: "en" },
            // argument: DAY
            DAY,
        // call ka end: serp(...) ke arguments yahan khatam
        );

        // Photos ki list, shuru me khaali.
        let photos = [];

        // Har section ki photos ek list me jodi.
        (data.sections || []).forEach((section) => {
            // Section ki photos purani list ke saath joddi.
            photos = photos.concat(section.photos || []);
        // function ka end (yahan function band hota hai)
        });

        // Agar sections se kuch nahi mila lekin data.photos list hai to.
        if (photos.length === 0 && Array.isArray(data.photos)) {
            // Wahi photos le li.
            photos = data.photos;
        // if block ka end
        }

        // Pehli 30 photos apne format me wapas.
        return {
            // photos = photos.slice(0, 30).map((photo) => ({...
            photos: photos.slice(0, 30).map((photo) => ({
                // Chhoti photo.
                thumb: photo.thumbnail_url || photo.thumbnail,

                // Badi photo.
                full: photo.photo_url || photo.image,

                // Photo ka alt text.
                alt: photo.alt,
            // object ka end
            })),
        // object ka end
        };
    // function ka end (yahan function band hota hai)
    }),
// call ka end: router.get(...) ke arguments yahan khatam
);

// ---------- 7. Hotel reviews ----------
// GET /api/serp/hotel-reviews?token=... : hotel ke reviews.
router.get(
    // argument: "/hotel-reviews"
    "/hotel-reviews",
    // wrap (upar ke call / list ka hissa)
    wrap(async (req) => {
        // Hotel ka token liya (max 200 akshar).
        const token = text(req.query.token, 200);

        // Agar token nahi hai to error throw.
        if (!token)
            // throw: error uthate hain, jo catch me pakda jata hai
            throw bad("Hotel token is required.");

        // async/await: SerpApi se reviews maange (1 din cache).
        const data = await serp(
            // argument: "google_hotels_reviews"
            "google_hotels_reviews",
            // argument: { property_token: token, hl: "en" }
            { property_token: token, hl: "en" },
            // argument: DAY
            DAY,
        // call ka end: serp(...) ke arguments yahan khatam
        );

        // Pehle 15 reviews apne format me wapas.
        return {
            // reviews = (data.reviews || []) .slice(0, 15) .m...
            reviews: (data.reviews || [])
                // .slice: list ke items par kaam karta hai
                .slice(0, 15)
                // .map: list ke items par kaam karta hai
                .map((review) => ({
                    // Review dene wale ka naam.
                    name: review.user && review.user.name,

                    // Review dene wale ki photo.
                    avatar:
                        // review (upar ke call / list ka hissa)
                        review.user && review.user.thumbnail,

                    // Rating.
                    rating: review.rating,

                    // Date.
                    date: review.date,

                    // Review ka text.
                    text: review.snippet,
                // object ka end
                })),
        // object ka end
        };
    // function ka end (yahan function band hota hai)
    }),
// call ka end: router.get(...) ke arguments yahan khatam
);

// ---------- 8, 9, 10. Maps: restaurants, tourist places, nearby hotels ----------
// GET /api/serp/places?kind=restaurants&city=Jaipur : Google Maps se jagah.
router.get(
    // argument: "/places"
    "/places",
    // wrap (upar ke call / list ka hissa)
    wrap(async (req) => {
        // Kind ke naam ko search text me badalne ka map.
        const kindMap = {
            // Restaurants.
            restaurants: "restaurants",

            // Tourist places.
            attractions: "tourist attractions",

            // Hotels.
            hotels: "hotels",
        // object ka end
        };

        // Query se kind chuna.
        const kind = kindMap[String(req.query.kind)];

        // Agar kind galat hai to error throw.
        if (!kind)
            // throw: error uthate hain, jo catch me pakda jata hai
            throw bad(
                // argument: "kind must be restaurants, attraction...
                "kind must be restaurants, attractions or hotels.",
            // call ka end: bad(...) ke arguments yahan khatam
            );

        // City liya (max 100 akshar).
        const city = text(req.query.city, 100);

        // Latitude number me.
        const lat = parseFloat(req.query.lat);

        // Longitude number me.
        const lng = parseFloat(req.query.lng);

        // Coordinates sahi aur range ke andar hain ya nahi.
        const hasCoords =
            // Number (upar ke call / list ka hissa)
            Number.isFinite(lat) &&
            // Number (upar ke call / list ka hissa)
            Number.isFinite(lng) &&
            // Math (upar ke call / list ka hissa)
            Math.abs(lat) <= 90 &&
            // Math (upar ke call / list ka hissa)
            Math.abs(lng) <= 180;

        // Agar na city hai na coordinates to error throw.
        if (!city && !hasCoords)
            // throw: error uthate hain, jo catch me pakda jata hai
            throw bad("Enter a city or allow your location.");

        // async/await: SerpApi ke google_maps se jagah maangi (6 ghante cache).
        const data = await serp(
            // argument: "google_maps"
            "google_maps",
            // argument: { // Search type. type: "search", // ...
            {
                // Search type.
                type: "search",

                // Coordinates ho to sirf kind, nahi to "kind in city".
                q: hasCoords ? kind : kind + " in " + city,

                // Coordinates ho to us location par zoom 14.
                ll: hasCoords
                    // ternary: shart sach ho to ye value / UI
                    ? "@" + lat + "," + lng + ",14z"
                    // ternary: shart galat ho to ye value / UI
                    : "",

                // Language English.
                hl: "en",

                // Country India.
                gl: "in",
            // object ka end
            },
            // value: 6
            6 * HOUR,
        // call ka end: serp(...) ke arguments yahan khatam
        );

        // Local results ki list (na mile to khaali).
        let results = data.local_results || [];

        // Agar list khaali hai lekin ek place_results mila hai to.
        if (results.length === 0 && data.place_results) {
            // Us ek place ki list bana li.
            results = [data.place_results];
        // if block ka end
        }

        // Pehle 20 jagah apne format me wapas.
        return {
            // places = results.slice(0, 20).map((place) => (...
            places: results.slice(0, 20).map((place) => ({
                // Jagah ka naam.
                title: place.title,

                // Rating.
                rating: place.rating,

                // Reviews ki ginti.
                reviews: place.reviews,

                // Pata.
                address: place.address,

                // Type.
                type: place.type,

                // Price level.
                price: place.price,

                // Phone number.
                phone: place.phone,

                // Chhoti photo.
                thumbnail: place.thumbnail,

                // Google place id.
                placeId: place.place_id,

                // Latitude.
                lat:
                    // place (upar ke call / list ka hissa)
                    place.gps_coordinates &&
                    // place (upar ke call / list ka hissa)
                    place.gps_coordinates.latitude,

                // Longitude.
                lng:
                    // place (upar ke call / list ka hissa)
                    place.gps_coordinates &&
                    // place (upar ke call / list ka hissa)
                    place.gps_coordinates.longitude,

                // Khulne ka time: hours string ho to wahi, nahi to open_state.
                open:
                    // typeof place.hours === "string"
                    typeof place.hours === "string"
                        // ternary: shart sach ho to ye value / UI
                        ? place.hours
                        // ternary: shart galat ho to ye value / UI
                        : place.open_state || "",
            // object ka end
            })),
        // object ka end
        };
    // function ka end (yahan function band hota hai)
    }),
// call ka end: router.get(...) ke arguments yahan khatam
);

// ---------- 11. Directions ----------
// GET /api/serp/directions?from=...&to=... : raste ki jankari.
router.get(
    // argument: "/directions"
    "/directions",
    // wrap (upar ke call / list ka hissa)
    wrap(async (req) => {
        // Start jagah liya (max 150 akshar).
        const from = text(req.query.from, 150);

        // Manzil liya (max 150 akshar).
        const to = text(req.query.to, 150);

        // Agar dono me se koi khaali hai to error throw.
        if (!from || !to)
            // throw: error uthate hain, jo catch me pakda jata hai
            throw bad("Enter both start and destination.");

        // Travel mode ke naam ko SerpApi ke code me badalne ka map.
        const modeMap = {
            // best = 6
            best: 6,
            // driving = 0
            driving: 0,
            // cycling = 1
            cycling: 1,
            // walking = 2
            walking: 2,
            // transit = 3
            transit: 3,
            // flight = 9
            flight: 9,
        // object ka end
        };

        // Mode ka code liya, na mile to 6 (best).
        const mode =
            // modeMap (upar ke call / list ka hissa)
            modeMap[String(req.query.mode)] !== undefined
                // ternary: shart sach ho to ye value / UI
                ? modeMap[String(req.query.mode)]
                // ternary: shart galat ho to ye value / UI
                : 6;

        // async/await: SerpApi se directions maange (1 ghanta cache).
        const data = await serp(
            // argument: "google_maps_directions"
            "google_maps_directions",
            // argument: { // Start ka pata. start_addr: from,...
            {
                // Start ka pata.
                start_addr: from,

                // End ka pata.
                end_addr: to,

                // Travel mode.
                travel_mode: mode,

                // Language English.
                hl: "en",
            // object ka end
            },
            // argument: HOUR
            HOUR,
        // call ka end: serp(...) ke arguments yahan khatam
        );

        // Pehle 5 routes apne format me badle.
        const routes = (data.directions || [])
            // .slice: list ke items par kaam karta hai
            .slice(0, 5)
            // .map: list ke items par kaam karta hai
            .map((route) => ({
                // Travel mode.
                mode: route.travel_mode,

                // Kis rasta se (via).
                via: route.via,

                // Doori (ready text ho to wahi, nahi to meters se banaya).
                distance:
                    // route (upar ke call / list ka hissa)
                    route.formatted_distance ||
                    // formatMeters (upar ke call / list ka hissa)
                    formatMeters(route.distance),

                // Samay (ready text ho to wahi, nahi to seconds se banaya).
                duration:
                    // route (upar ke call / list ka hissa)
                    route.formatted_duration ||
                    // formatSeconds (upar ke call / list ka hissa)
                    formatSeconds(route.duration),

                // Pehle 12 steps.
                steps: (route.trips || [])
                    // .slice: list ke items par kaam karta hai
                    .slice(0, 12)
                    // .map: list ke items par kaam karta hai
                    .map((trip) => ({
                        // Step ka title.
                        title: trip.title,

                        // Step ka travel mode.
                        mode: trip.travel_mode,

                        // Step ki doori.
                        distance: formatMeters(trip.distance),

                        // Step ka samay.
                        duration: formatSeconds(trip.duration),

                        // Step ki pehli 40 details, khaali wali hata di.
                        details: (trip.details || [])
                            // .slice: list ke items par kaam karta hai
                            .slice(0, 40)
                            // .map: list ke items par kaam karta hai
                            .map((detail) => {
                                // Detail string ho to wahi, nahi to uska title / action.
                                return typeof detail ===
                                    // value: "string"
                                    "string"
                                    // ternary: shart sach ho to ye value / UI
                                    ? detail
                                    // ternary: shart galat ho to ye value / UI
                                    : detail.title ||
                                          // detail (upar ke call / list ka hissa)
                                          detail.action ||
                                          // value: ""
                                          "";
                            // function ka end (yahan function band hota hai)
                            })
                            // .filter: list ke items par kaam karta hai
                            .filter(Boolean),
                    // object ka end
                    })),
            // object ka end
            }));

        // Routes wapas.
        return { routes };
    // function ka end (yahan function band hota hai)
    }),
// call ka end: router.get(...) ke arguments yahan khatam
);

// ---------- 12. Destination images ----------
// GET /api/serp/images?q=taj mahal : Google Images se photos.
router.get(
    // argument: "/images"
    "/images",
    // wrap (upar ke call / list ka hissa)
    wrap(async (req) => {
        // Query ka text liya (max 100 akshar).
        const q = text(req.query.q, 100);

        // Agar query khaali hai to error throw.
        if (!q)
            // throw: error uthate hain, jo catch me pakda jata hai
            throw bad("Enter what to search.");

        // Limit 1 se 24 ke beech rakhi (default 12).
        const limit = Math.min(
            // argument: 24
            24,
            // Math (upar ke call / list ka hissa)
            Math.max(1, parseInt(req.query.limit, 10) || 12),
        // call ka end: Math.min(...) ke arguments yahan khatam
        );

        // async/await: SerpApi se images maangi (7 din cache).
        const data = await serp(
            // argument: "google_images"
            "google_images",
            // argument: { q, hl: "en", gl: "in" }
            { q, hl: "en", gl: "in" },
            // value: 7
            7 * DAY,
        // call ka end: serp(...) ke arguments yahan khatam
        );

        // Limit tak images apne format me wapas.
        return {
            // images = (data.images_results || []) .slice(0,...
            images: (data.images_results || [])
                // .slice: list ke items par kaam karta hai
                .slice(0, limit)
                // .map: list ke items par kaam karta hai
                .map((image) => ({
                    // Image ka title.
                    title: image.title,

                    // Chhoti image.
                    thumbnail: image.thumbnail,

                    // Original badi image.
                    original: image.original,

                    // Source website.
                    source: image.source,

                    // Page ka link.
                    link: image.link,
                // object ka end
                })),
        // object ka end
        };
    // function ka end (yahan function band hota hai)
    }),
// call ka end: router.get(...) ke arguments yahan khatam
);

// ---------- 13. Landmark recognition (Google Lens) ----------
// GET /api/serp/lens?url=... : photo se landmark pehchanta hai.
router.get(
    // argument: "/lens"
    "/lens",
    // wrap (upar ke call / list ka hissa)
    wrap(async (req) => {
        // Image ka URL liya (max 1500 akshar).
        const url = text(req.query.url, 1500);

        // Agar URL http:// ya https:// se shuru nahi hota to error throw.
        if (!(
            // url (upar ke call / list ka hissa)
            url.toLowerCase().startsWith("http://") ||
            // url (upar ke call / list ka hissa)
            url.toLowerCase().startsWith("https://")
        // ye bracket upar ke block / call ko band karta hai
        ))
            // throw: error uthate hain, jo catch me pakda jata hai
            throw bad(
                // argument: "Paste a public image URL (starting w...
                "Paste a public image URL (starting with http or https).",
            // call ka end: bad(...) ke arguments yahan khatam
            );

        // async/await: SerpApi ke Google Lens se maanga (1 din cache).
        const data = await serp(
            // argument: "google_lens"
            "google_lens",
            // argument: { url, type: "all", hl: "en" }
            { url, type: "all", hl: "en" },
            // argument: DAY
            DAY,
        // call ka end: serp(...) ke arguments yahan khatam
        );

        // Knowledge graph list ho to wahi, nahi to khaali list.
        const graph = Array.isArray(data.knowledge_graph)
            // ternary: shart sach ho to ye value / UI
            ? data.knowledge_graph
            // ternary: shart galat ho to ye value / UI
            : [];

        // Result wapas.
        return {
            // Pehle 3 knowledge items.
            knowledge: graph.slice(0, 3).map((item) => ({
                // Title.
                title: item.title,

                // Subtitle.
                subtitle: item.subtitle,

                // Link.
                link: item.link,

                // Image.
                image: item.image,
            // object ka end
            })),

            // Pehle 12 milti-julti images.
            matches: (data.visual_matches || [])
                // .slice: list ke items par kaam karta hai
                .slice(0, 12)
                // .map: list ke items par kaam karta hai
                .map((item) => ({
                    // Title.
                    title: item.title,

                    // Link.
                    link: item.link,

                    // Source.
                    source: item.source,

                    // Chhoti image (nahi to image).
                    thumbnail: item.thumbnail || item.image,
                // object ka end
                })),
        // object ka end
        };
    // function ka end (yahan function band hota hai)
    }),
// call ka end: router.get(...) ke arguments yahan khatam
);

// ---------- 14, 15. Destination information + travel activities (Google Search) ----------
// GET /api/serp/info?q=Jaipur : Google Search se jagah ki jankari.
router.get(
    // argument: "/info"
    "/info",
    // wrap (upar ke call / list ka hissa)
    wrap(async (req) => {
        // Query ka text liya (max 140 akshar).
        const q = text(req.query.q, 140);

        // Agar query khaali hai to error throw.
        if (!q)
            // throw: error uthate hain, jo catch me pakda jata hai
            throw bad("Enter what to search.");

        // async/await: SerpApi ke google se search karwayi (1 din cache).
        const data = await serp(
            // argument: "google"
            "google",
            // argument: { q, hl: "en", gl: "in" }
            { q, hl: "en", gl: "in" },
            // argument: DAY
            DAY,
        // call ka end: serp(...) ke arguments yahan khatam
        );

        // Knowledge graph liya (na ho to null).
        const graph = data.knowledge_graph || null;

        // Facts ki list, shuru me khaali.
        const facts = [];

        // Agar knowledge graph hai to.
        if (graph) {
            // In keys ko facts me nahi lena.
            const skip = [
                // list ka item: "title"
                "title",
                // list ka item: "type"
                "type",
                // list ka item: "description"
                "description",
                // list ka item: "header_images"
                "header_images",
                // list ka item: "kgmid"
                "kgmid",
                // list ka item: "knowledge_graph_search_link"
                "knowledge_graph_search_link",
                // list ka item: "serpapi_knowledge_graph_search_link"
                "serpapi_knowledge_graph_search_link",
                // list ka item: "source"
                "source",
                // list ka item: "thumbnail"
                "thumbnail",
                // list ka item: "image"
                "image",
            // list (array) ka end
            ];

            // Graph ki har key par loop.
            Object.keys(graph).forEach((key) => {
                // Key skip list me ho ya 8 facts ho chuke hon to ise chhod do.
                if (skip.includes(key) || facts.length >= 8)
                    // return: function yahin rok dete hain
                    return;

                // Agar value chhoti (160 se kam) string hai to.
                if (
                    // typeof graph[key] === "string" &&
                    typeof graph[key] === "string" &&
                    // graph (upar ke call / list ka hissa)
                    graph[key].length < 160
                // if ka end
                ) {
                    // Fact me label (underscore ki jagah space) aur value jodi.
                    facts.push({
                        // label = key.replace(/_/g, " ")
                        label: key.replace(/_/g, " "),
                        // value = graph[key]
                        value: graph[key],
                    // object ka end
                    });
                // if block ka end
                }
            // function ka end (yahan function band hota hai)
            });
        // if block ka end
        }

        // Result wapas.
        return {
            // Knowledge graph ho to uska chhota data, nahi to null.
            knowledge: graph
                // ternary: shart sach ho to ye value / UI
                ? {
                      // Title.
                      title: graph.title,

                      // Type.
                      type: graph.type,

                      // Description.
                      description: graph.description,

                      // Source ka naam aur link (link ho to), nahi to null.
                      source:
                          // graph (upar ke call / list ka hissa)
                          graph.source && graph.source.link
                              // ternary: shart sach ho to ye value / UI
                              ? {
                                    // name = graph.source.name
                                    name: graph.source.name,
                                    // link = graph.source.link
                                    link: graph.source.link,
                                // object ka end
                                }
                              // ternary: shart galat ho to ye value / UI
                              : null,

                      // Pehli 4 header images.
                      images: (graph.header_images || [])
                          // .slice: list ke items par kaam karta hai
                          .slice(0, 4)
                          // .map: list ke items par kaam karta hai
                          .map((image) => image.image),

                      // Upar bani facts.
                      facts,
                  // object ka end
                  }
                // ternary: shart galat ho to ye value / UI
                : null,

            // Seedha jawab (answer ya snippet), nahi to null.
            answer: data.answer_box
                // ternary: shart sach ho to ye value / UI
                ? data.answer_box.answer ||
                  // data (upar ke call / list ka hissa)
                  data.answer_box.snippet ||
                  // value: null
                  null
                // ternary: shart galat ho to ye value / UI
                : null,

            // Pehle 6 search results.
            results: (data.organic_results || [])
                // .slice: list ke items par kaam karta hai
                .slice(0, 6)
                // .map: list ke items par kaam karta hai
                .map((item) => ({
                    // Title.
                    title: item.title,

                    // Link.
                    link: item.link,

                    // Chhota text.
                    snippet: item.snippet,

                    // Dikhne wala link.
                    source: item.displayed_link,
                // object ka end
                })),

            // Pehle 4 related sawal.
            questions: (data.related_questions || [])
                // .slice: list ke items par kaam karta hai
                .slice(0, 4)
                // .map: list ke items par kaam karta hai
                .map((item) => ({
                    // Sawal.
                    question: item.question,

                    // Jawab ka chhota text.
                    snippet: item.snippet,
                // object ka end
                })),
        // object ka end
        };
    // function ka end (yahan function band hota hai)
    }),
// call ka end: router.get(...) ke arguments yahan khatam
);

// ---------- 16. Events ----------
// GET /api/serp/events?city=Jaipur : shehar ke events.
router.get(
    // argument: "/events"
    "/events",
    // wrap (upar ke call / list ka hissa)
    wrap(async (req) => {
        // City liya (max 100 akshar).
        const city = text(req.query.city, 100);

        // Agar city khaali hai to error throw.
        if (!city)
            // throw: error uthate hain, jo catch me pakda jata hai
            throw bad("Enter a city.");

        // async/await: SerpApi se events maange (3 ghante cache).
        const data = await serp(
            // argument: "google_events"
            "google_events",
            // argument: { q: "Events in " + city }
            { q: "Events in " + city },
            // value: 3
            3 * HOUR,
        // call ka end: serp(...) ke arguments yahan khatam
        );

        // Pehle 16 events apne format me wapas.
        return {
            // events = (data.events_results || []) .slice(0,...
            events: (data.events_results || [])
                // .slice: list ke items par kaam karta hai
                .slice(0, 16)
                // .map: list ke items par kaam karta hai
                .map((event) => ({
                    // Event ka title.
                    title: event.title,

                    // Kab hai (text).
                    when: event.date && event.date.when,

                    // Shuru ki date.
                    start: event.date && event.date.start_date,

                    // Pata: list ho to comma se jodkar, nahi to jaisa hai.
                    address: Array.isArray(event.address)
                        // ternary: shart sach ho to ye value / UI
                        ? event.address.join(", ")
                        // ternary: shart galat ho to ye value / UI
                        : event.address,

                    // Venue ka naam.
                    venue: event.venue && event.venue.name,

                    // Chhoti photo.
                    thumbnail: event.thumbnail,

                    // Ticket ka link (ho to), nahi to event ka link.
                    ticketLink:
                        // event (upar ke call / list ka hissa)
                        event.ticket_info &&
                        // event (upar ke call / list ka hissa)
                        event.ticket_info[0]
                            // ternary: shart sach ho to ye value / UI
                            ? event.ticket_info[0].link
                            // ternary: shart galat ho to ye value / UI
                            : event.link,

                    // Description.
                    description: event.description,
                // object ka end
                })),
        // object ka end
        };
    // function ka end (yahan function band hota hai)
    }),
// call ka end: router.get(...) ke arguments yahan khatam
);

// Ye export hoti hai, ab ise backend/server.js me require kiya jata hai ("/api/serp" par lagta hai).
module.exports = router;
