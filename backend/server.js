// File: backend/server.js
// Kaam: RK World API ka main server. Express app banata hai, Socket.IO group chat chalata hai,
//       sab routes jodta hai, MongoDB connect karta hai aur phir server start karta hai.
// Kahan call hota hai: ye entry file hai, "node server.js" ya npm start se seedha chalti hai (koi file ise require nahi karti).
// Export: kuch export nahi karti, ye sirf server chalati hai.

// .env file ki values (PORT, MONGO_URI, JWT_SECRET etc) process.env me load karta hai
// path.join se .env ka poora raasta banata hai, taaki kisi bhi folder se chalaane par bhi backend/.env mile
require("dotenv").config({
    // path = require("path").join(__dirname, ".env")
    path: require("path").join(__dirname, ".env"),
// object ka end
});

// express package se: API server banane ke liye
const express = require("express");
// cors package se: frontend ko API call karne ki permission dene ke liye
const cors = require("cors");
// cookie-parser package se: cookies (cookies) padhne ke liye
const cookieParser = require("cookie-parser");
// node ka http module: express app ko http server me lapetne ke liye (Socket.IO ko chahiye)
const http = require("http");
// socket.io package se Server class: real time group chat ke liye
const { Server } = require("socket.io");
// ./config/db.js se connectDB function aata hai, ye MongoDB se connect karta hai
const connectDB = require("./config/db");

// express ka app banata hai
const app = express();
// app se http server banata hai
const server = http.createServer(app);

// .env ke CLIENT_URL ko comma se todkar allowed origins ki list banata hai
const allowedOrigins = String(
    // process (upar ke call / list ka hissa)
    process.env.CLIENT_URL ||
        // value: "http://localhost:3000,http://localho...
        "http://localhost:3000,http://localhost:3001",
// call ka end: String(...) ke arguments yahan khatam
)
    .split(",")
    .map((origin) => origin.trim().replace(/\/$/, ""))
    .filter(Boolean);

function checkCorsOrigin(origin, callback) {
    // Curl, server-to-server, ya same-origin requests bina Origin header ke aati hain
    if (!origin) {
        return callback(null, true);
    }
    const cleanOrigin = String(origin).trim().replace(/\/$/, "");
    if (allowedOrigins.includes("*") || allowedOrigins.includes(cleanOrigin)) {
        return callback(null, true);
    }
    return callback(new Error("Origin not allowed by CORS: " + cleanOrigin));
}

// Socket.IO server banata hai jo http server par chalta hai
const io = new Server(server, {
    // socket ke liye cors settings
    cors: {
        // sirf allowed origins ko ijazat
        origin: checkCorsOrigin,
        // cookies / credentials bhejne ki ijazat
        credentials: true,
    // object ka end
    },
// object ka end
});

// Group travel chat
// Jab koi user socket se judta hai tab ye chalta hai
io.on("connection", (socket) => {
    // user kisi group room me join karna chahta hai
    socket.on("join-group", (room) => {
        // if: room string ho aur 40 se chhota ho tabhi aage badho
        if (typeof room === "string" && room.length < 40) {
            // room ke naam se faltu letters hatakar user ko us room me daalta hai
            socket.join(
                // value: "rkworld-"
                "rkworld-" +
                    // room (upar ke call / list ka hissa)
                    room.replace(/[^a-zA-Z0-9_-]/g, ""),
            // call ka end: socket.join(...) ke arguments yahan khatam
            );
        // if block ka end
        }
    // function ka end (yahan function band hota hai)
    });

    // user group me message bhejta hai
    socket.on("group-message", (payload) => {
        // if: payload sahi ho, room aur text dono string ho
        if (
            // payload (upar ke call / list ka hissa)
            payload &&
            // typeof payload.room === "string" &&
            typeof payload.room === "string" &&
            // typeof payload.text === "string"
            typeof payload.text === "string"
        // if ka end
        ) {
            // room ka naam saaf karke 40 letters tak rakhta hai
            const room = payload.room
                // chain: pichle result par .replace call karte hain
                .replace(/[^a-zA-Z0-9_-]/g, "")
                // .slice: list ke items par kaam karta hai
                .slice(0, 40);

            // message object banata hai
            const message = {
                // text 1000 letters tak
                text: payload.text.slice(0, 1000),
                // naam nahi diya to "Traveler", 40 letters tak
                name: String(payload.name || "Traveler").slice(
                    // argument: 0
                    0,
                    // argument: 40
                    40,
                // call ka end: String().slice(...) ke arguments yahan khatam
                ),
                // abhi ka time
                sentAt: new Date().toISOString(),
            // object ka end
            };

            // emit: us room ke sabhi logo ko message bhejta hai
            io.to("rkworld-" + room).emit(
                // argument: "group-message"
                "group-message",
                // argument: message
                message,
            // call ka end: io.to().emit(...) ke arguments yahan khatam
            );
        // if block ka end
        }
    // function ka end (yahan function band hota hai)
    });
// function ka end (yahan function band hota hai)
});

// cors middleware lagata hai taaki frontend API call kar sake
app.use(
    // cors (upar ke call / list ka hissa)
    cors({
        // allowed origins
        origin: checkCorsOrigin,
        // credentials allowed
        credentials: true,
    // object ka end
    }),
// call ka end: app.use(...) ke arguments yahan khatam
);
// json body padhne ke liye (req.body me data aata hai), limit 8mb
// Razorpay webhook: raw body chahiye isliye express.json se PEHLE lagaya.
app.post("/api/payments/webhook", express.raw({ type: "*/*", limit: "1mb" }), require("./routes/webhook"));
app.use(express.json({ limit: "8mb" }));
// cookies padhne ke liye
app.use(cookieParser());

// Rate limit: login, OTP, register par baar-baar try rokne ke liye.
const { rateLimit } = require("./middleware/rateLimit");
const { logError } = require("./services/errorLog");
// Auth ke POST routes: 15 minute me 25 koshish.
app.use("/api/auth", rateLimit({ name: "auth", windowMs: 15 * 60 * 1000, max: 25, methods: ["POST"] }));
// Admin login: 15 minute me 10 koshish.
app.use("/api/admin/login", rateLimit({ name: "admin-login", windowMs: 15 * 60 * 1000, max: 10, methods: ["POST"] }));
// Booking shuru aur OTP: 15 minute me 40.
app.use("/api/bookings", rateLimit({ name: "bookings", windowMs: 15 * 60 * 1000, max: 40, methods: ["POST"] }));
// Support aur review: ghante me 30.
app.use("/api/support", rateLimit({ name: "support", windowMs: 60 * 60 * 1000, max: 30, methods: ["POST"] }));
app.use("/api/reviews", rateLimit({ name: "reviews", windowMs: 60 * 60 * 1000, max: 30, methods: ["POST"] }));

// Error capture: koi bhi 500 jawab jaye to error log me save ho jaye (admin panel me dikhega).
app.use((req, res, next) => {
    // Asli res.json yaad rakho.
    const original = res.json.bind(res);
    // res.json ko wrap karo.
    res.json = function (body) {
        // 500 ya usse upar ka status ho to log likho.
        if (res.statusCode >= 500) {
            // logError khud fail ho to chup rehta hai.
            logError({ source: "api", status: res.statusCode, method: req.method, path: req.originalUrl, message: body && body.message, user: req.user ? req.user.email : "" });
        }
        // Asli jawab bhejo.
        return original(body);
    };
    // Aage badho.
    next();
});

// Admin panel se upload ki hui photos / videos
app.use(
    // argument: "/uploads"
    "/uploads",
    // argument: (req, res, next) => { // dusre origin...
    (req, res, next) => {
        // dusre origin (frontend) ko images dikhane ki ijazat deta hai
        res.setHeader(
            // argument: "Cross-Origin-Resource-Policy"
            "Cross-Origin-Resource-Policy",
            // argument: "cross-origin"
            "cross-origin",
        // call ka end: res.setHeader(...) ke arguments yahan khatam
        );
        // agla middleware chalao
        next();
        // uploads folder ko static files ki tarah serve karta hai
    },
    // express (upar ke call / list ka hissa)
    express.static(require("path").join(__dirname, "uploads")),
// call ka end: app.use(...) ke arguments yahan khatam
);

// health check route: server chal raha hai ya nahi
app.get("/api/health", (req, res) => {
    // json: status ka jawab bhejta hai
    res.json({
        // service = "RK World API"
        service: "RK World API",
        // status = "ok"
        status: "ok",
    // object ka end
    });
// function ka end (yahan function band hota hai)
});

// Har API route se pehle MongoDB connection ensure karo (Vercel serverless ke liye zaroori)
app.use("/api", async (req, res, next) => {
    try {
        await connectDB();
        next();
    } catch (error) {
        next(error);
    }
});

// ./routes/auth.js: login / signup ke routes
app.use("/api/auth", require("./routes/auth"));
// ./routes/ai.js: AI ke routes
app.use("/api/ai", require("./routes/ai"));
// ./routes/trips.js: trips ke routes
app.use("/api/trips", require("./routes/trips"));
// ./routes/expenses.js: kharche (expenses) ke routes
app.use("/api/expenses", require("./routes/expenses"));
// ./routes/admin.js: admin panel ke routes
// areaGuard: staff ko sirf unke role ke sections me jaane deta hai.
app.use("/api/admin", require("./middleware/adminAuth").areaGuard);
app.use("/api/admin", require("./routes/admin"));
// Admin ke naye kaam (profile, staff, coupons, tickets, charts, export, errors ...).
app.use("/api/admin", require("./routes/adminExtra"));
// ./routes/public.js: public (bina login) routes
app.use("/api/public", require("./routes/public"));
// ./routes/tools.js: travel tools ke routes
app.use("/api/tools", require("./routes/tools"));
// ./routes/payments.js: payment ke routes
app.use("/api/payments", require("./routes/payments"));
// ./routes/bookingDocuments.js: booking documents ke routes
app.use("/api/bookings", require("./routes/bookings"));
// app.use: /api/bookings ko app me lagate hain
app.use("/api/bookings", require("./routes/bookingDocuments"));
// ./routes/rag.js: RAG (PDF se sawal jawab) ke routes
app.use("/api/rag", require("./routes/rag"));
// ./routes/serp.js: search results ke routes
app.use("/api/serp", require("./routes/serp"));
// ./routes/lens.js: image lens ke routes
app.use("/api/lens", require("./routes/lens"));
// ./routes/route.js: raste (route) ke routes
app.use("/api/route", require("./routes/route"));
// ./routes/documents.js: travel documents ke routes
app.use("/api/documents", require("./routes/documents"));
app.use("/api/notifications", require("./routes/notifications"));
app.use("/api/reviews", require("./routes/reviews"));
app.use("/api/support", require("./routes/support"));
app.use("/api/safety", require("./routes/safety"));
app.use("/api/alerts", require("./routes/alerts"));
app.use("/api/packing", require("./routes/packing"));
app.use("/api/currency", require("./routes/currency"));
app.use("/api/offers", require("./routes/offers"));

// koi bhi route match na ho to ye chalta hai
app.use((req, res) => {
    // json: 404 ka message bhejta hai
    res.status(404).json({ message: "API route not found." });
// function ka end (yahan function band hota hai)
});

// Bacha hua koi bhi error (jaise galat JSON) yahan aata hai.
app.use((error, req, res, next) => {
    // Error log me likho.
    logError({ source: "api", status: error.status || 500, method: req.method, path: req.originalUrl, message: error.message, stack: error.stack });
    // Client ko saaf jawab.
    res.status(error.status || 500).json({ message: error.status && error.status < 500 ? error.message : "Server error. Please try again." });
});

// Server crash hone se pehle error save karo (server band nahi karte).
process.on("uncaughtException", (error) => {
    console.log("Uncaught error: " + error.message);
    logError({ source: "crash", message: error.message, stack: error.stack });
});
process.on("unhandledRejection", (reason) => {
    console.log("Unhandled rejection: " + (reason && reason.message ? reason.message : reason));
    logError({ source: "crash", message: String(reason && reason.message ? reason.message : reason), stack: reason && reason.stack });
});

// port .env se, nahi to 5000
const port = process.env.PORT || 5000;

// Local run me database connect karke server listen karta hai; Vercel par app export hota hai
if (!process.env.VERCEL) {
    // pehle database connect hota hai
    connectDB()
        // .then: database connect hone ke baad server start karta hai
        .then(() => {
            // server ko port par sunna shuru karta hai
            server.listen(port, () => {
                // server start hone ka message
                console.log("RK World API listening on " + port);
                // Background kaam: reminders aur price alerts.
                require("./services/jobs").startJobs();
                // Razorpay ki key start hote hi check karke terminal me batata hai
                require("./services/razorpay")
                    // chain: pichle result par .checkKeys call karte hain
                    .checkKeys()
                    // .then: promise ka jawab aane par ye kaam chalta hai
                    .then((info) => {
                        // console: terminal / browser console me likhte hain
                        console.log("Razorpay: " + info.message);
                    // function ka end (yahan function band hota hai)
                    });

                // Admin login .env se sahi padha gaya ya nahi (password dikhaya nahi jata)
                // admin email .env se
                const adminEmail = String(
                    // process (upar ke call / list ka hissa)
                    process.env.ADMIN_EMAIL || "",
                // call ka end: String(...) ke arguments yahan khatam
                );
                // admin password .env se
                const adminPassword = String(
                    // process (upar ke call / list ka hissa)
                    process.env.ADMIN_PASSWORD || "",
                // call ka end: String(...) ke arguments yahan khatam
                );

                // if: email ya password khaali ho
                if (!adminEmail || !adminPassword) {
                    // khaali hone ki warning
                    console.log(
                        // argument: "ADMIN LOGIN: ADMIN_EMAIL or ADMIN_PA...
                        "ADMIN LOGIN: ADMIN_EMAIL or ADMIN_PASSWORD is empty in backend/.env",
                    // call ka end: console.log(...) ke arguments yahan khatam
                    );
                // if block ka end
                }
                // else if: abhi sample email / password hi likha ho
                else if (
                    // adminEmail (upar ke call / list ka hissa)
                    adminEmail === "your-admin-email@example.com" ||
                    // adminPassword (upar ke call / list ka hissa)
                    adminPassword === "your-admin-password"
                // if ka end
                ) {
                    // sample badalne ki warning
                    console.log(
                        // argument: "ADMIN LOGIN: .env still has the samp...
                        "ADMIN LOGIN: .env still has the sample email/password. Please change it and restart.",
                    // call ka end: console.log(...) ke arguments yahan khatam
                    );
                // if block ka end
                }
                // else: sab theek hai
                else {
                    // ready hone ka message (password ki sirf length dikhti hai)
                    console.log(
                        // value: "ADMIN LOGIN: ready for "
                        "ADMIN LOGIN: ready for " +
                            // adminEmail (upar ke call / list ka hissa)
                            adminEmail +
                            // value: " (password length "
                            " (password length " +
                            // adminPassword (upar ke call / list ka hissa)
                            adminPassword.length +
                            // value: ")"
                            ")",
                    // call ka end: console.log(...) ke arguments yahan khatam
                    );
                // if block ka end
                }

                // if: JWT_SECRET .env me na ho
                if (!process.env.JWT_SECRET) {
                    // login fail hone ki warning
                    console.log(
                        // argument: "WARNING: JWT_SECRET is empty in back...
                        "WARNING: JWT_SECRET is empty in backend/.env, login will fail.",
                    // call ka end: console.log(...) ke arguments yahan khatam
                    );
                // if block ka end
                }
            // function ka end (yahan function band hota hai)
            });
        // function ka end (yahan function band hota hai)
        })
        // database connect na ho to ye chalta hai
        .catch((error) => {
            // galti ka message
            console.log(
                // value: "Database connection failed: "
                "Database connection failed: " + error.message,
            // call ka end: console.log(...) ke arguments yahan khatam
            );
            // server band kar deta hai
            process.exit(1);
        // function ka end (yahan function band hota hai)
        });
}

module.exports = app;
