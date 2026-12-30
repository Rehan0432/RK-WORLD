// File: backend/config/db.js
// Kaam: MongoDB database se connect karta hai (local ya Atlas cluster, dono chalte hain) aur galti hone par madad ke message dikhata hai.
// Kahan call hota hai: backend/server.js me require hota hai aur server start se pehle connectDB() chalta hai.
// Export: connectDB function (module.exports). Ise backend/server.js use karta hai.

// mongoose package se: MongoDB se baat karne ke liye
const mongoose = require("mongoose");

// Serverless warm invocations ke liye pending connection promise cache karte hain
let connectPromise = null;

// Kahan call hota hai: connectDB: dusri files me call hota hai -> backend/server.js; export hota hai aur backend/server.js me import / require hota hai
// MongoDB se judta hai (local ya Atlas cluster, dono chalte hain)
// async/await: database connect hone me time lagta hai isliye async function
async function connectDB() {
    // Pehle se connected ho to turant wapas jao
    if (mongoose.connection.readyState === 1) {
        return mongoose.connection;
    }

    // Agar connect pehle se chal raha hai to usi promise ka wait karo
    if (connectPromise) {
        return connectPromise;
    }

    // .env se MONGO_URI leta hai aur extra space hatata hai
    const uri = String(process.env.MONGO_URI || "").trim();

    // if: MONGO_URI likha hi nahi hai
    if (!uri) {
        // error throw karta hai
        throw new Error(
            // argument: "backend/.env me MONGO_URI likha nahi...
            "backend/.env me MONGO_URI likha nahi hai.",
        // new object banane ke arguments ka end
        );
    // if block ka end
    }

    // if: password ki jagah sample text abhi bhi likha hai
    if (
        // uri (upar ke call / list ka hissa)
        uri.includes("<password>") ||
        // uri (upar ke call / list ka hissa)
        uri.includes("<db_password>")
    // if ka end
    ) {
        // error throw karta hai
        throw new Error(
            // argument: "MONGO_URI me <db_password> abhi bhi ...
            "MONGO_URI me <db_password> abhi bhi likha hai. Use apne asli database password se badlo.",
        // new object banane ke arguments ka end
        );
    // if block ka end
    }

    // try: connect karte waqt error aa sakta hai isliye try me rakha
    try {
        // database se connect karta hai (15 second tak wait)
        connectPromise = mongoose.connect(uri, {
            // serverSelectionTimeoutMS = 15000
            serverSelectionTimeoutMS: 15000,
        // object ka end
        });
        await connectPromise;
    // catch: try me error aaye to yahan aata hai
    } catch (error) {
        connectPromise = null;
        // catch: connect fail hone par error pakadta hai
        // error ka message text me badalta hai
        const text = String(error.message);
        // galti dikhata hai
        console.log("MongoDB connect nahi hua: " + text);

        // if: username / password galat ho
        if (
            // text (upar ke call / list ka hissa)
            text.includes("bad auth") ||
            // text (upar ke call / list ka hissa)
            text.includes("Authentication failed")
        // if ka end
        ) {
            // madad ka message
            console.log(
                // argument: "-> Database user ka naam ya password...
                "-> Database user ka naam ya password galat hai. Password me @ # / : jaise special letter ho to Atlas me simple password banao.",
            // call ka end: console.log(...) ke arguments yahan khatam
            );
        // if block ka end
        }

        // if: cluster ka link galat ho ya internet na ho
        if (
            // text (upar ke call / list ka hissa)
            text.includes("ENOTFOUND") ||
            // text (upar ke call / list ka hissa)
            text.includes("querySrv")
        // if ka end
        ) {
            // madad ka message
            console.log(
                // argument: "-> Cluster ka link galat hai ya inte...
                "-> Cluster ka link galat hai ya internet nahi hai.",
            // call ka end: console.log(...) ke arguments yahan khatam
            );
        // if block ka end
        }

        // if: IP allow nahi hai ya timeout hua
        if (
            // text (upar ke call / list ka hissa)
            text.includes("Server selection timed out") ||
            // text (upar ke call / list ka hissa)
            text.includes("whitelist") ||
            // text (upar ke call / list ka hissa)
            text.includes("IP")
        // if ka end
        ) {
            // madad ka message
            console.log(
                // argument: "-> Atlas me Network Access me jao au...
                "-> Atlas me Network Access me jao aur apna IP add karo (Allow access from anywhere: 0.0.0.0/0).",
            // call ka end: console.log(...) ke arguments yahan khatam
            );
        // if block ka end
        }

        // error aage bhej deta hai (server.js ka .catch ise pakadta hai)
        throw error;
    // catch block ka end
    }

    // connect ho gaya to database ka naam dikhata hai
    console.log(
        // value: "MongoDB connected: "
        "MongoDB connected: " + mongoose.connection.name,
    // call ka end: console.log(...) ke arguments yahan khatam
    );
// function ka end (yahan function band hota hai)
}

// Ye export hota hai, ab ise backend/server.js me require kiya jata hai
module.exports = connectDB;
