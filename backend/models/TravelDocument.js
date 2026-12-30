// File: backend/models/TravelDocument.js
// Kaam: Mongoose model TravelDocument: MongoDB collection ka schema (fields: user, type, ref, required) aur model yahan banta hai.
// Kahan call hoti hai: backend/routes/documents.js
// Export: module.exports = mongoose.

/*
 * File: backend/models/TravelDocument.js
 * Kaam: User ke travel documents (DL, passport, visa aadi) MongoDB me save karne ka model.
 * Kahan call hoti hai: routes/documents.js me require hoti hai.
 * Export: module.exports = mongoose.model("TravelDocument", schema), ye model routes/documents.js me use hota hai.
 */

// mongoose package se aa raha hai, isse schema aur model banate hain
const mongoose = require("mongoose");

// User ke travel documents (DL, passport, visa...). Number encrypted save hota hai.
const schema = new mongoose.Schema(
    // argument: { // Document kis user ka hai (User m...
    {
        // Document kis user ka hai (User model ka _id)
        user: {
            // ObjectId type, dusre document ka id store karta hai
            type: mongoose.Schema.Types.ObjectId,
            // ref: User model se jodta hai (populate me kaam aata hai)
            ref: "User",
            // required: bina user ke save nahi hoga
            required: true,
        // object ka end
        },
        // Document ka type
        type: {
            // type = String
            type: String,
            // enum: sirf ye document types allowed hain
            enum: [
                // list ka item: "driving_licence"
                "driving_licence",
                // list ka item: "passport"
                "passport",
                // list ka item: "visa"
                "visa",
                // list ka item: "aadhaar"
                "aadhaar",
                // list ka item: "pan"
                "pan",
                // list ka item: "voter_id"
                "voter_id",
                // list ka item: "national_id"
                "national_id",
                // list ka item: "id_card"
                "id_card",
                // list ka item: "vehicle_rc"
                "vehicle_rc",
                // list ka item: "travel_insurance"
                "travel_insurance",
                // list ka item: "vaccination"
                "vaccination",
                // list ka item: "other"
                "other",
            // list (array) ka end
            ],
            // required = true
            required: true,
        // object ka end
        },
        // Document par likha naam
        holderName: {
            // type = String
            type: String,
            // default = ""
            default: "",
        // object ka end
        },
        // Encrypted document number
        numberEncrypted: {
            // type = String
            type: String,
            // required = true
            required: true,
        // object ka end
        },
        // Number ke last ke kuch akshar (dikhane ke liye)
        lastChars: {
            // type = String
            type: String,
            // default = ""
            default: "",
        // object ka end
        },
        // Number kitne akshar ka tha
        numberLength: {
            // type = Number
            type: Number,
            // default = 0
            default: 0,
        // object ka end
        },
        // Desh
        country: {
            // type = String
            type: String,
            // default = ""
            default: "",
        // object ka end
        },
        // Extra note
        note: {
            // type = String
            type: String,
            // default = ""
            default: "",
        // object ka end
        },
        // Issue date
        issueDate: String,
        // Expiry date
        expiryDate: String,
        // Document ki photo ka link
        photo: {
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

// Ye export hoti hai, ab ise routes/documents.js me require kiya jata hai
module.exports = mongoose.model("TravelDocument", schema);
