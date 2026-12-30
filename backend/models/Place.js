// File: backend/models/Place.js
// Kaam: Mongoose model Place: MongoDB collection ka schema (fields: slug, type, required, unique, lowercase, trim) aur model yahan banta hai.
// Kahan call hoti hai: backend/routes/admin.js, backend/routes/public.js
// Export: module.exports = mongoose.

/*
 * File: backend/models/Place.js
 * Kaam: Admin panel se jode gaye places / destinations MongoDB me save karne ka model.
 * Kahan call hoti hai: routes/public.js aur routes/admin.js me require hoti hai.
 * Export: module.exports = mongoose.model("Place", schema), ye model routes/public.js aur routes/admin.js me use hota hai.
 */

// mongoose package se aa raha hai, isse schema aur model banate hain
const mongoose = require("mongoose");

// Admin panel se jode gaye places / destinations
const schema = new mongoose.Schema(
    // argument: { // Place ka URL wala chhota naam (s...
    {
        // Place ka URL wala chhota naam (slug)
        slug: {
            // type = String
            type: String,
            // required: bina slug ke save nahi hoga
            required: true,
            // unique: ek slug do baar nahi aa sakta
            unique: true,
            // lowercase: chhote akshar me badal deta hai
            lowercase: true,
            // trim: aage peeche ki extra space hata deta hai
            trim: true,
        // object ka end
        },
        // Place ka naam
        name: {
            // type = String
            type: String,
            // required = true
            required: true,
            // trim = true
            trim: true,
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
        // Region / state
        region: {
            // type = String
            type: String,
            // default = ""
            default: "",
        // object ka end
        },
        // Chhoti tagline
        tagline: {
            // type = String
            type: String,
            // default = ""
            default: "",
        // object ka end
        },
        // Lambi description
        description: {
            // type = String
            type: String,
            // default = ""
            default: "",
        // object ka end
        },
        // Image ka link
        image: {
            // type = String
            type: String,
            // default = ""
            default: "",
        // object ka end
        },
        // Categories ki list (jaise beach, hill)
        categories: {
            // type: list (array) shuru
            type: [String],
            // default: list (array) shuru
            default: [],
        // object ka end
        },
        // Ghumne ka best time
        bestTime: {
            // type = String
            type: String,
            // default = ""
            default: "",
        // object ka end
        },
        // Latitude
        lat: Number,
        // Longitude
        lon: Number,
        // Website par dikhana hai ya nahi
        published: {
            // type = Boolean
            type: Boolean,
            // default = true
            default: true,
        // object ka end
        },
        // SEO meta title (max 120 akshar)
        metaTitle: {
            // type = String
            type: String,
            // default = ""
            default: "",
            // maxlength = 120
            maxlength: 120,
        // object ka end
        },
        // SEO meta description (max 320 akshar)
        metaDescription: {
            // type = String
            type: String,
            // default = ""
            default: "",
            // maxlength = 320
            maxlength: 320,
        // object ka end
        },
    // object ka end
    },
    // timestamps: createdAt aur updatedAt apne aap lag jate hain
    { timestamps: true },
// new object banane ke arguments ka end
);

// Ye export hoti hai, ab ise routes/public.js aur routes/admin.js me require kiya jata hai
module.exports = mongoose.model("Place", schema);
