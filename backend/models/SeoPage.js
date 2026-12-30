// File: backend/models/SeoPage.js
// Kaam: Mongoose model SeoPage: MongoDB collection ka schema (fields: path, type, required, unique, trim) aur model yahan banta hai.
// Kahan call hoti hai: backend/routes/admin.js, backend/routes/public.js
// Export: module.exports = mongoose.

/*
 * File: backend/models/SeoPage.js
 * Kaam: Har page ka SEO meta title aur meta description MongoDB me save karne ka model.
 * Kahan call hoti hai: routes/public.js aur routes/admin.js me require hoti hai.
 * Export: module.exports = mongoose.model("SeoPage", schema), ye model routes/public.js aur routes/admin.js me use hota hai.
 */

// mongoose package se aa raha hai, isse schema aur model banate hain
const mongoose = require("mongoose");

// SeoPage ka schema (collection ka structure)
const schema = new mongoose.Schema(
    // argument: { // Page ka path (jaise /about) path...
    {
        // Page ka path (jaise /about)
        path: {
            // type = String
            type: String,
            // required: bina path ke save nahi hoga
            required: true,
            // unique: ek path do baar nahi aa sakta
            unique: true,
            // trim: aage peeche ki extra space hata deta hai
            trim: true,
        // object ka end
        },
        // Page ka label (admin ko dikhne wala naam)
        label: {
            // type = String
            type: String,
            // default = ""
            default: "",
        // object ka end
        },
        // meta title: Google me dikhne wala title (max 120 akshar)
        metaTitle: {
            // type = String
            type: String,
            // default = ""
            default: "",
            // trim = true
            trim: true,
            // maxlength = 120
            maxlength: 120,
        // object ka end
        },
        // meta description: Google me dikhne wala description (max 320 akshar)
        metaDescription: {
            // type = String
            type: String,
            // default = ""
            default: "",
            // trim = true
            trim: true,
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
module.exports = mongoose.model("SeoPage", schema);
