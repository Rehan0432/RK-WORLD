// ======================================================================
// File: backend/services/mailer.js
// Kaam: Email bhejne ka kaam (nodemailer se SMTP). Ek general sendHtmlMail
//       function hai aur naye user ke liye sendWelcomeEmail (logo ke saath).
// Kahan call hoti hai:
//       backend/services/otp.js me   const { sendHtmlMail } = require("./mailer");
//       backend/routes/auth.js me    const { sendWelcomeEmail } = require("../services/mailer");
// Kya export karti hai: module.exports = { sendHtmlMail, sendWelcomeEmail }
//       sendHtmlMail otp.js me use hota hai, sendWelcomeEmail routes/auth.js me.
// ======================================================================

// nodemailer npm package se aata hai, isse SMTP se email bheji jati hai
const nodemailer = require("nodemailer");

// path: Node ka built-in module, logo ki file ka path banane ke liye
const path = require("path");

// Kahan call hota hai: safeText: dusri files me call hota hai -> backend/services/otp.js, backend/services/tripMail.js; export nahi hota (sirf isi file me use)
// Name ko email ke HTML me safe banata hai
function safeText(text) {
    // text ko string banakar special characters (&, <, >, ") replace karta hai
    return (
        // String (upar ke call / list ka hissa)
        String(text)
            // & ko &amp; banata hai
            .replace(/&/g, "&amp;")
            // < ko &lt; banata hai
            .replace(/</g, "&lt;")
            // > ko &gt; banata hai
            .replace(/>/g, "&gt;")
            // " ko &quot; banata hai
            .replace(/"/g, "&quot;")
    // return ke UI / value ka end
    );
    // function ka end (yahan function band hota hai)
}

// Kahan call hota hai: mailReady: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// Check karta hai ki .env me SMTP ki teeno settings hain ya nahi
function mailReady() {
    // teeno value hone par true, nahi to false
    return Boolean(
        // process (upar ke call / list ka hissa)
        process.env.SMTP_HOST &&
        // process (upar ke call / list ka hissa)
        process.env.SMTP_USER &&
        // process (upar ke call / list ka hissa)
        process.env.SMTP_PASS,
    // call ka end: Boolean(...) ke arguments yahan khatam
    );
    // function ka end (yahan function band hota hai)
}

// Kahan call hota hai: sendHtmlMail: dusri files me call hota hai -> backend/services/otp.js, backend/services/tripMail.js; export hota hai aur backend/routes/auth.js, backend/services/otp.js, backend/services/tripMail.js me import / require hota hai
// async/await: koi bhi HTML email bhejta hai, otp.js aur welcome email dono use karte hain
async function sendHtmlMail(
    // parameter: to
    to,
    // parameter: subject
    subject,
    // parameter: html
    html,
    // parameter: text
    text,
    // parameter: attachments
    attachments,
// function ka end
) {
    // if: SMTP setup nahi hai to email nahi bhejte
    if (!mailReady()) {
        // false return, email nahi gayi
        return false;
        // if block ka end
    }

    // SMTP ka transporter banata hai (mail server se connection)
    const transporter = nodemailer.createTransport({
        // SMTP server ka address
        host: process.env.SMTP_HOST,
        // port number, default 587
        port: Number(process.env.SMTP_PORT || 587),
        // SSL chahiye ya nahi (.env me "true" ho to)
        secure: process.env.SMTP_SECURE === "true",
        // login ki details
        auth: {
            // SMTP username, extra space hata kar
            user: String(process.env.SMTP_USER).trim(),
            // Gmail app password me space ho to hata deta hai
            pass: String(process.env.SMTP_PASS).replace(
                // hisaab / jodne ka agla hissa
                /\s+/g,
                // argument: ""
                "",
            // call ka end: String().replace(...) ke arguments yahan khatam
            ),
            // object ka end
        },
        // object ka end
    });

    // async/await: email bhejta hai aur poora hone ka wait karta hai
    await transporter.sendMail({
        // kis address se jayegi
        from: process.env.MAIL_FROM || process.env.SMTP_USER,
        // kisko jayegi
        to: to,
        // email ka subject
        subject: subject,
        // plain text version
        text: text,
        // HTML version
        html: html,
        // attachments (logo), nahi hai to khaali list
        attachments: attachments || [],
        // object ka end
    });

    // email chali gayi
    return true;
    // function ka end (yahan function band hota hai)
}

// Kahan call hota hai: sendWelcomeEmail: dusri files me call hota hai -> backend/routes/auth.js; export hota hai aur backend/routes/auth.js, backend/services/otp.js, backend/services/tripMail.js me import / require hota hai
// Naye user ko welcome email (logo email ke andar hi jata hai, hosting ki zaroorat nahi)
async function sendWelcomeEmail(user) {
    // try: email banane ya bhejne me error aa sakta hai isliye try me rakha
    try {
        // website ka URL, .env ke CLIENT_URL se (pehla wala)
        const siteUrl = String(
            // process (upar ke call / list ka hissa)
            process.env.CLIENT_URL || "http://localhost:3000",
        // call ka end: String(...) ke arguments yahan khatam
        )
            // chain: pichle result par .split call karte hain
            .split(",")[0]
            // chain: pichle result par .trim call karte hain
            .trim();

        // support email, nahi mila to SMTP user
        const supportEmail =
            // process (upar ke call / list ka hissa)
            process.env.SUPPORT_EMAIL || process.env.SMTP_USER;

        // user ka naam HTML ke liye safe banata hai
        const name = safeText(user.name);

        // user ki email HTML ke liye safe banata hai
        const email = safeText(user.email);

        // welcome email ka HTML design (andar name, email, siteUrl, supportEmail daale gaye hain)
        const html = `
<div style="margin:0;padding:0;background:#efeadd;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#efeadd;padding:32px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="620" cellspacing="0" cellpadding="0" style="max-width:620px;width:100%;background:#ffffff;border:1px solid #ddd3bb;">

          <tr>
            <td align="center" style="background:#17301f;padding:40px 20px 34px;">
              <img src="cid:rkworldlogo" width="92" height="92" alt="RK World" style="display:block;border-radius:50%;border:2px solid #e6c997;margin:0 auto;">
              <div style="font-family:Georgia,'Times New Roman',serif;color:#ffffff;font-size:34px;margin-top:18px;letter-spacing:1px;">RK World</div>
              <div style="font-family:Arial,sans-serif;color:#e6c997;font-size:11px;letter-spacing:4px;margin-top:10px;">CURATED JOURNEYS &middot; INTELLIGENTLY PLANNED</div>
            </td>
          </tr>

          <tr>
            <td style="height:4px;background:#b08d57;font-size:0;line-height:0;">&nbsp;</td>
          </tr>

          <tr>
            <td style="padding:40px 44px 8px;font-family:Georgia,'Times New Roman',serif;color:#1f2a23;">
              <div style="font-family:Arial,sans-serif;font-size:11px;letter-spacing:4px;color:#8f6f3c;margin-bottom:12px;">CONGRATULATIONS</div>
              <h1 style="margin:0 0 18px;font-weight:400;font-size:30px;line-height:1.25;color:#17301f;">Congratulations ${name}, you are now an RK World member!</h1>
              <p style="margin:0 0 14px;font-size:16px;line-height:1.85;color:#3d453f;">
                Your email is verified and your account has been created successfully. You are officially a
                new member of the RK World family, and we are delighted to have you with us.
              </p>
              <p style="margin:0;font-size:16px;line-height:1.85;color:#3d453f;">
                From finding the right flight to shaping a day-wise itinerary with AI, everything you need for
                your next journey is now in one refined place.
              </p>
            </td>
          </tr>

          <tr>
            <td style="padding:26px 44px 8px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#faf6ea;border:1px solid #e8dfc6;">
                <tr>
                  <td style="padding:16px 20px;font-family:Arial,sans-serif;font-size:13px;color:#4d5249;line-height:1.7;">
                    <b style="color:#17301f;">Your account email</b><br>${email}
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <tr>
            <td style="padding:26px 44px 6px;font-family:Arial,sans-serif;">
              <div style="font-size:11px;letter-spacing:4px;color:#8f6f3c;margin-bottom:14px;">GETTING STARTED</div>

              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                  <td width="44" valign="top" style="padding:12px 0;font-family:Georgia,serif;font-size:26px;color:#b08d57;">01</td>
                  <td style="padding:12px 0;border-bottom:1px solid #eee6d2;font-size:15px;color:#1f2a23;">
                    <b>Plan with AI</b><br>
                    <span style="color:#6b6f64;font-size:14px;line-height:1.6;">Tell us where you want to go and receive a day-wise itinerary with budget ideas.</span>
                  </td>
                </tr>
                <tr>
                  <td width="44" valign="top" style="padding:12px 0;font-family:Georgia,serif;font-size:26px;color:#b08d57;">02</td>
                  <td style="padding:12px 0;border-bottom:1px solid #eee6d2;font-size:15px;color:#1f2a23;">
                    <b>Search flights and stays</b><br>
                    <span style="color:#6b6f64;font-size:14px;line-height:1.6;">Compare fares, hotels, ratings and guest reviews from one search bar.</span>
                  </td>
                </tr>
                <tr>
                  <td width="44" valign="top" style="padding:12px 0;font-family:Georgia,serif;font-size:26px;color:#b08d57;">03</td>
                  <td style="padding:12px 0;font-size:15px;color:#1f2a23;">
                    <b>Travel with confidence</b><br>
                    <span style="color:#6b6f64;font-size:14px;line-height:1.6;">Keep trips, bookings, documents and safety tools together in your account.</span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <tr>
            <td align="center" style="padding:28px 44px 38px;">
              <a href="${siteUrl}/planner" style="display:inline-block;background:#b08d57;color:#ffffff;text-decoration:none;padding:15px 38px;font-family:Arial,sans-serif;font-size:13px;letter-spacing:2px;">PLAN MY FIRST TRIP</a>
              <div style="font-family:Arial,sans-serif;font-size:13px;margin-top:16px;">
                <a href="${siteUrl}/destinations" style="color:#8f6f3c;">Explore destinations</a>
                &nbsp;&nbsp;|&nbsp;&nbsp;
                <a href="${siteUrl}/membership" style="color:#8f6f3c;">View membership</a>
              </div>
            </td>
          </tr>

          <tr>
            <td style="background:#17301f;padding:26px 44px;font-family:Arial,sans-serif;font-size:12px;line-height:1.8;color:#c9d2c4;text-align:center;">
              <div style="color:#e6c997;letter-spacing:3px;font-size:11px;margin-bottom:8px;">NEED ASSISTANCE?</div>
              Write to us at <a href="mailto:${supportEmail}" style="color:#e6c997;">${supportEmail}</a>
              or visit our <a href="${siteUrl}/contact" style="color:#e6c997;">contact page</a>.<br>
              <span style="color:#8fa08f;">You received this email because an account was created on RK World with this address.</span>
              <div style="margin-top:12px;color:#8fa08f;">&copy; RK World. All rights reserved.</div>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</div>`;

        // email ka plain text version
        const text =
            // value: "Congratulations "
            "Congratulations " +
            // user (upar ke call / list ka hissa)
            user.name +
            // value: ", you are now an RK World member!\n\n"
            ", you are now an RK World member!\n\n" +
            // value: "Your email is verified and your acco...
            "Your email is verified and your account has been created successfully. We are delighted to have you with us.\n\n" +
            // value: "Account email: "
            "Account email: " +
            // user (upar ke call / list ka hissa)
            user.email +
            // value: "\n\n"
            "\n\n" +
            // value: "Getting started:\n"
            "Getting started:\n" +
            // value: "1. Plan with AI - get a day-wise iti...
            "1. Plan with AI - get a day-wise itinerary with budget ideas.\n" +
            // value: "2. Search flights and stays - compar...
            "2. Search flights and stays - compare fares, hotels and reviews.\n" +
            // value: "3. Travel with confidence - keep tri...
            "3. Travel with confidence - keep trips, bookings and documents together.\n\n" +
            // value: "Plan your first trip: "
            "Plan your first trip: " +
            // siteUrl (upar ke call / list ka hissa)
            siteUrl +
            // value: "/planner\n\n"
            "/planner\n\n" +
            // value: "Need assistance? Write to "
            "Need assistance? Write to " +
            // supportEmail (upar ke call / list ka hissa)
            supportEmail +
            // value: " or visit "
            " or visit " +
            // siteUrl (upar ke call / list ka hissa)
            siteUrl +
            // value: "/contact\n\n"
            "/contact\n\n" +
            // value: "Warm regards,\nTeam RK World"
            "Warm regards,\nTeam RK World";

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

        // async/await: email bhejta hai aur result return karta hai
        return await sendHtmlMail(
            // user (upar ke call / list ka hissa)
            user.email,
            // argument: "Congratulations! You are now an RK W...
            "Congratulations! You are now an RK World member",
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
        console.log("Welcome email failed: " + error.message);

        // email nahi gayi
        return false;
        // catch block ka end
    }
    // function ka end (yahan function band hota hai)
}

// Ye export hoti hain, ab inhe services/otp.js aur routes/auth.js me require kiya jata hai
// module.exports: sendHtmlMail aur sendWelcomeEmail bahar bhejta hai
module.exports = { sendHtmlMail, sendWelcomeEmail };
