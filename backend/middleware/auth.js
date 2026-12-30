// File: backend/middleware/auth.js
// Kaam: Login kiye hue user ko cookie ke token se pehchanta hai (protect) aur admin user ko check karta hai (adminOnly).
// Kahan call hoti hai: routes/auth.js, routes/payments.js, routes/documents.js, routes/rag.js, routes/trips.js aur routes/expenses.js me require ki jati hai.
// Kya export karti hai: { protect, adminOnly } - ye dono middleware un route files me route ke beech me lagaye jate hain.

// jsonwebtoken package se jwt aata hai, token check karne ke kaam me
const jwt = require("jsonwebtoken");

// models/User.js se User model aa raha hai, database me user dhundhne ke liye
const User = require("../models/User");

// Kahan call hota hai: protect: dusri files me call hota hai -> backend/routes/auth.js, backend/routes/bookings.js, backend/routes/documents.js, backend/routes/expenses.js aur 3 files; export hota hai aur backend/routes/auth.js, backend/routes/bookings.js, backend/routes/documents.js ... me import / require hota hai
// protect: ye middleware check karta hai ki user login hai ya nahi
// async/await: database ka jawab aane tak ruk kar kaam karta hai
async function protect(req, res, next) {
    // try: yaha error aa sakta hai isliye try me rakha
    try {
        // cookies: browser ki cookie se token nikalte hain
        const token = req.cookies.token;

        // if: agar token nahi hai to user login nahi hai
        if (!token) {
            // 401 status ke saath json message bhejte hain
            res.status(401).json({
                // message = "Please sign in first."
                message: "Please sign in first.",
            // object ka end
            });
            // function yahin rok do
            return;
        // if block ka end
        }

        // token ko secret key se verify karke andar ka data nikalte hain
        const decoded = jwt.verify(
            // argument: token
            token,
            // process (upar ke call / list ka hissa)
            process.env.JWT_SECRET,
        // call ka end: jwt.verify(...) ke arguments yahan khatam
        );

        // token ki id se database me user dhundhte hain
        const user = await User.findById(decoded.id);

        // if: agar user database me nahi mila
        if (!user) {
            // 401 status ke saath json message bhejte hain
            res.status(401).json({
                // message = "Account not found."
                message: "Account not found.",
            // object ka end
            });
            // function yahin rok do
            return;
        // if block ka end
        }

        // if: agar user ko block kiya gaya hai
        if (user.status === "blocked") {
            // 403 status ke saath json message bhejte hain
            res.status(403).json({
                // message = "This account has been blocked. Pleas...
                message:
                    // value: "This account has been blocked. Pleas...
                    "This account has been blocked. Please contact support.",
            // object ka end
            });
            // function yahin rok do
            return;
        // if block ka end
        }

        // user ko req me rakh dete hain, taaki aage ke route use kar sakein
        req.user = user;

        // next: ab agla function (route) chalega
        next();
    // catch: try me error aaye to yahan aata hai
    } catch (error) {
        // catch: token galat ya expire ho to yaha aayega
        // 401 status ke saath json message bhejte hain
        res.status(401).json({
            // message = "Session expired. Please sign in again."
            message: "Session expired. Please sign in again.",
        // object ka end
        });
    // catch block ka end
    }
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: adminOnly: sirf isi file ke andar call hota hai; export hota hai aur backend/routes/auth.js, backend/routes/bookings.js, backend/routes/documents.js ... me import / require hota hai
// adminOnly: ye middleware check karta hai ki user admin hai ya nahi
function adminOnly(req, res, next) {
    // if: user ka role admin ho aur email .env ke ADMIN_EMAIL se match ho
    if (
        // req (upar ke call / list ka hissa)
        req.user &&
        // req (upar ke call / list ka hissa)
        req.user.role === "admin" &&
        // req (upar ke call / list ka hissa)
        req.user.email === process.env.ADMIN_EMAIL
    // if ka end
    ) {
        // next: ab agla function (route) chalega
        next();
    // if block ka end
    }
    // else: warna admin access nahi milega
    else {
        // 403 status ke saath json message bhejte hain
        res.status(403).json({
            // message = "Administrator access required."
            message: "Administrator access required.",
        // object ka end
        });
    // if block ka end
    }
// function ka end (yahan function band hota hai)
}

// Ye export hoti hai, ab ise routes/auth.js, payments.js, documents.js, rag.js, trips.js aur expenses.js me require kiya jata hai
// optionalUser: login ho to req.user set karta hai, nahi ho to bhi aage badhne deta hai (error nahi deta).
// Kahan call hota hai: routes/ai.js (assistant ko user ka naam batane ke liye).
async function optionalUser(req, res, next) {
    // try: token galat ho sakta hai.
    try {
        // Cookie se token lo.
        const token = req.cookies && req.cookies.token;
        // Token hai to check karo.
        if (token) {
            // Token verify.
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            // User dhundo.
            const user = await User.findById(decoded.id);
            // Active user ho to set karo.
            if (user && user.status !== "blocked") {
                req.user = user;
            }
        }
    } catch (error) {
        // Galat token ho to guest maano.
    }
    // Aage badho.
    next();
}

module.exports = { protect, adminOnly, optionalUser };
