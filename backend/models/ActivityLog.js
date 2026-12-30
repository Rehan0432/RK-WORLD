// File: backend/models/ActivityLog.js
// Kaam: Mongoose model ActivityLog: MongoDB collection ka schema (fields: adminEmail, type, default) aur model yahan banta hai.
// Kahan call hoti hai: backend/routes/admin.js
// Export: module.exports = mongoose.

/*
 * File: backend/models/ActivityLog.js
 * Kaam: Admin ne kya action kiya uska record (log) MongoDB me rakhne ka model.
 * Kahan call hoti hai: routes/admin.js me require hoti hai (activity log likhne aur dikhane ke liye).
 * Export: module.exports = mongoose.model("ActivityLog", schema), ye model routes/admin.js me use hota hai.
 */

// mongoose package se aa raha hai, isse schema aur model banate hain
const mongoose = require("mongoose");

// ActivityLog ka schema (collection ka structure)
const schema = new mongoose.Schema(
    // argument: { // Jis admin ne action kiya uski em...
    {
        // Jis admin ne action kiya uski email
        adminEmail: {
            // Type text (String) hai
            type: String,
            // Value na di jaye to khaali string
            default: "",
        // object ka end
        },
        // Kaunsa action hua (jaise "login", "delete")
        action: {
            // type = String
            type: String,
            // default = ""
            default: "",
        // object ka end
        },
        // Action ki extra detail
        detail: {
            // type = String
            type: String,
            // default = ""
            default: "",
        // object ka end
        },
    // object ka end
    },
    // timestamps: createdAt aur updatedAt apne aap lag jate hain
    { timestamps: true },
// new object banane ke arguments ka end
);

// Ye export hoti hai, ab ise routes/admin.js me require kiya jata hai
module.exports = mongoose.model("ActivityLog", schema);
