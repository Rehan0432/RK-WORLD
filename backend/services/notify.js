// File: backend/services/notify.js
// Kaam: User ko (1) website ki bell notification aur (2) sundar branded email bhejta hai.
// Kahan call hota hai: routes/bookings.js, routes/support.js, routes/safety.js, routes/admin.js aur services/jobs.js me.
// Export: notify, sendBrandedMail, safeHtml (module.exports se).

// path: logo ki file ka path banane ke liye.
const path = require("path");
// Notification model: bell ke records ke liye.
const Notification = require("../models/Notification");
// sendHtmlMail: email bhejne ka function.
const { sendHtmlMail } = require("./mailer");

// safeHtml: text me < > & ko safe banata hai (email me galat HTML na chale).
function safeHtml(text) {
    // text ko string banake special letters badlo.
    return String(text === undefined || text === null ? "" : text)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
}

// sendBrandedMail: RK World ke design me email bhejta hai.
// to = kisko, subject = subject, heading = bada title, lines = paragraphs (array), button = {text, url} (optional), attachments = extra files (optional).
async function sendBrandedMail(to, subject, heading, lines, button, attachments) {
    // paragraphs ko HTML me badlo.
    const body = (lines || [])
        .map((line) => '<p style="margin:0 0 12px;font-size:15px;line-height:1.8;color:#3d453f;">' + line + "</p>")
        .join("");
    // Button ho to uska HTML banao.
    const btn = button && button.url
        ? '<p style="margin:20px 0 4px;"><a href="' + safeHtml(button.url) + '" style="background:#17301f;color:#ffffff;text-decoration:none;padding:12px 26px;font-family:Arial,sans-serif;font-size:14px;">' + safeHtml(button.text || "Open") + "</a></p>"
        : "";
    // Poora email ka HTML.
    const html =
        '<div style="margin:0;padding:0;background:#efeadd;"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#efeadd;padding:30px 12px;"><tr><td align="center">' +
        '<table role="presentation" width="540" cellspacing="0" cellpadding="0" style="max-width:540px;width:100%;background:#ffffff;border:1px solid #ddd3bb;">' +
        '<tr><td align="center" style="background:#17301f;padding:26px 20px;"><img src="cid:rkworldlogo" width="64" height="64" alt="RK World" style="display:block;border-radius:50%;border:2px solid #e6c997;margin:0 auto;"><div style="font-family:Georgia,serif;color:#ffffff;font-size:24px;margin-top:10px;">RK World</div></td></tr>' +
        '<tr><td style="height:4px;background:#b08d57;font-size:0;line-height:0;">&nbsp;</td></tr>' +
        '<tr><td style="padding:30px 38px 26px;font-family:Georgia,serif;color:#1f2a23;"><h1 style="margin:0 0 14px;font-weight:400;font-size:23px;color:#17301f;">' + safeHtml(heading) + "</h1>" + body + btn + "</td></tr>" +
        '<tr><td style="padding:0 38px 26px;font-family:Arial,sans-serif;font-size:12px;color:#8a8f84;">Team RK World</td></tr>' +
        "</table></td></tr></table></div>";
    // Text version (HTML ke tags hata ke).
    const text = [heading].concat(lines || []).join("\n\n").replace(/<[^>]+>/g, "");
    // Logo attach karna.
    const logo = [{ filename: "rk-world-logo.png", path: path.join(__dirname, "../assets/logo-round.png"), cid: "rkworldlogo" }];
    // try: email bhejne me error aa sakta hai.
    try {
        // email bhejo aur result wapas do.
        return await sendHtmlMail(to, subject, html, text, logo.concat(attachments || []));
    } catch (error) {
        // error terminal me dikhao aur false do.
        console.log("Branded mail failed: " + error.message);
        return false;
    }
}

// notify: user ke liye bell notification banata hai (email alag se bhejna ho to sendBrandedMail use karo).
async function notify(userId, title, body, link, kind) {
    // try: database error aa sakta hai.
    try {
        // Model.create: naya notification save karo.
        await Notification.create({
            user: userId,
            title: String(title || "").slice(0, 120),
            body: String(body || "").slice(0, 400),
            link: String(link || ""),
            kind: kind || "system",
        });
    } catch (error) {
        // Notification fail ho to bhi baaki kaam na rukhe.
        console.log("Notify failed: " + error.message);
    }
}

// Dusri files ke liye export.
module.exports = { notify, sendBrandedMail, safeHtml };
