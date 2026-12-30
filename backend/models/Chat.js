// File: backend/models/Chat.js
// Kaam: Mongoose model Chat: MongoDB collection ka schema (fields: user, type, ref, index) aur model yahan banta hai.
// Kahan call hoti hai: Kisi dusri file se import nahi hoti (ya Next.js / browser khud load karta hai).
// Export: module.exports = mongoose.

/*
 * File: backend/models/Chat.js
 * Kaam: User ki travel chat (title aur messages) MongoDB me save karne ka model.
 * Kahan call hoti hai: abhi backend ki kisi file me require nahi hoti (grep me koi nahi mila).
 * Export: module.exports = mongoose.model("Chat", schema), jab kisi route me chat save karni ho tab require karke use hoga.
 */

// mongoose package se aa raha hai, isse schema aur model banate hain
const mongoose = require("mongoose");

// Chat ka schema (collection ka structure)
const schema = new mongoose.Schema(
    // argument: { // Chat kis user ki hai (User model...
    {
        // Chat kis user ki hai (User model ka _id)
        user: {
            // ObjectId type, dusre document ka id store karta hai
            type: mongoose.Schema.Types.ObjectId,
            // ref: User model se jodta hai (populate me kaam aata hai)
            ref: "User",
            // index: is field par search tez karne ke liye
            index: true,
        // object ka end
        },
        // Chat ka title, default "New travel chat"
        title: {
            // type = String
            type: String,
            // default = "New travel chat"
            default: "New travel chat",
        // object ka end
        },
        // Chat ke saare messages array me
        messages: {
            // type = Array
            type: Array,
            // default: list (array) shuru
            default: [],
        // object ka end
        },
    // object ka end
    },
    // timestamps: createdAt aur updatedAt apne aap lag jate hain
    { timestamps: true },
// new object banane ke arguments ka end
);

// Ye export hoti hai, ab ise kisi route me require karke chat save ki ja sakti hai (abhi koi file require nahi karti)
module.exports = mongoose.model("Chat", schema);
