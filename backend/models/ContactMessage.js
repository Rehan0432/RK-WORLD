// File: backend/models/ContactMessage.js
// Kaam: Mongoose model ContactMessage: MongoDB collection ka schema (fields: name, type, default) aur model yahan banta hai.
// Kahan call hoti hai: backend/routes/admin.js, backend/routes/bookingDocuments.js
// Export: module.exports = mongoose.

/*
 * File: backend/models/ContactMessage.js
 * Kaam: Contact form se aaye messages MongoDB me save karne ka model.
 * Kahan call hoti hai: routes/admin.js aur routes/bookingDocuments.js me require hoti hai.
 * Export: module.exports = mongoose.model("ContactMessage", schema), ye model routes/admin.js aur routes/bookingDocuments.js me use hota hai.
 */

// mongoose package se aa raha hai, isse schema aur model banate hain
const mongoose = require("mongoose");

// ContactMessage ka schema (collection ka structure)
const schema = new mongoose.Schema(
    // argument: { // Bhejne wale ka naam name: { type...
    {
        // Bhejne wale ka naam
        name: {
            // type = String
            type: String,
            // default = ""
            default: "",
        // object ka end
        },
        // Bhejne wale ki email, ye zaroori hai
        email: {
            // type = String
            type: String,
            // required: bina email ke save nahi hoga
            required: true,
        // object ka end
        },
        // Phone number
        phone: {
            // type = String
            type: String,
            // default = ""
            default: "",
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
        // Message ka text, ye zaroori hai
        message: {
            // type = String
            type: String,
            // required = true
            required: true,
        // object ka end
        },
        // Message ka status
        status: {
            // type = String
            type: String,
            // enum: sirf ye 4 status allowed hain
            enum: ["new", "read", "replied", "archived"],
            // Naya message hamesha "new" se shuru hota hai
            default: "new",
        // object ka end
        },
    // object ka end
    },
    // timestamps: createdAt aur updatedAt apne aap lag jate hain
    { timestamps: true },
// new object banane ke arguments ka end
);

// Ye export hoti hai, ab ise routes/admin.js aur routes/bookingDocuments.js me require kiya jata hai
module.exports = mongoose.model("ContactMessage", schema);
