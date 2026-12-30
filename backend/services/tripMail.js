// File: backend/services/tripMail.js
// Kaam: Service (helper): routes ke liye alag kaam karne wale functions ({ sendBookingEmail }).
// Kahan call hoti hai: backend/routes/bookings.js
// Export: module.exports = { sendBookingEmail }.

// require: path ko package "path" se laate hain
const path = require("path");
// require: { sendHtmlMail } ko project ki file "./mailer" se laate hain
const { sendHtmlMail } = require("./mailer");
// require: { thingsToCarry, schedule, routeText, prettyDate, money } ko project ki file "./ticket" se laate hain
const {
    // thingsToCarry ko object se nikal kar variable banate hain
    thingsToCarry,
    // schedule ko object se nikal kar variable banate hain
    schedule,
    // routeText ko object se nikal kar variable banate hain
    routeText,
    // prettyDate ko object se nikal kar variable banate hain
    prettyDate,
    // money ko object se nikal kar variable banate hain
    money,
    // object ka end
} = require("./ticket");

// Kahan call hota hai: safeText: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// Function safeText(text): ye kaam karta hai
function safeText(text) {
    // return: String( text === undefined || text === null ? "... wapas bhejte hain
    return (
        // String (upar ke call / list ka hissa)
        String(
            // text (upar ke call / list ka hissa)
            text === undefined || text === null ? "" : text,
            // call ka end: String(...) ke arguments yahan khatam
        )
            // chain: pichle result par .replace call karte hain
            .replace(/&/g, "&amp;")
            // chain: pichle result par .replace call karte hain
            .replace(/</g, "&lt;")
            // chain: pichle result par .replace call karte hain
            .replace(/>/g, "&gt;")
            // chain: pichle result par .replace call karte hain
            .replace(/"/g, "&quot;")
    // return ke UI / value ka end
    );
    // function ka end (yahan function band hota hai)
}

// Kahan call hota hai: row: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// Function row(label, value): ye kaam karta hai
function row(label, value) {
    // return: `<tr> <td style="padding:9px 0;border-bottom:1p... wapas bhejte hain
    return `<tr>
      <td style="padding:9px 0;border-bottom:1px solid #eee6d2;font-family:Arial,sans-serif;font-size:13px;color:#6b6f64;width:38%;">${safeText(label)}</td>
      <td style="padding:9px 0;border-bottom:1px solid #eee6d2;font-family:Arial,sans-serif;font-size:14px;color:#17301f;"><b>${safeText(value)}</b></td>
    </tr>`;
    // function ka end (yahan function band hota hai)
}

// Kahan call hota hai: tipsFor: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// Function tipsFor(booking): ye kaam karta hai
function tipsFor(booking) {
    // plan naam ka variable banate hain: schedule(booking)
    const plan = schedule(booking);
    // tips naam ki list (array) banate hain
    const tips = [];
    // if: agar booking.kind === "hotel" to neeche ka kaam hota hai
    if (booking.kind === "hotel") {
        // tips.push ko call karte hain
        tips.push(
            // argument: "Check-in starts at 14:00 and check-o...
            "Check-in starts at 14:00 and check-out is by 11:00.",
            // call ka end: tips.push(...) ke arguments yahan khatam
        );
        // tips.push ko call karte hain
        tips.push(
            // argument: "Keep the booking confirmation and a ...
            "Keep the booking confirmation and a photo ID ready at the reception.",
            // call ka end: tips.push(...) ke arguments yahan khatam
        );
        // else: agar upar ki shart galat ho to ye chalta hai
    } else {
        // tips.push ko call karte hain
        tips.push(
            // value: "Be at the departure point by "
            "Be at the departure point by " +
                // plan (upar ke call / list ka hissa)
                plan.reachBy +
                // value: " ("
                " (" +
                // plan (upar ke call / list ka hissa)
                plan.early +
                // value: " before departure)."
                " before departure).",
            // call ka end: tips.push(...) ke arguments yahan khatam
        );
        // tips.push ko call karte hain
        tips.push(
            // value: "Plan to leave home around "
            "Plan to leave home around " +
                // plan (upar ke call / list ka hissa)
                plan.leaveHome +
                // value: " to avoid last minute rush."
                " to avoid last minute rush.",
            // call ka end: tips.push(...) ke arguments yahan khatam
        );
        // tips.push ko call karte hain
        tips.push(
            // argument: "Check your seat number in the attach...
            "Check your seat number in the attached ticket and keep the PDF on your phone.",
            // call ka end: tips.push(...) ke arguments yahan khatam
        );
        // if block ka end
    }
    // tips.push ko call karte hain
    tips.push(
        // argument: "Check the weather and traffic for yo...
        "Check the weather and traffic for your route the evening before.",
        // call ka end: tips.push(...) ke arguments yahan khatam
    );
    // tips.push ko call karte hain
    tips.push(
        // argument: "Charge your phone and power bank the...
        "Charge your phone and power bank the night before you travel.",
        // call ka end: tips.push(...) ke arguments yahan khatam
    );
    // return: tips wapas bhejte hain
    return tips;
    // function ka end (yahan function band hota hai)
}

// Kahan call hota hai: sendBookingEmail: dusri files me call hota hai -> backend/routes/bookings.js; export hota hai aur backend/routes/bookings.js me import / require hota hai
// Function sendBookingEmail(booking, user, pdf): async/await use karta hai, isliye jawab aane tak ruk jata hai
async function sendBookingEmail(booking, user, pdf) {
    // d naam ka variable banate hain: booking.details || {}
    const d = booking.details || {};
    // siteUrl naam ka variable banate hain: String( process.env.CLIENT_URL || "http://local...
    const siteUrl = String(
        // process (upar ke call / list ka hissa)
        process.env.CLIENT_URL || "http://localhost:3000",
        // call ka end: String(...) ke arguments yahan khatam
    )
        // chain: pichle result par .split call karte hain
        .split(",")[0]
        // chain: pichle result par .trim call karte hain
        .trim();
    // plan naam ka variable banate hain: schedule(booking)
    const plan = schedule(booking);
    // name naam ka variable banate hain: user && user.name ? user.name : booking.name
    const name = user && user.name ? user.name : booking.name;
    // seatsText naam ka variable banate hain: booking.kind === "car" ? d.vehicle || "SUV" : b...
    const seatsText =
        // booking (upar ke call / list ka hissa)
        booking.kind === "car"
            // ternary: shart sach ho to ye value / UI
            ? // ternary: shart sach ho to ye value / UI
              // d (upar ke call / list ka hissa)
              d.vehicle || "SUV"
            // ternary: shart galat ho to ye value / UI
            : // ternary: shart galat ho to ye value / UI
              // booking (upar ke call / list ka hissa)
              booking.seats.join(", ");

    // rows naam ka variable banate hain: [ row("Booking reference", booking.ticketNo), r...
    const rows = [
        // row (upar ke call / list ka hissa)
        row("Booking reference", booking.ticketNo),
        // row (upar ke call / list ka hissa)
        row("PNR / confirmation", booking.pnr),
        // row (upar ke call / list ka hissa)
        row(
            // booking (upar ke call / list ka hissa)
            booking.kind === "hotel" ? "Stay" : "Route",
            // routeText (upar ke call / list ka hissa)
            routeText(booking),
            // call ka end: row(...) ke arguments yahan khatam
        ),
        // row (upar ke call / list ka hissa)
        row("Date", prettyDate(booking.travelDate)),
        // booking (upar ke call / list ka hissa)
        booking.kind === "hotel"
            // ternary: shart sach ho to ye value / UI
            ? // ternary: shart sach ho to ye value / UI
              // row (upar ke call / list ka hissa)
              row("Check-out", prettyDate(d.checkOut))
            // ternary: shart galat ho to ye value / UI
            : // ternary: shart galat ho to ye value / UI
              // row (upar ke call / list ka hissa)
              row("Departure", plan.departure),
        // row (upar ke call / list ka hissa)
        row(
            // booking (upar ke call / list ka hissa)
            booking.kind === "hotel"
                // ternary: shart sach ho to ye value / UI
                ? // ternary: shart sach ho to ye value / UI
                  // value: "Room"
                  "Room"
                // ternary: shart galat ho to ye value / UI
                : // ternary: shart galat ho to ye value / UI
                  // booking (upar ke call / list ka hissa)
                  booking.kind === "car"
                  // ternary: shart sach ho to ye value / UI
                  ? // ternary: shart sach ho to ye value / UI
                    // value: "Vehicle"
                    "Vehicle"
                  // ternary: shart galat ho to ye value / UI
                  : // ternary: shart galat ho to ye value / UI
                    // value: "Seat numbers"
                    "Seat numbers",
            // argument: seatsText
            seatsText,
            // call ka end: row(...) ke arguments yahan khatam
        ),
        // row (upar ke call / list ka hissa)
        row(
            // argument: "Travellers"
            "Travellers",
            // booking (upar ke call / list ka hissa)
            booking.passengers.map((p) => p.name).join(", "),
            // call ka end: row(...) ke arguments yahan khatam
        ),
        // row (upar ke call / list ka hissa)
        row(
            // argument: "Amount paid"
            "Amount paid",
            // money (upar ke call / list ka hissa)
            money(booking.total, booking.currency),
            // call ka end: row(...) ke arguments yahan khatam
        ),
        // row (upar ke call / list ka hissa)
        row(
            // argument: "Payment ID"
            "Payment ID",
            // booking (upar ke call / list ka hissa)
            booking.payment && booking.payment.paymentId,
            // call ka end: row(...) ke arguments yahan khatam
        ),
        // list (array) ka end
    ].join("");

    // carry naam ka variable banate hain: thingsToCarry(booking) .map( (line) => `<li sty...
    const carry = thingsToCarry(booking)
        // .map: list ke items par kaam karta hai
        .map(
            // argument: (line) => `<li style="margin:0 0 8px;...
            (line) =>
                // value: `<li style="margin:0 0 8px;">${safeTe...
                `<li style="margin:0 0 8px;">${safeText(line)}</li>`,
            // call ka end: thingsToCarry().map(...) ke arguments yahan khatam
        )
        // chain: pichle result par .join call karte hain
        .join("");
    // tips naam ka variable banate hain: tipsFor(booking) .map( (line) => `<li style="ma...
    const tips = tipsFor(booking)
        // .map: list ke items par kaam karta hai
        .map(
            // argument: (line) => `<li style="margin:0 0 8px;...
            (line) =>
                // value: `<li style="margin:0 0 8px;">${safeTe...
                `<li style="margin:0 0 8px;">${safeText(line)}</li>`,
            // call ka end: tipsFor().map(...) ke arguments yahan khatam
        )
        // chain: pichle result par .join call karte hain
        .join("");

    // html naam ka variable banate hain: ` <div style="margin:0;padding:0;background:#ef...
    const html = `
<div style="margin:0;padding:0;background:#efeadd;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#efeadd;padding:32px 12px;">
    <tr><td align="center">
      <table role="presentation" width="620" cellspacing="0" cellpadding="0" style="max-width:620px;width:100%;background:#ffffff;border:1px solid #ddd3bb;">
        <tr><td align="center" style="background:#17301f;padding:36px 20px 30px;">
          <img src="cid:rkworldlogo" width="84" height="84" alt="RK World" style="display:block;border-radius:50%;border:2px solid #e6c997;margin:0 auto;">
          <div style="font-family:Georgia,serif;color:#ffffff;font-size:32px;margin-top:16px;">RK World</div>
          <div style="font-family:Arial,sans-serif;color:#e6c997;font-size:11px;letter-spacing:4px;margin-top:10px;">YOUR TRIP IS CONFIRMED</div>
        </td></tr>
        <tr><td style="height:4px;background:#b08d57;font-size:0;line-height:0;">&nbsp;</td></tr>
        <tr><td style="padding:38px 44px 6px;font-family:Georgia,serif;color:#1f2a23;">
          <h1 style="margin:0 0 14px;font-weight:400;font-size:28px;line-height:1.3;color:#17301f;">Congratulations ${safeText(name)}, your trip is booked!</h1>
          <p style="margin:0;font-size:16px;line-height:1.85;color:#3d453f;">
            Your payment was successful and your ${safeText(booking.kind)} booking for <b>${safeText(routeText(booking))}</b>
            on <b>${safeText(prettyDate(booking.travelDate))}</b> is confirmed. Your ticket is attached to this email as a PDF.
          </p>
        </td></tr>
        <tr><td style="padding:24px 44px 6px;">
          <div style="font-family:Arial,sans-serif;font-size:11px;letter-spacing:4px;color:#8f6f3c;margin-bottom:8px;">TRIP DETAILS</div>
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0">${rows}</table>
        </td></tr>
        <tr><td style="padding:24px 44px 6px;">
          <div style="font-family:Arial,sans-serif;font-size:11px;letter-spacing:4px;color:#8f6f3c;margin-bottom:10px;">WHAT TO CARRY</div>
          <ul style="margin:0;padding-left:20px;font-family:Arial,sans-serif;font-size:14px;line-height:1.6;color:#3d453f;">${carry}</ul>
        </td></tr>
        <tr><td style="padding:24px 44px 6px;">
          <div style="font-family:Arial,sans-serif;font-size:11px;letter-spacing:4px;color:#8f6f3c;margin-bottom:10px;">WHEN TO GO</div>
          <ul style="margin:0;padding-left:20px;font-family:Arial,sans-serif;font-size:14px;line-height:1.6;color:#3d453f;">${tips}</ul>
        </td></tr>
        <tr><td align="center" style="padding:30px 44px 10px;">
          <a href="${siteUrl}/booking/my-bookings" style="display:inline-block;background:#17301f;color:#ffffff;text-decoration:none;font-family:Arial,sans-serif;font-size:14px;letter-spacing:1px;padding:14px 32px;border:1px solid #b08d57;">VIEW MY BOOKINGS</a>
        </td></tr>
        <tr><td style="padding:22px 44px 34px;font-family:Arial,sans-serif;font-size:12px;line-height:1.7;color:#6b6f64;text-align:center;">
          Need help? Write to ${safeText(process.env.SUPPORT_EMAIL || process.env.SMTP_USER || "our support team")}.<br>
          Have a wonderful journey. Warm regards, Team RK World.
        </td></tr>
      </table>
    </td></tr>
  </table>
</div>`;

    // text naam ka variable banate hain: "Congratulations " + name + ", your trip is boo...
    const text =
        // value: "Congratulations "
        "Congratulations " +
        // name (upar ke call / list ka hissa)
        name +
        // value: ", your trip is booked!\n\n"
        ", your trip is booked!\n\n" +
        // value: "Booking reference: "
        "Booking reference: " +
        // booking (upar ke call / list ka hissa)
        booking.ticketNo +
        // value: "\nPNR: "
        "\nPNR: " +
        // booking (upar ke call / list ka hissa)
        booking.pnr +
        // value: "\n"
        "\n" +
        // value: "Route: "
        "Route: " +
        // routeText (upar ke call / list ka hissa)
        routeText(booking) +
        // value: "\nDate: "
        "\nDate: " +
        // prettyDate (upar ke call / list ka hissa)
        prettyDate(booking.travelDate) +
        // value: "\n"
        "\n" +
        // value: "Seats: "
        "Seats: " +
        // seatsText (upar ke call / list ka hissa)
        seatsText +
        // value: "\nAmount paid: "
        "\nAmount paid: " +
        // money (upar ke call / list ka hissa)
        money(booking.total, booking.currency) +
        // value: "\n\n"
        "\n\n" +
        // value: "What to carry:\n- "
        "What to carry:\n- " +
        // thingsToCarry (upar ke call / list ka hissa)
        thingsToCarry(booking).join("\n- ") +
        // value: "\n\n"
        "\n\n" +
        // value: "When to go:\n- "
        "When to go:\n- " +
        // tipsFor (upar ke call / list ka hissa)
        tipsFor(booking).join("\n- ") +
        // value: "\n\n"
        "\n\n" +
        // value: "Your ticket PDF is attached.\nTeam R...
        "Your ticket PDF is attached.\nTeam RK World";

    // attachments naam ki list (array) banate hain
    const attachments = [
        // list ka item: { filename: "rk-world-logo.png", path...
        {
            // filename = "rk-world-logo.png"
            filename: "rk-world-logo.png",
            // path = path.join( __dirname, "../assets/logo...
            path: path.join(
                // argument: __dirname
                __dirname,
                // argument: "../assets/logo-round.png"
                "../assets/logo-round.png",
                // call ka end: path.join(...) ke arguments yahan khatam
            ),
            // cid = "rkworldlogo"
            cid: "rkworldlogo",
            // object ka end
        },
        // list ka item: { filename: "RK-World-Ticket-" + book...
        {
            // filename = "RK-World-Ticket-" + booking.ticketNo...
            filename:
                // value: "RK-World-Ticket-"
                "RK-World-Ticket-" + booking.ticketNo + ".pdf",
            // content = pdf
            content: pdf,
            // object ka end
        },
        // list (array) ka end
    ];

    // return: sendHtmlMail( booking.email || (user && user.em... wapas bhejte hain
    return sendHtmlMail(
        // booking (upar ke call / list ka hissa)
        booking.email || (user && user.email),
        // value: "Your trip is confirmed: "
        "Your trip is confirmed: " +
            // routeText (upar ke call / list ka hissa)
            routeText(booking) +
            // value: " | "
            " | " +
            // booking (upar ke call / list ka hissa)
            booking.ticketNo,
        // argument: html
        html,
        // argument: text
        text,
        // argument: attachments
        attachments,
        // call ka end: sendHtmlMail(...) ke arguments yahan khatam
    );
    // function ka end (yahan function band hota hai)
}

// module.exports: ye export hoti hai, dusri files isse require karti hain
module.exports = { sendBookingEmail };
