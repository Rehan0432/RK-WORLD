// File: backend/scripts/testMail.js
// Kaam: Email (SMTP) setup chal raha hai ya nahi ye jaanchta hai, test email bhejta hai aur galti ho to batata hai.
// Kahan call hota hai: koi file ise require nahi karti. Ise terminal me seedha chalate hain: node scripts/testMail.js
// Export: kuch export nahi karti, file ke neeche run() seedha chal jata hai.

// .env file ki values (SMTP_HOST, SMTP_USER etc) process.env me load karta hai
require("dotenv").config();
// nodemailer package se: email bhejne ke liye
const nodemailer = require("nodemailer");

// Kahan call hota hai: run: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// Email chal raha hai ya nahi, aur nahi to kya galti hai - ye batata hai
// async/await: email bhejna time leta hai isliye async function
async function run() {
    // SMTP user (email) .env se, extra space hatata hai
    const user = String(process.env.SMTP_USER || "").trim();
    // SMTP password .env se, saari spaces hatata hai
    const pass = String(process.env.SMTP_PASS || "").replace(
        // hisaab / jodne ka agla hissa
        /\s+/g,
        // argument: ""
        "",
    // call ka end: String().replace(...) ke arguments yahan khatam
    );

    // .env ki settings dikhata hai
    console.log("SMTP_HOST = " + process.env.SMTP_HOST);
    // port dikhata hai
    console.log("SMTP_PORT = " + process.env.SMTP_PORT);
    // user dikhata hai
    console.log("SMTP_USER = " + user);
    // password ki sirf length dikhata hai
    console.log(
        // value: "SMTP_PASS length = "
        "SMTP_PASS length = " +
            // pass (upar ke call / list ka hissa)
            pass.length +
            // value: " (Gmail app password 16 ka hota hai)"
            " (Gmail app password 16 ka hota hai)",
    // call ka end: console.log(...) ke arguments yahan khatam
    );

    // if: user / password abhi sample (placeholder) hi hai
    if (
        // !user ||
        !user ||
        // user (upar ke call / list ka hissa)
        user.includes("your-email") ||
        // pass (upar ke call / list ka hissa)
        pass.includes("your-gmail")
    // if ka end
    ) {
        // galti ka message
        console.log(
            // argument: "\nGALTI: .env me SMTP_USER / SMTP_PA...
            "\nGALTI: .env me SMTP_USER / SMTP_PASS abhi placeholder hai. Asli email aur app password likho.",
        // call ka end: console.log(...) ke arguments yahan khatam
        );
        // yahin ruk jao
        return;
    // if block ka end
    }

    // email bhejne wala transporter banata hai
    const transporter = nodemailer.createTransport({
        // SMTP server ka address
        host: process.env.SMTP_HOST,
        // port, nahi diya to 587
        port: Number(process.env.SMTP_PORT || 587),
        // SMTP_SECURE "true" ho tabhi secure connection
        secure: process.env.SMTP_SECURE === "true",
        // login details
        auth: {
            // user = user
            user: user,
            // pass = pass
            pass: pass,
        // object ka end
        },
    // object ka end
    });

    // try: login / email bhejne me error aa sakta hai isliye try me rakha
    try {
        // SMTP login check karta hai
        await transporter.verify();
        // login sahi hone ka message
        console.log(
            // argument: "\nLogin theek hai. Test email bhej r...
            "\nLogin theek hai. Test email bhej raha hu...",
        // call ka end: console.log(...) ke arguments yahan khatam
        );

        // test email bhejta hai
        await transporter.sendMail({
            // kisse bheja jaye
            from: process.env.MAIL_FROM || user,
            // khud ko hi bhejta hai
            to: user,
            // email ka subject
            subject: "RK World test email",
            // email ka text
            text: "Email setup sahi chal raha hai.",
        // object ka end
        });

        // email bhejne ka success message
        console.log(
            // value: "DONE: test email bhej diya. Apna inb...
            "DONE: test email bhej diya. Apna inbox (aur spam) dekho: " +
                // user (upar ke call / list ka hissa)
                user,
        // call ka end: console.log(...) ke arguments yahan khatam
        );
    // catch: try me error aaye to yahan aata hai
    } catch (error) {
        // catch: email fail hone par error pakadta hai
        // fail ka message
        console.log("\nEMAIL FAIL HUA: " + error.message);

        // if: login galat hone wali galti (Invalid login ya 535)
        if (
            // String (upar ke call / list ka hissa)
            String(error.message).includes("Invalid login") ||
            // String (upar ke call / list ka hissa)
            String(error.message).includes("535")
        // if ka end
        ) {
            // app password ki salah
            console.log(
                // argument: "-> Gmail ne password nahi maana. Nor...
                "-> Gmail ne password nahi maana. Normal password nahi, 16 letter ka APP PASSWORD chahiye.",
            // call ka end: console.log(...) ke arguments yahan khatam
            );
            // same account aur 2-Step ki salah
            console.log(
                // argument: "-> App password usi Gmail account ka...
                "-> App password usi Gmail account ka ho jo SMTP_USER me hai, aur 2-Step Verification ON ho.",
            // call ka end: console.log(...) ke arguments yahan khatam
            );
        // if block ka end
        }
    // catch block ka end
    }
// function ka end (yahan function band hota hai)
}

// function ko seedha chalata hai
run();
