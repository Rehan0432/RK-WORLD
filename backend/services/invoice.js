// File: backend/services/invoice.js
// Kaam: Booking ka GST invoice PDF banata hai (fare ki lines, GST aur total ke saath).
// Kahan call hota hai: routes/bookings.js (/:id/invoice.pdf) me.
// Export: makeInvoicePdf (module.exports se).

// PDFKit: PDF banane ki library.
const PDFDocument = require("pdfkit");
// path: logo ka path.
const path = require("path");
// ticket.js ke helper: paisa aur route ka text.
const { money, routeText, prettyDate } = require("./ticket");

// Logo ki file.
const LOGO = path.join(__dirname, "../assets/logo-round.png");

// makeInvoicePdf: booking aur user se invoice PDF (Buffer) banata hai.
function makeInvoicePdf(booking, user) {
    // Promise: PDF poora banne par resolve hoga.
    return new Promise((resolve, reject) => {
        // Naya PDF document.
        const doc = new PDFDocument({ size: "A4", margin: 44 });
        // Chunks jama karne ki list.
        const chunks = [];
        // Data aaye to chunk me rakho.
        doc.on("data", (c) => chunks.push(c));
        // Khatam ho to Buffer wapas do.
        doc.on("end", () => resolve(Buffer.concat(chunks)));
        // Error aaye to reject.
        doc.on("error", reject);

        // Header ka hara background.
        doc.rect(0, 0, 595, 92).fill("#17301f");
        // Logo.
        try { doc.image(LOGO, 44, 18, { width: 54 }); } catch (e) { /* logo na mile to chhod do */ }
        // Company ka naam.
        doc.fillColor("#ffffff").fontSize(22).text("RK World", 112, 26);
        // Invoice likha hua.
        doc.fillColor("#e6c997").fontSize(10).text("TAX INVOICE", 112, 56);

        // Invoice number aur date.
        doc.fillColor("#1f2a23").fontSize(10);
        // Invoice number = INV- + ticket number.
        doc.text("Invoice no: INV-" + (booking.ticketNo || String(booking._id).slice(-8)), 44, 112);
        // Invoice ki date (payment ki date ya booking ki date).
        const paid = booking.payment && booking.payment.paidAt ? new Date(booking.payment.paidAt) : new Date(booking.createdAt || Date.now());
        // Date ka text.
        doc.text("Invoice date: " + paid.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }), 44, 126);
        // PNR.
        doc.text("PNR: " + (booking.pnr || "-"), 330, 112);
        // GSTIN (env se), nahi ho to sach batao.
        doc.text("GSTIN: " + (process.env.GST_NUMBER || "Not registered (demo)"), 330, 126);

        // Bill to.
        doc.fontSize(9).fillColor("#8a8f84").text("BILLED TO", 44, 160);
        // Customer ka naam aur email.
        doc.fontSize(12).fillColor("#1f2a23").text(user.name || booking.name || "Customer", 44, 174);
        // Email.
        doc.fontSize(10).fillColor("#3d453f").text(user.email || booking.email || "", 44, 190);

        // Service ki detail.
        doc.fontSize(9).fillColor("#8a8f84").text("SERVICE", 330, 160);
        // Route ya hotel.
        doc.fontSize(12).fillColor("#1f2a23").text(String(booking.kind || "").toUpperCase() + ": " + routeText(booking), 330, 174, { width: 220 });
        // Travel date.
        doc.fontSize(10).fillColor("#3d453f").text("Date: " + prettyDate(booking.travelDate), 330, 204);

        // Table ka header.
        let y = 250;
        // Header ka background.
        doc.rect(44, y, 507, 22).fill("#17301f");
        // Header ke text.
        doc.fillColor("#ffffff").fontSize(9).text("DESCRIPTION", 54, y + 7).text("AMOUNT", 460, y + 7, { width: 80, align: "right" });
        // Neeche jao.
        y += 30;
        // Har fare line likho.
        (booking.fareLines || []).forEach((line) => {
            // Line ka label.
            doc.fillColor("#1f2a23").fontSize(10).text(String(line.label || ""), 54, y, { width: 380 });
            // Line ka amount (coupon ho to minus me).
            doc.text(money(line.amount, booking.currency), 460, y, { width: 80, align: "right" });
            // Dhaara line.
            doc.moveTo(44, y + 17).lineTo(551, y + 17).strokeColor("#e5dfcf").lineWidth(0.5).stroke();
            // Agli line.
            y += 24;
        });

        // Total ka box.
        y += 6;
        // Total ka background.
        doc.rect(330, y, 221, 30).fill("#faf6ea");
        // Total likho.
        doc.fillColor("#17301f").fontSize(12).text("Total paid", 340, y + 9).text(money(booking.total, booking.currency), 440, y + 9, { width: 100, align: "right" });
        // Neeche jao.
        y += 50;
        // Payment ka vivaran.
        doc.fillColor("#3d453f").fontSize(9.5);
        // Payment ka tareeka.
        const pay = booking.payment || {};
        // Payment line.
        doc.text("Payment: " + (pay.demo ? "Demo payment" : "Razorpay") + (pay.paymentId ? "  |  ID: " + pay.paymentId : ""), 44, y);
        // Coupon ho to dikhao.
        if (booking.coupon && booking.coupon.code) {
            // Coupon line.
            doc.text("Coupon applied: " + booking.coupon.code + " (saved " + money(booking.coupon.discount, booking.currency) + ")", 44, y + 16);
        }
        // Cancel ho gayi ho to batao.
        if (booking.status === "cancelled") {
            // Cancel line.
            doc.fillColor("#9b2c2c").text("This booking was cancelled. Refund: " + ((booking.refund && booking.refund.status) || "n/a"), 44, y + 32);
        }

        // Neeche ka note.
        doc.fillColor("#8a8f84").fontSize(8.5).text("This is a computer generated invoice. GST is included in the fare lines above. Need help? " + (process.env.SUPPORT_EMAIL || "support@rkworld.example"), 44, 780, { width: 507, align: "center", lineBreak: false });
        // PDF band karo.
        doc.end();
    });
}

// Export.
module.exports = { makeInvoicePdf };
