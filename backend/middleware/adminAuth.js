// File: backend/middleware/adminAuth.js
// Kaam: Admin ka login check karta hai (.env ke email/password se), admin ka token banata hai, cookie me rakhta hai aur har admin route par token verify karta hai.
// Kahan call hoti hai: routes/admin.js me require ki jati hai.
// Kya export karti hai: { adminAuth, checkAdminLogin, makeAdminToken, setAdminCookie } - ye sab routes/admin.js me use hote hain.

// jsonwebtoken package se jwt aata hai, admin token banane aur check karne ke kaam me
const jwt = require("jsonwebtoken");

// crypto: node ka built-in module, text ko safe tareeke se compare karne ke kaam me
const crypto = require("crypto");

// Kahan call hota hai: sameText: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// Do text barabar hain ya nahi (safe tareeke se)
function sameText(first, second) {
    // pehle text ka sha256 hash banate hain
    const a = crypto
        // chain: pichle result par .createHash call karte hain
        .createHash("sha256")
        // chain: pichle result par .update call karte hain
        .update(String(first))
        // chain: pichle result par .digest call karte hain
        .digest();
    // dusre text ka sha256 hash banate hain
    const b = crypto
        // chain: pichle result par .createHash call karte hain
        .createHash("sha256")
        // chain: pichle result par .update call karte hain
        .update(String(second))
        // chain: pichle result par .digest call karte hain
        .digest();

    // dono hash barabar hain ya nahi, ye bhejte hain
    return crypto.timingSafeEqual(a, b);
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: cleanEnv: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// .env ki value ke aage peeche ke space aur quotes hatata hai
function cleanEnv(value) {
    // value ko text banao aur spaces hatao
    let text = String(value || "").trim();

    // if: agar text ke shuru aur ant me same quote hai (" ya ')
    if (
        // text (upar ke call / list ka hissa)
        text.length >= 2 &&
        // (text[0] === '"' || text[0] === "'") &&
        (text[0] === '"' || text[0] === "'") &&
        // text (upar ke call / list ka hissa)
        text[text.length - 1] === text[0]
    // if ka end
    ) {
        // pehla aur aakhri character (quotes) hata do
        text = text.slice(1, -1);
    // if block ka end
    }

    // saaf kiya hua text wapas bhejo
    return text;
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: checkAdminLogin: dusri files me call hota hai -> backend/routes/admin.js; export hota hai aur backend/routes/admin.js me import / require hota hai
// .env ke ADMIN_EMAIL aur ADMIN_PASSWORD se match karta hai
function checkAdminLogin(email, password) {
    // .env ka admin email saaf karke chhote letters me
    const adminEmail = cleanEnv(
        // process (upar ke call / list ka hissa)
        process.env.ADMIN_EMAIL,
    // call ka end: cleanEnv(...) ke arguments yahan khatam
    ).toLowerCase();
    // .env ka admin password saaf karke
    const adminPassword = cleanEnv(process.env.ADMIN_PASSWORD);

    // if: agar .env me abhi bhi placeholder likha hai
    if (
        // adminEmail (upar ke call / list ka hissa)
        adminEmail === "your-admin-email@example.com" ||
        // adminPassword (upar ke call / list ka hissa)
        adminPassword === "your-admin-password"
    // if ka end
    ) {
        // terminal me samjhane wala message dikhate hain
        console.log(
            // argument: "ADMIN LOGIN: backend/.env me abhi bh...
            "ADMIN LOGIN: backend/.env me abhi bhi placeholder (your-admin-email@example.com) likha hai. Apna asli email aur password likho aur backend restart karo.",
        // call ka end: console.log(...) ke arguments yahan khatam
        );
        // admin set nahi hai ye batate hain
        return "not_configured";
    // if block ka end
    }

    // if: agar email ya password khaali hai
    if (!adminEmail || !adminPassword) {
        // admin set nahi hai ye batate hain
        return "not_configured";
    // if block ka end
    }

    // user ka email .env ke email se match karta hai ya nahi
    const emailOk = sameText(
        // String (upar ke call / list ka hissa)
        String(email || "")
            // chain: pichle result par .trim call karte hain
            .trim()
            // chain: pichle result par .toLowerCase call karte hain
            .toLowerCase(),
        // argument: adminEmail
        adminEmail,
    // call ka end: sameText(...) ke arguments yahan khatam
    );
    // user ka password .env ke password se match karta hai ya nahi
    const passwordOk = sameText(password || "", adminPassword);

    // if: agar email aur password dono sahi hain
    if (emailOk && passwordOk) {
        // login sahi hai
        return "ok";
    // if block ka end
    }

    // Sirf server ke terminal me dikhta hai (password kabhi print nahi hota)
    console.log(
        // value: "ADMIN LOGIN FAILED -> email match: "
        "ADMIN LOGIN FAILED -> email match: " +
            // emailOk (upar ke call / list ka hissa)
            emailOk +
            // value: ", password match: "
            ", password match: " +
            // passwordOk (upar ke call / list ka hissa)
            passwordOk,
    // call ka end: console.log(...) ke arguments yahan khatam
    );
    // password ki lambai ka message terminal me
    console.log(
        // value: " .env me password "
        "   .env me password " +
            // adminPassword (upar ke call / list ka hissa)
            adminPassword.length +
            // value: " characters ka hai, tumne "
            " characters ka hai, tumne " +
            // String (upar ke call / list ka hissa)
            String(password || "").length +
            // value: " characters dale."
            " characters dale.",
    // call ka end: console.log(...) ke arguments yahan khatam
    );
    // # wale password ki salah terminal me
    console.log(
        // argument: ' Agar .env wale password me # hai to...
        '   Agar .env wale password me # hai to use "double quotes" me likho, jaise ADMIN_PASSWORD="ab#123"',
    // call ka end: console.log(...) ke arguments yahan khatam
    );

    // login galat hai
    return "wrong";
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: makeAdminToken: dusri files me call hota hai -> backend/routes/admin.js; export hota hai aur backend/routes/admin.js me import / require hota hai
// makeAdminToken: admin ke liye 365 din ka token banata hai
function makeAdminToken(email, extra) {
    // token ke andar admin true aur email rakhte hain
    return jwt.sign(
        // argument: { admin: true, email: email }
        Object.assign({ admin: true, email: email, role: "owner" }, extra || {}),
        // process (upar ke call / list ka hissa)
        process.env.JWT_SECRET,
        // argument: { expiresIn: "365d" }
        { expiresIn: "365d" },
    // call ka end: jwt.sign(...) ke arguments yahan khatam
    );
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: setAdminCookie: dusri files me call hota hai -> backend/routes/admin.js; export hota hai aur backend/routes/admin.js me import / require hota hai
// setAdminCookie: token ko cookies me rakhta hai
function setAdminCookie(res, token) {
    const isProd = process.env.NODE_ENV === "production" || Boolean(process.env.VERCEL);
    // cookies: admin_token naam ki cookie set karte hain
    res.cookie("admin_token", token, {
        // httpOnly: javascript is cookie ko padh nahi sakti
        httpOnly: true,
        // secure: production me sirf https par chalegi
        secure: isProd,
        // sameSite: cross-origin admin panel ke liye production me none
        sameSite: isProd ? "none" : "lax",
        // maxAge: cookie 365 din tak rahegi (milliseconds me)
        maxAge: 365 * 24 * 60 * 60 * 1000,
    // object ka end
    });
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: adminAuth: dusri files me call hota hai -> backend/routes/admin.js; export hota hai aur backend/routes/admin.js me import / require hota hai
// Har admin route par ye check chalta hai
function adminAuth(req, res, next) {
    // try: yaha error aa sakta hai isliye try me rakha
    try {
        // cookies: browser ki cookie se admin token nikalte hain
        const token = req.cookies.admin_token;

        // if: agar token nahi hai
        if (!token) {
            // 401 status ke saath json message bhejte hain
            res.status(401).json({
                // message = "Please sign in as administrator."
                message: "Please sign in as administrator.",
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

        // if: agar token admin ka nahi hai
        if (!decoded.admin) {
            // 403 status ke saath json message bhejte hain
            res.status(403).json({
                // message = "Administrator access required."
                message: "Administrator access required.",
            // object ka end
            });
            // function yahin rok do
            return;
        // if block ka end
        }

        // admin ka email req me rakh dete hain
        req.admin = { email: decoded.email, role: decoded.role || "owner", name: decoded.name || "", staffId: decoded.staffId || "" };

        // next: ab agla function (route) chalega
        next();
    // catch: try me error aaye to yahan aata hai
    } catch (error) {
        // catch: token galat ya expire ho to yaha aayega
        // 401 status ke saath json message bhejte hain
        res.status(401).json({
            // message = "Admin session expired. Please sign i...
            message:
                // value: "Admin session expired. Please sign i...
                "Admin session expired. Please sign in again.",
        // object ka end
        });
    // catch block ka end
    }
// function ka end (yahan function band hota hai)
}

// Ye export hoti hai, ab ise routes/admin.js me require kiya jata hai
// Role ke hisaab se kaunse admin sections khul sakte hain (owner = sab).
const ROLE_AREAS = {
    support: ["overview", "users", "bookings", "messages", "tickets", "reviews"],
    content: ["media", "places", "rates", "seo"],
    finance: ["overview", "bookings", "revenue", "coupons", "export"],
};
// Ye hamesha sabke liye khule hain.
const ALWAYS = ["session", "profile", "logout", "login", "counts"];

// staffLogin: staff ka email/password check karta hai (owner ka login .env se hota hai).
// Kahan call hota hai: routes/admin.js ke login route me.
async function staffLogin(email, password) {
    // Staff model aur bcrypt yahin laate hain (circular import se bachne ke liye).
    const Staff = require("../models/Staff");
    const bcrypt = require("bcryptjs");
    // Email se staff dhundo.
    const staff = await Staff.findOne({ email: String(email || "").trim().toLowerCase(), active: true });
    // Nahi mila.
    if (!staff) {
        return null;
    }
    // Password match nahi.
    if (!(await bcrypt.compare(String(password || ""), staff.password))) {
        return null;
    }
    // updateOne: aakhri login.
    await Staff.updateOne({ _id: staff._id }, { $set: { lastLogin: new Date() } });
    // Staff wapas do.
    return staff;
}

// areaGuard: staff ko sirf unke role wale sections me jaane deta hai. server.js me /api/admin par lagta hai.
async function areaGuard(req, res, next) {
    // try: token galat ho sakta hai (tab adminAuth 401 dega).
    try {
        // Token nahi hai to adminAuth sambhal lega.
        const token = req.cookies && req.cookies.admin_token;
        if (!token) {
            next();
            return;
        }
        // Token decode.
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        // Owner ko sab ki ijazat.
        if (!decoded.role || decoded.role === "owner") {
            next();
            return;
        }
        // Path ka pehla hissa (jaise /users/123 -> users).
        const segment = String(req.path || "/").split("/")[1] || "";
        // Hamesha khule ya role ke area me ho.
        const allowed = ALWAYS.includes(segment) || (ROLE_AREAS[decoded.role] || []).includes(segment);
        // Ijazat nahi.
        if (!allowed) {
            res.status(403).json({ message: "Aapke role (" + decoded.role + ") ko ye section kholne ki ijazat nahi hai." });
            return;
        }
        // Staff abhi bhi active hai ya nahi (band kiya ho to turant roko).
        const Staff = require("../models/Staff");
        const staff = await Staff.findById(decoded.staffId).select("active");
        // Band ya delete.
        if (!staff || !staff.active) {
            res.status(401).json({ message: "Aapka staff account band kar diya gaya hai." });
            return;
        }
        // Sab theek.
        next();
    } catch (error) {
        // Token expire/galat to adminAuth se 401 milega.
        next();
    }
}

module.exports = {
    areaGuard,
    staffLogin,
    // adminAuth = adminAuth
    adminAuth,
    // checkAdminLogin = checkAdminLogin
    checkAdminLogin,
    // makeAdminToken = makeAdminToken
    makeAdminToken,
    // setAdminCookie = setAdminCookie
    setAdminCookie,
// object ka end
};
