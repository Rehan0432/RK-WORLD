// File: backend/services/ticket.js
// Kaam: Service (helper): routes ke liye alag kaam karne wale functions ({ makeTicketPdf, seatList, thingsToCarry, schedule, routeText, prettyDate, money, hashNumber, }).
// Kahan call hoti hai: backend/routes/bookings.js, backend/services/tripMail.js
// Export: module.exports = { makeTicketPdf, seatList, thingsToCarry, schedule, routeText, prettyDate, money, hashNumber, }.

// require: PDFDocument ko package "pdfkit" se laate hain
const PDFDocument = require("pdfkit");
// require: path ko package "path" se laate hain
const path = require("path");
// require: fs ko package "fs" se laate hain
const fs = require("fs");

// LOGO naam ka variable banate hain: path.join(__dirname, "../assets/logo-round.png")
const LOGO = path.join(__dirname, "../assets/logo-round.png");
// DEP_SLOTS naam ki list (array) banate hain
const DEP_SLOTS = [
    // list ka item: "05:40"
    "05:40",
    // list ka item: "06:55"
    "06:55",
    // list ka item: "08:10"
    "08:10",
    // list ka item: "09:45"
    "09:45",
    // list ka item: "11:20"
    "11:20",
    // list ka item: "13:05"
    "13:05",
    // list ka item: "15:30"
    "15:30",
    // list ka item: "17:15"
    "17:15",
    // list ka item: "19:40"
    "19:40",
    // list ka item: "21:25"
    "21:25",
    // list (array) ka end
];

// Kahan call hota hai: hashNumber: sirf isi file ke andar call hota hai; export hota hai aur backend/routes/bookings.js, backend/services/tripMail.js me import / require hota hai
// Function hashNumber(text): ye kaam karta hai
function hashNumber(text) {
    // total naam ka variable banate hain: 0
    let total = 0;
    // String().split().forEach ko call karte hain
    String(text)
        // chain: pichle result par .split call karte hain
        .split("")
        // .forEach: list ke items par kaam karta hai
        .forEach((letter) => {
            // total me nayi value rakhte hain
            total =
                // (total * 31 + letter.charCodeAt(0)) % 1000003;
                (total * 31 + letter.charCodeAt(0)) % 1000003;
            // function ka end (yahan function band hota hai)
        });
    // return: total wapas bhejte hain
    return total;
    // function ka end (yahan function band hota hai)
}

// Kahan call hota hai: money: dusri files me call hota hai -> backend/routes/bookings.js, backend/services/tripMail.js; export hota hai aur backend/routes/bookings.js, backend/services/tripMail.js me import / require hota hai
// Function money(value, currency): ye kaam karta hai
function money(value, currency) {
    // return: (currency === "INR" || !currency ? "Rs. " : cur... wapas bhejte hain
    return (
        // (currency === "INR" || !currency
        (currency === "INR" || !currency
            // ternary: shart sach ho to ye value / UI
            ? // ternary: shart sach ho to ye value / UI
              // value: "Rs. "
              "Rs. "
            // ternary: shart galat ho to ye value / UI
            : // ternary: shart galat ho to ye value / UI
              // currency (upar ke call / list ka hissa)
              currency + " ") +
        // Number (upar ke call / list ka hissa)
        Number(value || 0).toLocaleString("en-IN")
        // return ke UI / value ka end
    );
    // function ka end (yahan function band hota hai)
}

// Kahan call hota hai: prettyDate: dusri files me call hota hai -> backend/services/tripMail.js; export hota hai aur backend/routes/bookings.js, backend/services/tripMail.js me import / require hota hai
// Function prettyDate(value): ye kaam karta hai
function prettyDate(value) {
    // if: agar !value to neeche ka kaam hota hai
    if (!value) {
        // return: "To be confirmed" wapas bhejte hain
        return "To be confirmed";
        // if block ka end
    }
    // d ke liye naya Date object banate hain
    const d = new Date(value);
    // if: agar isNaN(d.getTime()) to neeche ka kaam hota hai
    if (isNaN(d.getTime())) {
        // return: String(value) wapas bhejte hain
        return String(value);
        // if block ka end
    }
    // return: d.toLocaleDateString("en-IN", { weekday: "short... wapas bhejte hain
    return d.toLocaleDateString("en-IN", {
        // weekday = "short"
        weekday: "short",
        // day = "2-digit"
        day: "2-digit",
        // month = "short"
        month: "short",
        // year = "numeric"
        year: "numeric",
        // object ka end
    });
    // function ka end (yahan function band hota hai)
}

// Kahan call hota hai: departureTime: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// Function departureTime(booking): ye kaam karta hai
function departureTime(booking) {
    // return: DEP_SLOTS[ hashNumber(String(booking._id)) % DE... wapas bhejte hain
    return DEP_SLOTS[
        // hashNumber (upar ke call / list ka hissa)
        hashNumber(String(booking._id)) % DEP_SLOTS.length
        // ye bracket upar ke block / call ko band karta hai
    ];
    // function ka end (yahan function band hota hai)
}

// Kahan call hota hai: leaveEarlyBy: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// Function leaveEarlyBy(kind, scope): ye kaam karta hai
function leaveEarlyBy(kind, scope) {
    // if: agar kind === "flight" to neeche ka kaam hota hai
    if (kind === "flight") {
        // return: scope === "international" ? "3 hours" : "2 hours" wapas bhejte hain
        return scope === "international"
            // ternary: shart sach ho to ye value / UI
            ? // ternary: shart sach ho to ye value / UI
              // value: "3 hours"
              "3 hours"
            // ternary: shart galat ho to ye value / UI
            : // ternary: shart galat ho to ye value / UI
              // value: "2 hours"
              "2 hours";
        // if block ka end
    }
    // if: agar kind === "train" to neeche ka kaam hota hai
    if (kind === "train") {
        // return: "45 minutes" wapas bhejte hain
        return "45 minutes";
        // if block ka end
    }
    // if: agar kind === "bus" to neeche ka kaam hota hai
    if (kind === "bus") {
        // return: "30 minutes" wapas bhejte hain
        return "30 minutes";
        // if block ka end
    }
    // return: "15 minutes" wapas bhejte hain
    return "15 minutes";
    // function ka end (yahan function band hota hai)
}

// Kahan call hota hai: seatList: dusri files me call hota hai -> backend/routes/bookings.js; export hota hai aur backend/routes/bookings.js, backend/services/tripMail.js me import / require hota hai
// Function seatList(kind, count, taken, preference): ye kaam karta hai
// isValidSeat: user ki chuni hui seat ka format sahi hai ya nahi.
// Kahan call hota hai: routes/bookings.js (seat picks check) aur isi file ka seatList.
function isValidSeat(kind, seat) {
    // Flight: 6A se 33F tak.
    if (kind === "flight") {
        const m = /^(\d{1,2})([A-F])$/.exec(seat);
        return Boolean(m) && Number(m[1]) >= 6 && Number(m[1]) <= 33;
    }
    // Bus: L1-L18 ya U1-U18.
    if (kind === "bus") {
        const m = /^([LU])(\d{1,2})$/.exec(seat);
        return Boolean(m) && Number(m[2]) >= 1 && Number(m[2]) <= 18;
    }
    // Train: B1/B2/B3/A1 coach aur 1-72 berth.
    if (kind === "train") {
        const m = /^(B1|B2|B3|A1)\/(\d{1,2})$/.exec(seat);
        return Boolean(m) && Number(m[2]) >= 1 && Number(m[2]) <= 72;
    }
    // Baaki services me seat nahi chuni jati.
    return false;
}

// seatList: seats deta hai. picks = user ki chuni hui seats (pehle wahi di jati hain agar khaali hon).
function seatList(kind, count, taken, preference, picks) {
    // seats naam ki list (array) banate hain
    const seats = [];
    // used ke liye naya Set object banate hain
    const used = new Set(taken);
    // User ki chuni hui seats pehle do (agar sahi hain aur khaali hain).
    (picks || []).forEach((pick) => {
        // pick ko saaf karo.
        const seat = String(pick || "").trim().toUpperCase();
        // Valid, khaali aur abhi count poora nahi hua to le lo.
        if (seats.length < count && isValidSeat(kind, seat) && !used.has(seat)) {
            used.add(seat);
            seats.push(seat);
        }
    });
    // guard naam ka variable banate hain: 0
    let guard = 0;
    // loop: baar baar chalta hai
    while (seats.length < count && guard < 500) {
        // ye expression chalta hai: guard++
        guard++;
        // seat naam ka variable banate hain: ""
        let seat = "";
        // if: agar kind === "flight" to neeche ka kaam hota hai
        if (kind === "flight") {
            // row naam ka variable banate hain: 6 + Math.floor(Math.random() * 28)
            const row = 6 + Math.floor(Math.random() * 28);
            // letters naam ka variable banate hain: "ABCDEF"
            let letters = "ABCDEF";
            // if: agar /window/i.test(preference) to neeche ka kaam hota hai
            if (/window/i.test(preference)) {
                // letters me nayi value rakhte hain
                letters = "AF";
                // if block ka end
            }
            // if: agar /aisle/i.test(preference) to neeche ka kaam hota hai
            if (/aisle/i.test(preference)) {
                // letters me nayi value rakhte hain
                letters = "CD";
                // if block ka end
            }
            // seat me nayi value rakhte hain
            seat =
                // row (upar ke call / list ka hissa)
                row +
                // letters (upar ke call / list ka hissa)
                letters[
                    // Math (upar ke call / list ka hissa)
                    Math.floor(Math.random() * letters.length)
                    // ye bracket upar ke block / call ko band karta hai
                ];
            // else: agar upar ki shart galat ho to ye chalta hai
        } else if (kind === "bus") {
            // deck naam ka variable banate hain: Math.random() < 0.5 ? "L" : "U"
            const deck = Math.random() < 0.5 ? "L" : "U";
            // number naam ka variable banate hain: 1 + Math.floor(Math.random() * 18)
            const number = 1 + Math.floor(Math.random() * 18);
            // seat me nayi value rakhte hain
            seat = deck + number;
            // else: agar upar ki shart galat ho to ye chalta hai
        } else if (kind === "train") {
            // coach naam ka variable banate hain: ["B1", "B2", "B3", "A1"][ Math.floor(Math.rando...
            const coach = ["B1", "B2", "B3", "A1"][
                // Math (upar ke call / list ka hissa)
                Math.floor(Math.random() * 4)
                // ye bracket upar ke block / call ko band karta hai
            ];
            // berth naam ka variable banate hain: 1 + Math.floor(Math.random() * 72)
            const berth = 1 + Math.floor(Math.random() * 72);
            // seat me nayi value rakhte hain
            seat = coach + "/" + berth;
            // else: agar upar ki shart galat ho to ye chalta hai
        } else if (kind === "hotel") {
            // seat me nayi value rakhte hain
            seat =
                // value: "Room "
                "Room " +
                // (100 +
                (100 +
                    // Math (upar ke call / list ka hissa)
                    Math.floor(Math.random() * 6) * 100 +
                    // value: 1
                    1 +
                    // Math (upar ke call / list ka hissa)
                    Math.floor(Math.random() * 20));
            // if block ka end
        }
        // if: agar seat && !used.has(seat) to neeche ka kaam hota hai
        if (seat && !used.has(seat)) {
            // used.add ko call karte hain
            used.add(seat);
            // seats.push ko call karte hain
            seats.push(seat);
            // if block ka end
        }
        // loop ka end
    }
    // return: seats wapas bhejte hain
    return seats;
    // function ka end (yahan function band hota hai)
}

// Kahan call hota hai: thingsToCarry: dusri files me call hota hai -> backend/services/tripMail.js; export hota hai aur backend/routes/bookings.js, backend/services/tripMail.js me import / require hota hai
// Function thingsToCarry(booking): ye kaam karta hai
function thingsToCarry(booking) {
    // d naam ka variable banate hain: booking.details || {}
    const d = booking.details || {};
    // kind naam ka variable banate hain: booking.kind
    const kind = booking.kind;
    // list naam ki list (array) banate hain
    const list = [];
    // if: agar kind === "flight" to neeche ka kaam hota hai
    if (kind === "flight") {
        // list.push ko call karte hain
        list.push(
            // argument: "Government photo ID for every travel...
            "Government photo ID for every traveller (Aadhaar, driving licence, voter ID or passport)",
            // call ka end: list.push(...) ke arguments yahan khatam
        );
        // if: agar d.flightScope === "international" to neeche ka kaam hota hai
        if (d.flightScope === "international") {
            // list.push ko call karte hain
            list.push(
                // argument: "Passport valid for at least 6 months...
                "Passport valid for at least 6 months and a valid visa for the destination",
                // call ka end: list.push(...) ke arguments yahan khatam
            );
            // if block ka end
        }
        // list.push ko call karte hain
        list.push(
            // argument: "This ticket (PDF or printout) for we...
            "This ticket (PDF or printout) for web check-in and the bag drop counter",
            // call ka end: list.push(...) ke arguments yahan khatam
        );
        // list.push ko call karte hain
        list.push(
            // value: "Cabin bag within airline limits and ...
            "Cabin bag within airline limits and checked bag within " +
                // argument: "Cabin bag within airline limits and ...
                (d.bags || "15 kg"),
            // call ka end: list.push(...) ke arguments yahan khatam
        );
        // list.push ko call karte hain
        list.push(
            // argument: "Power bank in your cabin bag only, l...
            "Power bank in your cabin bag only, liquids under 100 ml",
            // call ka end: list.push(...) ke arguments yahan khatam
        );
        // else: agar upar ki shart galat ho to ye chalta hai
    } else if (kind === "bus") {
        // list.push ko call karte hain
        list.push("Government photo ID of the traveller");
        // list.push ko call karte hain
        list.push("This ticket on your phone or as a printout");
        // list.push ko call karte hain
        list.push(
            // argument: "Water bottle, light jacket for the A...
            "Water bottle, light jacket for the AC, charger and some cash",
            // call ka end: list.push(...) ke arguments yahan khatam
        );
        // else: agar upar ki shart galat ho to ye chalta hai
    } else if (kind === "train") {
        // list.push ko call karte hain
        list.push(
            // argument: "Original government photo ID of the ...
            "Original government photo ID of the traveller",
            // call ka end: list.push(...) ke arguments yahan khatam
        );
        // list.push ko call karte hain
        list.push("This ticket on your phone or as a printout");
        // list.push ko call karte hain
        list.push(
            // argument: "Bedsheet or light blanket, water, sn...
            "Bedsheet or light blanket, water, snacks and a charger",
            // call ka end: list.push(...) ke arguments yahan khatam
        );
        // else: agar upar ki shart galat ho to ye chalta hai
    } else if (kind === "car") {
        // list.push ko call karte hain
        list.push(
            // argument: "Original driving licence of the driv...
            "Original driving licence of the driver and a second government ID",
            // call ka end: list.push(...) ke arguments yahan khatam
        );
        // list.push ko call karte hain
        list.push("This ticket and the payment confirmation");
        // list.push ko call karte hain
        list.push(
            // argument: "Fuel and toll money, phone mount and...
            "Fuel and toll money, phone mount and charger",
            // call ka end: list.push(...) ke arguments yahan khatam
        );
        // else: agar upar ki shart galat ho to ye chalta hai
    } else if (kind === "hotel") {
        // list.push ko call karte hain
        list.push(
            // argument: "Government photo ID of every guest (...
            "Government photo ID of every guest (required at check-in)",
            // call ka end: list.push(...) ke arguments yahan khatam
        );
        // list.push ko call karte hain
        list.push("This booking confirmation");
        // list.push ko call karte hain
        list.push(
            // argument: "Cash or card for incidentals and a t...
            "Cash or card for incidentals and a travel adapter",
            // call ka end: list.push(...) ke arguments yahan khatam
        );
        // else: agar upar ki shart galat ho to ye chalta hai
    } else {
        // list.push ko call karte hain
        list.push("Government photo ID and this confirmation");
        // if block ka end
    }
    // return: list wapas bhejte hain
    return list;
    // function ka end (yahan function band hota hai)
}

// Kahan call hota hai: schedule: dusri files me call hota hai -> backend/services/tripMail.js; export hota hai aur backend/routes/bookings.js, backend/services/tripMail.js me import / require hota hai
// Function schedule(booking): ye kaam karta hai
function schedule(booking) {
    // d naam ka variable banate hain: booking.details || {}
    const d = booking.details || {};
    // time naam ka variable banate hain: departureTime(booking)
    const time = departureTime(booking);
    // early naam ka variable banate hain: leaveEarlyBy(booking.kind, d.flightScope)
    const early = leaveEarlyBy(booking.kind, d.flightScope);
    // parts naam ka variable banate hain: time.split(":").map(Number)
    const parts = time.split(":").map(Number);
    // startMinutes naam ka variable banate hain: parts[0] * 60 + parts[1]
    const startMinutes = parts[0] * 60 + parts[1];
    // earlyMinutes naam ka variable banate hain: early.startsWith("3") ? 180 : early.startsWith(...
    const earlyMinutes = early.startsWith("3")
        // ternary: shart sach ho to ye value / UI
        ? // ternary: shart sach ho to ye value / UI
          // value: 180
          180
        // ternary: shart galat ho to ye value / UI
        : // ternary: shart galat ho to ye value / UI
          // early (upar ke call / list ka hissa)
          early.startsWith("2")
          // ternary: shart sach ho to ye value / UI
          ? // ternary: shart sach ho to ye value / UI
            // value: 120
            120
          // ternary: shart galat ho to ye value / UI
          : // ternary: shart galat ho to ye value / UI
            // early (upar ke call / list ka hissa)
            early.startsWith("45")
            // ternary: shart sach ho to ye value / UI
            ? // ternary: shart sach ho to ye value / UI
              // value: 45
              45
            // ternary: shart galat ho to ye value / UI
            : // ternary: shart galat ho to ye value / UI
              // early (upar ke call / list ka hissa)
              early.startsWith("30")
              // ternary: shart sach ho to ye value / UI
              ? // ternary: shart sach ho to ye value / UI
                // value: 30
                30
              // ternary: shart galat ho to ye value / UI
              : // ternary: shart galat ho to ye value / UI
                // value: 15
                15;
    // reachBy naam ka variable banate hain: startMinutes - earlyMinutes
    const reachBy = startMinutes - earlyMinutes;
    // leaveHome naam ka variable banate hain: reachBy - 60
    const leaveHome = reachBy - 60;
    // Function clock(total): ye kaam karta hai
    function clock(total) {
        // m naam ka variable banate hain: total
        let m = total;
        // if: agar m < 0 to neeche ka kaam hota hai
        if (m < 0) {
            // m me nayi value rakhte hain
            m += 1440;
            // if block ka end
        }
        // return: String(Math.floor(m / 60) % 24).padStart(2, "0"... wapas bhejte hain
        return (
            // String (upar ke call / list ka hissa)
            String(Math.floor(m / 60) % 24).padStart(2, "0") +
            // value: ":"
            ":" +
            // String (upar ke call / list ka hissa)
            String(m % 60).padStart(2, "0")
            // return ke UI / value ka end
        );
        // function ka end (yahan function band hota hai)
    }
    // return: { departure: time, reachBy: clock(reachBy), lea... wapas bhejte hain
    return {
        // departure = time
        departure: time,
        // reachBy = clock(reachBy)
        reachBy: clock(reachBy),
        // leaveHome = clock(leaveHome)
        leaveHome: clock(leaveHome),
        // early = early
        early: early,
        // object ka end
    };
    // function ka end (yahan function band hota hai)
}

// Kahan call hota hai: routeText: dusri files me call hota hai -> backend/routes/bookings.js, backend/services/tripMail.js; export hota hai aur backend/routes/bookings.js, backend/services/tripMail.js me import / require hota hai
// Function routeText(booking): ye kaam karta hai
function routeText(booking) {
    // d naam ka variable banate hain: booking.details || {}
    const d = booking.details || {};
    // if: agar booking.kind === "hotel" to neeche ka kaam hota hai
    if (booking.kind === "hotel") {
        // return: d.destination || booking.destination || "Hotel ... wapas bhejte hain
        return (
            // d (upar ke call / list ka hissa)
            d.destination || booking.destination || "Hotel stay"
            // return ke UI / value ka end
        );
        // if block ka end
    }
    // return: (d.from || "Origin") + " to " + (d.to || bookin... wapas bhejte hain
    return (
        // (d.from || "Origin") +
        (d.from || "Origin") +
        // value: " to "
        " to " +
        // (d.to || booking.destination || "Destination")
        (d.to || booking.destination || "Destination")
        // return ke UI / value ka end
    );
    // function ka end (yahan function band hota hai)
}

// Kahan call hota hai: makeTicketPdf: dusri files me call hota hai -> backend/routes/bookings.js; export hota hai aur backend/routes/bookings.js, backend/services/tripMail.js me import / require hota hai
// Function makeTicketPdf(booking, user): ye kaam karta hai
function makeTicketPdfInner(booking, user, qr) {
    // return: new Promise((resolve, reject) => { const doc = ... wapas bhejte hain
    return new Promise((resolve, reject) => {
        // doc ke liye naya PDFDocument object banate hain
        const doc = new PDFDocument({ size: "A4", margin: 44 });
        // chunks naam ki list (array) banate hain
        const chunks = [];
        // doc.on ko call karte hain
        doc.on("data", (c) => chunks.push(c));
        // doc.on ko call karte hain
        doc.on("end", () => resolve(Buffer.concat(chunks)));
        // doc.on ko call karte hain
        doc.on("error", reject);

        // d naam ka variable banate hain: booking.details || {}
        const d = booking.details || {};
        // plan naam ka variable banate hain: schedule(booking)
        const plan = schedule(booking);
        // gold naam ka variable banate hain: "#b08d57"
        const gold = "#b08d57";
        // green naam ka variable banate hain: "#17301f"
        const green = "#17301f";

        // doc.rect().fill ko call karte hain
        doc.rect(0, 0, 595, 120).fill(green);
        // if: agar fs.existsSync(LOGO) to neeche ka kaam hota hai
        if (fs.existsSync(LOGO)) {
            // doc.image ko call karte hain
            doc.image(LOGO, 44, 28, { width: 62 });
            // if block ka end
        }
        // doc.fillColor().fontSize().text ko call karte hain
        doc.fillColor("#ffffff")
            // chain: pichle result par .fontSize call karte hain
            .fontSize(26)
            // chain: pichle result par .text call karte hain
            .text("RK World", 122, 34);
        // doc.fontSize().fillColor().text ko call karte hain
        doc.fontSize(9)
            // chain: pichle result par .fillColor call karte hain
            .fillColor("#e6c997")
            // chain: pichle result par .text call karte hain
            .text("E-TICKET / BOOKING CONFIRMATION", 122, 70, {
                // characterSpacing = 2
                characterSpacing: 2,
                // object ka end
            });
        // doc.rect().fill ko call karte hain
        doc.rect(0, 120, 595, 4).fill(gold);

        // doc.fillColor().fontSize().text ko call karte hain
        doc.fillColor(green)
            // chain: pichle result par .fontSize call karte hain
            .fontSize(11)
            // chain: pichle result par .text call karte hain
            .text("BOOKING REFERENCE", 44, 148);
        // doc.fontSize().text ko call karte hain
        doc.fontSize(24).text(
            // booking (upar ke call / list ka hissa)
            booking.ticketNo ||
                // String (upar ke call / list ka hissa)
                String(booking._id).slice(-8).toUpperCase(),
            // argument: 44
            44,
            // argument: 164
            164,
            // call ka end: doc.fontSize().text(...) ke arguments yahan khatam
        );
        // doc.fontSize().fillColor().text ko call karte hain
        doc.fontSize(11)
            // chain: pichle result par .fillColor call karte hain
            .fillColor("#6b6f64")
            // chain: pichle result par .text call karte hain
            .text("PNR / Confirmation no.", 330, 148);
        // doc.fontSize().fillColor().text ko call karte hain
        doc.fontSize(24)
            // chain: pichle result par .fillColor call karte hain
            .fillColor(green)
            // chain: pichle result par .text call karte hain
            .text(booking.pnr || "-", 330, 164);

        // doc.moveTo().lineTo().strokeColor().stroke ko call karte hain
        doc.moveTo(44, 204)
            // chain: pichle result par .lineTo call karte hain
            .lineTo(551, 204)
            // chain: pichle result par .strokeColor call karte hain
            .strokeColor("#ddd3bb")
            // chain: pichle result par .stroke call karte hain
            .stroke();

        // doc.fillColor().fontSize().text ko call karte hain
        doc.fillColor("#6b6f64")
            // chain: pichle result par .fontSize call karte hain
            .fontSize(10)
            // chain: pichle result par .text call karte hain
            .text(
                // booking (upar ke call / list ka hissa)
                booking.kind.toUpperCase() + " TICKET",
                // argument: 44
                44,
                // argument: 218
                218,
                // call ka end: doc.fillColor().fontSize()....(...) ke arguments yahan khatam
            );
        // doc.fillColor().fontSize().text ko call karte hain
        doc.fillColor(green)
            // chain: pichle result par .fontSize call karte hain
            .fontSize(20)
            // chain: pichle result par .text call karte hain
            .text(routeText(booking), 44, 234, { width: 507 });

        // top naam ka variable banate hain: 278
        const top = 278;
        // cells naam ki list (array) banate hain
        const cells = [
            // list ka item: ["DATE", prettyDate(booking.travelDate)]
            ["DATE", prettyDate(booking.travelDate)],
            // list ka item: [ "DEPARTURE", booking.kind === "hote...
            [
                // list ka item: "DEPARTURE"
                "DEPARTURE",
                // booking (upar ke call / list ka hissa)
                booking.kind === "hotel"
                    // ternary: shart sach ho to ye value / UI
                    ? // ternary: shart sach ho to ye value / UI
                      // value: "Check-in from 14:00"
                      "Check-in from 14:00"
                    // ternary: shart galat ho to ye value / UI
                    : // ternary: shart galat ho to ye value / UI
                      // plan (upar ke call / list ka hissa)
                      plan.departure,
                // list (array) ka end
            ],
            // list ka item: [ booking.kind === "hotel" ? "CHECK-O...
            [
                // booking (upar ke call / list ka hissa)
                booking.kind === "hotel"
                    // ternary: shart sach ho to ye value / UI
                    ? // ternary: shart sach ho to ye value / UI
                      // value: "CHECK-OUT"
                      "CHECK-OUT"
                    // ternary: shart galat ho to ye value / UI
                    : // ternary: shart galat ho to ye value / UI
                      // value: "CLASS / TYPE"
                      "CLASS / TYPE",
                // booking (upar ke call / list ka hissa)
                booking.kind === "hotel"
                    // ternary: shart sach ho to ye value / UI
                    ? // ternary: shart sach ho to ye value / UI
                      // prettyDate (upar ke call / list ka hissa)
                      prettyDate(d.checkOut)
                    // ternary: shart galat ho to ye value / UI
                    : // ternary: shart galat ho to ye value / UI
                      // d (upar ke call / list ka hissa)
                      d.classType || d.vehicle || "Standard",
                // list (array) ka end
            ],
            // list ka item: ["PASSENGERS", String(booking.passeng...
            ["PASSENGERS", String(booking.passengers.length)],
            // list (array) ka end
        ];
        // cells.forEach ko call karte hain
        cells.forEach((cell, i) => {
            // x naam ka variable banate hain: 44 + i * 127
            const x = 44 + i * 127;
            // doc.rect().fillAndStroke ko call karte hain
            doc.rect(x, top, 121, 56).fillAndStroke(
                // argument: "#faf6ea"
                "#faf6ea",
                // argument: "#e8dfc6"
                "#e8dfc6",
                // call ka end: doc.rect().fillAndStroke(...) ke arguments yahan khatam
            );
            // doc.fillColor().fontSize().text ko call karte hain
            doc.fillColor("#8f6f3c")
                // chain: pichle result par .fontSize call karte hain
                .fontSize(8)
                // chain: pichle result par .text call karte hain
                .text(cell[0], x + 10, top + 10, {
                    // characterSpacing = 1.5
                    characterSpacing: 1.5,
                    // object ka end
                });
            // doc.fillColor().fontSize().text ko call karte hain
            doc.fillColor(green)
                // chain: pichle result par .fontSize call karte hain
                .fontSize(12)
                // chain: pichle result par .text call karte hain
                .text(cell[1], x + 10, top + 28, {
                    // width = 104
                    width: 104,
                    // object ka end
                });
            // function ka end (yahan function band hota hai)
        });

        // y naam ka variable banate hain: top + 82
        let y = top + 82;
        // doc.fillColor().fontSize().text ko call karte hain
        doc.fillColor(green)
            // chain: pichle result par .fontSize call karte hain
            .fontSize(13)
            // chain: pichle result par .text call karte hain
            .text(
                // booking (upar ke call / list ka hissa)
                booking.kind === "hotel"
                    // ternary: shart sach ho to ye value / UI
                    ? // ternary: shart sach ho to ye value / UI
                      // value: "Guests and rooms"
                      "Guests and rooms"
                    // ternary: shart galat ho to ye value / UI
                    : // ternary: shart galat ho to ye value / UI
                      // value: "Passengers and seats"
                      "Passengers and seats",
                // argument: 44
                44,
                // argument: y
                y,
                // call ka end: doc.fillColor().fontSize()....(...) ke arguments yahan khatam
            );
        // y me nayi value rakhte hain
        y += 22;
        // doc.rect().fill ko call karte hain
        doc.rect(44, y, 507, 22).fill(green);
        // doc.fillColor().fontSize ko call karte hain
        doc.fillColor("#ffffff").fontSize(9);
        // doc.text ko call karte hain
        doc.text("#", 54, y + 7);
        // doc.text ko call karte hain
        doc.text("NAME", 84, y + 7);
        // doc.text ko call karte hain
        doc.text("AGE / GENDER", 330, y + 7);
        // doc.text ko call karte hain
        doc.text(
            // booking (upar ke call / list ka hissa)
            booking.kind === "car"
                // ternary: shart sach ho to ye value / UI
                ? // ternary: shart sach ho to ye value / UI
                  // value: "VEHICLE"
                  "VEHICLE"
                // ternary: shart galat ho to ye value / UI
                : // ternary: shart galat ho to ye value / UI
                  // booking (upar ke call / list ka hissa)
                  booking.kind === "hotel"
                  // ternary: shart sach ho to ye value / UI
                  ? // ternary: shart sach ho to ye value / UI
                    // value: "ROOM"
                    "ROOM"
                  // ternary: shart galat ho to ye value / UI
                  : // ternary: shart galat ho to ye value / UI
                    // value: "SEAT"
                    "SEAT",
            // argument: 460
            460,
            // y (upar ke call / list ka hissa)
            y + 7,
            // call ka end: doc.text(...) ke arguments yahan khatam
        );
        // y me nayi value rakhte hain
        y += 22;
        // booking.passengers.forEach ko call karte hain
        booking.passengers.forEach((p, i) => {
            // doc.rect().fillAndStroke ko call karte hain
            doc.rect(44, y, 507, 26).fillAndStroke(
                // i (upar ke call / list ka hissa)
                i % 2 ? "#ffffff" : "#faf6ea",
                // argument: "#eee6d2"
                "#eee6d2",
                // call ka end: doc.rect().fillAndStroke(...) ke arguments yahan khatam
            );
            // doc.fillColor().fontSize ko call karte hain
            doc.fillColor(green).fontSize(11);
            // doc.text ko call karte hain
            doc.text(String(i + 1), 54, y + 8);
            // doc.text ko call karte hain
            doc.text(p.name, 84, y + 8, { width: 230 });
            // doc.text ko call karte hain
            doc.text(
                // argument: (p.age ? p.age + " yrs" : "-") + (p.g...
                (p.age ? p.age + " yrs" : "-") +
                    // argument: (p.age ? p.age + " yrs" : "-") + (p.g...
                    (p.gender ? " / " + p.gender : ""),
                // argument: 330
                330,
                // y (upar ke call / list ka hissa)
                y + 8,
                // call ka end: doc.text(...) ke arguments yahan khatam
            );
            // seat naam ka variable banate hain: booking.kind === "car" ? d.vehicle || "SUV" : b...
            const seat =
                // booking (upar ke call / list ka hissa)
                booking.kind === "car"
                    // ternary: shart sach ho to ye value / UI
                    ? // ternary: shart sach ho to ye value / UI
                      // d (upar ke call / list ka hissa)
                      d.vehicle || "SUV"
                    // ternary: shart galat ho to ye value / UI
                    : // ternary: shart galat ho to ye value / UI
                      // booking (upar ke call / list ka hissa)
                      booking.seats[i] || "-";
            // doc.fontSize().text ko call karte hain
            doc.fontSize(13).text(seat, 460, y + 7);
            // y me nayi value rakhte hain
            y += 26;
            // function ka end (yahan function band hota hai)
        });

        // y me nayi value rakhte hain
        y += 18;
        // doc.fillColor().fontSize().text ko call karte hain
        doc.fillColor(green)
            // chain: pichle result par .fontSize call karte hain
            .fontSize(13)
            // chain: pichle result par .text call karte hain
            .text("Payment", 44, y);
        // y me nayi value rakhte hain
        y += 20;
        // doc.fillColor().fontSize ko call karte hain
        doc.fillColor("#26394b").fontSize(10);
        // doc.text ko call karte hain
        doc.text(
            // value: "Amount paid: "
            "Amount paid: " +
                // money (upar ke call / list ka hissa)
                money(booking.total, booking.currency),
            // argument: 44
            44,
            // argument: y
            y,
            // call ka end: doc.text(...) ke arguments yahan khatam
        );
        // doc.text ko call karte hain
        doc.text(
            // value: "Payment ID: "
            "Payment ID: " +
                // argument: "Payment ID: " + ((booking.payment &&...
                ((booking.payment &&
                    // booking (upar ke call / list ka hissa)
                    booking.payment.paymentId) ||
                    // value: "-"
                    "-"),
            // argument: 44
            44,
            // y (upar ke call / list ka hissa)
            y + 15,
            // call ka end: doc.text(...) ke arguments yahan khatam
        );
        // doc.text ko call karte hain
        doc.text(
            // value: "Paid on: "
            "Paid on: " +
                // prettyDate (upar ke call / list ka hissa)
                prettyDate(
                    // booking (upar ke call / list ka hissa)
                    booking.payment && booking.payment.paidAt,
                    // call ka end: prettyDate(...) ke arguments yahan khatam
                ),
            // argument: 330
            330,
            // argument: y
            y,
            // call ka end: doc.text(...) ke arguments yahan khatam
        );
        // doc.text ko call karte hain
        doc.text(
            // value: "Booked by: "
            "Booked by: " +
                // argument: "Booked by: " + (user && user.email ?...
                (user && user.email
                    // ternary: shart sach ho to ye value / UI
                    ? // ternary: shart sach ho to ye value / UI
                      // user (upar ke call / list ka hissa)
                      user.email
                    // ternary: shart galat ho to ye value / UI
                    : // ternary: shart galat ho to ye value / UI
                      // booking (upar ke call / list ka hissa)
                      booking.email),
            // argument: 330
            330,
            // y (upar ke call / list ka hissa)
            y + 15,
            // call ka end: doc.text(...) ke arguments yahan khatam
        );

        // y me nayi value rakhte hain
        y += 46;
        // if: agar booking.kind !== "hotel" to neeche ka kaam hota hai
        if (booking.kind !== "hotel") {
            // doc.fillColor().fontSize().text ko call karte hain
            doc.fillColor(green)
                // chain: pichle result par .fontSize call karte hain
                .fontSize(13)
                // chain: pichle result par .text call karte hain
                .text("When to reach", 44, y);
            // y me nayi value rakhte hain
            y += 18;
            // doc.fillColor().fontSize().text ko call karte hain
            doc.fillColor("#26394b")
                // chain: pichle result par .fontSize call karte hain
                .fontSize(10)
                // chain: pichle result par .text call karte hain
                .text(
                    // value: "Please be at the departure point "
                    "Please be at the departure point " +
                        // plan (upar ke call / list ka hissa)
                        plan.early +
                        // value: " before departure, by "
                        " before departure, by " +
                        // plan (upar ke call / list ka hissa)
                        plan.reachBy +
                        // value: ". Leave home by about "
                        ". Leave home by about " +
                        // plan (upar ke call / list ka hissa)
                        plan.leaveHome +
                        // value: "."
                        ".",
                    // argument: 44
                    44,
                    // argument: y
                    y,
                    // argument: { width: 507 }
                    { width: 507 },
                    // call ka end: doc.fillColor().fontSize()....(...) ke arguments yahan khatam
                );
            // y me nayi value rakhte hain
            y += 34;
            // if block ka end
        }

        // doc.fillColor().fontSize().text ko call karte hain
        doc.fillColor(green)
            // chain: pichle result par .fontSize call karte hain
            .fontSize(13)
            // chain: pichle result par .text call karte hain
            .text("What to carry", 44, y);
        // y me nayi value rakhte hain
        y += 18;
        // doc.fillColor().fontSize ko call karte hain
        doc.fillColor("#26394b").fontSize(10);
        // thingsToCarry().forEach ko call karte hain
        thingsToCarry(booking).forEach((line) => {
            // doc.text ko call karte hain
            doc.text("-  " + line, 50, y, { width: 500 });
            // y me nayi value rakhte hain
            y += 15;
            // function ka end (yahan function band hota hai)
        });

        // doc.page.margins.bottom me nayi value rakhte hain
        // QR code: scan karke ticket verify hota hai.
        if (qr) {
            // QR image neeche-right me.
            doc.image(qr, 455, 650, { width: 92 });
            // QR ke neeche chhota text.
            doc.fillColor("#8a8f84").fontSize(7.5).text("Scan to verify", 455, 744, { width: 92, align: "center", lineBreak: false });
        }

        doc.page.margins.bottom = 0;
        // notice naam ka variable banate hain: process.env.TICKET_NOTICE !== undefined ? proce...
        const notice =
            // process (upar ke call / list ka hissa)
            process.env.TICKET_NOTICE !== undefined
                // ternary: shart sach ho to ye value / UI
                ? // ternary: shart sach ho to ye value / UI
                  // process (upar ke call / list ka hissa)
                  process.env.TICKET_NOTICE
                // ternary: shart galat ho to ye value / UI
                : // ternary: shart galat ho to ye value / UI
                  // value: "Demo environment: issued by the RK W...
                  "Demo environment: issued by the RK World booking desk for testing. Not valid for actual travel.";
        // doc.fillColor().fontSize().text ko call karte hain
        doc.fillColor("#8a8f84")
            // chain: pichle result par .fontSize call karte hain
            .fontSize(8.5)
            // chain: pichle result par .text call karte hain
            .text(
                // (notice ? notice + " " : "") +
                (notice ? notice + "  " : "") +
                    // value: "Need help? "
                    "Need help? " +
                    // argument: (notice ? notice + " " : "") + "Need ...
                    (process.env.SUPPORT_EMAIL ||
                        // process (upar ke call / list ka hissa)
                        process.env.SMTP_USER ||
                        // value: "support@rkworld.example"
                        "support@rkworld.example"),
                // argument: 44
                44,
                // argument: 790
                790,
                // argument: { width: 507, align: "center" }
                { width: 507, align: "center" },
                // call ka end: doc.fillColor().fontSize()....(...) ke arguments yahan khatam
            );
        // .end: response yahin khatam karte hain
        doc.end();
        // function ka end (yahan function band hota hai)
    });
    // function ka end (yahan function band hota hai)
}

// module.exports: ye export hoti hai, dusri files isse require karti hain
// verifyUrl: QR scan karne par khulne wala link.
// Kahan call hota hai: isi file ke makeTicketPdf me.
function verifyUrl(booking) {
    // Website ka base link (PUBLIC_URL ya CLIENT_URL ka pehla).
    const base = String(process.env.PUBLIC_URL || String(process.env.CLIENT_URL || "http://localhost:3000").split(",")[0]).replace(/\/$/, "");
    // Link wapas do.
    return base + "/verify/" + encodeURIComponent(booking.pnr || "");
}

// makeTicketPdf: pehle QR image banata hai, phir PDF banata hai.
// Kahan call hota hai: routes/bookings.js aur services/tripMail.js me.
async function makeTicketPdf(booking, user) {
    // QR image (PNG buffer) banao; fail ho to QR ke bina bhi PDF banega.
    let qr = null;
    // try: QR library me error aa sakta hai.
    try {
        // QRCode package.
        const QRCode = require("qrcode");
        // PNG buffer banao.
        qr = await QRCode.toBuffer(verifyUrl(booking), { margin: 1, width: 220 });
    } catch (error) {
        // QR nahi bana to chhod do.
        console.log("QR failed: " + error.message);
    }
    // PDF banake wapas do.
    return makeTicketPdfInner(booking, user, qr);
}

module.exports = {
    // makeTicketPdf = makeTicketPdf
    makeTicketPdf,
    // isValidSeat, verifyUrl: bookings route use karta hai
    isValidSeat,
    verifyUrl,
    // seatList = seatList
    seatList,
    // thingsToCarry = thingsToCarry
    thingsToCarry,
    // schedule = schedule
    schedule,
    // routeText = routeText
    routeText,
    // prettyDate = prettyDate
    prettyDate,
    // money = money
    money,
    // hashNumber = hashNumber
    hashNumber,
    // object ka end
};
