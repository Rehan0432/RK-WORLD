// File: backend/services/fare.js
// Kaam: Service (helper): routes ke liye alag kaam karne wale functions ({ estimateFare }).
// Kahan call hoti hai: backend/routes/bookings.js
// Export: module.exports = { estimateFare }.

// require: { geocode, drivingRoute } ko project ki file "./geo" se laate hain
const { geocode, drivingRoute } = require("./geo");
// require: { getRates, priceFor } ko project ki file "./rates" se laate hain
const { getRates, priceFor } = require("./rates");

// Kahan call hota hai: haversineKm: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// Function haversineKm(a, b): ye kaam karta hai
function haversineKm(a, b) {
    // function banate hain
    const rad = (x) => (x * Math.PI) / 180;
    // dLat naam ka variable banate hain: rad(b.lat - a.lat)
    const dLat = rad(b.lat - a.lat);
    // dLon naam ka variable banate hain: rad(b.lon - a.lon)
    const dLon = rad(b.lon - a.lon);
    // h naam ka variable banate hain: Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math....
    const h =
        // Math (upar ke call / list ka hissa)
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        // Math (upar ke call / list ka hissa)
        Math.cos(rad(a.lat)) *
            // Math (upar ke call / list ka hissa)
            Math.cos(rad(b.lat)) *
            // Math (upar ke call / list ka hissa)
            Math.sin(dLon / 2) *
            // Math (upar ke call / list ka hissa)
            Math.sin(dLon / 2);
    // return: 6371 * 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1... wapas bhejte hain
    return (
        // value: 6371
        6371 * 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h))
        // return ke UI / value ka end
    );
    // function ka end (yahan function band hota hai)
}

// classFactor naam ka object (key: value ka data) banate hain
const classFactor = {
    // economy = 1
    economy: 1,
    // premium economy = 1.5
    "premium economy": 1.5,
    // business = 2.6
    business: 2.6,
    // first class = 4
    "first class": 4,
    // first = 4
    first: 4,
    // object ka end
};

// Kahan call hota hai: nightsBetween: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// Function nightsBetween(checkIn, checkOut): ye kaam karta hai
function nightsBetween(checkIn, checkOut) {
    // a ke liye naya Date object banate hain
    const a = new Date(checkIn);
    // b ke liye naya Date object banate hain
    const b = new Date(checkOut);
    // diff naam ka variable banate hain: Math.round((b - a) / 86400000)
    const diff = Math.round((b - a) / 86400000);
    // return: diff > 0 ? diff : 1 wapas bhejte hain
    return diff > 0 ? diff : 1;
    // function ka end (yahan function band hota hai)
}

// Kahan call hota hai: estimateFare: dusri files me call hota hai -> backend/routes/bookings.js; export hota hai aur backend/routes/bookings.js me import / require hota hai
// Function estimateFare(input): async/await use karta hai, isliye jawab aane tak ruk jata hai
async function estimateFare(input) {
    // kind naam ka variable banate hain: input.kind
    const kind = input.kind;
    // people naam ka variable banate hain: Math.min( Math.max(parseInt(input.travellers, 1...
    const people = Math.min(
        // Math (upar ke call / list ka hissa)
        Math.max(parseInt(input.travellers, 10) || 1, 1),
        // argument: 9
        9,
        // call ka end: Math.min(...) ke arguments yahan khatam
    );
    // lines naam ki list (array) banate hain
    const lines = [];

    // if: agar kind === "hotel" to neeche ka kaam hota hai
    if (kind === "hotel") {
        // rooms naam ka variable banate hain: Math.min( Math.max(parseInt(input.rooms, 10) ||...
        const rooms = Math.min(
            // Math (upar ke call / list ka hissa)
            Math.max(parseInt(input.rooms, 10) || 1, 1),
            // argument: 9
            9,
            // call ka end: Math.min(...) ke arguments yahan khatam
        );
        // nights naam ka variable banate hain: nightsBetween( input.checkIn, input.checkOut, )
        const nights = nightsBetween(
            // input (upar ke call / list ka hissa)
            input.checkIn,
            // input (upar ke call / list ka hissa)
            input.checkOut,
            // call ka end: nightsBetween(...) ke arguments yahan khatam
        );
        // base naam ka variable banate hain: 4500 * rooms * nights
        const base = 4500 * rooms * nights;
        // lines.push ko call karte hain
        lines.push({
            // label = rooms + " room x " + nights + " night"
            label: rooms + " room x " + nights + " night",
            // amount = base
            amount: base,
            // object ka end
        });
        // tax naam ka variable banate hain: Math.round(base * 0.12)
        const tax = Math.round(base * 0.12);
        // lines.push ko call karte hain
        lines.push({ label: "Taxes (12%)", amount: tax });
        // return: { distanceKm: 0, lines: lines, total: base + ta... wapas bhejte hain
        return {
            // distanceKm = 0
            distanceKm: 0,
            // lines = lines
            lines: lines,
            // total = base + tax
            total: base + tax,
            // currency = "INR"
            currency: "INR",
            // object ka end
        };
        // if block ka end
    }

    // async/await: jawab aane tak ruk kar from me rakhte hain
    const from = await geocode(
        // String (upar ke call / list ka hissa)
        String(input.from || "").slice(0, 120),
        // call ka end: geocode(...) ke arguments yahan khatam
    );
    // async/await: jawab aane tak ruk kar to me rakhte hain
    const to = await geocode(
        // String (upar ke call / list ka hissa)
        String(input.to || "").slice(0, 120),
        // call ka end: geocode(...) ke arguments yahan khatam
    );
    // if: agar !from || !to to neeche ka kaam hota hai
    if (!from || !to) {
        // error ke liye naya Error object banate hain
        const error = new Error(
            // argument: "From ya To ki jagah nahi mili. Spell...
            "From ya To ki jagah nahi mili. Spelling check karo (jaise Delhi, Jaipur).",
            // new object banane ke arguments ka end
        );
        // error.status me nayi value rakhte hain
        error.status = 400;
        // throw: error uthate hain, jo catch me pakda jata hai
        throw error;
        // if block ka end
    }

    // async/await: jawab aane tak ruk kar rates me rakhte hain
    const rates = await getRates();
    // distanceKm naam ka variable banate hain: 0
    let distanceKm = 0;
    // base naam ka variable banate hain: 0
    let base = 0;

    // if: agar kind === "flight" to neeche ka kaam hota hai
    if (kind === "flight") {
        // distanceKm me nayi value rakhte hain
        distanceKm = Math.round(haversineKm(from, to));
        // factor naam ka variable banate hain: classFactor[ String(input.classType || "").toLo...
        const factor =
            // classFactor (upar ke call / list ka hissa)
            classFactor[
                // String (upar ke call / list ka hissa)
                String(input.classType || "").toLowerCase()
                // ye bracket upar ke block / call ko band karta hai
            ] || 1;
        // perPerson naam ka variable banate hain: Math.max( 2400, Math.round((distanceKm * 6.5 * ...
        const perPerson = Math.max(
            // argument: 2400
            2400,
            // Math (upar ke call / list ka hissa)
            Math.round((distanceKm * 6.5 * factor) / 10) * 10,
            // call ka end: Math.max(...) ke arguments yahan khatam
        );
        // base me nayi value rakhte hain
        base = perPerson * people;
        // lines.push ko call karte hain
        lines.push({
            // label = (input.classType || "Economy") + " fa...
            label:
                // (input.classType || "Economy") +
                (input.classType || "Economy") +
                // value: " fare x "
                " fare x " +
                // people (upar ke call / list ka hissa)
                people,
            // amount = base
            amount: base,
            // object ka end
        });
        // extra naam ka variable banate hain: input.extraBag && !/no extra/i.test(input.extra...
        const extra =
            // input (upar ke call / list ka hissa)
            input.extraBag && !/no extra/i.test(input.extraBag)
                // ternary: shart sach ho to ye value / UI
                ? // ternary: shart sach ho to ye value / UI
                  // value: 900
                  900 * people
                // ternary: shart galat ho to ye value / UI
                : // ternary: shart galat ho to ye value / UI
                  // value: 0
                  0;
        // if: agar extra to neeche ka kaam hota hai
        if (extra) {
            // lines.push ko call karte hain
            lines.push({
                // label = "Extra baggage"
                label: "Extra baggage",
                // amount = extra
                amount: extra,
                // object ka end
            });
            // base me nayi value rakhte hain
            base += extra;
            // if block ka end
        }
        // fee naam ka variable banate hain: 350 * people
        const fee = 350 * people;
        // lines.push ko call karte hain
        lines.push({
            // label = "Airport and convenience fee"
            label: "Airport and convenience fee",
            // amount = fee
            amount: fee,
            // object ka end
        });
        // base me nayi value rakhte hain
        base += fee;
        // else: agar upar ki shart galat ho to ye chalta hai
    } else {
        // async/await: jawab aane tak ruk kar route me rakhte hain
        const route = await drivingRoute(from, to);
        // if: agar !route to neeche ka kaam hota hai
        if (!route) {
            // error ke liye naya Error object banate hain
            const error = new Error(
                // argument: "In dono jagah ke beech road route na...
                "In dono jagah ke beech road route nahi mila.",
                // new object banane ke arguments ka end
            );
            // error.status me nayi value rakhte hain
            error.status = 400;
            // throw: error uthate hain, jo catch me pakda jata hai
            throw error;
            // if block ka end
        }
        // distanceKm me nayi value rakhte hain
        distanceKm = Math.round(route.distanceKm);
        // if: agar kind === "bus" to neeche ka kaam hota hai
        if (kind === "bus") {
            // base me nayi value rakhte hain
            base =
                // Math (upar ke call / list ka hissa)
                Math.max(150, priceFor(distanceKm, rates.bus)) *
                // people (upar ke call / list ka hissa)
                people;
            // lines.push ko call karte hain
            lines.push({
                // label = "Bus fare x " + people
                label: "Bus fare x " + people,
                // amount = base
                amount: base,
                // object ka end
            });
            // else: agar upar ki shart galat ho to ye chalta hai
        } else if (kind === "train") {
            // base me nayi value rakhte hain
            base =
                // Math (upar ke call / list ka hissa)
                Math.max(
                    // argument: 100
                    100,
                    // priceFor (upar ke call / list ka hissa)
                    priceFor(distanceKm, rates.train),
                    // call ka end: Math.max(...) ke arguments yahan khatam
                ) * people;
            // lines.push ko call karte hain
            lines.push({
                // label = "Train fare x " + people
                label: "Train fare x " + people,
                // amount = base
                amount: base,
                // object ka end
            });
            // else: agar upar ki shart galat ho to ye chalta hai
        } else {
            // rate naam ka variable banate hain: rates.cabSuv
            let rate = rates.cabSuv;
            // if: agar input.vehicle === "Hatchback" to neeche ka kaam hota hai
            if (input.vehicle === "Hatchback") {
                // rate me nayi value rakhte hain
                rate = rates.cabMini;
                // if block ka end
            }
            // if: agar input.vehicle === "Sedan" to neeche ka kaam hota hai
            if (input.vehicle === "Sedan") {
                // rate me nayi value rakhte hain
                rate = rates.cabSedan;
                // if block ka end
            }
            // base me nayi value rakhte hain
            base = Math.max(800, priceFor(distanceKm, rate));
            // lines.push ko call karte hain
            lines.push({
                // label = (input.vehicle || "SUV") + " rental (...
                label:
                    // (input.vehicle || "SUV") +
                    (input.vehicle || "SUV") +
                    // value: " rental ("
                    " rental (" +
                    // distanceKm (upar ke call / list ka hissa)
                    distanceKm +
                    // value: " km)"
                    " km)",
                // amount = base
                amount: base,
                // object ka end
            });
            // if block ka end
        }
        // if block ka end
    }

    // gst naam ka variable banate hain: Math.round(base * 0.05)
    const gst = Math.round(base * 0.05);
    // lines.push ko call karte hain
    lines.push({ label: "GST (5%)", amount: gst });
    // return: { distanceKm: distanceKm, lines: lines, total: ... wapas bhejte hain
    return {
        // distanceKm = distanceKm
        distanceKm: distanceKm,
        // lines = lines
        lines: lines,
        // total = base + gst
        total: base + gst,
        // currency = "INR"
        currency: "INR",
        // object ka end
    };
    // function ka end (yahan function band hota hai)
}

// module.exports: ye export hoti hai, dusri files isse require karti hain
module.exports = { estimateFare };
