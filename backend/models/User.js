// File: backend/models/User.js
// Kaam: Mongoose model User: MongoDB collection ka schema (fields: name, type, required, trim) aur model yahan banta hai.
// Kahan call hoti hai: backend/middleware/auth.js, backend/routes/admin.js, backend/routes/auth.js, backend/routes/payments.js
// Export: module.exports = mongoose.

/*
 * File: backend/models/User.js
 * Kaam: Website ke users (naam, email, password, role, preferences) MongoDB me save karne ka model.
 * Kahan call hoti hai: middleware/auth.js, routes/payments.js, routes/auth.js aur routes/admin.js me require hoti hai.
 * Export: module.exports = mongoose.model("User", schema), ye model upar likhi sab files me user dhundhne / banane ke liye use hota hai.
 */

// mongoose package se aa raha hai, isse schema aur model banate hain
const mongoose = require("mongoose");

// User ka schema (collection ka structure)
const schema = new mongoose.Schema(
    // argument: { // User ka naam name: { type: Strin...
    {
        // User ka naam
        name: {
            // type = String
            type: String,
            // required: bina naam ke save nahi hoga
            required: true,
            // trim: aage peeche ki extra space hata deta hai
            trim: true,
        // object ka end
        },
        // User ki email
        email: {
            // type = String
            type: String,
            // required = true
            required: true,
            // unique: ek email do baar nahi aa sakti
            unique: true,
            // lowercase: chhote akshar me badal deta hai
            lowercase: true,
            // trim = true
            trim: true,
        // object ka end
        },
        // Password (hash karke save hota hai)
        password: {
            // type = String
            type: String,
            // required = true
            required: true,
        // object ka end
        },
        // Phone number
        phone: {
            // type = String
            type: String,
            // default = ""
            default: "",
            // trim = true
            trim: true,
        // object ka end
        },
        // Country code (jaise +91)
        countryCode: {
            // type = String
            type: String,
            // default = ""
            default: "",
        // object ka end
        },
        // User ka role
        role: {
            // type = String
            type: String,
            // enum: sirf user ya admin allowed hai
            enum: ["user", "admin"],
            // default = "user"
            default: "user",
        // object ka end
        },
        // Account ka status
        status: {
            // type = String
            type: String,
            // enum: sirf active ya blocked allowed hai
            enum: ["active", "blocked"],
            // default = "active"
            default: "active",
        // object ka end
        },
        // Profile photo ka link
        avatar: {
            // type = String
            type: String,
            // default = ""
            default: "",
        // object ka end
        },
        // Pasand ki bhasha
        preferredLanguage: {
            // type = String
            type: String,
            // default = "en"
            default: "en",
        // object ka end
        },
        // Pasand ki currency
        preferredCurrency: {
            // type = String
            type: String,
            // default = "INR"
            default: "INR",
        // object ka end
        },
        // Travel ki pasand (koi bhi object)
        travelPreferences: {
            // type = Object
            type: Object,
            // default: andar ka object shuru
            default: {},
        // object ka end
        },
        // Subscription ki detail, shuru me free plan aur inactive
        subscription: {
            // type = Object
            type: Object,
            // default: andar ka object shuru
            default: { plan: "free", status: "inactive" },
        // object ka end
        },
        // Last login ka time
        // Emergency contacts: SOS dabane par inhe email jati hai (max 5).
        emergencyContacts: {
            type: [
                {
                    name: String,
                    phone: String,
                    email: String,
                    relation: String,
                },
            ],
            default: [],
        },
        lastLogin: Date,
    // object ka end
    },
    // timestamps: createdAt aur updatedAt apne aap lag jate hain
    { timestamps: true },
// new object banane ke arguments ka end
);

// Ye export hoti hai, ab ise middleware/auth.js, routes/payments.js, routes/auth.js aur routes/admin.js me require kiya jata hai
module.exports = mongoose.model("User", schema);
