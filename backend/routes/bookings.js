// File: backend/routes/bookings.js
// Kaam: Express router: /api/bookings ke endpoints (POST /start, POST /:id/resend-otp, POST /:id/verify-otp, POST /:id/verify-payment, POST /:id/demo-pay, GET /mine, GET /:id/ticket.pdf, POST /:id/cancel) yahan likhe hain.
// Kahan call hoti hai: backend/server.js
// Export: module.exports = router.

// require: express ko package "express" se laate hain
const express = require("express");
// require: crypto ko package "crypto" se laate hain
const crypto = require("crypto");
// require: mongoose ko package "mongoose" se laate hain
const mongoose = require("mongoose");
// require: Booking ko project ki file "../models/Booking" se laate hain
const Booking = require("../models/Booking");
// require: { protect } ko project ki file "../middleware/auth" se laate hain
const { protect } = require("../middleware/auth");
// require: { issueOtp, checkOtp } ko project ki file "../services/otp" se laate hain
const { issueOtp, checkOtp } = require("../services/otp");
// require: razorpay ko project ki file "../services/razorpay" se laate hain
const razorpay = require("../services/razorpay");
// require: { estimateFare } ko project ki file "../services/fare" se laate hain
const { estimateFare } = require("../services/fare");
// require: { makeTicketPdf, seatList, routeText, money } ko project ki file "../services/ticket" se laate hain
const {
    // makeTicketPdf ko object se nikal kar variable banate hain
    makeTicketPdf,
    // seatList ko object se nikal kar variable banate hain
    seatList,
    // routeText ko object se nikal kar variable banate hain
    routeText,
    // money ko object se nikal kar variable banate hain
    money,
    // object ka end
} = require("../services/ticket");
// require: { sendBookingEmail } ko project ki file "../services/tripMail" se laate hain
const { sendBookingEmail } = require("../services/tripMail");
// Naye imports: coupon, notification, invoice, user model, seat check.
const { checkCoupon, useCoupon } = require("../services/coupon");
const { notify, sendBrandedMail, safeHtml } = require("../services/notify");
const { makeInvoicePdf } = require("../services/invoice");
const { isValidSeat } = require("../services/ticket");
const User = require("../models/User");

// router naam ka variable banate hain: express.Router()
const router = express.Router();

// KINDS naam ka object (key: value ka data) banate hain
const KINDS = {
    // flight = "flight"
    flight: "flight",
    // bus = "bus"
    bus: "bus",
    // train = "train"
    train: "train",
    // rental = "car"
    rental: "car",
    // car = "car"
    car: "car",
    // hotel = "hotel"
    hotel: "hotel",
    // object ka end
};

// Kahan call hota hai: randomCode: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// Function randomCode(length): ye kaam karta hai
function randomCode(length) {
    // letters naam ka variable banate hain: "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"
    const letters = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    // out naam ka variable banate hain: ""
    let out = "";
    // loop: baar baar chalta hai
    for (let i = 0; i < length; i++) {
        // out me nayi value rakhte hain
        out += letters[crypto.randomInt(0, letters.length)];
        // loop ka end
    }
    // return: out wapas bhejte hain
    return out;
    // function ka end (yahan function band hota hai)
}

// Kahan call hota hai: demoAllowed: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// Function demoAllowed(): ye kaam karta hai
function demoAllowed() {
    // return: !razorpay.isConfigured() || String(process.env.... wapas bhejte hain
    return (
        // !razorpay.isConfigured() ||
        !razorpay.isConfigured() ||
        // String (upar ke call / list ka hissa)
        String(process.env.PAYMENT_MODE || "").toLowerCase() ===
            // value: "demo"
            "demo"
        // return ke UI / value ka end
    );
    // function ka end (yahan function band hota hai)
}

// Kahan call hota hai: cleanText: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// Function cleanText(value, max): ye kaam karta hai
function cleanText(value, max) {
    // return: String( value === undefined || value === null ?... wapas bhejte hain
    return (
        // String (upar ke call / list ka hissa)
        String(
            // value (upar ke call / list ka hissa)
            value === undefined || value === null ? "" : value,
            // call ka end: String(...) ke arguments yahan khatam
        )
            // chain: pichle result par .trim call karte hain
            .trim()
            // .slice: list ke items par kaam karta hai
            .slice(0, max)
    // return ke UI / value ka end
    );
    // function ka end (yahan function band hota hai)
}

// Kahan call hota hai: publicBooking: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// Function publicBooking(b): ye kaam karta hai
function publicBooking(b) {
    // return: { id: String(b._id), kind: b.kind, status: b.st... wapas bhejte hain
    return {
        // id = String(b._id)
        id: String(b._id),
        // kind = b.kind
        kind: b.kind,
        // status = b.status
        status: b.status,
        // route = routeText(b)
        route: routeText(b),
        // travelDate = b.travelDate
        travelDate: b.travelDate,
        // total = b.total
        total: b.total,
        // currency = b.currency
        currency: b.currency,
        // ticketNo = b.ticketNo
        ticketNo: b.ticketNo,
        // pnr = b.pnr
        pnr: b.pnr,
        // seats = b.seats
        seats: b.seats,
        // passengers = b.passengers
        passengers: b.passengers,
        // fareLines = b.fareLines
        fareLines: b.fareLines,
        // payment: andar ka object shuru
        payment: {
            // status = b.payment && b.payment.status
            status: b.payment && b.payment.status,
            // paymentId = b.payment && b.payment.paymentId
            paymentId: b.payment && b.payment.paymentId,
            // demo = Boolean(b.payment && b.payment.demo)
            demo: Boolean(b.payment && b.payment.demo),
            // object ka end
        },
        // cancelledAt = b.cancelledAt
        cancelledAt: b.cancelledAt,
        // Naye fields: coupon, history, review, reschedule.
        coupon: b.coupon,
        history: b.history,
        reviewed: Boolean(b.reviewed),
        rescheduleCount: b.rescheduleCount || 0,
        details: {
            from: b.details && b.details.from,
            to: b.details && b.details.to,
            checkOut: b.details && b.details.checkOut,
            classType: b.details && b.details.classType,
        },
        // refund = b.refund
        refund: b.refund,
        // createdAt = b.createdAt
        createdAt: b.createdAt,
        // object ka end
    };
    // function ka end (yahan function band hota hai)
}

// Kahan call hota hai: loadOwn: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// Function loadOwn(req, res): async/await use karta hai, isliye jawab aane tak ruk jata hai
async function loadOwn(req, res) {
    // if: agar !mongoose.isValidObjectId(req.params.id) to neeche ka kaam hota hai
    if (!mongoose.isValidObjectId(req.params.id)) {
        // json: client ko JSON jawab bhejte hain
        res.status(400).json({
            // message = "Invalid booking id."
            message: "Invalid booking id.",
            // object ka end
        });
        // return: null wapas bhejte hain
        return null;
        // if block ka end
    }
    // findById: id se document dhundhte hain (async/await: jawab aane tak ruk kar booking me rakhte hain)
    const booking = await Booking.findById(req.params.id);
    // if: agar !booking || String(booking.user) !== String(req.user._id) to neeche ka kaam hota hai
    if (
        // !booking ||
        !booking ||
        // String (upar ke call / list ka hissa)
        String(booking.user) !== String(req.user._id)
        // if ka end
    ) {
        // json: client ko JSON jawab bhejte hain
        res.status(404).json({ message: "Booking not found." });
        // return: null wapas bhejte hain
        return null;
        // if block ka end
    }
    // return: booking wapas bhejte hain
    return booking;
    // function ka end (yahan function band hota hai)
}

// Kahan call hota hai: otpExtra: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// Function otpExtra(booking): ye kaam karta hai
function otpExtra(booking) {
    // return: { amountText: money(booking.total, booking.curr... wapas bhejte hain
    return {
        // amountText = money(booking.total, booking.currency)
        amountText: money(booking.total, booking.currency),
        // summary = booking.kind + " booking " + routeTex...
        summary:
            // booking (upar ke call / list ka hissa)
            booking.kind + " booking " + routeText(booking),
        // object ka end
    };
    // function ka end (yahan function band hota hai)
}

// Kahan call hota hai: finalize: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// Function finalize(booking, user, payment): async/await use karta hai, isliye jawab aane tak ruk jata hai
async function finalize(booking, user, payment) {
    // d naam ka variable banate hain: booking.details || {}
    const d = booking.details || {};
    // find: documents dhundhte hain (async/await: jawab aane tak ruk kar taken me rakhte hain)
    const taken = await Booking.find({
        // _id: andar ka object shuru
        _id: { $ne: booking._id },
        // kind = booking.kind
        kind: booking.kind,
        // status = "confirmed"
        status: "confirmed",
        // travelDate = booking.travelDate
        travelDate: booking.travelDate,
        // details.to = d.to
        "details.to": d.to,
        // details.from = d.from
        "details.from": d.from,
        // object ka end
    }).select("seats");
    // usedSeats naam ki list (array) banate hain
    const usedSeats = [];
    // taken.forEach ko call karte hain
    taken.forEach(
        // argument: (t) => // (t.seats || []).forEach((s)...
        (t) =>
            // (t.seats || []).forEach((s) => usedSeats.push(s)),
            (t.seats || []).forEach((s) => usedSeats.push(s)),
        // call ka end: taken.forEach(...) ke arguments yahan khatam
    );

    // if: agar booking.kind !== "car" to neeche ka kaam hota hai
    if (booking.kind !== "car") {
        // count naam ka variable banate hain: booking.kind === "hotel" ? Math.max(parseInt(d....
        const count =
            // booking (upar ke call / list ka hissa)
            booking.kind === "hotel"
                // ternary: shart sach ho to ye value / UI
                ? // ternary: shart sach ho to ye value / UI
                  // Math (upar ke call / list ka hissa)
                  Math.max(parseInt(d.rooms, 10) || 1, 1)
                // ternary: shart galat ho to ye value / UI
                : // ternary: shart galat ho to ye value / UI
                  // booking (upar ke call / list ka hissa)
                  booking.passengers.length;
        // booking.seats me nayi value rakhte hain
        booking.seats = seatList(
            // booking (upar ke call / list ka hissa)
            booking.kind,
            // argument: count
            count,
            // argument: usedSeats
            usedSeats,
            // d (upar ke call / list ka hissa)
            d.seat || "",
            // User ki chuni hui seats pehle di jayengi.
            d.seatPicks || [],
            // call ka end: seatList(...) ke arguments yahan khatam
        );
        // if block ka end
    }
    // booking.ticketNo me nayi value rakhte hain
    booking.ticketNo = "RKW-" + randomCode(8);
    // booking.pnr me nayi value rakhte hain
    booking.pnr = randomCode(6);
    // booking.status me nayi value rakhte hain
    booking.status = "confirmed";
    // History me confirm ka record jodo.
    booking.history = (booking.history || []).concat([{ at: new Date(), event: "confirmed", note: "Payment ho gayi, booking confirm." }]);
    // history badli hai ye mongoose ko batao.
    booking.markModified("history");
    // booking.payment me nayi value rakhte hain
    booking.payment = Object.assign(
        // argument: {}
        {},
        // booking (upar ke call / list ka hissa)
        booking.payment,
        // argument: payment
        payment,
        // argument: { status: "paid", paidAt: new Date() }
        { status: "paid", paidAt: new Date() },
        // call ka end: Object.assign(...) ke arguments yahan khatam
    );
    // booking.markModified ko call karte hain
    booking.markModified("payment");
    // async/await: booking.save ka kaam khatam hone tak ruk jate hain
    await booking.save();

    // emailSent naam ka variable banate hain: false
    // Coupon laga tha to uski ginti badhao.
    if (booking.coupon && booking.coupon.code) {
        // useCoupon: usedCount +1.
        await useCoupon(booking.coupon.code, booking.user);
    }
    // Bell notification bhejo.
    await notify(booking.user, "Booking confirmed", booking.kind + " booking " + routeText(booking) + " confirm ho gayi. PNR " + booking.pnr, "/my-bookings", "booking");
    // emailSent naam ka variable banate hain: false
    let emailSent = false;
    // try: yahan error aa sakta hai, isliye try me chalate hain
    try {
        // async/await: jawab aane tak ruk kar pdf me rakhte hain
        const pdf = await makeTicketPdf(booking, user);
        // async/await: jawab aane tak ruk kar emailSent me rakhte hain
        emailSent = await sendBookingEmail(booking, user, pdf);
        // catch: try me error aaye to yahan aata hai
    } catch (error) {
        // console: terminal / browser console me likhte hain
        console.log("Trip email failed: " + error.message);
        // catch block ka end
    }
    // return: emailSent wapas bhejte hain
    return emailSent;
    // function ka end (yahan function band hota hai)
}

// Route POST /start: is URL par request aane par ye chalta hai
router.post("/start", protect, async (req, res) => {
    // try: yahan error aa sakta hai, isliye try me chalate hain
    try {
        // body naam ka variable banate hain: req.body || {}
        const body = req.body || {};
        // kind naam ka variable banate hain: KINDS[body.service]
        const kind = KINDS[body.service];
        // if: agar !kind to neeche ka kaam hota hai
        if (!kind) {
            // json: client ko JSON jawab bhejte hain
            res.status(400).json({
                // message = "Online payment is not available for ...
                message:
                    // value: "Online payment is not available for ...
                    "Online payment is not available for this service.",
                // object ka end
            });
            // return: function yahin rok dete hain
            return;
            // if block ka end
        }

        // travelDate naam ka variable banate hain: kind === "hotel" ? cleanText(body.checkIn, 10) ...
        const travelDate =
            // kind (upar ke call / list ka hissa)
            kind === "hotel"
                // ternary: shart sach ho to ye value / UI
                ? // ternary: shart sach ho to ye value / UI
                  // cleanText (upar ke call / list ka hissa)
                  cleanText(body.checkIn, 10)
                // ternary: shart galat ho to ye value / UI
                : // ternary: shart galat ho to ye value / UI
                  // cleanText (upar ke call / list ka hissa)
                  cleanText(body.date, 10);
        // if: agar !/^\d{4}-\d{2}-\d{2}$/.test(travelDate) to neeche ka kaam hota hai
        if (!/^\d{4}-\d{2}-\d{2}$/.test(travelDate)) {
            // json: client ko JSON jawab bhejte hain
            res.status(400).json({
                // message = kind === "hotel" ? "Check-in date chu...
                message:
                    // kind (upar ke call / list ka hissa)
                    kind === "hotel"
                        // ternary: shart sach ho to ye value / UI
                        ? // ternary: shart sach ho to ye value / UI
                          // value: "Check-in date chuno."
                          "Check-in date chuno."
                        // ternary: shart galat ho to ye value / UI
                        : // ternary: shart galat ho to ye value / UI
                          // value: "Travel date chuno."
                          "Travel date chuno.",
                // object ka end
            });
            // return: function yahin rok dete hain
            return;
            // if block ka end
        }
        // today naam ka variable banate hain: new Date().toISOString().slice(0, 10)
        const today = new Date().toISOString().slice(0, 10);
        // if: agar travelDate < today to neeche ka kaam hota hai
        if (travelDate < today) {
            // json: client ko JSON jawab bhejte hain
            res.status(400).json({
                // message = "Travel date aaj ya uske baad ki honi...
                message:
                    // value: "Travel date aaj ya uske baad ki honi...
                    "Travel date aaj ya uske baad ki honi chahiye.",
                // object ka end
            });
            // return: function yahin rok dete hain
            return;
            // if block ka end
        }
        // if: agar kind === "hotel" && !/^\d{4}-\d{2}-\d{2}$/.test( cleanText(body.che... to neeche ka kaam hota hai
        if (
            // kind (upar ke call / list ka hissa)
            kind === "hotel" &&
            // !/^\d{4}-\d{2}-\d{2}$/.test(
            !/^\d{4}-\d{2}-\d{2}$/.test(
                // cleanText (upar ke call / list ka hissa)
                cleanText(body.checkOut, 10),
                // call ka end: .test(...) ke arguments yahan khatam
            )
            // if ka end
        ) {
            // json: client ko JSON jawab bhejte hain
            res.status(400).json({
                // message = "Check-out date chuno."
                message: "Check-out date chuno.",
                // object ka end
            });
            // return: function yahin rok dete hain
            return;
            // if block ka end
        }
        // if: agar kind !== "hotel" && (!cleanText(body.from, 80) || !cleanText(body.t... to neeche ka kaam hota hai
        if (
            // kind (upar ke call / list ka hissa)
            kind !== "hotel" &&
            // (!cleanText(body.from, 80) ||
            (!cleanText(body.from, 80) ||
                // !cleanText(body.to, 80))
                !cleanText(body.to, 80))
            // if ka end
        ) {
            // json: client ko JSON jawab bhejte hain
            res.status(400).json({
                // message = "From aur To dono bharo."
                message: "From aur To dono bharo.",
                // object ka end
            });
            // return: function yahin rok dete hain
            return;
            // if block ka end
        }

        // count naam ka variable banate hain: Math.min( Math.max(parseInt(body.travellers, 10...
        const count = Math.min(
            // Math (upar ke call / list ka hissa)
            Math.max(parseInt(body.travellers, 10) || 1, 1),
            // argument: 9
            9,
            // call ka end: Math.min(...) ke arguments yahan khatam
        );
        // given naam ka variable banate hain: Array.isArray(body.passengers) ? body.passenger...
        const given = Array.isArray(body.passengers)
            // ternary: shart sach ho to ye value / UI
            ? // ternary: shart sach ho to ye value / UI
              // body (upar ke call / list ka hissa)
              body.passengers
            // ternary: shart galat ho to ye value / UI
            : // ternary: shart galat ho to ye value / UI
              // [];
              [];
        // passengers naam ki list (array) banate hain
        const passengers = [];
        // loop: baar baar chalta hai
        for (let i = 0; i < count; i++) {
            // p naam ka variable banate hain: given[i] || {}
            const p = given[i] || {};
            // name naam ka variable banate hain: cleanText(p.name, 60)
            let name = cleanText(p.name, 60);
            // if: agar !name && i === 0 to neeche ka kaam hota hai
            if (!name && i === 0) {
                // name me nayi value rakhte hain
                name =
                    // cleanText (upar ke call / list ka hissa)
                    cleanText(body.name, 60) || req.user.name;
                // if block ka end
            }
            // if: agar !name to neeche ka kaam hota hai
            if (!name) {
                // name me nayi value rakhte hain
                name = "Traveller " + (i + 1);
                // if block ka end
            }
            // passengers.push ko call karte hain
            passengers.push({
                // name = name
                name: name,
                // age = cleanText(p.age, 3)
                age: cleanText(p.age, 3),
                // gender = cleanText(p.gender, 10)
                gender: cleanText(p.gender, 10),
                // object ka end
            });
            // loop ka end
        }

        // async/await: jawab aane tak ruk kar fare me rakhte hain
        const fare = await estimateFare({
            // kind = kind
            kind: kind,
            // from = body.from
            from: body.from,
            // to = body.to
            to: body.to,
            // travellers = count
            travellers: count,
            // classType = body.classType
            classType: body.classType,
            // extraBag = body.extraBag
            extraBag: body.extraBag,
            // vehicle = body.vehicle
            vehicle: body.vehicle,
            // rooms = body.rooms
            rooms: body.rooms,
            // checkIn = body.checkIn
            checkIn: body.checkIn,
            // checkOut = body.checkOut
            checkOut: body.checkOut,
            // object ka end
        });


        // seatPicks: user ne jo seats chuni (flight, bus, train).
        const seatPicks = (Array.isArray(body.seatPicks) ? body.seatPicks : [])
            .map((x) => String(x || "").trim().toUpperCase())
            .filter((x) => isValidSeat(kind, x))
            .slice(0, count);
        // Coupon ki detail (agar lagaya).
        let couponInfo = {};
        // Coupon code jo user ne likha.
        const couponCode = cleanText(body.couponCode, 30);
        // if: coupon likha hai to check karo.
        if (couponCode) {
            // checkCoupon galat hone par error throw karta hai (neeche catch bhejega).
            const applied = await checkCoupon(couponCode, kind, fare.total, req.user._id);
            // Fare lines me discount ki minus line jodo.
            fare.lines.push({ label: "Coupon " + applied.coupon.code, amount: -applied.discount });
            // Total me se discount ghatao.
            fare.total = fare.total - applied.discount;
            // Booking me rakhne ke liye.
            couponInfo = { code: applied.coupon.code, discount: applied.discount };
        }

        // documents naam ka variable banate hain: Array.isArray(body.documents) ? body.documents....
        const documents = Array.isArray(body.documents)
            // ternary: shart sach ho to ye value / UI
            ? // ternary: shart sach ho to ye value / UI
              // body (upar ke call / list ka hissa)
              body.documents.slice(0, 8).map((item) => ({
                  // type = cleanText(item && item.type, 30)
                  type: cleanText(item && item.type, 30),
                  // label = cleanText(item && item.label, 40)
                  label: cleanText(item && item.label, 40),
                  // masked = cleanText(item && item.masked, 40)
                  masked: cleanText(item && item.masked, 40),
                  // expiryDate = cleanText( item && item.expiryDate, 1...
                  expiryDate: cleanText(
                      // item (upar ke call / list ka hissa)
                      item && item.expiryDate,
                      // argument: 10
                      10,
                      // call ka end: cleanText(...) ke arguments yahan khatam
                  ),
                  // object ka end
              }))
            // ternary: shart galat ho to ye value / UI
            : // ternary: shart galat ho to ye value / UI
              // [];
              [];

        // Model.create: database me naya document banate hain (async/await: jawab aane tak ruk kar booking me rakhte hain)
        const booking = await Booking.create({
            // user = req.user._id
            user: req.user._id,
            // kind = kind
            kind: kind,
            // provider = "RK World booking desk"
            provider: "RK World booking desk",
            // name = passengers[0].name
            name: passengers[0].name,
            // email = req.user.email
            email: req.user.email,
            // destination = cleanText( body.to || body.destinatio...
            destination: cleanText(
                // body (upar ke call / list ka hissa)
                body.to || body.destination,
                // argument: 80
                80,
                // call ka end: cleanText(...) ke arguments yahan khatam
            ),
            // travelDate = travelDate
            travelDate: travelDate,
            // passengers = passengers
            passengers: passengers,
            // total = fare.total
            total: fare.total,
            // currency = "INR"
            currency: "INR",
            // fareLines = fare.lines
            fareLines: fare.lines,
            // Coupon ki detail.
            coupon: couponInfo,
            // Booking ki shuruaati history.
            history: [{ at: new Date(), event: "created", note: "Booking shuru hui." }],
            // status = "awaiting_otp"
            status: "awaiting_otp",
            // details: andar ka object shuru
            details: {
                // from = cleanText(body.from, 80)
                from: cleanText(body.from, 80),
                // to = cleanText(body.to, 80)
                to: cleanText(body.to, 80),
                // destination = cleanText(body.destination, 80)
                destination: cleanText(body.destination, 80),
                // returnDate = cleanText(body.returnDate, 10)
                returnDate: cleanText(body.returnDate, 10),
                // classType = cleanText(body.classType, 30)
                classType: cleanText(body.classType, 30),
                // bags = cleanText(body.bags, 40)
                bags: cleanText(body.bags, 40),
                // extraBag = cleanText(body.extraBag, 40)
                extraBag: cleanText(body.extraBag, 40),
                // seat = cleanText(body.seat, 30)
                seat: cleanText(body.seat, 30),
                // seatPicks: user ki chuni hui seats.
                seatPicks: seatPicks,
                // vehicle = cleanText(body.vehicle, 30)
                vehicle: cleanText(body.vehicle, 30),
                // rooms = cleanText(body.rooms, 3)
                rooms: cleanText(body.rooms, 3),
                // guests = cleanText(body.guests, 3)
                guests: cleanText(body.guests, 3),
                // checkOut = cleanText(body.checkOut, 10)
                checkOut: cleanText(body.checkOut, 10),
                // phone = cleanText(body.phone, 20)
                phone: cleanText(body.phone, 20),
                // flightScope = body.flightScope === "international" ...
                flightScope:
                    // body (upar ke call / list ka hissa)
                    body.flightScope === "international"
                        // ternary: shart sach ho to ye value / UI
                        ? // ternary: shart sach ho to ye value / UI
                          // value: "international"
                          "international"
                        // ternary: shart galat ho to ye value / UI
                        : // ternary: shart galat ho to ye value / UI
                          // value: "domestic"
                          "domestic",
                // distanceKm = fare.distanceKm
                distanceKm: fare.distanceKm,
                // documents = documents
                documents: documents,
                // object ka end
            },
            // object ka end
        });

        // async/await: jawab aane tak ruk kar otp me rakhte hain
        const otp = await issueOtp(
            // req (upar ke call / list ka hissa)
            req.user,
            // argument: "payment"
            "payment",
            // otpExtra (upar ke call / list ka hissa)
            otpExtra(booking),
            // call ka end: issueOtp(...) ke arguments yahan khatam
        );
        // if: agar !otp.ok to neeche ka kaam hota hai
        if (!otp.ok) {
            // deleteOne: ek document delete karte hain (async/await)
            await Booking.deleteOne({ _id: booking._id });
            // json: client ko JSON jawab bhejte hain
            res.status(otp.status || 500).json({
                // message = otp.message
                message: otp.message,
                // object ka end
            });
            // return: function yahin rok dete hain
            return;
            // if block ka end
        }

        // json: client ko JSON jawab bhejte hain
        res.status(201).json({
            // booking = publicBooking(booking)
            booking: publicBooking(booking),
            // otpSent = true
            otpSent: true,
            // devMode = Boolean(otp.devMode)
            devMode: Boolean(otp.devMode),
            // email = req.user.email
            email: req.user.email,
            // message = otp.devMode ? "Email set up nahi hai,...
            message: otp.devMode
                // ternary: shart sach ho to ye value / UI
                ? // ternary: shart sach ho to ye value / UI
                  // value: "Email set up nahi hai, isliye OTP ba...
                  "Email set up nahi hai, isliye OTP backend terminal me print hua hai."
                // ternary: shart galat ho to ye value / UI
                : // ternary: shart galat ho to ye value / UI
                  // value: "Payment confirm karne ke liye 6 digi...
                  "Payment confirm karne ke liye 6 digit OTP aapke email par bheja gaya hai.",
            // object ka end
        });
        // catch: try me error aaye to yahan aata hai
    } catch (error) {
        // console: terminal / browser console me likhte hain
        console.log("Booking start failed: " + error.message);
        // json: client ko JSON jawab bhejte hain
        res.status(error.status || 500).json({
            // message = error.status ? error.message : "Booki...
            message: error.status
                // ternary: shart sach ho to ye value / UI
                ? // ternary: shart sach ho to ye value / UI
                  // error (upar ke call / list ka hissa)
                  error.message
                // ternary: shart galat ho to ye value / UI
                : // ternary: shart galat ho to ye value / UI
                  // value: "Booking shuru nahi ho saki. Thodi de...
                  "Booking shuru nahi ho saki. Thodi der baad try karo.",
            // object ka end
        });
        // catch block ka end
    }
    // function ka end (yahan function band hota hai)
});

// Route POST /:id/resend-otp: is URL par request aane par ye chalta hai
router.post("/:id/resend-otp", protect, async (req, res) => {
    // try: yahan error aa sakta hai, isliye try me chalate hain
    try {
        // async/await: jawab aane tak ruk kar booking me rakhte hain
        const booking = await loadOwn(req, res);
        // if: agar !booking to neeche ka kaam hota hai
        if (!booking) {
            // return: function yahin rok dete hain
            return;
            // if block ka end
        }
        // if: agar booking.status !== "awaiting_otp" to neeche ka kaam hota hai
        if (booking.status !== "awaiting_otp") {
            // json: client ko JSON jawab bhejte hain
            res.status(400).json({
                // message = "Is booking ko OTP ki zarurat nahi hai."
                message:
                    // value: "Is booking ko OTP ki zarurat nahi hai."
                    "Is booking ko OTP ki zarurat nahi hai.",
                // object ka end
            });
            // return: function yahin rok dete hain
            return;
            // if block ka end
        }
        // async/await: jawab aane tak ruk kar otp me rakhte hain
        const otp = await issueOtp(
            // req (upar ke call / list ka hissa)
            req.user,
            // argument: "payment"
            "payment",
            // otpExtra (upar ke call / list ka hissa)
            otpExtra(booking),
            // call ka end: issueOtp(...) ke arguments yahan khatam
        );
        // if: agar !otp.ok to neeche ka kaam hota hai
        if (!otp.ok) {
            // json: client ko JSON jawab bhejte hain
            res.status(otp.status || 500).json({
                // message = otp.message
                message: otp.message,
                // object ka end
            });
            // return: function yahin rok dete hain
            return;
            // if block ka end
        }
        // json: client ko JSON jawab bhejte hain
        res.json({
            // message = "Naya OTP bhej diya gaya."
            message: "Naya OTP bhej diya gaya.",
            // devMode = Boolean(otp.devMode)
            devMode: Boolean(otp.devMode),
            // object ka end
        });
        // catch: try me error aaye to yahan aata hai
    } catch (error) {
        // json: client ko JSON jawab bhejte hain
        res.status(500).json({
            // message = "OTP dobara nahi bhej paye."
            message: "OTP dobara nahi bhej paye.",
            // object ka end
        });
        // catch block ka end
    }
    // function ka end (yahan function band hota hai)
});

// Route POST /:id/verify-otp: is URL par request aane par ye chalta hai
router.post("/:id/verify-otp", protect, async (req, res) => {
    // try: yahan error aa sakta hai, isliye try me chalate hain
    try {
        // async/await: jawab aane tak ruk kar booking me rakhte hain
        const booking = await loadOwn(req, res);
        // if: agar !booking to neeche ka kaam hota hai
        if (!booking) {
            // return: function yahin rok dete hain
            return;
            // if block ka end
        }
        // if: agar booking.status !== "awaiting_otp" && booking.status !== "awaiting_p... to neeche ka kaam hota hai
        if (
            // booking (upar ke call / list ka hissa)
            booking.status !== "awaiting_otp" &&
            // booking (upar ke call / list ka hissa)
            booking.status !== "awaiting_payment"
            // if ka end
        ) {
            // json: client ko JSON jawab bhejte hain
            res.status(400).json({
                // message = "Is booking ka payment step pehle hi ...
                message:
                    // value: "Is booking ka payment step pehle hi ...
                    "Is booking ka payment step pehle hi ho chuka hai.",
                // object ka end
            });
            // return: function yahin rok dete hain
            return;
            // if block ka end
        }
        // if: agar booking.status === "awaiting_otp" to neeche ka kaam hota hai
        if (booking.status === "awaiting_otp") {
            // async/await: jawab aane tak ruk kar result me rakhte hain
            const result = await checkOtp(
                // req (upar ke call / list ka hissa)
                req.user.email,
                // argument: "payment"
                "payment",
                // req (upar ke call / list ka hissa)
                req.body.otp,
                // call ka end: checkOtp(...) ke arguments yahan khatam
            );
            // if: agar !result.ok to neeche ka kaam hota hai
            if (!result.ok) {
                // json: client ko JSON jawab bhejte hain
                res.status(401).json({
                    // message = result.message
                    message: result.message,
                    // object ka end
                });
                // return: function yahin rok dete hain
                return;
                // if block ka end
            }
            // if block ka end
        }

        // if: agar demoAllowed() to neeche ka kaam hota hai
        if (demoAllowed()) {
            // booking.status me nayi value rakhte hain
            booking.status = "awaiting_payment";
            // booking.payment me nayi value rakhte hain
            booking.payment = {
                // provider = "demo"
                provider: "demo",
                // status = "created"
                status: "created",
                // demo = true
                demo: true,
                // object ka end
            };
            // booking.markModified ko call karte hain
            booking.markModified("payment");
            // async/await: booking.save ka kaam khatam hone tak ruk jate hain
            await booking.save();
            // json: client ko JSON jawab bhejte hain
            res.json({
                // mode = "demo"
                mode: "demo",
                // amount = booking.total
                amount: booking.total,
                // message = "OTP sahi hai. Ab payment confirm karo."
                message:
                    // value: "OTP sahi hai. Ab payment confirm karo."
                    "OTP sahi hai. Ab payment confirm karo.",
                // object ka end
            });
            // return: function yahin rok dete hain
            return;
            // if block ka end
        }

        // async/await: jawab aane tak ruk kar order me rakhte hain
        const order = await razorpay.createOrder(
            // booking (upar ke call / list ka hissa)
            booking.total,
            // value: "bk_"
            "bk_" + String(booking._id).slice(-12),
            // argument: { bookingId: String(booking._id), use...
            {
                // bookingId = String(booking._id)
                bookingId: String(booking._id),
                // userId = String(req.user._id)
                userId: String(req.user._id),
                // object ka end
            },
            // call ka end: razorpay.createOrder(...) ke arguments yahan khatam
        );
        // booking.status me nayi value rakhte hain
        booking.status = "awaiting_payment";
        // booking.payment me nayi value rakhte hain
        booking.payment = {
            // provider = "razorpay"
            provider: "razorpay",
            // orderId = order.id
            orderId: order.id,
            // status = "created"
            status: "created",
            // demo = false
            demo: false,
            // object ka end
        };
        // booking.markModified ko call karte hain
        booking.markModified("payment");
        // async/await: booking.save ka kaam khatam hone tak ruk jate hain
        await booking.save();

        // json: client ko JSON jawab bhejte hain
        res.json({
            // mode = "razorpay"
            mode: "razorpay",
            // order = order
            order: order,
            // keyId = razorpay.credentials().keyId
            keyId: razorpay.credentials().keyId,
            // name = "RK World " + booking.kind + " booking"
            name: "RK World " + booking.kind + " booking",
            // amount = booking.total
            amount: booking.total,
            // message = "OTP sahi hai. Razorpay payment khul ...
            message:
                // value: "OTP sahi hai. Razorpay payment khul ...
                "OTP sahi hai. Razorpay payment khul raha hai.",
            // object ka end
        });
        // catch: try me error aaye to yahan aata hai
    } catch (error) {
        // console: terminal / browser console me likhte hain
        console.log("Verify OTP failed: " + error.message);
        // json: client ko JSON jawab bhejte hain
        res.status(error.status === 401 ? 502 : 500).json({
            // message = error.message || "OTP check nahi ho p...
            message: error.message || "OTP check nahi ho paya.",
            // object ka end
        });
        // catch block ka end
    }
    // function ka end (yahan function band hota hai)
});

// Route POST /:id/verify-payment: is URL par request aane par ye chalta hai
router.post(
    // argument: "/:id/verify-payment"
    "/:id/verify-payment",
    // argument: protect
    protect,
    // argument: async (req, res) => { try { const boo...
    async (req, res) => {
        // try: yahan error aa sakta hai, isliye try me chalate hain
        try {
            // async/await: jawab aane tak ruk kar booking me rakhte hain
            const booking = await loadOwn(req, res);
            // if: agar !booking to neeche ka kaam hota hai
            if (!booking) {
                // return: function yahin rok dete hain
                return;
                // if block ka end
            }
            // if: agar booking.status === "confirmed" to neeche ka kaam hota hai
            if (booking.status === "confirmed") {
                // json: client ko JSON jawab bhejte hain
                res.json({
                    // booking = publicBooking(booking)
                    booking: publicBooking(booking),
                    // emailSent = false
                    emailSent: false,
                    // message = "Booking pehle se confirm hai."
                    message: "Booking pehle se confirm hai.",
                    // object ka end
                });
                // return: function yahin rok dete hain
                return;
                // if block ka end
            }
            // if: agar booking.status !== "awaiting_payment" || !booking.payment || bookin... to neeche ka kaam hota hai
            if (
                // booking (upar ke call / list ka hissa)
                booking.status !== "awaiting_payment" ||
                // !booking.payment ||
                !booking.payment ||
                // booking (upar ke call / list ka hissa)
                booking.payment.provider !== "razorpay"
                // if ka end
            ) {
                // json: client ko JSON jawab bhejte hain
                res.status(400).json({
                    // message = "Is booking ke liye payment abhi shur...
                    message:
                        // value: "Is booking ke liye payment abhi shur...
                        "Is booking ke liye payment abhi shuru nahi hui.",
                    // object ka end
                });
                // return: function yahin rok dete hain
                return;
                // if block ka end
            }
            // orderId naam ka variable banate hain: cleanText( req.body.razorpay_order_id, 60, )
            const orderId = cleanText(
                // req (upar ke call / list ka hissa)
                req.body.razorpay_order_id,
                // argument: 60
                60,
                // call ka end: cleanText(...) ke arguments yahan khatam
            );
            // paymentId naam ka variable banate hain: cleanText( req.body.razorpay_payment_id, 60, )
            const paymentId = cleanText(
                // req (upar ke call / list ka hissa)
                req.body.razorpay_payment_id,
                // argument: 60
                60,
                // call ka end: cleanText(...) ke arguments yahan khatam
            );
            // signature naam ka variable banate hain: cleanText( req.body.razorpay_signature, 200, )
            const signature = cleanText(
                // req (upar ke call / list ka hissa)
                req.body.razorpay_signature,
                // argument: 200
                200,
                // call ka end: cleanText(...) ke arguments yahan khatam
            );
            // if: agar !orderId || !paymentId || !signature || orderId !== booking.payment... to neeche ka kaam hota hai
            if (
                // !orderId ||
                !orderId ||
                // !paymentId ||
                !paymentId ||
                // !signature ||
                !signature ||
                // orderId (upar ke call / list ka hissa)
                orderId !== booking.payment.orderId
                // if ka end
            ) {
                // json: client ko JSON jawab bhejte hain
                res.status(400).json({
                    // message = "Payment ki details adhuri ya galat h...
                    message:
                        // value: "Payment ki details adhuri ya galat h...
                        "Payment ki details adhuri ya galat hain.",
                    // object ka end
                });
                // return: function yahin rok dete hain
                return;
                // if block ka end
            }
            // if: agar !razorpay.verifySignature( orderId, paymentId, signature, ) to neeche ka kaam hota hai
            if (
                // !razorpay.verifySignature(
                !razorpay.verifySignature(
                    // argument: orderId
                    orderId,
                    // argument: paymentId
                    paymentId,
                    // argument: signature
                    signature,
                    // call ka end: razorpay.verifySignature(...) ke arguments yahan khatam
                )
                // if ka end
            ) {
                // booking.status me nayi value rakhte hain
                booking.status = "failed";
                // booking.payment.status me nayi value rakhte hain
                booking.payment.status = "signature_failed";
                // booking.markModified ko call karte hain
                booking.markModified("payment");
                // async/await: booking.save ka kaam khatam hone tak ruk jate hain
                await booking.save();
                // json: client ko JSON jawab bhejte hain
                res.status(400).json({
                    // message = "Payment signature match nahi hui. Pa...
                    message:
                        // value: "Payment signature match nahi hui. Pa...
                        "Payment signature match nahi hui. Paisa kata ho to support se baat karo.",
                    // object ka end
                });
                // return: function yahin rok dete hain
                return;
                // if block ka end
            }
            // async/await: jawab aane tak ruk kar order me rakhte hain
            const order = await razorpay.fetchOrder(orderId);
            // if: agar order.status !== "paid" to neeche ka kaam hota hai
            if (order.status !== "paid") {
                // json: client ko JSON jawab bhejte hain
                res.status(400).json({
                    // message = "Razorpay par ye payment abhi paid na...
                    message:
                        // value: "Razorpay par ye payment abhi paid na...
                        "Razorpay par ye payment abhi paid nahi dikh rahi.",
                    // object ka end
                });
                // return: function yahin rok dete hain
                return;
                // if block ka end
            }
            // async/await: jawab aane tak ruk kar emailSent me rakhte hain
            const emailSent = await finalize(
                // argument: booking
                booking,
                // req (upar ke call / list ka hissa)
                req.user,
                // argument: { orderId: orderId, paymentId: paymen...
                {
                    // orderId = orderId
                    orderId: orderId,
                    // paymentId = paymentId
                    paymentId: paymentId,
                    // provider = "razorpay"
                    provider: "razorpay",
                    // demo = false
                    demo: false,
                    // object ka end
                },
                // call ka end: finalize(...) ke arguments yahan khatam
            );
            // json: client ko JSON jawab bhejte hain
            res.json({
                // booking = publicBooking(booking)
                booking: publicBooking(booking),
                // emailSent = emailSent
                emailSent: emailSent,
                // message = "Payment ho gayi. Aapki booking confi...
                message:
                    // value: "Payment ho gayi. Aapki booking confi...
                    "Payment ho gayi. Aapki booking confirm hai.",
                // object ka end
            });
            // catch: try me error aaye to yahan aata hai
        } catch (error) {
            // console: terminal / browser console me likhte hain
            console.log(
                // value: "Verify payment failed: "
                "Verify payment failed: " + error.message,
                // call ka end: console.log(...) ke arguments yahan khatam
            );
            // json: client ko JSON jawab bhejte hain
            res.status(500).json({
                // message = "Payment verify nahi ho paya."
                message: "Payment verify nahi ho paya.",
                // object ka end
            });
            // catch block ka end
        }
        // function ka end (yahan function band hota hai)
    },
    // call ka end: router.post(...) ke arguments yahan khatam
);

// Route POST /:id/demo-pay: is URL par request aane par ye chalta hai
router.post("/:id/demo-pay", protect, async (req, res) => {
    // try: yahan error aa sakta hai, isliye try me chalate hain
    try {
        // if: agar !demoAllowed() to neeche ka kaam hota hai
        if (!demoAllowed()) {
            // json: client ko JSON jawab bhejte hain
            res.status(403).json({
                // message = "Demo payment band hai, Razorpay se p...
                message:
                    // value: "Demo payment band hai, Razorpay se p...
                    "Demo payment band hai, Razorpay se payment karo.",
                // object ka end
            });
            // return: function yahin rok dete hain
            return;
            // if block ka end
        }
        // async/await: jawab aane tak ruk kar booking me rakhte hain
        const booking = await loadOwn(req, res);
        // if: agar !booking to neeche ka kaam hota hai
        if (!booking) {
            // return: function yahin rok dete hain
            return;
            // if block ka end
        }
        // if: agar booking.status === "confirmed" to neeche ka kaam hota hai
        if (booking.status === "confirmed") {
            // json: client ko JSON jawab bhejte hain
            res.json({
                // booking = publicBooking(booking)
                booking: publicBooking(booking),
                // emailSent = false
                emailSent: false,
                // message = "Booking pehle se confirm hai."
                message: "Booking pehle se confirm hai.",
                // object ka end
            });
            // return: function yahin rok dete hain
            return;
            // if block ka end
        }
        // if: agar booking.status !== "awaiting_payment" to neeche ka kaam hota hai
        if (booking.status !== "awaiting_payment") {
            // json: client ko JSON jawab bhejte hain
            res.status(400).json({
                // message = "Pehle OTP se payment confirm karo."
                message: "Pehle OTP se payment confirm karo.",
                // object ka end
            });
            // return: function yahin rok dete hain
            return;
            // if block ka end
        }
        // async/await: jawab aane tak ruk kar emailSent me rakhte hain
        const emailSent = await finalize(booking, req.user, {
            // provider = "demo"
            provider: "demo",
            // paymentId = "demo_" + randomCode(12)
            paymentId: "demo_" + randomCode(12),
            // demo = true
            demo: true,
            // object ka end
        });
        // json: client ko JSON jawab bhejte hain
        res.json({
            // booking = publicBooking(booking)
            booking: publicBooking(booking),
            // emailSent = emailSent
            emailSent: emailSent,
            // message = "Demo payment ho gayi. Aapki booking ...
            message:
                // value: "Demo payment ho gayi. Aapki booking ...
                "Demo payment ho gayi. Aapki booking confirm hai.",
            // object ka end
        });
        // catch: try me error aaye to yahan aata hai
    } catch (error) {
        // console: terminal / browser console me likhte hain
        console.log("Demo pay failed: " + error.message);
        // json: client ko JSON jawab bhejte hain
        res.status(500).json({
            // message = "Demo payment nahi ho payi."
            message: "Demo payment nahi ho payi.",
            // object ka end
        });
        // catch block ka end
    }
    // function ka end (yahan function band hota hai)
});

// Route GET /mine: is URL par request aane par ye chalta hai
router.get("/mine", protect, async (req, res) => {
    // try: yahan error aa sakta hai, isliye try me chalate hain
    try {
        // find: documents dhundhte hain (async/await: jawab aane tak ruk kar list me rakhte hain)
        const list = await Booking.find({
            // user = req.user._id
            user: req.user._id,
            // status: andar ka object shuru
            status: {
                // $in: list (array) shuru
                $in: [
                    // list ka item: "confirmed"
                    "confirmed",
                    // list ka item: "cancelled"
                    "cancelled",
                    // list ka item: "awaiting_payment"
                    "awaiting_payment",
                    // list ka item: "awaiting_otp"
                    "awaiting_otp",
                    // list ka item: "failed"
                    "failed",
                    // list (array) ka end
                ],
                // object ka end
            },
            // object ka end
        })
            // .sort: list ke items par kaam karta hai
            .sort({ createdAt: -1 })
            // chain: pichle result par .limit call karte hain
            .limit(100);
        // json: client ko JSON jawab bhejte hain
        res.json({ bookings: list.map(publicBooking) });
        // catch: try me error aaye to yahan aata hai
    } catch (error) {
        // json: client ko JSON jawab bhejte hain
        res.status(500).json({
            // message = "Bookings load nahi ho payin."
            message: "Bookings load nahi ho payin.",
            // object ka end
        });
        // catch block ka end
    }
    // function ka end (yahan function band hota hai)
});

// Route GET /:id/ticket.pdf: is URL par request aane par ye chalta hai
router.get("/:id/ticket.pdf", protect, async (req, res) => {
    // try: yahan error aa sakta hai, isliye try me chalate hain
    try {
        // async/await: jawab aane tak ruk kar booking me rakhte hain
        const booking = await loadOwn(req, res);
        // if: agar !booking to neeche ka kaam hota hai
        if (!booking) {
            // return: function yahin rok dete hain
            return;
            // if block ka end
        }
        // if: agar booking.status !== "confirmed" && booking.status !== "cancelled" to neeche ka kaam hota hai
        if (
            // booking (upar ke call / list ka hissa)
            booking.status !== "confirmed" &&
            // booking (upar ke call / list ka hissa)
            booking.status !== "cancelled"
            // if ka end
        ) {
            // json: client ko JSON jawab bhejte hain
            res.status(400).json({
                // message = "Ticket payment ke baad milta hai."
                message: "Ticket payment ke baad milta hai.",
                // object ka end
            });
            // return: function yahin rok dete hain
            return;
            // if block ka end
        }
        // async/await: jawab aane tak ruk kar pdf me rakhte hain
        const pdf = await makeTicketPdf(booking, req.user);
        // res: client ko jawab bhejte hain
        res.setHeader("Content-Type", "application/pdf");
        // res: client ko jawab bhejte hain
        res.setHeader(
            // argument: "Content-Disposition"
            "Content-Disposition",
            // value: 'attachment; filename="RK-World-Ticket-'
            'attachment; filename="RK-World-Ticket-' +
                // booking (upar ke call / list ka hissa)
                booking.ticketNo +
                // value: '.pdf"'
                '.pdf"',
            // call ka end: res.setHeader(...) ke arguments yahan khatam
        );
        // .end: response yahin khatam karte hain
        res.end(pdf);
        // catch: try me error aaye to yahan aata hai
    } catch (error) {
        // json: client ko JSON jawab bhejte hain
        res.status(500).json({
            // message = "Ticket PDF nahi ban payi."
            message: "Ticket PDF nahi ban payi.",
            // object ka end
        });
        // catch block ka end
    }
    // function ka end (yahan function band hota hai)
});

// Route POST /:id/cancel: is URL par request aane par ye chalta hai
router.post("/:id/cancel", protect, async (req, res) => {
    // try: yahan error aa sakta hai, isliye try me chalate hain
    try {
        // async/await: jawab aane tak ruk kar booking me rakhte hain
        const booking = await loadOwn(req, res);
        // if: agar !booking to neeche ka kaam hota hai
        if (!booking) {
            // return: function yahin rok dete hain
            return;
            // if block ka end
        }
        // if: agar booking.status !== "confirmed" to neeche ka kaam hota hai
        if (booking.status !== "confirmed") {
            // json: client ko JSON jawab bhejte hain
            res.status(400).json({
                // message = "Sirf confirmed booking cancel hoti h...
                message:
                    // value: "Sirf confirmed booking cancel hoti h...
                    "Sirf confirmed booking cancel hoti hai.",
                // object ka end
            });
            // return: function yahin rok dete hain
            return;
            // if block ka end
        }
        // refund naam ka object (key: value ka data) banate hain
        let refund = {
            // status = "demo_refund"
            status: "demo_refund",
            // note = "Demo booking, koi asli refund nahi h...
            note: "Demo booking, koi asli refund nahi hua.",
            // object ka end
        };
        // payment naam ka variable banate hain: booking.payment || {}
        const payment = booking.payment || {};
        // if: agar payment.provider === "razorpay" && payment.paymentId to neeche ka kaam hota hai
        if (
            // payment (upar ke call / list ka hissa)
            payment.provider === "razorpay" &&
            // payment (upar ke call / list ka hissa)
            payment.paymentId
            // if ka end
        ) {
            // try: yahan error aa sakta hai, isliye try me chalate hain
            try {
                // async/await: jawab aane tak ruk kar done me rakhte hain
                const done = await razorpay.refundPayment(
                    // payment (upar ke call / list ka hissa)
                    payment.paymentId,
                    // booking (upar ke call / list ka hissa)
                    booking.total,
                    // call ka end: razorpay.refundPayment(...) ke arguments yahan khatam
                );
                // refund me nayi value rakhte hain
                refund = {
                    // status = "refund_started"
                    status: "refund_started",
                    // refundId = done.id
                    refundId: done.id,
                    // note = "Refund shuru ho gaya, 5-7 din me acc...
                    note: "Refund shuru ho gaya, 5-7 din me account me aayega.",
                    // object ka end
                };
                // catch: try me error aaye to yahan aata hai
            } catch (error) {
                // refund me nayi value rakhte hain
                refund = {
                    // status = "refund_failed"
                    status: "refund_failed",
                    // note = "Refund automatic nahi hua: " + error...
                    note:
                        // value: "Refund automatic nahi hua: "
                        "Refund automatic nahi hua: " +
                        // error (upar ke call / list ka hissa)
                        error.message,
                    // object ka end
                };
                // catch block ka end
            }
            // if block ka end
        }
        // booking.status me nayi value rakhte hain
        booking.status = "cancelled";
        // booking.cancelledAt me nayi value rakhte hain
        booking.cancelledAt = new Date();
        // booking.refund me nayi value rakhte hain
        refund.amount = booking.total;
        // Refund kab maanga gaya.
        refund.requestedAt = new Date();
        // booking.refund me nayi value rakhte hain
        booking.refund = refund;
        // History me cancel ka record.
        booking.history = (booking.history || []).concat([{ at: new Date(), event: "cancelled", note: refund.note }]);
        // history badli hai ye batao.
        booking.markModified("history");
        // booking.markModified ko call karte hain
        booking.markModified("refund");
        // async/await: booking.save ka kaam khatam hone tak ruk jate hain
        await booking.save();
        // Bell notification bhejo.
        await notify(booking.user, "Booking cancelled", "Booking " + (booking.pnr || "") + " cancel ho gayi. " + refund.note, "/my-bookings", "refund");
        // json: client ko JSON jawab bhejte hain
        res.json({
            // booking = publicBooking(booking)
            booking: publicBooking(booking),
            // message = "Booking cancel ho gayi. " + refund.note
            message: "Booking cancel ho gayi. " + refund.note,
            // object ka end
        });
        // catch: try me error aaye to yahan aata hai
    } catch (error) {
        // json: client ko JSON jawab bhejte hain
        res.status(500).json({
            // message = "Booking cancel nahi ho payi."
            message: "Booking cancel nahi ho payi.",
            // object ka end
        });
        // catch block ka end
    }
    // function ka end (yahan function band hota hai)
});

// module.exports: ye export hoti hai, dusri files isse require karti hain

// takenSeats: us din/route par pehle se bhari hui seats nikalta hai.
// Kahan call hota hai: isi file ke /seats aur /reschedule routes.
async function takenSeats(kind, travelDate, from, to, excludeId) {
    // Search ka filter.
    const query = { kind: kind, status: "confirmed", travelDate: travelDate, "details.to": to, "details.from": from };
    // Apni booking ko chhod do.
    if (excludeId) {
        query._id = { $ne: excludeId };
    }
    // Database se bookings lao.
    const list = await Booking.find(query).select("seats");
    // Saari seats ek list me.
    const out = [];
    // Har booking ki seats jodo.
    list.forEach((t) => (t.seats || []).forEach((s) => out.push(s)));
    // List wapas do.
    return out;
}

// GET /api/bookings/seats: seat chunne ke liye bhari hui seats batata hai (login zaruri nahi).
router.get("/seats", async (req, res) => {
    // try: database error aa sakta hai.
    try {
        // Service ko kind me badlo.
        const kind = KINDS[String(req.query.service || "")];
        // Sirf flight, bus, train me seat chunte hain.
        if (kind !== "flight" && kind !== "bus" && kind !== "train") {
            res.json({ taken: [], selectable: false });
            return;
        }
        // Bhari hui seats lao.
        const taken = await takenSeats(kind, cleanText(req.query.date, 10), cleanText(req.query.from, 80), cleanText(req.query.to, 80));
        // Jawab bhejo.
        res.json({ taken: taken, selectable: true });
    } catch (error) {
        // Error par khaali list.
        res.json({ taken: [], selectable: true });
    }
});

// GET /api/bookings/verify/:pnr: QR scan par ticket sahi hai ya nahi batata (login zaruri nahi, kam data).
router.get("/verify/:pnr", async (req, res) => {
    // try: database error aa sakta hai.
    try {
        // PNR saaf karo.
        const pnr = cleanText(req.params.pnr, 12).toUpperCase();
        // Booking dhundo.
        const booking = await Booking.findOne({ pnr: pnr });
        // Nahi mili.
        if (!booking || !pnr) {
            res.status(404).json({ valid: false, message: "Ye ticket humare records me nahi mila." });
            return;
        }
        // Naam chhupa ke dikhao (Rehan K.).
        const names = (booking.passengers || []).map((p) => {
            // Naam ke tukde.
            const parts = String(p.name || "").trim().split(/\s+/);
            // Pehla naam + baaki ka pehla akshar.
            return parts[0] + (parts.length > 1 ? " " + parts[parts.length - 1][0] + "." : "");
        });
        // Jawab bhejo.
        res.json({
            valid: booking.status === "confirmed",
            status: booking.status,
            kind: booking.kind,
            route: routeText(booking),
            travelDate: booking.travelDate,
            ticketNo: booking.ticketNo,
            pnr: booking.pnr,
            passengers: names,
            seats: booking.seats,
        });
    } catch (error) {
        // Error.
        res.status(500).json({ valid: false, message: "Ticket check nahi ho paya." });
    }
});

// GET /api/bookings/:id/invoice.pdf: GST invoice PDF.
router.get("/:id/invoice.pdf", protect, async (req, res) => {
    // try: PDF banane me error aa sakta hai.
    try {
        // Apni booking lao.
        const booking = await loadOwn(req, res);
        // Nahi mili to loadOwn ne jawab de diya.
        if (!booking) {
            return;
        }
        // Sirf paid booking ka invoice.
        if (booking.status !== "confirmed" && booking.status !== "cancelled") {
            res.status(400).json({ message: "Invoice payment ke baad milta hai." });
            return;
        }
        // PDF banao.
        const pdf = await makeInvoicePdf(booking, req.user);
        // PDF ke headers.
        res.setHeader("Content-Type", "application/pdf");
        res.setHeader("Content-Disposition", 'attachment; filename="RK-World-Invoice-' + booking.ticketNo + '.pdf"');
        // .end: PDF bhej do.
        res.end(pdf);
    } catch (error) {
        // Error.
        res.status(500).json({ message: "Invoice PDF nahi ban payi." });
    }
});

// POST /api/bookings/:id/reschedule: confirmed booking ki date badalta hai.
router.post("/:id/reschedule", protect, async (req, res) => {
    // try: database ya email me error aa sakta hai.
    try {
        // Apni booking lao.
        const booking = await loadOwn(req, res);
        // Nahi mili.
        if (!booking) {
            return;
        }
        // Sirf confirmed booking.
        if (booking.status !== "confirmed") {
            res.status(400).json({ message: "Sirf confirmed booking ki date badal sakte ho." });
            return;
        }
        // Naya date.
        const newDate = cleanText(req.body.date, 10);
        // Format check.
        if (!/^\d{4}-\d{2}-\d{2}$/.test(newDate)) {
            res.status(400).json({ message: "Nayi date chuno." });
            return;
        }
        // Aaj ki date.
        const today = new Date().toISOString().slice(0, 10);
        // Nayi date aaj se pehle nahi ho sakti.
        if (newDate < today) {
            res.status(400).json({ message: "Nayi date aaj ya uske baad ki honi chahiye." });
            return;
        }
        // Purani date same nahi honi chahiye.
        if (newDate === booking.travelDate) {
            res.status(400).json({ message: "Ye wahi date hai jo pehle se hai." });
            return;
        }
        // Travel ke din ya baad me change nahi hota.
        if (booking.travelDate <= today) {
            res.status(400).json({ message: "Travel ke din ya uske baad date nahi badal sakte." });
            return;
        }
        // Zyada se zyada 2 baar.
        if ((booking.rescheduleCount || 0) >= 2) {
            res.status(400).json({ message: "Date zyada se zyada 2 baar badli ja sakti hai." });
            return;
        }
        // Details copy.
        const d = Object.assign({}, booking.details || {});
        // Purani date yaad rakho.
        const oldDate = booking.travelDate;
        // Hotel ho to check-out bhi utne hi din aage.
        if (booking.kind === "hotel") {
            // Kitni raat thi.
            const nights = Math.max(Math.round((new Date(d.checkOut) - new Date(oldDate)) / 86400000), 1);
            // Naya check-out.
            d.checkOut = new Date(new Date(newDate).getTime() + nights * 86400000).toISOString().slice(0, 10);
        }
        // Seats: nayi date par wahi seats rakhne ki koshish, warna nayi do.
        if (booking.kind !== "car") {
            // Nayi date par bhari seats.
            const taken = await takenSeats(booking.kind, newDate, d.from, d.to, booking._id);
            // Pehle wahi seats maango.
            const count = booking.kind === "hotel" ? Math.max(parseInt(d.rooms, 10) || 1, 1) : booking.passengers.length;
            // seatList wahi seats deta hai jo khaali hon, baaki nayi.
            booking.seats = seatList(booking.kind, count, taken, d.seat || "", booking.seats || []);
        }
        // Nayi date rakho.
        booking.travelDate = newDate;
        // details wapas rakho.
        booking.details = d;
        // details badli hai ye batao.
        booking.markModified("details");
        // Ginti badhao.
        booking.rescheduleCount = (booking.rescheduleCount || 0) + 1;
        // Reminder dobara jayegi.
        booking.reminderSent = false;
        // History jodo.
        booking.history = (booking.history || []).concat([{ at: new Date(), event: "rescheduled", note: oldDate + " se " + newDate + " kar di gayi." }]);
        // history badli hai ye batao.
        booking.markModified("history");
        // Save karo.
        await booking.save();
        // Bell notification.
        await notify(booking.user, "Trip date changed", "Booking " + booking.pnr + " ab " + newDate + " ke liye hai.", "/my-bookings", "booking");
        // Email ke liye nayi PDF aur mail (fail ho to bhi reschedule ho chuka hai).
        let emailSent = false;
        // try: PDF ya mail me error aa sakta hai.
        try {
            // Nayi ticket PDF.
            const pdf = await makeTicketPdf(booking, req.user);
            // Branded email PDF ke saath.
            emailSent = await sendBrandedMail(req.user.email, "Your trip date has changed | " + booking.pnr, "Your trip date has been changed", [
                "Hello " + safeHtml(req.user.name) + ", your " + safeHtml(booking.kind) + " booking <b>" + safeHtml(routeText(booking)) + "</b> has been moved from <b>" + safeHtml(oldDate) + "</b> to <b>" + safeHtml(newDate) + "</b>.",
                "Your new ticket is attached. The old ticket is no longer valid. PNR: <b>" + safeHtml(booking.pnr) + "</b>.",
            ], null, [{ filename: "RK-World-Ticket-" + booking.ticketNo + ".pdf", content: pdf }]);
        } catch (error) {
            // Mail fail hui to terminal me dikhao.
            console.log("Reschedule mail failed: " + error.message);
        }
        // Jawab bhejo.
        res.json({ booking: publicBooking(booking), emailSent: emailSent, message: "Date badal di gayi. Nayi ticket email par bhej di gayi hai." });
    } catch (error) {
        // Error terminal me.
        console.log("Reschedule failed: " + error.message);
        // 500 jawab.
        res.status(500).json({ message: "Date badli nahi ja saki." });
    }
});

// GET /api/bookings/:id/refund-status: Razorpay se refund ka latest status laata hai.
router.get("/:id/refund-status", protect, async (req, res) => {
    // try: Razorpay ya database me error aa sakta hai.
    try {
        // Apni booking lao.
        const booking = await loadOwn(req, res);
        // Nahi mili.
        if (!booking) {
            return;
        }
        // Refund ki purani detail.
        const refund = booking.refund || {};
        // Razorpay refund hai aur configured hai to latest status lo.
        if (refund.refundId && razorpay.isConfigured()) {
            // try: Razorpay se refund lao.
            try {
                // Razorpay se status.
                const live = await razorpay.fetchRefund(refund.refundId);
                // Razorpay ka status apne naam me badlo.
                const map = { processed: "refund_processed", pending: "refund_started", failed: "refund_failed" };
                // Naya status.
                const next = map[live.status] || refund.status;
                // Badla ho to save karo.
                if (next !== refund.status) {
                    // Refund object update.
                    booking.refund = Object.assign({}, refund, { status: next, processedAt: next === "refund_processed" ? new Date() : refund.processedAt });
                    // Mongoose ko batao.
                    booking.markModified("refund");
                    // Save.
                    await booking.save();
                    // Bell notification jab refund pura ho.
                    if (next === "refund_processed") {
                        await notify(booking.user, "Refund processed", "Aapke Rs " + refund.amount + " ka refund ho gaya hai.", "/my-bookings", "refund");
                    }
                }
            } catch (error) {
                // Razorpay se nahi mila to purana status hi dikhao.
                console.log("Refund status fetch failed: " + error.message);
            }
        }
        // Jawab bhejo.
        res.json({ refund: booking.refund || {}, status: booking.status });
    } catch (error) {
        // Error.
        res.status(500).json({ message: "Refund status nahi mil paya." });
    }
});

module.exports = router;
// finalize ko webhook (routes/webhook.js) bhi use karta hai.
module.exports.finalize = finalize;
