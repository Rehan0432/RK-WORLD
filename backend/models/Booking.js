// File: backend/models/Booking.js
// Kaam: Mongoose model Booking: MongoDB collection ka schema (fields: user, type, ref) aur model yahan banta hai.
// Kahan call hoti hai: backend/routes/admin.js, backend/routes/bookingDocuments.js
// Export: module.exports = mongoose.

/*
 * File: backend/models/Booking.js
 * Kaam: Booking (flight, hotel, activity ya custom) ka data MongoDB me save karne ka model.
 * Kahan call hoti hai: routes/admin.js aur routes/bookingDocuments.js me require hoti hai.
 * Export: module.exports = mongoose.model("Booking", schema), ye model routes/admin.js aur routes/bookingDocuments.js me use hota hai.
 */

// mongoose package se aa raha hai, isse schema aur model banate hain
const mongoose = require("mongoose");

// Booking ka schema (collection ka structure)
const schema = new mongoose.Schema(
    // argument: { // Booking kis user ki hai (User mo...
    {
        // Booking kis user ki hai (User model ka _id)
        user: {
            // ObjectId type, dusre document ka id store karta hai
            type: mongoose.Schema.Types.ObjectId,
            // ref: User model se jodta hai (populate me kaam aata hai)
            ref: "User",
        // object ka end
        },
        // Booking ka type
        kind: {
            // type = String
            type: String,
            // enum: sirf ye 4 values allowed hain
            enum: [
                // list ka item: "flight"
                "flight",
                // list ka item: "hotel"
                "hotel",
                // list ka item: "activity"
                "activity",
                // list ka item: "bus"
                "bus",
                // list ka item: "train"
                "train",
                // list ka item: "car"
                "car",
                // list ka item: "custom"
                "custom",
            // list (array) ka end
            ],
            // Default value custom
            default: "custom",
        // object ka end
        },
        // Service provider ka naam
        provider: String,
        // Provider ka external reference number
        externalReference: String,
        // Customer ka naam
        name: String,
        // Customer ki email
        email: String,
        // Kahan ja rahe hain
        destination: String,
        // Booking ki extra details (koi bhi object)
        details: {
            // type = Object
            type: Object,
            // default: andar ka object shuru
            default: {},
        // object ka end
        },
        // Booking ka status
        status: {
            // type = String
            type: String,
            // enum: sirf ye 5 status allowed hain
            enum: [
                // list ka item: "awaiting_otp"
                "awaiting_otp",
                // list ka item: "awaiting_payment"
                "awaiting_payment",
                // list ka item: "requested"
                "requested",
                // list ka item: "pending_provider"
                "pending_provider",
                // list ka item: "confirmed"
                "confirmed",
                // list ka item: "cancelled"
                "cancelled",
                // list ka item: "failed"
                "failed",
            // list (array) ka end
            ],
            // default = "requested"
            default: "requested",
        // object ka end
        },
        // Kul paisa
        total: Number,
        // Currency (INR, USD aadi)
        currency: String,
        // Travel ya check-in ki date (YYYY-MM-DD)
        travelDate: String,
        // Travellers ki list: { name, age, gender }
        passengers: {
            // type = Array
            type: Array,
            // default: khali list
            default: [],
        // object ka end
        },
        // Seat / room numbers (payment ke baad milte hain)
        seats: {
            // type = Strings ki list
            type: [String],
            // default: khali list
            default: [],
        // object ka end
        },
        // Booking ID jaise RKW-ABCD2345
        ticketNo: String,
        // 6 akshar ka PNR
        pnr: String,
        // Fare ki lines: { label, amount }
        fareLines: {
            // type = Array
            type: Array,
            // default: khali list
            default: [],
        // object ka end
        },
        // Payment ki jaankari: provider, orderId, paymentId, status, paidAt, demo
        payment: {
            // type = Object
            type: Object,
            // default: khali object
            default: {},
        // object ka end
        },
        // Cancel hone ka time
        // Coupon ki detail (code aur kitna discount mila).
        coupon: {
            type: Object,
            default: {},
        },
        // Booking ki history (confirm, reschedule, cancel, refund ...).
        history: {
            type: Array,
            default: [],
        },
        // Reminder email bheji ja chuki hai ya nahi.
        reminderSent: {
            type: Boolean,
            default: false,
        },
        // User ne review de diya ya nahi.
        reviewed: {
            type: Boolean,
            default: false,
        },
        // Kitni baar date badli gayi.
        rescheduleCount: {
            type: Number,
            default: 0,
        },
        cancelledAt: Date,
        // Refund ki jaankari
        refund: {
            // type = Object
            type: Object,
            // default: khali object
            default: {},
        // object ka end
        },
    // object ka end
    },
    // timestamps: createdAt aur updatedAt apne aap lag jate hain
    { timestamps: true },
// new object banane ke arguments ka end
);

// Ye export hoti hai, ab ise routes/admin.js aur routes/bookingDocuments.js me require kiya jata hai
module.exports = mongoose.model("Booking", schema);
