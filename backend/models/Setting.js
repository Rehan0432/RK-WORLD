// File: backend/models/Setting.js
// Kaam: Mongoose model Setting: MongoDB collection ka schema (fields: key, type, required, unique) aur model yahan banta hai.
// Kahan call hoti hai: backend/routes/admin.js, backend/services/media.js, backend/services/rates.js
// Export: module.exports = mongoose.

/*
 * File: backend/models/Setting.js
 * Kaam: Chhoti settings (key aur value) MongoDB me rakhne ka model.
 * Kahan call hoti hai: services/media.js, services/rates.js aur routes/admin.js me require hoti hai.
 * Export: module.exports = mongoose.model("Setting", schema), ye model services/media.js, services/rates.js aur routes/admin.js me use hota hai.
 */

// mongoose package se aa raha hai, isse schema aur model banate hain
const mongoose = require("mongoose");

// Chhoti settings (jaise cab / bus / train ka per km rate)
const schema = new mongoose.Schema({
    // Setting ka naam (key)
    key: {
        // type = String
        type: String,
        // required: bina key ke save nahi hoga
        required: true,
        // unique: ek key do baar nahi aa sakti
        unique: true,
    // object ka end
    },
    // Setting ki value (koi bhi object)
    value: {
        // type = Object
        type: Object,
        // default: andar ka object shuru
        default: {},
    // object ka end
    },
// object ka end
});

// Ye export hoti hai, ab ise services/media.js, services/rates.js aur routes/admin.js me require kiya jata hai
module.exports = mongoose.model("Setting", schema);
