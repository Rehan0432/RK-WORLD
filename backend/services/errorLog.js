// File: backend/services/errorLog.js
// Kaam: Errors ko database me save karta hai taaki admin panel me dikhe.
// Kahan call hota hai: server.js (500 response, crash) aur routes/admin.js me.
// Export: logError (module.exports se).

// ErrorLog model.
const ErrorLog = require("../models/ErrorLog");

// logError: ek error ko save karta hai (khud fail ho to chup rehta hai).
async function logError(info) {
    // try: save karte waqt error aa sakta hai.
    try {
        // Model.create: record banao.
        await ErrorLog.create({
            source: info.source || "api",
            status: info.status || 0,
            method: info.method || "",
            path: String(info.path || "").slice(0, 200),
            message: String(info.message || "").slice(0, 500),
            stack: String(info.stack || "").slice(0, 2000),
            user: info.user || "",
        });
    } catch (error) {
        // Log fail hua to sirf terminal me dikhao.
        console.log("Error log save failed: " + error.message);
    }
}

// Export.
module.exports = { logError };
