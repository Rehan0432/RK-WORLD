// File: backend/services/jobs.js
// Kaam: Background kaam: (1) travel se 1 din pehle reminder email, (2) price alert check.
// Kahan call hota hai: server.js me database connect hone ke baad startJobs() chalta hai.
// Export: startJobs, runReminders, runPriceAlerts (module.exports se).

// Models aur helpers.
const Booking = require("../models/Booking");
const User = require("../models/User");
const PriceAlert = require("../models/PriceAlert");
const { notify, sendBrandedMail, safeHtml } = require("./notify");
const { makeTicketPdf, routeText, prettyDate, thingsToCarry } = require("./ticket");
const { estimateFare } = require("./fare");
const { logError } = require("./errorLog");

// tomorrowIST: kal ki date (India time) YYYY-MM-DD me.
function tomorrowIST() {
    // IST = UTC + 5:30, phir 1 din aage.
    return new Date(Date.now() + 5.5 * 3600 * 1000 + 86400 * 1000).toISOString().slice(0, 10);
}

// runReminders: kal ki trips ke liye reminder email + bell bhejta hai.
async function runReminders() {
    // Kal ki confirmed bookings jinko reminder nahi gayi.
    const list = await Booking.find({ status: "confirmed", travelDate: tomorrowIST(), reminderSent: { $ne: true } }).limit(200);
    // Kitni bheji.
    let sent = 0;
    // Har booking ke liye.
    for (const booking of list) {
        // try: ek booking fail ho to baaki na ruken.
        try {
            // User lao.
            const user = await User.findById(booking.user);
            // User nahi hai to reminder mark karke aage.
            if (!user) {
                await Booking.updateOne({ _id: booking._id }, { $set: { reminderSent: true } });
                continue;
            }
            // Ticket PDF attach karne ke liye.
            const pdf = await makeTicketPdf(booking, user);
            // Saath le jaane wali cheezein (pehli 4).
            const carry = thingsToCarry(booking).slice(0, 4).map((t) => "&bull; " + safeHtml(t));
            // Email bhejo.
            await sendBrandedMail(user.email, "Reminder: your trip is tomorrow | " + booking.pnr, "Your trip is tomorrow", [
                "Hello " + safeHtml(user.name) + ", this is a friendly reminder that your <b>" + safeHtml(booking.kind) + "</b> booking <b>" + safeHtml(routeText(booking)) + "</b> is on <b>" + safeHtml(prettyDate(booking.travelDate)) + "</b>.",
                "PNR: <b>" + safeHtml(booking.pnr) + "</b>" + ((booking.seats || []).length ? " &nbsp;|&nbsp; Seats: <b>" + safeHtml(booking.seats.join(", ")) + "</b>" : ""),
                "<b>Do not forget to carry:</b><br>" + carry.join("<br>"),
                "Your ticket is attached. Have a safe journey!",
            ], null, [{ filename: "RK-World-Ticket-" + booking.ticketNo + ".pdf", content: pdf }]);
            // Bell notification.
            await notify(user._id, "Trip tomorrow", routeText(booking) + " kal hai. Ticket aur ID saath rakhna.", "/my-bookings", "reminder");
            // updateOne: dobara na bheje.
            await Booking.updateOne({ _id: booking._id }, { $set: { reminderSent: true } });
            // Ginti.
            sent++;
        } catch (error) {
            // Error log me.
            console.log("Reminder failed: " + error.message);
            logError({ source: "job", message: "Reminder failed: " + error.message, stack: error.stack });
        }
    }
    // Ginti wapas do.
    return sent;
}

// runPriceAlerts: har active alert ka abhi ka daam dekhta hai, target par pahunche to batata hai.
async function runPriceAlerts() {
    // Active alerts jinko abhi tak notify nahi kiya.
    const list = await PriceAlert.find({ active: true, notifiedAt: null }).limit(300);
    // Kitne alerts chale.
    let fired = 0;
    // Har alert.
    for (const alert of list) {
        // try: ek fail ho to baaki na ruken.
        try {
            // Abhi ka estimate.
            const fare = await estimateFare({ kind: "flight", from: alert.from, to: alert.to, travellers: 1, classType: alert.classType });
            // Naya daam save.
            await PriceAlert.updateOne({ _id: alert._id }, { $set: { lastPrice: fare.total } });
            // Target se kam ya barabar hua?
            if (fare.total <= alert.targetPrice) {
                // User lao.
                const user = await User.findById(alert.user);
                // Hai to email aur bell.
                if (user) {
                    // Email.
                    await sendBrandedMail(user.email, "Price drop: " + alert.from + " to " + alert.to, "Good news, the fare dropped", [
                        "Hello " + safeHtml(user.name) + ", the estimated fare for <b>" + safeHtml(alert.from) + " &rarr; " + safeHtml(alert.to) + "</b> (" + safeHtml(alert.classType) + ") is now <b>Rs " + fare.total + "</b>, at or below your target of Rs " + alert.targetPrice + ".",
                    ], { text: "Book now", url: String(process.env.PUBLIC_URL || String(process.env.CLIENT_URL || "http://localhost:3000").split(",")[0]).replace(/\/$/, "") + "/flights" });
                    // Bell.
                    await notify(user._id, "Price alert", alert.from + " to " + alert.to + " ab Rs " + fare.total + " (target Rs " + alert.targetPrice + ").", "/flights", "price");
                }
                // notifiedAt set karo aur alert band.
                await PriceAlert.updateOne({ _id: alert._id }, { $set: { notifiedAt: new Date(), active: false } });
                // Ginti.
                fired++;
            }
        } catch (error) {
            // Error log me.
            console.log("Price alert failed: " + error.message);
        }
    }
    // Ginti wapas do.
    return fired;
}

// startJobs: timers chalu karta hai.
function startJobs() {
    // Har ghante reminders.
    setInterval(() => {
        runReminders().catch((e) => console.log("Reminder job: " + e.message));
    }, 60 * 60 * 1000).unref();
    // Har 6 ghante price alerts.
    setInterval(() => {
        runPriceAlerts().catch((e) => console.log("Price alert job: " + e.message));
    }, 6 * 60 * 60 * 1000).unref();
    // Server shuru hone ke 1 minute baad ek baar dono chalao.
    setTimeout(() => {
        runReminders().catch((e) => console.log("Reminder job: " + e.message));
        runPriceAlerts().catch((e) => console.log("Price alert job: " + e.message));
    }, 60 * 1000).unref();
}

// Export.
module.exports = { startJobs, runReminders, runPriceAlerts };
