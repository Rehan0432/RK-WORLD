// File: backend/routes/bookingDocuments.js
// Kaam: Travel request / booking save karna, uska PDF summary banana, email bhejna, aur contact form ka message save + email karna.
// Kahan call hoti hai: backend/server.js me app.use("/api/bookings", require("./routes/bookingDocuments")) se mount hoti hai.
// Export: module.exports = router; ye export hoti hai, ab ise server.js me require kiya jata hai (/api/bookings ke under).

// express: server.js nahi, node_modules ke express package se aaya, Router banane ke liye
const express = require("express");

// nodemailer: node_modules se aaya, email bhejne ke liye
const nodemailer = require("nodemailer");

// pdfkit: node_modules se aaya, PDF file banane ke liye
const PDFDocument = require("pdfkit");

// Booking model: ../models/Booking.js se aa raha hai, booking database me save karne ke liye
const Booking = require("../models/Booking");

// ContactMessage model: ../models/ContactMessage.js se aa raha hai, contact messages database me save karne ke liye
const ContactMessage = require("../models/ContactMessage");

// router: alag routes ka group banane ke liye express Router
const router = express.Router();

// Kahan call hota hai: makePdf: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// makePdf: booking ki details se PDF banata hai, aur Buffer wapas deta hai (is file ke /request route me use hota hai)
function makePdf(booking) {
    // Promise: PDF poora banne ka wait karne ke liye
    return new Promise((resolve, reject) => {
        // naya A4 PDF document banaya, margin 52
        const doc = new PDFDocument({ size: "A4", margin: 52 });

        // chunks: PDF ke tukde yaha jama honge
        const chunks = [];

        // jab bhi PDF ka naya tukda aaye use chunks me daalo
        doc.on("data", (chunk) => chunks.push(chunk));

        // PDF khatam hone par saare tukde jodkar promise resolve karo
        doc.on("end", () => resolve(Buffer.concat(chunks)));

        // PDF me error aaye to promise reject karo
        doc.on("error", reject);

        // upar ka dark blue header box banaya
        doc.rect(0, 0, 595, 130).fill("#0b2038");

        // header me "RK World" naam safed rang me likha
        doc.fillColor("#ffffff")
            // chain: pichle result par .fontSize call karte hain
            .fontSize(25)
            // chain: pichle result par .text call karte hain
            .text("RK World", 52, 45);

        // header ki chhoti line ka font, rang aur text set kiya
        doc.fontSize(10)
            // chain: pichle result par .fillColor call karte hain
            .fillColor("#8ddfff")
            // chain: pichle result par .text call karte hain
            .text("TRAVEL REQUEST / BOOKING SUMMARY", 52, 82);

        // header ke neeche jagah chhodi
        doc.moveDown(4);

        // "Your journey details" heading likhi
        doc.fillColor("#102a43")
            // chain: pichle result par .fontSize call karte hain
            .fontSize(18)
            // chain: pichle result par .text call karte hain
            .text("Your journey details");

        // ek line ki jagah chhodi
        doc.moveDown();

        // normal text ka size aur rang set kiya
        doc.fontSize(11).fillColor("#26394b");

        // booking ka reference id likha
        doc.text("Reference: " + booking._id);

        // service ka type likha
        doc.text("Service: " + booking.kind);

        // traveler ka naam likha, na ho to "Traveler"
        doc.text("Traveler: " + (booking.name || "Traveler"));

        // email likhi, na ho to "Not provided"
        doc.text("Email: " + (booking.email || "Not provided"));

        // destination likhi, na ho to "As requested"
        doc.text(
            // value: "Destination: "
            "Destination: " +
                // argument: "Destination: " + (booking.destinatio...
                (booking.destination || "As requested"),
        // call ka end: doc.text(...) ke arguments yahan khatam
        );

        // booking ka status likha
        doc.text("Status: " + booking.status);

        // attached: booking me jude hue travel documents ki list
        const attached =
            // booking (upar ke call / list ka hissa)
            booking.details && booking.details.documents;

        // if: agar documents ki list hai aur khaali nahi hai
        if (Array.isArray(attached) && attached.length > 0) {
            // ek line jagah chhodi
            doc.moveDown();

            // documents ki heading likhi
            doc.fontSize(13)
                // chain: pichle result par .fillColor call karte hain
                .fillColor("#102a43")
                // chain: pichle result par .text call karte hain
                .text("Travel documents attached");

            // normal text ka style wapas set kiya
            doc.fontSize(11).fillColor("#26394b");

            // har attached document ke liye ek line likhi
            attached.forEach((item) => {
                // label, masked number aur (agar ho to) expiry date likhi
                doc.text(
                    // item (upar ke call / list ka hissa)
                    item.label +
                        // value: ": "
                        ": " +
                        // item (upar ke call / list ka hissa)
                        item.masked +
                        // argument: item.label + ": " + item.masked + (it...
                        (item.expiryDate
                            // ternary: shart sach ho to ye value / UI
                            ? " (expires " +
                              // item (upar ke call / list ka hissa)
                              item.expiryDate +
                              // value: ")"
                              ")"
                            // ternary: shart galat ho to ye value / UI
                            : ""),
                // call ka end: doc.text(...) ke arguments yahan khatam
                );
            // function ka end (yahan function band hota hai)
            });
        // if block ka end
        }

        // ek line jagah chhodi
        doc.moveDown();

        // disclaimer ka font aur rang set karke important note likha
        doc.fontSize(10)
            // chain: pichle result par .fillColor call karte hain
            .fillColor("#65788b")
            // chain: pichle result par .text call karte hain
            .text(
                // argument: "Important: This document confirms th...
                "Important: This document confirms that your request was received by RK World. It is not an airline ticket, hotel voucher or provider-confirmed booking. Final confirmation, payment and ticket issuance must come from the travel provider.",
                // argument: { width: 490, lineGap: 5 }
                { width: 490, lineGap: 5 },
            // call ka end: doc.fontSize().fillColor()....(...) ke arguments yahan khatam
            );

        // neeche thodi jagah chhodi
        doc.moveDown(3);

        // aakhri dhanyavaad line likhi
        doc.fontSize(9).text(
            // argument: "Thank you for planning with RK World."
            "Thank you for planning with RK World.",
        // call ka end: doc.fontSize().text(...) ke arguments yahan khatam
        );

        // .end: PDF poora karo, isse "end" event chalega
        doc.end();
    // function ka end (yahan function band hota hai)
    });
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: sendMail: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// sendMail: email bhejta hai (optional attachment ke saath); /request aur /contact dono routes use karte hain
async function sendMail(to, subject, text, attachment) {
    // if: agar SMTP settings .env me nahi hain to email nahi bhejni
    if (
        // !process.env.SMTP_HOST ||
        !process.env.SMTP_HOST ||
        // !process.env.SMTP_USER ||
        !process.env.SMTP_USER ||
        // !process.env.SMTP_PASS
        !process.env.SMTP_PASS
    // if ka end
    )
        // false wapas: email nahi gayi
        return false;

    // transporter: SMTP server se connection banaya
    const transporter = nodemailer.createTransport({
        // SMTP server ka host
        host: process.env.SMTP_HOST,
        // SMTP port, na ho to 587
        port: Number(process.env.SMTP_PORT || 587),
        // secure connection tab hi jab .env me "true" ho
        secure: process.env.SMTP_SECURE === "true",
        // login ka user aur password
        auth: {
            // user = process.env.SMTP_USER
            user: process.env.SMTP_USER,
            // pass = process.env.SMTP_PASS
            pass: process.env.SMTP_PASS,
        // object ka end
        },
    // object ka end
    });

    // async/await: email bhejne ka wait kiya
    await transporter.sendMail({
        // kis email se bhejni hai
        from: process.env.MAIL_FROM || process.env.SMTP_USER,
        // kisko bhejni hai
        to,
        // email ka subject
        subject,
        // email ka text
        text,
        // agar attachment (PDF) hai to jodo, warna khaali list
        attachments: attachment
            // ternary: shart sach ho to ye value / UI
            ? [
                  // list ka item: { // attachment ki file ka naam filen...
                  {
                      // attachment ki file ka naam
                      filename: "RK World-Booking-Summary.pdf",
                      // attachment ka content (PDF buffer)
                      content: attachment,
                  // object ka end
                  },
              // list (array) ka end
              ]
            // ternary: shart galat ho to ye value / UI
            : [],
    // object ka end
    });

    // true wapas: email chali gayi
    return true;
// function ka end (yahan function band hota hai)
}

// POST /api/bookings/request: travel request save karta hai, PDF banata hai aur email bhejta hai
router.post("/request", async (req, res) => {
    // try: yaha error aa sakta hai isliye try me rakha
    try {
        // req.body: frontend se aaya data, na ho to khaali object
        const body = req.body || {};

        // if: email ya service nahi hai to error do
        if (!body.email || !body.service)
            // 400 status ke saath json message wapas bhejo
            return res
                // chain: pichle result par .status call karte hain
                .status(400)
                // chain: pichle result par .json call karte hain
                .json({
                    // message = "Email and service are required."
                    message: "Email and service are required.",
                // object ka end
                });

        // Sirf safe, chhoti details lete hain (number hamesha masked)
        // attached: documents ki list, max 8 aur har field chhota kiya hua
        const attached = Array.isArray(body.documents)
            // ternary: shart sach ho to ye value / UI
            ? body.documents.slice(0, 8).map((item) => ({
                  // document ki id, max 40 akshar
                  id: String((item && item.id) || "").slice(
                      // argument: 0
                      0,
                      // argument: 40
                      40,
                  // call ka end: String().slice(...) ke arguments yahan khatam
                  ),
                  // document ka type, max 30 akshar
                  type: String((item && item.type) || "").slice(
                      // argument: 0
                      0,
                      // argument: 30
                      30,
                  // call ka end: String().slice(...) ke arguments yahan khatam
                  ),
                  // document ka label, max 40 akshar
                  label: String(
                      // argument: (item && item.label) || ""
                      (item && item.label) || "",
                  // call ka end: String(...) ke arguments yahan khatam
                  ).slice(0, 40),
                  // masked number, max 40 akshar
                  masked: String(
                      // argument: (item && item.masked) || ""
                      (item && item.masked) || "",
                  // call ka end: String(...) ke arguments yahan khatam
                  ).slice(0, 40),
                  // expiry date, max 10 akshar
                  expiryDate: String(
                      // argument: (item && item.expiryDate) || ""
                      (item && item.expiryDate) || "",
                  // call ka end: String(...) ke arguments yahan khatam
                  ).slice(0, 10),
              // object ka end
              }))
            // ternary: shart galat ho to ye value / UI
            : [];

        // body me safe wali documents list daal di
        body.documents = attached;

        // Model.create: nayi booking database me save ki
        const booking = await Booking.create({
            // service flight/hotel/activity ho to wahi, warna "custom"
            kind: ["flight", "hotel", "activity"].includes(
                // body (upar ke call / list ka hissa)
                body.service,
            // call ka end: .includes(...) ke arguments yahan khatam
            )
                // ternary: shart sach ho to ye value / UI
                ? body.service
                // ternary: shart galat ho to ye value / UI
                : "custom",
            // provider ka naam
            provider: "RK World request desk",
            // traveler ka naam, na ho to "Traveler"
            name: body.name || "Traveler",
            // traveler ki email
            email: body.email,
            // destination, na ho to "Not specified"
            destination:
                // body (upar ke call / list ka hissa)
                body.destination || body.to || "Not specified",
            // poori body details me save ki
            details: body,
            // shuruaati status
            status: "requested",
        // object ka end
        });

        // booking ka PDF banaya
        const pdf = await makePdf(booking);

        // emailSent: email gayi ya nahi, shuru me false
        let emailSent = false;

        // try: email fail ho sakti hai, isse booking save pe asar na pade
        try {
            // PDF ke saath email bheji
            emailSent = await sendMail(
                // body (upar ke call / list ka hissa)
                body.email,
                // argument: "Your RK World travel request"
                "Your RK World travel request",
                // value: "Your request reference is "
                "Your request reference is " +
                    // booking (upar ke call / list ka hissa)
                    booking._id +
                    // value: ". This is not a provider-confirmed t...
                    ". This is not a provider-confirmed ticket.",
                // argument: pdf
                pdf,
            // call ka end: sendMail(...) ke arguments yahan khatam
            );
        // catch: try me error aaye to yahan aata hai
        } catch (mailError) {
            // catch: email ka error sirf console me likhna hai
            // email fail hone ka message console me
            console.error(
                // argument: "Booking email failed:"
                "Booking email failed:",
                // mailError (upar ke call / list ka hissa)
                mailError.message,
            // call ka end: console.error(...) ke arguments yahan khatam
            );
        // catch block ka end
        }

        // json: frontend ko reference, email status aur PDF (base64) bheja
        res.json({
            // message = "Travel request saved."
            message: "Travel request saved.",
            // reference = String(booking._id)
            reference: String(booking._id),
            // emailSent = emailSent
            emailSent,
            // pdf = pdf.toString("base64")
            pdf: pdf.toString("base64"),
            // status = "requested"
            status: "requested",
        // object ka end
        });
    // catch: try me error aaye to yahan aata hai
    } catch (error) {
        // catch: koi bhi error aaye to 500 json bhejo
        // 500 status ke saath json error bheja
        res.status(500).json({
            // message = "Unable to save booking request."
            message: "Unable to save booking request.",
            // error = error.message
            error: error.message,
        // object ka end
        });
    // catch block ka end
    }
// function ka end (yahan function band hota hai)
});

// POST /api/bookings/contact: contact form ka message save karta hai aur support ko email bhejta hai
router.post("/contact", async (req, res) => {
    // try: yaha error aa sakta hai isliye try me rakha
    try {
        // req.body: frontend se aaya data, na ho to khaali object
        const body = req.body || {};

        // if: email ya message nahi hai to error do
        if (!body.email || !body.message) {
            // 400 status ke saath json message bheja
            res.status(400).json({
                // message = "Email and message are required."
                message: "Email and message are required.",
            // object ka end
            });

            // yahin ruk jao
            return;
        // if block ka end
        }

        // Admin panel ke Messages section me dikhane ke liye database me save
        // Model.create: contact message database me save kiya
        await ContactMessage.create({
            // naam, max 80 akshar
            name: String(body.name || "").slice(0, 80),
            // email, max 120 akshar
            email: String(body.email).slice(0, 120),
            // phone, max 20 akshar
            phone: String(body.phone || "").slice(0, 20),
            // country code, max 6 akshar
            countryCode: String(body.countryCode || "").slice(
                // argument: 0
                0,
                // argument: 6
                6,
            // call ka end: String().slice(...) ke arguments yahan khatam
            ),
            // message, max 3000 akshar
            message: String(body.message).slice(0, 3000),
        // object ka end
        });

        // emailSent: email gayi ya nahi, shuru me false
        let emailSent = false;

        // if: support email .env me set hai tabhi mail bhejo
        if (process.env.SUPPORT_EMAIL) {
            // try: email fail ho sakti hai
            try {
                // phoneLine: phone ho to country code ke saath, warna "Not provided"
                const phoneLine = body.phone
                    // ternary: shart sach ho to ye value / UI
                    ? (body.countryCode || "") +
                      // value: " "
                      " " +
                      // body (upar ke call / list ka hissa)
                      body.phone
                    // ternary: shart galat ho to ye value / UI
                    : "Not provided";

                // text: email ka poora content
                const text =
                    // value: "Name: "
                    "Name: " +
                    // (body.name || "Not provided") +
                    (body.name || "Not provided") +
                    // value: "\nEmail: "
                    "\nEmail: " +
                    // body (upar ke call / list ka hissa)
                    body.email +
                    // value: "\nPhone: "
                    "\nPhone: " +
                    // phoneLine (upar ke call / list ka hissa)
                    phoneLine +
                    // value: "\n\n"
                    "\n\n" +
                    // body (upar ke call / list ka hissa)
                    body.message;

                // support team ko email bheji
                emailSent = await sendMail(
                    // process (upar ke call / list ka hissa)
                    process.env.SUPPORT_EMAIL,
                    // argument: "RK World website enquiry"
                    "RK World website enquiry",
                    // argument: text
                    text,
                // call ka end: sendMail(...) ke arguments yahan khatam
                );
            // catch: try me error aaye to yahan aata hai
            } catch (mailError) {
                // catch: email ka error sirf console me likhna hai
                // email fail hone ka message console me
                console.error(
                    // argument: "Contact email failed:"
                    "Contact email failed:",
                    // mailError (upar ke call / list ka hissa)
                    mailError.message,
                // call ka end: console.error(...) ke arguments yahan khatam
                );
            // catch block ka end
            }
        // if block ka end
        }

        // json: frontend ko result bheja, email gayi to alag message
        res.json({
            // message = emailSent ? "Your message has been se...
            message: emailSent
                // ternary: shart sach ho to ye value / UI
                ? "Your message has been sent to our support team."
                // ternary: shart galat ho to ye value / UI
                : "Thank you. Your message has been received and our team will reply soon.",
            // emailSent = emailSent
            emailSent: emailSent,
        // object ka end
        });
    // catch: try me error aaye to yahan aata hai
    } catch (error) {
        // catch: koi bhi error aaye to 500 json bhejo
        // 500 status ke saath json error bheja
        res.status(500).json({
            // message = "Unable to send your message."
            message: "Unable to send your message.",
            // error = error.message
            error: error.message,
        // object ka end
        });
    // catch block ka end
    }
// function ka end (yahan function band hota hai)
});

// Ye export hoti hai, ab ise server.js me require kiya jata hai (app.use("/api/bookings", ...))
// module.exports: router ko export kiya
module.exports = router;
