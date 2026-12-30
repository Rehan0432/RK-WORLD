// File: backend/models/Journal.js
// Kaam: Mongoose model Journal: MongoDB collection ka schema (fields: user, type, ref, index) aur model yahan banta hai.
// Kahan call hoti hai: Kisi dusri file se import nahi hoti (ya Next.js / browser khud load karta hai).
// Export: module.exports = mongoose.

/*
 * File: backend/models/Journal.js
 * Kaam: User ki travel journal (diary) entries MongoDB me save karne ka model.
 * Kahan call hoti hai: abhi backend ki kisi file me require nahi hoti (grep me koi nahi mila).
 * Export: module.exports = mongoose.model("Journal", schema), jab kisi route me journal chahiye tab require karke use hoga.
 */

// mongoose package se aa raha hai, isse schema aur model banate hain
const mongoose = require("mongoose");

// Journal ka schema (collection ka structure)
const schema = new mongoose.Schema(
    // argument: { // Journal kis user ki hai (User mo...
    {
        // Journal kis user ki hai (User model ka _id)
        user: {
            // ObjectId type, dusre document ka id store karta hai
            type: mongoose.Schema.Types.ObjectId,
            // ref: User model se jodta hai (populate me kaam aata hai)
            ref: "User",
            // index: is field par search tez karne ke liye
            index: true,
        // object ka end
        },
        // Journal kis trip ki hai (Trip model ka _id)
        trip: {
            // type = mongoose.Schema.Types.ObjectId
            type: mongoose.Schema.Types.ObjectId,
            // ref = "Trip"
            ref: "Trip",
        // object ka end
        },
        // Entry ka title, zaroori hai
        title: {
            // type = String
            type: String,
            // required = true
            required: true,
        // object ka end
        },
        // Entry ka main text
        body: String,
        // Jagah ka naam
        location: String,
        // Photos / media ke links ki list
        media: [String],
        // Kab visit kiya
        visitedAt: Date,
    // object ka end
    },
    // timestamps: createdAt aur updatedAt apne aap lag jate hain
    { timestamps: true },
// new object banane ke arguments ka end
);

// Ye export hoti hai, ab ise kisi route me require karke journal save ki ja sakti hai (abhi koi file require nahi karti)
module.exports = mongoose.model("Journal", schema);
