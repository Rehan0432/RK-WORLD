// File: backend/models/Expense.js
// Kaam: Mongoose model Expense: MongoDB collection ka schema (fields: user, type, ref, index) aur model yahan banta hai.
// Kahan call hoti hai: backend/routes/expenses.js
// Export: module.exports = mongoose.

/*
 * File: backend/models/Expense.js
 * Kaam: Trip ke kharche (expense) MongoDB me save karne ka model.
 * Kahan call hoti hai: routes/expenses.js me require hoti hai.
 * Export: module.exports = mongoose.model("Expense", schema), ye model routes/expenses.js me use hota hai.
 */

// mongoose package se aa raha hai, isse schema aur model banate hain
const mongoose = require("mongoose");

// Expense ka schema (collection ka structure)
const schema = new mongoose.Schema(
    // argument: { // Kharcha kis user ka hai (User mo...
    {
        // Kharcha kis user ka hai (User model ka _id)
        user: {
            // ObjectId type, dusre document ka id store karta hai
            type: mongoose.Schema.Types.ObjectId,
            // ref: User model se jodta hai (populate me kaam aata hai)
            ref: "User",
            // index: is field par search tez karne ke liye
            index: true,
        // object ka end
        },
        // Kharcha kis trip ka hai (Trip model ka _id)
        trip: {
            // type = mongoose.Schema.Types.ObjectId
            type: mongoose.Schema.Types.ObjectId,
            // ref = "Trip"
            ref: "Trip",
        // object ka end
        },
        // Kharche ka title, zaroori hai
        title: {
            // type = String
            type: String,
            // required = true
            required: true,
        // object ka end
        },
        // Kharche ki category
        category: {
            // type = String
            type: String,
            // enum: sirf ye categories allowed hain
            enum: [
                // list ka item: "flight"
                "flight",
                // list ka item: "hotel"
                "hotel",
                // list ka item: "food"
                "food",
                // list ka item: "transport"
                "transport",
                // list ka item: "activity"
                "activity",
                // list ka item: "shopping"
                "shopping",
                // list ka item: "other"
                "other",
            // list (array) ka end
            ],
            // Default category other
            default: "other",
        // object ka end
        },
        // Paisa kitna kharch hua, zaroori hai aur 0 se kam nahi ho sakta
        amount: {
            // type = Number
            type: Number,
            // required = true
            required: true,
            // min = 0
            min: 0,
        // object ka end
        },
        // Currency, default INR
        currency: {
            // type = String
            type: String,
            // default = "INR"
            default: "INR",
        // object ka end
        },
        // Kharcha kab hua, default abhi ki date
        spentAt: {
            // type = Date
            type: Date,
            // default = Date.now
            default: Date.now,
        // object ka end
        },
        // Extra note
        note: String,
    // object ka end
    },
    // timestamps: createdAt aur updatedAt apne aap lag jate hain
    { timestamps: true },
// new object banane ke arguments ka end
);

// Ye export hoti hai, ab ise routes/expenses.js me require kiya jata hai
module.exports = mongoose.model("Expense", schema);
