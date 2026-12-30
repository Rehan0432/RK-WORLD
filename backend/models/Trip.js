// File: backend/models/Trip.js
// Kaam: Mongoose model Trip: MongoDB collection ka schema (fields: user, type, ref, index) aur model yahan banta hai.
// Kahan call hoti hai: backend/routes/admin.js, backend/routes/trips.js
// Export: module.exports = mongoose.

/*
 * File: backend/models/Trip.js
 * Kaam: User ke trips (itinerary, budget, packing list) MongoDB me save karne ka model.
 * Kahan call hoti hai: routes/trips.js aur routes/admin.js me require hoti hai.
 * Export: module.exports = mongoose.model("Trip", schema), ye model routes/trips.js aur routes/admin.js me use hota hai.
 */

// mongoose package se aa raha hai, isse schema aur model banate hain
const mongoose = require("mongoose");

// Trip ka schema (collection ka structure)
const schema = new mongoose.Schema(
    // argument: { // Trip kis user ki hai (User model...
    {
        // Trip kis user ki hai (User model ka _id)
        user: {
            // ObjectId type, dusre document ka id store karta hai
            type: mongoose.Schema.Types.ObjectId,
            // ref: User model se jodta hai (populate me kaam aata hai)
            ref: "User",
            // index: is field par search tez karne ke liye
            index: true,
        // object ka end
        },
        // Trip ka title, zaroori hai
        title: {
            // type = String
            type: String,
            // required = true
            required: true,
        // object ka end
        },
        // Kahan se shuru
        origin: String,
        // Kahan jana hai, zaroori hai
        destination: {
            // type = String
            type: String,
            // required = true
            required: true,
        // object ka end
        },
        // Shuru hone ki date
        startDate: Date,
        // Khatam hone ki date
        endDate: Date,
        // Budget
        budget: Number,
        // Currency, default INR
        currency: {
            // type = String
            type: String,
            // default = "INR"
            default: "INR",
        // object ka end
        },
        // Kitne log ja rahe hain
        travelers: Number,
        // Travel ka style (budget, luxury aadi)
        travelStyle: String,
        // Din ke hisab se plan (itinerary)
        itinerary: {
            // type = Array
            type: Array,
            // default: list (array) shuru
            default: [],
        // object ka end
        },
        // Saaman ki list
        packingList: {
            // type = Array
            type: Array,
            // default: list (array) shuru
            default: [],
        // object ka end
        },
        // Trip ka status
        status: {
            // type = String
            type: String,
            // enum: sirf ye status allowed hain
            enum: [
                // list ka item: "draft"
                "draft",
                // list ka item: "planned"
                "planned",
                // list ka item: "completed"
                "completed",
                // list ka item: "cancelled"
                "cancelled",
            // list (array) ka end
            ],
            // default = "draft"
            default: "draft",
        // object ka end
        },
    // object ka end
    },
    // timestamps: createdAt aur updatedAt apne aap lag jate hain
    { timestamps: true },
// new object banane ke arguments ka end
);

// Ye export hoti hai, ab ise routes/trips.js aur routes/admin.js me require kiya jata hai
module.exports = mongoose.model("Trip", schema);
