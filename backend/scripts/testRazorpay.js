// File: backend/scripts/testRazorpay.js
// Kaam: Backend ki sahayak file (testRazorpay).
// Kahan call hoti hai: Kisi dusri file se import nahi hoti (ya Next.js / browser khud load karta hai).
// Export: Kuch export nahi karti (side effect ya server start ke liye chalti hai).

// require: path ko package "path" se laate hain
const path = require("path");
// require().config ko call karte hain
require("dotenv").config({
    // path = path.join(__dirname, "../.env")
    path: path.join(__dirname, "../.env"),
    // object ka end
});
// require: razorpay ko project ki file "../services/razorpay" se laate hain
const razorpay = require("../services/razorpay");

// .then: promise ka jawab aane par ye kaam chalta hai
razorpay.checkKeys().then((info) => {
    // console: terminal / browser console me likhte hain
    console.log(
        // argument: "------------------------------------...
        "---------------------------------------------",
        // call ka end: console.log(...) ke arguments yahan khatam
    );
    // console: terminal / browser console me likhte hain
    console.log("Razorpay key check");
    // console: terminal / browser console me likhte hain
    console.log("Key ID      :", info.keyId || "(khali)");
    // console: terminal / browser console me likhte hain
    console.log("Mode        :", info.mode || "-");
    // console: terminal / browser console me likhte hain
    console.log(
        // argument: "Secret size :"
        "Secret size :",
        // info (upar ke call / list ka hissa)
        info.secretLength || 0,
        // argument: "(normally 24)"
        "(normally 24)",
        // call ka end: console.log(...) ke arguments yahan khatam
    );
    // console: terminal / browser console me likhte hain
    console.log("Result      :", info.ok ? "OK" : "FAIL");
    // console: terminal / browser console me likhte hain
    console.log(info.message);
    // console: terminal / browser console me likhte hain
    console.log(
        // argument: "------------------------------------...
        "---------------------------------------------",
        // call ka end: console.log(...) ke arguments yahan khatam
    );
    // process.exit ko call karte hain
    process.exit(info.ok ? 0 : 1);
    // function ka end (yahan function band hota hai)
});
