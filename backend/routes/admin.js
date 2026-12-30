// ============================================================
// File: backend/routes/admin.js
//
// Kaam: Admin panel ki saari API yahan hain: admin login / logout / session,
//       photos-videos (media) settings aur file upload (multer), overview ke counts,
//       users, bookings, contact messages, SEO pages (meta title + meta description),
//       places, rates (cab / bus / train per km) aur activity log.
//       Login ke alawa har route me adminAuth lagta hai (sirf logged-in admin ke liye).
//
// Kahan call hoti hai: backend/server.js me
//       app.use("/api/admin", require("./routes/admin"));
//
// Export: module.exports = router (Express Router).
//       Ye export hota hai, aur server.js me require karke "/api/admin" par lagaya jata hai.
// ============================================================

// express: server framework, Router banane ke liye. (npm package)
const express = require("express");

// ../models/User.js se aa raha hai: User ka MongoDB model, users collection ke liye.
const User = require("../models/User");

// ../models/Trip.js se aa raha hai: Trip ka MongoDB model, trips collection ke liye.
const Trip = require("../models/Trip");

// ../models/Booking.js se aa raha hai: Booking ka MongoDB model, bookings collection ke liye.
const Booking = require("../models/Booking");

// ../models/SeoPage.js se aa raha hai: SeoPage ka MongoDB model, har page ka meta title / meta description rakhne ke liye.
const SeoPage = require("../models/SeoPage");

// ../models/ContactMessage.js se aa raha hai: ContactMessage ka MongoDB model, contact form ke messages ke liye.
const ContactMessage = require("../models/ContactMessage");

// ../models/ActivityLog.js se aa raha hai: ActivityLog ka MongoDB model, admin ke kaam ka record rakhne ke liye.
const ActivityLog = require("../models/ActivityLog");

// ../models/Place.js se aa raha hai: Place ka MongoDB model, website par dikhne wali jagah ke liye.
const Place = require("../models/Place");

// ../models/Setting.js se aa raha hai: Setting ka MongoDB model, key-value settings (jaise rates) ke liye.
const Setting = require("../models/Setting");

// multer: photo / video file upload karne ke liye. (npm package)
const multer = require("multer");

// path: file ke path aur extension nikalne ke liye. (Node ka built-in module)
const path = require("path");

// fs: folder banane ke liye. (Node ka built-in module)
const fs = require("fs");

// ../services/media.js se aa raha hai: getMedia (media settings padhna) aur saveMedia (media settings save karna).
const { getMedia, saveMedia } = require("../services/media");

// ../services/rates.js se aa raha hai: getRates (database ke rates) aur defaultRates (shuruaati rates).
const { getRates, defaultRates } = require("../services/rates");

// ../data/defaultSeoPages.js se aa raha hai: SEO pages ki default list (path, label, meta title, meta description).
const defaultSeoPages = require("../data/defaultSeoPages");

// ../middleware/adminAuth.js se aa raha hai: adminAuth (admin login check), checkAdminLogin (email/password check), makeAdminToken (token banana), setAdminCookie (cookie set karna).
const {
    // adminAuth ko object se nikal kar variable banate hain
    adminAuth,
    // checkAdminLogin ko object se nikal kar variable banate hain
    checkAdminLogin,
    // makeAdminToken ko object se nikal kar variable banate hain
    makeAdminToken,
    // setAdminCookie ko object se nikal kar variable banate hain
    setAdminCookie,
    // staffLogin: staff members ka login.
    staffLogin,
// object ka end
} = require("../middleware/adminAuth");

// Naya Express router banaya, saare routes isi par lagenge.
const router = express.Router();

/* ---------------- PHOTOS / VIDEOS (Images & Videos section) ---------------- */

// Upload ki hui files jis folder me save hongi (Vercel par /tmp writable hai).
const uploadFolder = process.env.VERCEL ? "/tmp/rk-uploads" : path.join(__dirname, "..", "uploads");

// Sirf ye extension wali files upload ho sakti hain.
const allowedFiles = [
    // list ka item: ".jpg"
    ".jpg",
    // list ka item: ".jpeg"
    ".jpeg",
    // list ka item: ".png"
    ".png",
    // list ka item: ".webp"
    ".webp",
    // list ka item: ".gif"
    ".gif",
    // list ka item: ".avif"
    ".avif",
    // list ka item: ".mp4"
    ".mp4",
    // list ka item: ".webm"
    ".webm",
// list (array) ka end
];

// multer: file ko disk par kahan aur kis naam se save karna hai ye tay karta hai.
const storage = multer.diskStorage({
    // Folder tay karne wala function.
    destination: function (req, file, done) {
        // Upload folder nahi hai to bana do (recursive: andar tak).
        fs.mkdirSync(uploadFolder, { recursive: true });

        // Multer ko folder bata diya (pehla null matlab koi error nahi).
        done(null, uploadFolder);
    // function ka end (yahan function band hota hai)
    },

    // File ka naam tay karne wala function.
    filename: function (req, file, done) {
        // File ka extension chhote letters me nikala.
        const extension = path
            // chain: pichle result par .extname call karte hain
            .extname(file.originalname)
            // chain: pichle result par .toLowerCase call karte hain
            .toLowerCase();

        // Naya naam: rk- + time + random number + extension.
        done(
            // argument: null
            null,
            // value: "rk-"
            "rk-" +
                // Date (upar ke call / list ka hissa)
                Date.now() +
                // value: "-"
                "-" +
                // Math (upar ke call / list ka hissa)
                Math.round(Math.random() * 100000) +
                // extension (upar ke call / list ka hissa)
                extension,
        // call ka end: done(...) ke arguments yahan khatam
        );
    // function ka end (yahan function band hota hai)
    },
// object ka end
});

// multer: upload ki settings (storage, size limit, file filter).
const upload = multer({
    // Upar bana storage.
    storage: storage,

    // File ka size 80 MB se zyada nahi.
    limits: { fileSize: 80 * 1024 * 1024 },

    // Sirf allowed extension wali file lene wala filter.
    fileFilter: function (req, file, done) {
        // File ka extension chhote letters me nikala.
        const extension = path
            // chain: pichle result par .extname call karte hain
            .extname(file.originalname)
            // chain: pichle result par .toLowerCase call karte hain
            .toLowerCase();

        // Extension allowed list me ho to true (file lo), nahi to false (file chhodo).
        done(null, allowedFiles.includes(extension));
    // function ka end (yahan function band hota hai)
    },
// object ka end
});

// GET /api/admin/media : website ki photos / videos ki settings deta hai.
router.get("/media", adminAuth, async (req, res) => {
    // try: yaha error aa sakta hai (database) isliye try me rakha.
    try {
        // async/await: media settings database se li.
        const media = await getMedia();

        // json: media browser ko bheja.
        res.json({ media: media });
    // catch: try me error aaye to yahan aata hai
    } catch (error) {
        // catch: error aaya to yaha pakda jayega.
        // 500 status ke saath json me error message bheja.
        res.status(500).json({
            // message = "Could not load media settings."
            message: "Could not load media settings.",
        // object ka end
        });
    // catch block ka end
    }
// function ka end (yahan function band hota hai)
});

// PUT /api/admin/media : photos / videos ki settings save karta hai.
router.put("/media", adminAuth, async (req, res) => {
    // try: yaha error aa sakta hai (database) isliye try me rakha.
    try {
        // req.body: naya media data (browser se aaya) save kiya.
        const media = await saveMedia(req.body);

        // json: saved message aur media browser ko bheja.
        res.json({
            // message = "Saved. Website par ab nayi photos / ...
            message:
                // value: "Saved. Website par ab nayi photos / ...
                "Saved. Website par ab nayi photos / videos dikhengi.",
            // media = media
            media: media,
        // object ka end
        });
    // catch: try me error aaye to yahan aata hai
    } catch (error) {
        // catch: error aaya to yaha pakda jayega.
        // 500 status ke saath json me error message bheja.
        res.status(500).json({
            // message = "Could not save media settings."
            message: "Could not save media settings.",
        // object ka end
        });
    // catch block ka end
    }
// function ka end (yahan function band hota hai)
});

// File upload (photo ya video). Jawab me /uploads/naam milta hai.
// POST /api/admin/media/upload : multer se ek file ("file" naam se) upload hoti hai.
router.post(
    // argument: "/media/upload"
    "/media/upload",
    // argument: adminAuth
    adminAuth,
    // upload (upar ke call / list ka hissa)
    upload.single("file"),
    // argument: (req, res) => { // try: yaha error aa...
    (req, res) => {
        // try: yaha error aa sakta hai isliye try me rakha.
        try {
            // Agar file nahi aayi ya format allowed nahi tha to.
            if (!req.file) {
                // 400 status ke saath json me message bhejo.
                res.status(400).json({
                    // message = "File nahi mili ya format allowed nah...
                    message:
                        // value: "File nahi mili ya format allowed nah...
                        "File nahi mili ya format allowed nahi hai (jpg, png, webp, gif, avif, mp4, webm).",
                // object ka end
                });

                // Yahin function band.
                return;
            // if block ka end
            }

            // json: file ka url browser ko bheja.
            res.json({
                // message = "Uploaded."
                message: "Uploaded.",
                // url = "/uploads/" + req.file.filename
                url: "/uploads/" + req.file.filename,
            // object ka end
            });
        // catch: try me error aaye to yahan aata hai
        } catch (error) {
            // catch: error aaya to yaha pakda jayega.
            // 500 status ke saath json me error message bheja.
            res.status(500).json({ message: "Upload failed." });
        // catch block ka end
        }
    // function ka end (yahan function band hota hai)
    },
// call ka end: router.post(...) ke arguments yahan khatam
);

/* ---------------- ADMIN LOGIN (email aur password .env se) ---------------- */

// POST /api/admin/login : admin ka email aur password check karke cookie set karta hai.
router.post("/login", async (req, res) => {
    // try: yaha error aa sakta hai isliye try me rakha.
    try {
        // req.body: email aur password check kiya (result: sahi, "wrong" ya "not_configured").
        const result = checkAdminLogin(
            // req (upar ke call / list ka hissa)
            req.body.email,
            // req (upar ke call / list ka hissa)
            req.body.password,
        // call ka end: checkAdminLogin(...) ke arguments yahan khatam
        );

        // Owner ka login nahi hua to staff account se try karo.
        if (result !== "ok") {
            // staffLogin: Staff collection se check.
            const staff = await staffLogin(req.body.email, req.body.password);
            // Staff mil gaya.
            if (staff) {
                // Token me role aur naam bhi rakho.
                setAdminCookie(res, makeAdminToken(staff.email, { role: staff.role, name: staff.name, staffId: String(staff._id) }));
                // Jawab.
                res.json({ message: "Welcome, " + staff.name + ".", admin: { email: staff.email, role: staff.role, name: staff.name } });
                // Yahin band.
                return;
            }
        }

        // Agar .env me admin email / password set nahi hai to.
        if (result === "not_configured") {
            // 500 status ke saath json me message bhejo.
            res.status(500).json({
                // message = "Admin email/password abhi backend/.e...
                message:
                    // value: "Admin email/password abhi backend/.e...
                    "Admin email/password abhi backend/.env me set nahi hai (ya placeholder hai). backend/.env me ADMIN_EMAIL aur ADMIN_PASSWORD apna likho aur backend restart karo.",
            // object ka end
            });

            // Yahin function band.
            return;
        // if block ka end
        }

        // Agar email / password galat hai to.
        if (result === "wrong") {
            // 401 status ke saath json me message bhejo.
            res.status(401).json({
                // message = "Invalid admin email or password."
                message: "Invalid admin email or password.",
            // object ka end
            });

            // Yahin function band.
            return;
        // if block ka end
        }

        // req.body se email liya, space hataye aur chhote letters me kiya.
        const email = String(req.body.email)
            // chain: pichle result par .trim call karte hain
            .trim()
            // chain: pichle result par .toLowerCase call karte hain
            .toLowerCase();

        // cookies: admin ka token banakar cookie me set kiya.
        setAdminCookie(res, makeAdminToken(email));

        // json: welcome message aur admin ka email bheja.
        res.json({
            // message = "Welcome, admin."
            message: "Welcome, admin.",
            // admin: andar ka object shuru
            admin: { email: email, role: "owner", name: "Owner" },
        // object ka end
        });
    // catch: try me error aaye to yahan aata hai
    } catch (error) {
        // catch: error aaya to yaha pakda jayega.
        // 500 status ke saath json me error message bheja.
        res.status(500).json({
            // message = "Admin login failed."
            message: "Admin login failed.",
        // object ka end
        });
    // catch block ka end
    }
// function ka end (yahan function band hota hai)
});

// POST /api/admin/logout : admin ki cookie hatakar logout karta hai.
router.post("/logout", (req, res) => {
    const isProd = process.env.NODE_ENV === "production" || Boolean(process.env.VERCEL);
    // cookies: "admin_token" cookie hata di (options wahi jo set karte time the).
    res.clearCookie("admin_token", {
        // JavaScript se cookie padhi na ja sake.
        httpOnly: true,

        // Cross-origin admin panel ke liye production me none.
        sameSite: isProd ? "none" : "lax",

        // Production me sirf https par.
        secure: isProd,
    // object ka end
    });

    // json: signed out message bheja.
    res.json({ message: "Signed out." });
// function ka end (yahan function band hota hai)
});

// Neeche ke har route me adminAuth lag hai (sirf logged-in admin ke liye)

// GET /api/admin/session : abhi login admin ki jankari deta hai.
router.get("/session", adminAuth, (req, res) => {
    // json: adminAuth ne req.admin me jo admin rakha tha wo bheja.
    res.json({ admin: req.admin });
// function ka end (yahan function band hota hai)
});

// Kahan call hota hai: writeLog: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// Admin ne jo kaam kiya uska record
async function writeLog(req, action, detail) {
    // try: log save karte time error aa sakta hai isliye try me rakha.
    try {
        // Model.create: ActivityLog me naya record banaya.
        await ActivityLog.create({
            // Kis admin ne kaam kiya.
            adminEmail: req.admin.email,

            // Kya kaam kiya.
            action: action,

            // Kaam ki detail.
            detail: detail,
        // object ka end
        });
    // catch: try me error aaye to yahan aata hai
    } catch (error) {
        // catch: log fail hua to sirf console me likha, asli kaam na ruke.
        // Console me error likha.
        console.log("Activity log failed: " + error.message);
    // catch block ka end
    }
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: readPaging: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// Page number aur limit ko safe number banata hai
function readPaging(query) {
    // Query se page number liya.
    let page = Number(query.page);

    // Query se limit liya.
    let limit = Number(query.limit);

    // Agar page nahi hai ya 1 se chhota hai to.
    if (!page || page < 1) {
        // Page 1 maan liya.
        page = 1;
    // if block ka end
    }

    // Agar limit nahi hai, 1 se chhoti hai ya 50 se badi hai to.
    if (!limit || limit < 1 || limit > 50) {
        // Limit 10 maan li.
        limit = 10;
    // if block ka end
    }

    // Page aur limit wapas.
    return { page: page, limit: limit };
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: safeRegex: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// Search text ko regex me safe banata hai
function safeRegex(text) {
    // Special letters ke aage \ lagakar regex banaya (case insensitive).
    return new RegExp(
        // String (upar ke call / list ka hissa)
        String(text).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
        // argument: "i"
        "i",
    // new object banane ke arguments ka end
    );
// function ka end (yahan function band hota hai)
}

/* ---------------- OVERVIEW ---------------- */

// GET /api/admin/overview : dashboard ke total counts aur recent users / bookings.
router.get("/overview", adminAuth, async (req, res) => {
    // try: yaha error aa sakta hai (database) isliye try me rakha.
    try {
        // countDocuments: kul users ki ginti.
        const users = await User.countDocuments();

        // countDocuments: blocked users ki ginti.
        const blockedUsers = await User.countDocuments({
            // status = "blocked"
            status: "blocked",
        // object ka end
        });

        // countDocuments: jinki subscription active hai (members) unki ginti.
        const members = await User.countDocuments({
            // subscription.status = "active"
            "subscription.status": "active",
        // object ka end
        });

        // countDocuments: kul trips ki ginti.
        const trips = await Trip.countDocuments();

        // countDocuments: kul bookings ki ginti.
        const bookings = await Booking.countDocuments();

        // countDocuments: naye (new) messages ki ginti.
        const newMessages = await ContactMessage.countDocuments(
            // argument: { status: "new" }
            { status: "new" },
        // call ka end: ContactMessage.countDocuments(...) ke arguments yahan khatam
        );

        // countDocuments: kul SEO pages ki ginti.
        const seoPages = await SeoPage.countDocuments();

        // Har booking status ki alag ginti.
        const bookingStatus = {
            // countDocuments: requested bookings.
            requested: await Booking.countDocuments({
                // status = "requested"
                status: "requested",
            // object ka end
            }),

            // countDocuments: pending_provider bookings.
            pending_provider: await Booking.countDocuments({
                // status = "pending_provider"
                status: "pending_provider",
            // object ka end
            }),

            // countDocuments: confirmed bookings.
            confirmed: await Booking.countDocuments({
                // status = "confirmed"
                status: "confirmed",
            // object ka end
            }),

            // countDocuments: cancelled bookings.
            cancelled: await Booking.countDocuments({
                // status = "cancelled"
                status: "cancelled",
            // object ka end
            }),

            // countDocuments: failed bookings.
            failed: await Booking.countDocuments({
                // status = "failed"
                status: "failed",
            // object ka end
            }),
        // object ka end
        };

        // Sabse naye 5 users (password ke bina, sirf zaroori fields).
        const recentUsers = await User.find()
            // chain: pichle result par .select call karte hain
            .select("name email createdAt status")
            // .sort: list ke items par kaam karta hai
            .sort({ createdAt: -1 })
            // chain: pichle result par .limit call karte hain
            .limit(5);

        // populate: sabse nayi 5 bookings, har booking ke user ka naam aur email saath me.
        const recentBookings = await Booking.find()
            // chain: pichle result par .populate call karte hain
            .populate("user", "name email")
            // .sort: list ke items par kaam karta hai
            .sort({ createdAt: -1 })
            // chain: pichle result par .limit call karte hain
            .limit(5);

        // json: saari ginti aur recent data browser ko bheja.
        res.json({
            // users = users
            users,
            // blockedUsers = blockedUsers
            blockedUsers,
            // members = members
            members,
            // trips = trips
            trips,
            // bookings = bookings
            bookings,
            // newMessages = newMessages
            newMessages,
            // seoPages = seoPages
            seoPages,
            // bookingStatus = bookingStatus
            bookingStatus,
            // recentUsers = recentUsers
            recentUsers,
            // recentBookings = recentBookings
            recentBookings,
        // object ka end
        });
    // catch: try me error aaye to yahan aata hai
    } catch (error) {
        // catch: error aaya to yaha pakda jayega.
        // 500 status ke saath json me error message bheja.
        res.status(500).json({
            // message = "Admin metrics unavailable."
            message: "Admin metrics unavailable.",
        // object ka end
        });
    // catch block ka end
    }
// function ka end (yahan function band hota hai)
});

/* ---------------- USERS ---------------- */

// GET /api/admin/users?search=&status=&page=&limit= : users ki list (pagination ke saath).
router.get("/users", adminAuth, async (req, res) => {
    // try: yaha error aa sakta hai (database) isliye try me rakha.
    try {
        // Page aur limit safe number me liye.
        const paging = readPaging(req.query);

        // Database filter, shuru me khaali (sab users).
        const filter = {};

        // Agar search text aaya hai to.
        if (req.query.search) {
            // Search text se safe regex banaya.
            const regex = safeRegex(req.query.search);

            // Naam, email ya phone me se kisi me bhi mile.
            filter.$or = [
                // list ka item: { name: regex }
                { name: regex },
                // list ka item: { email: regex }
                { email: regex },
                // list ka item: { phone: regex }
                { phone: regex },
            // list (array) ka end
            ];
        // if block ka end
        }

        // Agar status active ya blocked aaya hai to.
        if (
            // req (upar ke call / list ka hissa)
            req.query.status === "active" ||
            // req (upar ke call / list ka hissa)
            req.query.status === "blocked"
        // if ka end
        ) {
            // Filter me status jodi.
            filter.status = req.query.status;
        // if block ka end
        }

        // countDocuments: filter se mile kul users ki ginti.
        const total = await User.countDocuments(filter);

        // Users ki list: password ke bina, naye pehle, page ke hisaab se.
        const users = await User.find(filter)
            // chain: pichle result par .select call karte hain
            .select("-password")
            // .sort: list ke items par kaam karta hai
            .sort({ createdAt: -1 })
            // chain: pichle result par .skip call karte hain
            .skip((paging.page - 1) * paging.limit)
            // chain: pichle result par .limit call karte hain
            .limit(paging.limit);

        // json: users, total, page aur kul pages bheje.
        res.json({
            // users = users
            users: users,
            // total = total
            total: total,
            // page = paging.page
            page: paging.page,
            // Math.ceil: total ko limit se bhaag karke upar ka number (kul pages).
            pages: Math.ceil(total / paging.limit),
        // object ka end
        });
    // catch: try me error aaye to yahan aata hai
    } catch (error) {
        // catch: error aaya to yaha pakda jayega.
        // 500 status ke saath json me error message bheja.
        res.status(500).json({
            // message = "Could not load users."
            message: "Could not load users.",
        // object ka end
        });
    // catch block ka end
    }
// function ka end (yahan function band hota hai)
});

// PATCH /api/admin/users/:id : user ko block / active karta hai.
router.patch("/users/:id", adminAuth, async (req, res) => {
    // try: yaha error aa sakta hai (database) isliye try me rakha.
    try {
        // Jo badlav karne hain unka object, shuru me khaali.
        const changes = {};

        // req.body: status active ya blocked ho to hi badlav me jodo.
        if (
            // req (upar ke call / list ka hissa)
            req.body.status === "active" ||
            // req (upar ke call / list ka hissa)
            req.body.status === "blocked"
        // if ka end
        ) {
            // Badlav me status jodi.
            changes.status = req.body.status;
        // if block ka end
        }

        // params: URL ki id se user dhoondha.
        const target = await User.findById(req.params.id);

        // Agar user nahi mila to.
        if (!target) {
            // 404 status ke saath json me message bhejo.
            res.status(404).json({
                // message = "User not found."
                message: "User not found.",
            // object ka end
            });

            // Yahin function band.
            return;
        // if block ka end
        }

        // Agar ye main admin ka account hai to.
        if (target.email === process.env.ADMIN_EMAIL) {
            // 400 status ke saath json me message bhejo.
            res.status(400).json({
                // message = "The main admin account cannot be cha...
                message:
                    // value: "The main admin account cannot be cha...
                    "The main admin account cannot be changed here.",
            // object ka end
            });

            // Yahin function band.
            return;
        // if block ka end
        }

        // findOneAndUpdate: params ki id wale user me badlav kiye, naya user wapas liya (password ke bina).
        const user = await User.findOneAndUpdate(
            // argument: { _id: req.params.id }
            { _id: req.params.id },
            // argument: { $set: changes }
            { $set: changes },
            // argument: { new: true }
            { new: true },
        // call ka end: User.findOneAndUpdate(...) ke arguments yahan khatam
        ).select("-password");

        // Admin ke kaam ka record likha.
        await writeLog(
            // argument: req
            req,
            // value: "User "
            "User " + changes.status,
            // user (upar ke call / list ka hissa)
            user.email,
        // call ka end: writeLog(...) ke arguments yahan khatam
        );

        // json: updated user browser ko bheja.
        res.json({ message: "User updated.", user: user });
    // catch: try me error aaye to yahan aata hai
    } catch (error) {
        // catch: error aaya to yaha pakda jayega.
        // 500 status ke saath json me error message bheja.
        res.status(500).json({
            // message = "Could not update user."
            message: "Could not update user.",
        // object ka end
        });
    // catch block ka end
    }
// function ka end (yahan function band hota hai)
});

// DELETE /api/admin/users/:id : user ko delete karta hai.
router.delete("/users/:id", adminAuth, async (req, res) => {
    // try: yaha error aa sakta hai (database) isliye try me rakha.
    try {
        // params: URL ki id se user dhoondha.
        const target = await User.findById(req.params.id);

        // Agar user nahi mila to.
        if (!target) {
            // 404 status ke saath json me message bhejo.
            res.status(404).json({
                // message = "User not found."
                message: "User not found.",
            // object ka end
            });

            // Yahin function band.
            return;
        // if block ka end
        }

        // Agar ye main admin ka account hai to.
        if (target.email === process.env.ADMIN_EMAIL) {
            // 400 status ke saath json me message bhejo.
            res.status(400).json({
                // message = "The main admin account cannot be del...
                message:
                    // value: "The main admin account cannot be del...
                    "The main admin account cannot be deleted.",
            // object ka end
            });

            // Yahin function band.
            return;
        // if block ka end
        }

        // params: URL ki id wala user delete kiya.
        await User.deleteOne({ _id: req.params.id });

        // Admin ke kaam ka record likha.
        await writeLog(req, "User deleted", target.email);

        // json: deleted message bheja.
        res.json({ message: "User deleted." });
    // catch: try me error aaye to yahan aata hai
    } catch (error) {
        // catch: error aaya to yaha pakda jayega.
        // 500 status ke saath json me error message bheja.
        res.status(500).json({
            // message = "Could not delete user."
            message: "Could not delete user.",
        // object ka end
        });
    // catch block ka end
    }
// function ka end (yahan function band hota hai)
});

/* ---------------- BOOKINGS ---------------- */

// GET /api/admin/bookings?status=&kind=&search=&page=&limit= : bookings ki list (pagination ke saath).
router.get("/bookings", adminAuth, async (req, res) => {
    // try: yaha error aa sakta hai (database) isliye try me rakha.
    try {
        // Page aur limit safe number me liye.
        const paging = readPaging(req.query);

        // Database filter, shuru me khaali (sab bookings).
        const filter = {};

        // Agar status aaya hai to.
        if (req.query.status) {
            // Filter me status jodi.
            filter.status = req.query.status;
        // if block ka end
        }

        // Agar kind (booking ka type) aaya hai to.
        if (req.query.kind) {
            // Filter me kind jodi.
            filter.kind = req.query.kind;
        // if block ka end
        }

        // Agar search text aaya hai to.
        if (req.query.search) {
            // Search text se safe regex banaya.
            const regex = safeRegex(req.query.search);

            // Naam, email ya destination me se kisi me bhi mile.
            filter.$or = [
                // list ka item: { name: regex }
                { name: regex },
                // list ka item: { email: regex }
                { email: regex },
                // list ka item: { destination: regex }
                { destination: regex },
            // list (array) ka end
            ];
        // if block ka end
        }

        // countDocuments: filter se mili kul bookings ki ginti.
        const total = await Booking.countDocuments(filter);

        // populate: bookings ki list, har booking ke user ka naam aur email saath me, naye pehle, page ke hisaab se.
        const bookings = await Booking.find(filter)
            // chain: pichle result par .populate call karte hain
            .populate("user", "name email")
            // .sort: list ke items par kaam karta hai
            .sort({ createdAt: -1 })
            // chain: pichle result par .skip call karte hain
            .skip((paging.page - 1) * paging.limit)
            // chain: pichle result par .limit call karte hain
            .limit(paging.limit);

        // json: bookings, total, page aur kul pages bheje.
        res.json({
            // bookings = bookings
            bookings: bookings,
            // total = total
            total: total,
            // page = paging.page
            page: paging.page,
            // Math.ceil: total ko limit se bhaag karke upar ka number (kul pages).
            pages: Math.ceil(total / paging.limit),
        // object ka end
        });
    // catch: try me error aaye to yahan aata hai
    } catch (error) {
        // catch: error aaya to yaha pakda jayega.
        // 500 status ke saath json me error message bheja.
        res.status(500).json({
            // message = "Could not load bookings."
            message: "Could not load bookings.",
        // object ka end
        });
    // catch block ka end
    }
// function ka end (yahan function band hota hai)
});

// PATCH /api/admin/bookings/:id : ek booking ka status badalta hai.
router.patch("/bookings/:id", adminAuth, async (req, res) => {
    // try: yaha error aa sakta hai (database) isliye try me rakha.
    try {
        // Allowed status ki list (enum jaisa kaam karti hai).
        const allowed = [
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
        ];

        // req.body: status allowed list me nahi hai to.
        if (!allowed.includes(req.body.status)) {
            // 400 status ke saath json me message bhejo.
            res.status(400).json({
                // message = "Invalid status."
                message: "Invalid status.",
            // object ka end
            });

            // Yahin function band.
            return;
        // if block ka end
        }

        // findOneAndUpdate: params ki id wali booking ka status badla, nayi booking wapas li.
        const booking = await Booking.findOneAndUpdate(
            // argument: { _id: req.params.id }
            { _id: req.params.id },
            // argument: { $set: { status: req.body.status } }
            { $set: { status: req.body.status } },
            // argument: { new: true }
            { new: true },
        // call ka end: Booking.findOneAndUpdate(...) ke arguments yahan khatam
        );

        // Agar booking nahi mili to.
        if (!booking) {
            // 404 status ke saath json me message bhejo.
            res.status(404).json({
                // message = "Booking not found."
                message: "Booking not found.",
            // object ka end
            });

            // Yahin function band.
            return;
        // if block ka end
        }

        // Admin ke kaam ka record likha.
        await writeLog(
            // argument: req
            req,
            // value: "Booking "
            "Booking " + req.body.status,
            // String (upar ke call / list ka hissa)
            String(booking._id),
        // call ka end: writeLog(...) ke arguments yahan khatam
        );

        // json: updated booking browser ko bheja.
        res.json({
            // message = "Booking updated."
            message: "Booking updated.",
            // booking = booking
            booking: booking,
        // object ka end
        });
    // catch: try me error aaye to yahan aata hai
    } catch (error) {
        // catch: error aaya to yaha pakda jayega.
        // 500 status ke saath json me error message bheja.
        res.status(500).json({
            // message = "Could not update booking."
            message: "Could not update booking.",
        // object ka end
        });
    // catch block ka end
    }
// function ka end (yahan function band hota hai)
});

// Ek saath bahut bookings ka status badalna
// PATCH /api/admin/bookings : kai bookings ka status ek saath badalta hai.
router.patch("/bookings", adminAuth, async (req, res) => {
    // try: yaha error aa sakta hai (database) isliye try me rakha.
    try {
        // Allowed status ki list (enum jaisa kaam karti hai).
        const allowed = [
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
        ];

        // req.body: booking ids ki list.
        const ids = req.body.ids;

        // Agar ids list nahi hai, khaali hai ya status allowed nahi hai to.
        if (
            // !Array.isArray(ids) ||
            !Array.isArray(ids) ||
            // ids (upar ke call / list ka hissa)
            ids.length === 0 ||
            // !allowed.includes(req.body.status)
            !allowed.includes(req.body.status)
        // if ka end
        ) {
            // 400 status ke saath json me message bhejo.
            res.status(400).json({
                // message = "Choose bookings and a valid status."
                message: "Choose bookings and a valid status.",
            // object ka end
            });

            // Yahin function band.
            return;
        // if block ka end
        }

        // updateMany: jitni ids di hain un sab bookings ka status ek saath badla.
        const result = await Booking.updateMany(
            // argument: { _id: { $in: ids } }
            { _id: { $in: ids } },
            // argument: { $set: { status: req.body.status } }
            { $set: { status: req.body.status } },
        // call ka end: Booking.updateMany(...) ke arguments yahan khatam
        );

        // Admin ke kaam ka record likha.
        await writeLog(
            // argument: req
            req,
            // value: "Bulk booking "
            "Bulk booking " + req.body.status,
            // ids (upar ke call / list ka hissa)
            ids.length + " bookings",
        // call ka end: writeLog(...) ke arguments yahan khatam
        );

        // json: kitni bookings badli ye bheja.
        res.json({
            // message = result.modifiedCount + " bookings upd...
            message:
                // result (upar ke call / list ka hissa)
                result.modifiedCount + " bookings updated.",
        // object ka end
        });
    // catch: try me error aaye to yahan aata hai
    } catch (error) {
        // catch: error aaya to yaha pakda jayega.
        // 500 status ke saath json me error message bheja.
        res.status(500).json({
            // message = "Could not update bookings."
            message: "Could not update bookings.",
        // object ka end
        });
    // catch block ka end
    }
// function ka end (yahan function band hota hai)
});

/* ---------------- MESSAGES (contact form inbox) ---------------- */

// GET /api/admin/messages?status=&page=&limit= : contact form ke messages (pagination ke saath).
router.get("/messages", adminAuth, async (req, res) => {
    // try: yaha error aa sakta hai (database) isliye try me rakha.
    try {
        // Page aur limit safe number me liye.
        const paging = readPaging(req.query);

        // Database filter, shuru me khaali (sab messages).
        const filter = {};

        // Agar status aaya hai to.
        if (req.query.status) {
            // Filter me status jodi.
            filter.status = req.query.status;
        // if block ka end
        }

        // countDocuments: filter se mile kul messages ki ginti.
        const total =
            // await ContactMessage.countDocuments(f... ki value yahan se aati hai
            await ContactMessage.countDocuments(filter);

        // Messages ki list: naye pehle, page ke hisaab se.
        const messages = await ContactMessage.find(filter)
            // .sort: list ke items par kaam karta hai
            .sort({ createdAt: -1 })
            // chain: pichle result par .skip call karte hain
            .skip((paging.page - 1) * paging.limit)
            // chain: pichle result par .limit call karte hain
            .limit(paging.limit);

        // json: messages, total, page aur kul pages bheje.
        res.json({
            // messages = messages
            messages: messages,
            // total = total
            total: total,
            // page = paging.page
            page: paging.page,
            // Math.ceil: total ko limit se bhaag karke upar ka number (kul pages).
            pages: Math.ceil(total / paging.limit),
        // object ka end
        });
    // catch: try me error aaye to yahan aata hai
    } catch (error) {
        // catch: error aaya to yaha pakda jayega.
        // 500 status ke saath json me error message bheja.
        res.status(500).json({
            // message = "Could not load messages."
            message: "Could not load messages.",
        // object ka end
        });
    // catch block ka end
    }
// function ka end (yahan function band hota hai)
});

// PATCH /api/admin/messages/:id : message ka status badalta hai.
router.patch("/messages/:id", adminAuth, async (req, res) => {
    // try: yaha error aa sakta hai (database) isliye try me rakha.
    try {
        // Allowed status ki list (enum jaisa kaam karti hai).
        const allowed = ["new", "read", "replied", "archived"];

        // req.body: status allowed list me nahi hai to.
        if (!allowed.includes(req.body.status)) {
            // 400 status ke saath json me message bhejo.
            res.status(400).json({
                // message = "Invalid status."
                message: "Invalid status.",
            // object ka end
            });

            // Yahin function band.
            return;
        // if block ka end
        }

        // findOneAndUpdate: params ki id wale message ka status badla, naya message wapas liya.
        const message = await ContactMessage.findOneAndUpdate(
            // argument: { _id: req.params.id }
            { _id: req.params.id },
            // argument: { $set: { status: req.body.status } }
            { $set: { status: req.body.status } },
            // argument: { new: true }
            { new: true },
        // call ka end: ContactMessage.findOneAndUp...(...) ke arguments yahan khatam
        );

        // json: updated message browser ko bheja.
        res.json({
            // message = "Message updated."
            message: "Message updated.",
            // item = message
            item: message,
        // object ka end
        });
    // catch: try me error aaye to yahan aata hai
    } catch (error) {
        // catch: error aaya to yaha pakda jayega.
        // 500 status ke saath json me error message bheja.
        res.status(500).json({
            // message = "Could not update message."
            message: "Could not update message.",
        // object ka end
        });
    // catch block ka end
    }
// function ka end (yahan function band hota hai)
});

// DELETE /api/admin/messages/:id : message delete karta hai.
router.delete("/messages/:id", adminAuth, async (req, res) => {
    // try: yaha error aa sakta hai (database) isliye try me rakha.
    try {
        // params: URL ki id wala message delete kiya.
        await ContactMessage.deleteOne({ _id: req.params.id });

        // Admin ke kaam ka record likha.
        await writeLog(req, "Message deleted", req.params.id);

        // json: deleted message bheja.
        res.json({ message: "Message deleted." });
    // catch: try me error aaye to yahan aata hai
    } catch (error) {
        // catch: error aaya to yaha pakda jayega.
        // 500 status ke saath json me error message bheja.
        res.status(500).json({
            // message = "Could not delete message."
            message: "Could not delete message.",
        // object ka end
        });
    // catch block ka end
    }
// function ka end (yahan function band hota hai)
});

/* ---------------- SEO MANAGER (sirf meta title + meta description) ---------------- */

// GET /api/admin/seo : saare SEO pages ki list (path ke hisaab se).
router.get("/seo", adminAuth, async (req, res) => {
    // try: yaha error aa sakta hai (database) isliye try me rakha.
    try {
        // Saare SEO pages path ke hisaab se sort karke liye.
        const pages = await SeoPage.find().sort({ path: 1 });

        // json: pages browser ko bheje.
        res.json({ pages: pages });
    // catch: try me error aaye to yahan aata hai
    } catch (error) {
        // catch: error aaya to yaha pakda jayega.
        // 500 status ke saath json me error message bheja.
        res.status(500).json({
            // message = "Could not load SEO pages."
            message: "Could not load SEO pages.",
        // object ka end
        });
    // catch block ka end
    }
// function ka end (yahan function band hota hai)
});

// Jo pages abhi database me nahi hain unhe default title/description ke saath jodta hai
// POST /api/admin/seo/sync : default SEO pages me se jo missing hain unhe database me daalta hai.
router.post("/seo/sync", adminAuth, async (req, res) => {
    // try: yaha error aa sakta hai (database) isliye try me rakha.
    try {
        // Database me jo pages pehle se hain unka sirf path liya.
        const saved = await SeoPage.find().select("path");

        // Un pages ke paths ki list.
        const savedPaths = saved.map((item) => item.path);

        // Default pages me se wo jo database me nahi hain.
        const missing = defaultSeoPages.filter(
            // argument: (item) => !savedPaths.includes(item.p...
            (item) => !savedPaths.includes(item.path),
        // call ka end: defaultSeoPages.filter(...) ke arguments yahan khatam
        );

        // Agar kuch pages missing hain to.
        if (missing.length > 0) {
            // insertMany: saare missing pages ek saath database me daale.
            await SeoPage.insertMany(missing);
        // if block ka end
        }

        // Admin ke kaam ka record likha.
        await writeLog(
            // argument: req
            req,
            // argument: "SEO pages synced"
            "SEO pages synced",
            // missing (upar ke call / list ka hissa)
            missing.length + " pages added",
        // call ka end: writeLog(...) ke arguments yahan khatam
        );

        // json: kitne pages jude ye bheja.
        res.json({
            // message = missing.length + " pages added."
            message: missing.length + " pages added.",
            // added = missing.length
            added: missing.length,
        // object ka end
        });
    // catch: try me error aaye to yahan aata hai
    } catch (error) {
        // catch: error aaya to yaha pakda jayega.
        // 500 status ke saath json me error message bheja.
        res.status(500).json({
            // message = "Could not sync SEO pages."
            message: "Could not sync SEO pages.",
        // object ka end
        });
    // catch block ka end
    }
// function ka end (yahan function band hota hai)
});

// Naya page (custom path) jodna
// POST /api/admin/seo : naya SEO page (path, label, meta title, meta description) jodta hai.
router.post("/seo", adminAuth, async (req, res) => {
    // try: yaha error aa sakta hai (database) isliye try me rakha.
    try {
        // req.body: page ka path liya aur space hataye.
        let path = String(req.body.path || "").trim();

        // Agar path khaali hai to.
        if (!path) {
            // 400 status ke saath json me message bhejo.
            res.status(400).json({
                // message = "Page path is required, for example /...
                message:
                    // value: "Page path is required, for example /...
                    "Page path is required, for example /about",
            // object ka end
            });

            // Yahin function band.
            return;
        // if block ka end
        }

        // Agar path "/" se shuru nahi hota to.
        if (path.charAt(0) !== "/") {
            // Shuru me "/" laga diya.
            path = "/" + path;
        // if block ka end
        }

        // Is path ka page pehle se hai ya nahi dekha.
        const exists = await SeoPage.findOne({ path: path });

        // Agar pehle se hai to.
        if (exists) {
            // 409 status ke saath json me message bhejo.
            res.status(409).json({
                // message = "This page already exists."
                message: "This page already exists.",
            // object ka end
            });

            // Yahin function band.
            return;
        // if block ka end
        }

        // Model.create: req.body ke data se naya SEO page banaya (lambai limit ke saath).
        const page = await SeoPage.create({
            // Page ka path.
            path: path,

            // Page ka label (max 80 akshar).
            label: String(req.body.label || path).slice(0, 80),

            // meta title (max 120 akshar).
            metaTitle: String(req.body.metaTitle || "").slice(
                // argument: 0
                0,
                // argument: 120
                120,
            // call ka end: String().slice(...) ke arguments yahan khatam
            ),

            // meta description (max 320 akshar).
            metaDescription: String(
                // req (upar ke call / list ka hissa)
                req.body.metaDescription || "",
            // call ka end: String(...) ke arguments yahan khatam
            ).slice(0, 320),
        // object ka end
        });

        // Admin ke kaam ka record likha.
        await writeLog(req, "SEO page added", path);

        // json: naya page browser ko bheja.
        res.json({ message: "Page added.", page: page });
    // catch: try me error aaye to yahan aata hai
    } catch (error) {
        // catch: error aaya to yaha pakda jayega.
        // 500 status ke saath json me error message bheja.
        res.status(500).json({
            // message = "Could not add page."
            message: "Could not add page.",
        // object ka end
        });
    // catch block ka end
    }
// function ka end (yahan function band hota hai)
});

// PUT /api/admin/seo/:id : SEO page ka meta title aur meta description save karta hai.
router.put("/seo/:id", adminAuth, async (req, res) => {
    // try: yaha error aa sakta hai (database) isliye try me rakha.
    try {
        // findOneAndUpdate: params ki id wale page ka meta title / meta description badla, naya page wapas liya.
        const page = await SeoPage.findOneAndUpdate(
            // argument: { _id: req.params.id }
            { _id: req.params.id },
            // argument: { $set: { // meta title (max 120 aksh...
            {
                // $set: andar ka object shuru
                $set: {
                    // meta title (max 120 akshar).
                    metaTitle: String(
                        // req (upar ke call / list ka hissa)
                        req.body.metaTitle || "",
                    // call ka end: String(...) ke arguments yahan khatam
                    ).slice(0, 120),

                    // meta description (max 320 akshar).
                    metaDescription: String(
                        // req (upar ke call / list ka hissa)
                        req.body.metaDescription || "",
                    // call ka end: String(...) ke arguments yahan khatam
                    ).slice(0, 320),
                // object ka end
                },
            // object ka end
            },
            // argument: { new: true }
            { new: true },
        // call ka end: SeoPage.findOneAndUpdate(...) ke arguments yahan khatam
        );

        // Agar page nahi mila to.
        if (!page) {
            // 404 status ke saath json me message bhejo.
            res.status(404).json({
                // message = "Page not found."
                message: "Page not found.",
            // object ka end
            });

            // Yahin function band.
            return;
        // if block ka end
        }

        // Admin ke kaam ka record likha.
        await writeLog(req, "SEO updated", page.path);

        // json: saved page browser ko bheja.
        res.json({ message: "SEO saved.", page: page });
    // catch: try me error aaye to yahan aata hai
    } catch (error) {
        // catch: error aaya to yaha pakda jayega.
        // 500 status ke saath json me error message bheja.
        res.status(500).json({
            // message = "Could not save SEO."
            message: "Could not save SEO.",
        // object ka end
        });
    // catch block ka end
    }
// function ka end (yahan function band hota hai)
});

// DELETE /api/admin/seo/:id : SEO page hata deta hai.
router.delete("/seo/:id", adminAuth, async (req, res) => {
    // try: yaha error aa sakta hai (database) isliye try me rakha.
    try {
        // params: URL ki id wala page dhoondhkar delete kiya aur wapas liya.
        const page = await SeoPage.findOneAndDelete({
            // _id = req.params.id
            _id: req.params.id,
        // object ka end
        });

        // Agar page mila (aur delete hua) to.
        if (page) {
            // Admin ke kaam ka record likha.
            await writeLog(req, "SEO page removed", page.path);
        // if block ka end
        }

        // json: removed message bheja.
        res.json({ message: "Page removed." });
    // catch: try me error aaye to yahan aata hai
    } catch (error) {
        // catch: error aaya to yaha pakda jayega.
        // 500 status ke saath json me error message bheja.
        res.status(500).json({
            // message = "Could not remove page."
            message: "Could not remove page.",
        // object ka end
        });
    // catch block ka end
    }
// function ka end (yahan function band hota hai)
});

/* ---------------- PLACES (website par dikhne wali jagah) ---------------- */

// Kahan call hota hai: makeSlug: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// "Jaipur City" -> "jaipur-city"
function makeSlug(text) {
    // Text ko slug me badalne ki chain.
    return (
        // String (upar ke call / list ka hissa)
        String(text)
            // Chhote letters me kiya.
            .toLowerCase()
            // Har akshar alag kiya.
            .split("")
            // Letter / digit rakha, baaki sab "-" bana diya.
            .map((letter) =>
                // value: "abcdefghijklmnopqrstuvwxyz0123456789"
                "abcdefghijklmnopqrstuvwxyz0123456789".includes(
                    // argument: letter
                    letter,
                // call ka end: .includes(...) ke arguments yahan khatam
                )
                    // ternary: shart sach ho to ye value / UI
                    ? letter
                    // ternary: shart galat ho to ye value / UI
                    : "-",
            // call ka end: String().toLowerCase().spli...(...) ke arguments yahan khatam
            )
            // Wapas jodkar text banaya.
            .join("")
            // "-" par todkar hisse kiye.
            .split("-")
            // Khaali hisse hata diye.
            .filter((part) => part.length > 0)
            // Hisson ko ek "-" se jod diya.
            .join("-")
    // return ke UI / value ka end
    );
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: readPlace: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// req.body se place ka data safe form me nikalta hai (lambai limit ke saath).
function readPlace(body) {
    // Categories: comma se todkar, space hatakar, khaali hatakar, max 6 rakhi.
    const categories = String(body.categories || "")
        // chain: pichle result par .split call karte hain
        .split(",")
        // .map: list ke items par kaam karta hai
        .map((item) => item.trim())
        // .filter: list ke items par kaam karta hai
        .filter((item) => item.length > 0)
        // .slice: list ke items par kaam karta hai
        .slice(0, 6);

    // Latitude number me.
    const lat = parseFloat(body.lat);

    // Longitude number me.
    const lon = parseFloat(body.lon);

    // Safe place object wapas.
    return {
        // Naam (max 80 akshar).
        name: String(body.name || "")
            // chain: pichle result par .trim call karte hain
            .trim()
            // .slice: list ke items par kaam karta hai
            .slice(0, 80),

        // Country (max 60 akshar).
        country: String(body.country || "")
            // chain: pichle result par .trim call karte hain
            .trim()
            // .slice: list ke items par kaam karta hai
            .slice(0, 60),

        // Region (max 60 akshar).
        region: String(body.region || "")
            // chain: pichle result par .trim call karte hain
            .trim()
            // .slice: list ke items par kaam karta hai
            .slice(0, 60),

        // Tagline (max 160 akshar).
        tagline: String(body.tagline || "")
            // chain: pichle result par .trim call karte hain
            .trim()
            // .slice: list ke items par kaam karta hai
            .slice(0, 160),

        // Description (max 4000 akshar).
        description: String(body.description || "")
            // chain: pichle result par .trim call karte hain
            .trim()
            // .slice: list ke items par kaam karta hai
            .slice(0, 4000),

        // Image ka url (max 500 akshar).
        image: String(body.image || "")
            // chain: pichle result par .trim call karte hain
            .trim()
            // .slice: list ke items par kaam karta hai
            .slice(0, 500),

        // Upar bani categories.
        categories: categories,

        // Ghumne ka sabse achha samay (max 80 akshar).
        bestTime: String(body.bestTime || "")
            // chain: pichle result par .trim call karte hain
            .trim()
            // .slice: list ke items par kaam karta hai
            .slice(0, 80),

        // Latitude sahi number ho to wahi, nahi to undefined.
        lat: Number.isFinite(lat) ? lat : undefined,

        // Longitude sahi number ho to wahi, nahi to undefined.
        lon: Number.isFinite(lon) ? lon : undefined,

        // Published false na ho to true maana.
        published: body.published !== false,

        // meta title (max 120 akshar).
        metaTitle: String(body.metaTitle || "")
            // chain: pichle result par .trim call karte hain
            .trim()
            // .slice: list ke items par kaam karta hai
            .slice(0, 120),

        // meta description (max 320 akshar).
        metaDescription: String(body.metaDescription || "")
            // chain: pichle result par .trim call karte hain
            .trim()
            // .slice: list ke items par kaam karta hai
            .slice(0, 320),
    // object ka end
    };
// function ka end (yahan function band hota hai)
}

// GET /api/admin/places?search=&page=&limit= : places ki list (pagination ke saath).
router.get("/places", adminAuth, async (req, res) => {
    // try: yaha error aa sakta hai (database) isliye try me rakha.
    try {
        // Page aur limit safe number me liye.
        const paging = readPaging(req.query);

        // Database filter, shuru me khaali (sab places).
        const filter = {};

        // Agar search text aaya hai to.
        if (req.query.search) {
            // Search text se safe regex banaya.
            const regex = safeRegex(req.query.search);

            // Naam ya country me se kisi me bhi mile.
            filter.$or = [{ name: regex }, { country: regex }];
        // if block ka end
        }

        // countDocuments: filter se mili kul places ki ginti.
        const total = await Place.countDocuments(filter);

        // Places ki list: naye pehle, page ke hisaab se.
        const places = await Place.find(filter)
            // .sort: list ke items par kaam karta hai
            .sort({ createdAt: -1 })
            // chain: pichle result par .skip call karte hain
            .skip((paging.page - 1) * paging.limit)
            // chain: pichle result par .limit call karte hain
            .limit(paging.limit);

        // json: places, total, page aur kul pages bheje.
        res.json({
            // places = places
            places: places,
            // total = total
            total: total,
            // page = paging.page
            page: paging.page,
            // Math.ceil: total ko limit se bhaag karke upar ka number (kul pages).
            pages: Math.ceil(total / paging.limit),
        // object ka end
        });
    // catch: try me error aaye to yahan aata hai
    } catch (error) {
        // catch: error aaya to yaha pakda jayega.
        // 500 status ke saath json me error message bheja.
        res.status(500).json({
            // message = "Could not load places."
            message: "Could not load places.",
        // object ka end
        });
    // catch block ka end
    }
// function ka end (yahan function band hota hai)
});

// POST /api/admin/places : naya place jodta hai.
router.post("/places", adminAuth, async (req, res) => {
    // try: yaha error aa sakta hai (database) isliye try me rakha.
    try {
        // req.body se place ka safe data liya.
        const data = readPlace(req.body);

        // Agar naam khaali hai to.
        if (!data.name) {
            // 400 status ke saath json me message bhejo.
            res.status(400).json({
                // message = "Place name is required."
                message: "Place name is required.",
            // object ka end
            });

            // Yahin function band.
            return;
        // if block ka end
        }

        // Slug banaya: req.body ka slug, nahi to naam se.
        data.slug = makeSlug(req.body.slug || data.name);

        // Agar slug khaali ban gaya (naam me letter / number nahi) to.
        if (!data.slug) {
            // 400 status ke saath json me message bhejo.
            res.status(400).json({
                // message = "Use letters or numbers in the name."
                message: "Use letters or numbers in the name.",
            // object ka end
            });

            // Yahin function band.
            return;
        // if block ka end
        }

        // countDocuments: is slug wale places ki ginti.
        const exists = await Place.countDocuments({
            // slug = data.slug
            slug: data.slug,
        // object ka end
        });

        // Agar is slug ka place pehle se hai to.
        if (exists > 0) {
            // 409 status ke saath json me message bhejo.
            res.status(409).json({
                // message = "A place with this web address alread...
                message:
                    // value: "A place with this web address alread...
                    "A place with this web address already exists. Change the name or slug.",
            // object ka end
            });

            // Yahin function band.
            return;
        // if block ka end
        }

        // Model.create: naya place database me banaya.
        const place = await Place.create(data);

        // Admin ke kaam ka record likha.
        await writeLog(req, "Place added", place.name);

        // json: 201 status ke saath naya place bheja.
        res.status(201).json({
            // message = "Place added."
            message: "Place added.",
            // place = place
            place: place,
        // object ka end
        });
    // catch: try me error aaye to yahan aata hai
    } catch (error) {
        // catch: error aaya to yaha pakda jayega.
        // 500 status ke saath json me error message bheja.
        res.status(500).json({
            // message = "Could not add the place."
            message: "Could not add the place.",
        // object ka end
        });
    // catch block ka end
    }
// function ka end (yahan function band hota hai)
});

// PUT /api/admin/places/:id : place ka data save karta hai.
router.put("/places/:id", adminAuth, async (req, res) => {
    // try: yaha error aa sakta hai (database) isliye try me rakha.
    try {
        // req.body se place ka safe data liya.
        const data = readPlace(req.body);

        // Agar naam khaali hai to.
        if (!data.name) {
            // 400 status ke saath json me message bhejo.
            res.status(400).json({
                // message = "Place name is required."
                message: "Place name is required.",
            // object ka end
            });

            // Yahin function band.
            return;
        // if block ka end
        }

        // findOneAndUpdate: params ki id wale place ka data badla, naya place wapas liya.
        const place = await Place.findOneAndUpdate(
            // argument: { _id: req.params.id }
            { _id: req.params.id },
            // argument: { $set: data }
            { $set: data },
            // argument: { new: true }
            { new: true },
        // call ka end: Place.findOneAndUpdate(...) ke arguments yahan khatam
        );

        // Agar place nahi mila to.
        if (!place) {
            // 404 status ke saath json me message bhejo.
            res.status(404).json({
                // message = "Place not found."
                message: "Place not found.",
            // object ka end
            });

            // Yahin function band.
            return;
        // if block ka end
        }

        // Admin ke kaam ka record likha.
        await writeLog(req, "Place updated", place.name);

        // json: saved place browser ko bheja.
        res.json({ message: "Place saved.", place: place });
    // catch: try me error aaye to yahan aata hai
    } catch (error) {
        // catch: error aaya to yaha pakda jayega.
        // 500 status ke saath json me error message bheja.
        res.status(500).json({
            // message = "Could not save the place."
            message: "Could not save the place.",
        // object ka end
        });
    // catch block ka end
    }
// function ka end (yahan function band hota hai)
});

// Publish / hide ek click me
// PATCH /api/admin/places/:id : place ko publish ya hide karta hai.
router.patch("/places/:id", adminAuth, async (req, res) => {
    // try: yaha error aa sakta hai (database) isliye try me rakha.
    try {
        // updateOne: params ki id wale place ka published true / false kiya.
        await Place.updateOne(
            // argument: { _id: req.params.id }
            { _id: req.params.id },
            // argument: { $set: { published: req.body.publish...
            {
                // $set: andar ka object shuru
                $set: {
                    // published = req.body.published === true
                    published: req.body.published === true,
                // object ka end
                },
            // object ka end
            },
        // call ka end: Place.updateOne(...) ke arguments yahan khatam
        );

        // Admin ke kaam ka record likha (published ho to "Place published", nahi to "Place hidden").
        await writeLog(
            // argument: req
            req,
            // req (upar ke call / list ka hissa)
            req.body.published === true
                // ternary: shart sach ho to ye value / UI
                ? "Place published"
                // ternary: shart galat ho to ye value / UI
                : "Place hidden",
            // req (upar ke call / list ka hissa)
            req.params.id,
        // call ka end: writeLog(...) ke arguments yahan khatam
        );

        // json: published ho to visible message, nahi to hidden message.
        res.json({
            // message = req.body.published === true ? "Place ...
            message:
                // req (upar ke call / list ka hissa)
                req.body.published === true
                    // ternary: shart sach ho to ye value / UI
                    ? "Place is now visible."
                    // ternary: shart galat ho to ye value / UI
                    : "Place is hidden.",
        // object ka end
        });
    // catch: try me error aaye to yahan aata hai
    } catch (error) {
        // catch: error aaya to yaha pakda jayega.
        // 500 status ke saath json me error message bheja.
        res.status(500).json({
            // message = "Could not change the place."
            message: "Could not change the place.",
        // object ka end
        });
    // catch block ka end
    }
// function ka end (yahan function band hota hai)
});

// DELETE /api/admin/places/:id : place delete karta hai.
router.delete("/places/:id", adminAuth, async (req, res) => {
    // try: yaha error aa sakta hai (database) isliye try me rakha.
    try {
        // params: URL ki id wala place dhoondhkar delete kiya aur wapas liya.
        const place = await Place.findOneAndDelete({
            // _id = req.params.id
            _id: req.params.id,
        // object ka end
        });

        // Agar place mila (aur delete hua) to.
        if (place) {
            // Admin ke kaam ka record likha.
            await writeLog(req, "Place deleted", place.name);
        // if block ka end
        }

        // json: deleted message bheja.
        res.json({ message: "Place deleted." });
    // catch: try me error aaye to yahan aata hai
    } catch (error) {
        // catch: error aaya to yaha pakda jayega.
        // 500 status ke saath json me error message bheja.
        res.status(500).json({
            // message = "Could not delete the place."
            message: "Could not delete the place.",
        // object ka end
        });
    // catch block ka end
    }
// function ka end (yahan function band hota hai)
});

/* ---------------- RATES (cab / bus / train per km) ---------------- */

// GET /api/admin/rates : abhi ke rates aur default rates deta hai.
router.get("/rates", adminAuth, async (req, res) => {
    // try: yaha error aa sakta hai (database) isliye try me rakha.
    try {
        // json: database ke rates (async/await) aur default rates bheje.
        res.json({
            // rates = await getRates()
            rates: await getRates(),
            // defaults = defaultRates
            defaults: defaultRates,
        // object ka end
        });
    // catch: try me error aaye to yahan aata hai
    } catch (error) {
        // catch: error aaya to yaha pakda jayega.
        // 500 status ke saath json me error message bheja.
        res.status(500).json({
            // message = "Could not load rates."
            message: "Could not load rates.",
        // object ka end
        });
    // catch block ka end
    }
// function ka end (yahan function band hota hai)
});

// PUT /api/admin/rates : rates check karke save karta hai.
router.put("/rates", adminAuth, async (req, res) => {
    // try: yaha error aa sakta hai (database) isliye try me rakha.
    try {
        // Default rates ke saare naam (cab, bus, train etc.).
        const names = Object.keys(defaultRates);

        // Wo naam jinka rate galat hai.
        const wrong = names.filter((name) => {
            // req.body se is naam ka rate number me.
            const number = Number(req.body[name]);

            // Number na ho, 0 ya kam ho, ya 1000 se zyada ho to galat.
            return (
                // !Number.isFinite(number) ||
                !Number.isFinite(number) ||
                // number (upar ke call / list ka hissa)
                number <= 0 ||
                // number (upar ke call / list ka hissa)
                number > 1000
            // return ke UI / value ka end
            );
        // function ka end (yahan function band hota hai)
        });

        // Agar koi rate galat hai to.
        if (wrong.length > 0) {
            // 400 status ke saath json me message bhejo.
            res.status(400).json({
                // message = "Enter a valid rate (1 to 1000) for: ...
                message:
                    // value: "Enter a valid rate (1 to 1000) for: "
                    "Enter a valid rate (1 to 1000) for: " +
                    // wrong (upar ke call / list ka hissa)
                    wrong.join(", "),
            // object ka end
            });

            // Yahin function band.
            return;
        // if block ka end
        }

        // Sahi rates ka object, shuru me khaali.
        const value = {};

        // Har naam ke liye rate number banakar object me daala.
        names.forEach((name) => {
            // req.body se rate number me value me rakha.
            value[name] = Number(req.body[name]);
        // function ka end (yahan function band hota hai)
        });

        // findOneAndUpdate: "rates" key wali setting me naye rates save kiye (na ho to upsert se ban jayegi).
        await Setting.findOneAndUpdate(
            // argument: { key: "rates" }
            { key: "rates" },
            // argument: { $set: { value: value } }
            { $set: { value: value } },
            // argument: { upsert: true, new: true }
            { upsert: true, new: true },
        // call ka end: Setting.findOneAndUpdate(...) ke arguments yahan khatam
        );

        // Admin ke kaam ka record likha.
        await writeLog(
            // argument: req
            req,
            // argument: "Rates updated"
            "Rates updated",
            // JSON (upar ke call / list ka hissa)
            JSON.stringify(value),
        // call ka end: writeLog(...) ke arguments yahan khatam
        );

        // json: saved rates browser ko bheje.
        res.json({ message: "Rates saved.", rates: value });
    // catch: try me error aaye to yahan aata hai
    } catch (error) {
        // catch: error aaya to yaha pakda jayega.
        // 500 status ke saath json me error message bheja.
        res.status(500).json({
            // message = "Could not save rates."
            message: "Could not save rates.",
        // object ka end
        });
    // catch block ka end
    }
// function ka end (yahan function band hota hai)
});

/* ---------------- ACTIVITY LOG ---------------- */

// GET /api/admin/activity?page=&limit= : admin ke kaam ka record (pagination ke saath).
router.get("/activity", adminAuth, async (req, res) => {
    // try: yaha error aa sakta hai (database) isliye try me rakha.
    try {
        // Page aur limit safe number me liye.
        const paging = readPaging(req.query);

        // countDocuments: kul logs ki ginti.
        const total = await ActivityLog.countDocuments();

        // Logs ki list: naye pehle, page ke hisaab se.
        const logs = await ActivityLog.find()
            // .sort: list ke items par kaam karta hai
            .sort({ createdAt: -1 })
            // chain: pichle result par .skip call karte hain
            .skip((paging.page - 1) * paging.limit)
            // chain: pichle result par .limit call karte hain
            .limit(paging.limit);

        // json: logs, total, page aur kul pages bheje.
        res.json({
            // logs = logs
            logs: logs,
            // total = total
            total: total,
            // page = paging.page
            page: paging.page,
            // Math.ceil: total ko limit se bhaag karke upar ka number (kul pages).
            pages: Math.ceil(total / paging.limit),
        // object ka end
        });
    // catch: try me error aaye to yahan aata hai
    } catch (error) {
        // catch: error aaya to yaha pakda jayega.
        // 500 status ke saath json me error message bheja.
        res.status(500).json({
            // message = "Could not load activity."
            message: "Could not load activity.",
        // object ka end
        });
    // catch block ka end
    }
// function ka end (yahan function band hota hai)
});

// Ye export hoti hai, ab ise backend/server.js me require kiya jata hai ("/api/admin" par lagta hai).
module.exports = router;
