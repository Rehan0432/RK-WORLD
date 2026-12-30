// ======================================================================
// File: backend/services/otp.js
// Kaam: Login / password reset ke liye 6 digit OTP banata hai, database me
//       hash karke save karta hai, email se bhejta hai, aur OTP sahi hai ya
//       nahi ye check karta hai (expiry, wrong attempts, resend wait sab yahi).
// Kahan call hoti hai: backend/routes/auth.js me
//       const { issueOtp, checkOtp } = require("../services/otp");
// Kya export karti hai: module.exports = { issueOtp, checkOtp }
//       issueOtp naya OTP bhejta hai, checkOtp OTP verify karta hai,
//       dono routes/auth.js me use hote hain.
// ======================================================================

// crypto: Node ka built-in module, hash aur random number banane ke liye
const crypto = require("crypto");

// path: Node ka built-in module, logo ki file ka path banane ke liye
const path = require("path");

// Otp model models/Otp.js se aata hai, isse database me OTP save aur search hota hai
const Otp = require("../models/Otp");

// sendHtmlMail services/mailer.js se aata hai, isse email bheji jati hai
const { sendHtmlMail } = require("./mailer");

// OTP kitne minute valid rahega
const OTP_MINUTES = 10;

// Galat OTP daalne ki maximum koshish
const MAX_ATTEMPTS = 5;

// Dobara OTP mangne se pehle kitne second wait karna hai
const RESEND_SECONDS = 30;

// Kahan call hota hai: hashCode: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// OTP ka hash banata hai taaki database me asli OTP save na ho
function hashCode(email, purpose, code) {
    // sha256 hash banane ka kaam shuru, return karta hai hex text
    return (
        // crypto (upar ke call / list ka hissa)
        crypto
            // sha256 algorithm se hash object banata hai
            .createHash("sha256")
            // email, purpose, code aur JWT_SECRET ko jod kar hash me daalta hai
            .update(
                // email (upar ke call / list ka hissa)
                email +
                    // value: "|"
                    "|" +
                    // purpose (upar ke call / list ka hissa)
                    purpose +
                    // value: "|"
                    "|" +
                    // code (upar ke call / list ka hissa)
                    code +
                    // value: "|"
                    "|" +
                    // argument: email + "|" + purpose + "|" + code + ...
                    (process.env.JWT_SECRET || ""),
            // call ka end: crypto.createHash().update(...) ke arguments yahan khatam
            )
            // final hash ko hex text me deta hai
            .digest("hex")
    // return ke UI / value ka end
    );
    // function ka end (yahan function band hota hai)
}

// Kahan call hota hai: sameHash: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// Do hash barabar hain ya nahi, ye safe tareeke se check karta hai
function sameHash(first, second) {
    // pehle hash ko bytes me badalta hai
    const a = Buffer.from(first, "hex");

    // dusre hash ko bytes me badalta hai
    const b = Buffer.from(second, "hex");

    // agar length alag hai to match nahi hoga
    if (a.length !== b.length) {
        // false return, hash match nahi hua
        return false;
        // if block ka end
    }

    // timingSafeEqual se barabar hai ya nahi check karke result deta hai
    return crypto.timingSafeEqual(a, b);
    // function ka end (yahan function band hota hai)
}

// Kahan call hota hai: safeText: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// Text ko email ke HTML me safe banata hai (&, <, > badal deta hai)
function safeText(text) {
    // text ko string banakar special characters replace karta hai
    return String(text)
        // chain: pichle result par .replace call karte hain
        .replace(/&/g, "&amp;")
        // chain: pichle result par .replace call karte hain
        .replace(/</g, "&lt;")
        // chain: pichle result par .replace call karte hain
        .replace(/>/g, "&gt;");
    // function ka end (yahan function band hota hai)
}

// Kahan call hota hai: sendOtpEmail: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// OTP wali email (logo ke saath)
async function sendOtpEmail(user, code, purpose, extra) {
    // extra: payment ya signup ki jaankari (amount, summary, variant)
    const more = extra || {};
    // purpose ke hisaab se email ka title chunta hai
    let title =
        // purpose (upar ke call / list ka hissa)
        purpose === "reset"
            // ternary: shart sach ho to ye value / UI
            ? "Reset your password"
            // ternary: shart galat ho to ye value / UI
            : "Your sign-in code";
    // naye account ke liye alag title
    if (more.variant === "signup") {
        // title me nayi value rakhte hain
        title = "Verify your new account";
        // if block ka end
    }
    // email badalne ke liye title
    if (purpose === "email") {
        title = "Confirm your new email";
    }
    // payment ke liye alag title
    if (purpose === "payment") {
        // title me nayi value rakhte hain
        title = "Confirm your payment";
        // if block ka end
    }

    // purpose ke hisaab se email ki line chunta hai
    let line =
        // purpose (upar ke call / list ka hissa)
        purpose === "reset"
            // ternary: shart sach ho to ye value / UI
            ? // ternary: shart sach ho to ye value / UI
              // value: "Use this code to reset your RK World...
              "Use this code to reset your RK World password."
            // ternary: shart galat ho to ye value / UI
            : // ternary: shart galat ho to ye value / UI
              // value: "Use this code to finish signing in t...
              "Use this code to finish signing in to RK World.";
    // naye account ki line
    if (more.variant === "signup") {
        // line me nayi value rakhte hain
        line =
            // value: "Welcome! Use this code to verify you...
            "Welcome! Use this code to verify your email and finish creating your RK World account.";
        // if block ka end
    }
    // email badalne ki line
    if (purpose === "email") {
        line = "Use this code to confirm this email address for your RK World account.";
    }
    // payment ki line, amount aur booking ka summary ke saath
    if (purpose === "payment") {
        // line me nayi value rakhte hain
        line =
            // value: "You are about to pay <b>"
            "You are about to pay <b>" +
            // safeText (upar ke call / list ka hissa)
            safeText(more.amountText || "") +
            // value: "</b> for <b>"
            "</b> for <b>" +
            // safeText (upar ke call / list ka hissa)
            safeText(more.summary || "your booking") +
            // value: "</b>. Enter this code to confirm tha...
            "</b>. Enter this code to confirm that this payment is yours.";
        // if block ka end
    }

    // email ka HTML design, isme title, user ka naam, line, code aur OTP_MINUTES daale gaye hain
    const html = `
<div style="margin:0;padding:0;background:#efeadd;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#efeadd;padding:30px 12px;">
    <tr><td align="center">
      <table role="presentation" width="520" cellspacing="0" cellpadding="0" style="max-width:520px;width:100%;background:#ffffff;border:1px solid #ddd3bb;">
        <tr><td align="center" style="background:#17301f;padding:30px 20px;">
          <img src="cid:rkworldlogo" width="72" height="72" alt="RK World" style="display:block;border-radius:50%;border:2px solid #e6c997;margin:0 auto;">
          <div style="font-family:Georgia,serif;color:#ffffff;font-size:26px;margin-top:12px;">RK World</div>
        </td></tr>
        <tr><td style="height:4px;background:#b08d57;font-size:0;line-height:0;">&nbsp;</td></tr>
        <tr><td style="padding:34px 40px 10px;font-family:Georgia,serif;color:#1f2a23;">
          <h1 style="margin:0 0 12px;font-weight:400;font-size:24px;color:#17301f;">${title}</h1>
          <p style="margin:0;font-size:15px;line-height:1.8;color:#3d453f;">Hello ${safeText(user.name)}, ${line}</p>
        </td></tr>
        <tr><td align="center" style="padding:22px 40px;">
          <div style="display:inline-block;background:#faf6ea;border:1px dashed #b08d57;padding:16px 34px;font-family:Arial,sans-serif;font-size:34px;letter-spacing:10px;color:#17301f;font-weight:bold;">${code}</div>
        </td></tr>
        <tr><td style="padding:0 40px 30px;font-family:Arial,sans-serif;font-size:13px;line-height:1.7;color:#6b6f64;">
          This code is valid for ${OTP_MINUTES} minutes. Never share it with anyone, RK World will never ask for it.
          ${purpose === "payment" ? "If you did not start this payment, do not enter the code and ignore this email, no money will be taken." : "If you did not try to sign in, you can ignore this email."}
        </td></tr>
      </table>
    </td></tr>
  </table>
</div>`;

    // email ka plain text version (jinke email me HTML nahi chalta)
    const text =
        // value: "Hello "
        "Hello " +
        // user (upar ke call / list ka hissa)
        user.name +
        // value: ",\n\n"
        ",\n\n" +
        // line (upar ke call / list ka hissa)
        line.replace(/<[^>]+>/g, "") +
        // value: "\n\nYour code: "
        "\n\nYour code: " +
        // code (upar ke call / list ka hissa)
        code +
        // value: "\nValid for "
        "\nValid for " +
        // OTP_MINUTES (upar ke call / list ka hissa)
        OTP_MINUTES +
        // value: " minutes. Do not share it.\n\nTeam R...
        " minutes. Do not share it.\n\nTeam RK World";

    // logo attachment ki list, cid se logo email ke andar dikhta hai
    const logo = [
        // list ka item: { // attachment ka naam filename: "rk...
        {
            // attachment ka naam
            filename: "rk-world-logo.png",
            // logo file ka poora path
            path: path.join(
                // argument: __dirname
                __dirname,
                // argument: "../assets/logo-round.png"
                "../assets/logo-round.png",
            // call ka end: path.join(...) ke arguments yahan khatam
            ),
            // HTML me <img src="cid:rkworldlogo"> isi se judta hai
            cid: "rkworldlogo",
            // object ka end
        },
        // list (array) ka end
    ];

    // try: email bhejte time error aa sakta hai isliye try me rakha
    try {
        // async/await: mail bhejne ka wait karta hai aur result return karta hai
        return await sendHtmlMail(
            // user (upar ke call / list ka hissa)
            user.email,
            // argument: (purpose === "payment" ? "Confirm pay...
            (purpose === "payment"
                // ternary: shart sach ho to ye value / UI
                ? "Confirm payment - RK World code: "
                // ternary: shart galat ho to ye value / UI
                : "RK World code: ") + code,
            // argument: html
            html,
            // argument: text
            text,
            // argument: logo
            logo,
        // call ka end: sendHtmlMail(...) ke arguments yahan khatam
        );
        // catch: try me error aaye to yahan aata hai
    } catch (error) {
        // catch: error aaye to terminal me dikhata hai
        console.log("OTP EMAIL FAILED: " + error.message);

        // error ka message save karta hai taaki issueOtp use dikha sake
        lastMailError = error.message;

        // email nahi gayi, isliye false return
        return false;
        // catch block ka end
    }
    // function ka end (yahan function band hota hai)
}

// Naya OTP banata hai, purane band karta hai, email bhejta hai
// Pichli email ka error yaha save hota hai
let lastMailError = "";

// Kahan call hota hai: issueOtp: dusri files me call hota hai -> backend/routes/auth.js, backend/routes/bookings.js; export hota hai aur backend/routes/auth.js, backend/routes/bookings.js me import / require hota hai
// async/await: OTP issue karne ka poora kaam, routes/auth.js se call hota hai
async function issueOtp(user, purpose, extra) {
    // naya OTP shuru hone se pehle purana error saaf karta hai
    lastMailError = "";

    // email ko chhote letters me badalta hai
    const email = user.email.toLowerCase();

    // is email aur purpose ka sabse naya OTP record dhundta hai
    const last = await Otp.findOne({
        // email = email
        email: email,
        // purpose = purpose
        purpose: purpose,
    // object ka end
    }).sort({ createdAt: -1 });

    // if: agar pichla OTP abhi RESEND_SECONDS ke andar bheja gaya hai
    if (
        // last (upar ke call / list ka hissa)
        last &&
        // Date (upar ke call / list ka hissa)
        Date.now() - new Date(last.createdAt).getTime() <
            // RESEND_SECONDS (upar ke call / list ka hissa)
            RESEND_SECONDS * 1000
    // if ka end
    ) {
        // json object wapas deta hai, status 429 matlab bahut jaldi dobara maanga
        return {
            // ok = false
            ok: false,
            // status = 429
            status: 429,
            // message = "Please wait " + RESEND_SECONDS + " s...
            message:
                // value: "Please wait "
                "Please wait " +
                // RESEND_SECONDS (upar ke call / list ka hissa)
                RESEND_SECONDS +
                // value: " seconds before asking for a new code."
                " seconds before asking for a new code.",
            // object ka end
        };
        // if block ka end
    }

    // 6 digit ka random OTP banata hai
    const code = String(crypto.randomInt(100000, 1000000));

    // updateMany: is email ke purane unused OTP sab used kar deta hai
    await Otp.updateMany(
        // argument: { email: email, purpose: purpose, use...
        { email: email, purpose: purpose, used: false },
        // argument: { $set: { used: true } }
        { $set: { used: true } },
    // call ka end: Otp.updateMany(...) ke arguments yahan khatam
    );

    // naya OTP database me save karta hai (hash ke form me, asli code nahi)
    await Otp.collection.insertOne({
        // kis email ke liye
        email: email,
        // login ke liye ya reset ke liye
        purpose: purpose,
        // OTP ka hash
        codeHash: hashCode(email, purpose, code),
        // OTP kab expire hoga
        expiresAt: new Date(
            // Date (upar ke call / list ka hissa)
            Date.now() + OTP_MINUTES * 60 * 1000,
        // new object banane ke arguments ka end
        ),
        // galat koshish shuru me 0
        attempts: 0,
        // abhi use nahi hua
        used: false,
        // banne ka time
        createdAt: new Date(),
        // object ka end
    });

    // email bhejta hai aur sent me true/false aata hai
    const sent = await sendOtpEmail(user, code, purpose, extra);

    // if: email chali gayi
    if (sent) {
        // json object wapas deta hai, sab sahi
        return { ok: true, sent: true };
        // if block ka end
    }

    // Email setup nahi hai. Development me OTP terminal me dikha dete hain taaki testing ho sake.
    // if: production nahi hai to testing ke liye OTP terminal me dikhate hain
    if (process.env.NODE_ENV !== "production") {
        // terminal me line
        console.log(
            // argument: "====================================...
            "==============================================",
        // call ka end: console.log(...) ke arguments yahan khatam
        );

        // error ho to error ke saath, nahi to "email set nahi" message ke saath OTP dikhata hai
        console.log(
            // lastMailError (upar ke call / list ka hissa)
            lastMailError
                // ternary: shart sach ho to ye value / UI
                ? "EMAIL SEND FAILED (" +
                      // lastMailError (upar ke call / list ka hissa)
                      lastMailError +
                      // value: "). OTP for "
                      "). OTP for " +
                      // email (upar ke call / list ka hissa)
                      email +
                      // value: " is: "
                      " is: " +
                      // code (upar ke call / list ka hissa)
                      code
                // ternary: shart galat ho to ye value / UI
                : "EMAIL NOT SET UP. OTP for " +
                      // email (upar ke call / list ka hissa)
                      email +
                      // value: " is: "
                      " is: " +
                      // code (upar ke call / list ka hissa)
                      code,
        // call ka end: console.log(...) ke arguments yahan khatam
        );

        // email theek karne ki salah
        console.log(
            // argument: "(Email theek karne ke liye terminal ...
            "(Email theek karne ke liye terminal me chalao: npm run test-mail)",
        // call ka end: console.log(...) ke arguments yahan khatam
        );

        // terminal me line
        console.log(
            // argument: "====================================...
            "==============================================",
        // call ka end: console.log(...) ke arguments yahan khatam
        );

        // json object wapas deta hai, devMode me OTP terminal me hai
        return {
            // ok = true
            ok: true,
            // sent = false
            sent: false,
            // devMode = true
            devMode: true,
            // reason = lastMailError
            reason: lastMailError,
            // object ka end
        };
        // if block ka end
    }

    // production me email na jaye to error deta hai
    return {
        // ok = false
        ok: false,
        // status = 503
        status: 503,
        // message = "Could not send the code by email. Pl...
        message:
            // value: "Could not send the code by email. Pl...
            "Could not send the code by email. Please try again later.",
        // object ka end
    };
    // function ka end (yahan function band hota hai)
}

// Kahan call hota hai: checkOtp: dusri files me call hota hai -> backend/routes/auth.js, backend/routes/bookings.js; export hota hai aur backend/routes/auth.js, backend/routes/bookings.js me import / require hota hai
// OTP sahi hai ya nahi
// async/await: OTP verify karta hai, routes/auth.js se call hota hai
async function checkOtp(emailInput, purpose, codeInput) {
    // email ko text banakar chhota karta hai aur extra space hatata hai
    const email = String(emailInput || "")
        // chain: pichle result par .toLowerCase call karte hain
        .toLowerCase()
        // chain: pichle result par .trim call karte hain
        .trim();

    // code ko text banakar extra space hatata hai
    const code = String(codeInput || "").trim();

    // sabse naya unused OTP record dhundta hai
    const record = await Otp.findOne({
        // email = email
        email: email,
        // purpose = purpose
        purpose: purpose,
        // used = false
        used: false,
    // object ka end
    }).sort({ createdAt: -1 });

    // if: record nahi mila ya expire ho gaya
    if (
        // !record ||
        !record ||
        // new Date(record.expiresAt).getTime() < Date.now()
        new Date(record.expiresAt).getTime() < Date.now()
    // if ka end
    ) {
        // json object wapas deta hai, expire ka message
        return {
            // ok = false
            ok: false,
            // message = "This code has expired. Please ask fo...
            message:
                // value: "This code has expired. Please ask fo...
                "This code has expired. Please ask for a new one.",
        // object ka end
        };
        // if block ka end
    }

    // if: galat koshish limit se zyada ho gayi
    if (record.attempts >= MAX_ATTEMPTS) {
        // updateOne: is OTP ko used kar deta hai taaki dobara use na ho
        await Otp.updateOne(
            // argument: { _id: record._id }
            { _id: record._id },
            // argument: { $set: { used: true } }
            { $set: { used: true } },
        // call ka end: Otp.updateOne(...) ke arguments yahan khatam
        );

        // json object wapas deta hai, bahut zyada galat koshish
        return {
            // ok = false
            ok: false,
            // message = "Too many wrong attempts. Please ask ...
            message:
                // value: "Too many wrong attempts. Please ask ...
                "Too many wrong attempts. Please ask for a new code.",
        // object ka end
        };
        // if block ka end
    }

    // if: user ke diye code ka hash database ke hash se match nahi karta
    if (
        // !sameHash(
        !sameHash(
            // record (upar ke call / list ka hissa)
            record.codeHash,
            // hashCode (upar ke call / list ka hissa)
            hashCode(email, purpose, code),
        // call ka end: sameHash(...) ke arguments yahan khatam
        )
    // if ka end
    ) {
        // updateOne: galat koshish ginti 1 se badhata hai
        await Otp.updateOne(
            // argument: { _id: record._id }
            { _id: record._id },
            // argument: { $inc: { attempts: 1 } }
            { $inc: { attempts: 1 } },
        // call ka end: Otp.updateOne(...) ke arguments yahan khatam
        );

        // json object wapas deta hai, galat code
        return {
            // ok = false
            ok: false,
            // message = "Wrong code. Please check and try aga...
            message: "Wrong code. Please check and try again.",
        // object ka end
        };
        // if block ka end
    }

    // updateOne: code sahi hai, isliye OTP ko used kar deta hai
    await Otp.updateOne(
        // argument: { _id: record._id }
        { _id: record._id },
        // argument: { $set: { used: true } }
        { $set: { used: true } },
    // call ka end: Otp.updateOne(...) ke arguments yahan khatam
    );

    // json object wapas deta hai, sab sahi
    return { ok: true };
    // function ka end (yahan function band hota hai)
}

// Ye export hoti hain, ab inhe routes/auth.js me require kiya jata hai
// module.exports: issueOtp aur checkOtp dono bahar bhejta hai
module.exports = { issueOtp, checkOtp };
