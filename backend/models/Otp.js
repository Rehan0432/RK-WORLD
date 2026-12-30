// File: backend/models/Otp.js
// Kaam: Mongoose model Otp: MongoDB collection ka schema (fields: email, type, required, lowercase, trim) aur model yahan banta hai.
// Kahan call hoti hai: backend/services/otp.js
// Export: module.exports = mongoose.

/*
 * File: backend/models/Otp.js
 * Kaam: Email OTP ka record MongoDB me rakhne ka model (login / password reset ke liye).
 * Kahan call hoti hai: services/otp.js me require hoti hai.
 * Export: module.exports = mongoose.model("Otp", schema), ye model services/otp.js me OTP banane aur check karne ke liye use hota hai.
 */

// mongoose package se aa raha hai, isse schema aur model banate hain
const mongoose = require("mongoose");

// Email OTP ka record. Asli code nahi, sirf uska hash save hota hai.
const schema = new mongoose.Schema({
    // Jis email par OTP gaya
    email: {
        // type = String
        type: String,
        // required = true
        required: true,
        // lowercase: email ko chhote akshar me badal deta hai
        lowercase: true,
        // trim: aage peeche ki extra space hata deta hai
        trim: true,
    // object ka end
    },
    // OTP kis kaam ke liye hai
    purpose: {
        // type = String
        type: String,
        // enum: sirf login ya reset allowed hai
        enum: ["login", "reset", "payment", "email"],
        // required = true
        required: true,
    // object ka end
    },
    // OTP code ka hash (asli code save nahi hota)
    codeHash: {
        // type = String
        type: String,
        // required = true
        required: true,
    // object ka end
    },
    // OTP kab expire hoga
    expiresAt: {
        // type = Date
        type: Date,
        // required = true
        required: true,
    // object ka end
    },
    // Kitni baar galat try hua
    attempts: {
        // type = Number
        type: Number,
        // default = 0
        default: 0,
    // object ka end
    },
    // OTP use ho chuka hai ya nahi
    used: {
        // type = Boolean
        type: Boolean,
        // default = false
        default: false,
    // object ka end
    },
    // OTP kab bana
    createdAt: {
        // type = Date
        type: Date,
        // default = Date.now
        default: Date.now,
    // object ka end
    },
// object ka end
});

// Ye export hoti hai, ab ise services/otp.js me require kiya jata hai
module.exports = mongoose.model("Otp", schema);
