// ============================================================
// File: backend/routes/auth.js
//
// Kaam: Login / Register / OTP verify / Forgot password / Reset password /
//       Logout / Me / Profile save ki saari API yahan hain.
//       Register ke baad email par OTP jata hai, OTP sahi hone par hi login hota hai
//       aur JWT token cookie me set hota hai.
//
// Kahan call hoti hai: backend/server.js me
//       app.use("/api/auth", require("./routes/auth"));
//
// Export: module.exports = router (Express Router).
//       Ye export hota hai, aur server.js me require karke "/api/auth" par lagaya jata hai.
// ============================================================

// express: server framework, Router banane ke liye. (npm package)
const express = require("express");

// bcryptjs: password ko hash karne aur compare karne ke liye. (npm package)
const bcrypt = require("bcryptjs");

// jsonwebtoken: login token (JWT) banane ke liye. (npm package)
const jwt = require("jsonwebtoken");

// ../models/User.js se aa raha hai: User ka MongoDB model, users collection ke liye.
const User = require("../models/User");

// ../middleware/auth.js se aa raha hai: protect middleware, login check karta hai.
const { protect } = require("../middleware/auth");

// ../services/mailer.js se aa raha hai: sendWelcomeEmail, pehli baar login par welcome email bhejta hai.
const { sendWelcomeEmail } = require("../services/mailer");

// ../services/otp.js se aa raha hai: issueOtp (OTP bhejna) aur checkOtp (OTP check karna).
const { issueOtp, checkOtp } = require("../services/otp");

// Naya Express router banaya, saare routes isi par lagenge.
const router = express.Router();

// Kahan call hota hai: tokenFor: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// User ke liye JWT token banane wala function. Neeche setToken ke saath verify-otp me use hota hai.
function tokenFor(user) {
    // Token me user ki id daali, secret se sign kiya, 7 din me expire hoga.
    return jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
        // expiresIn = "7d"
        expiresIn: "7d",
    // object ka end
    });
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: setToken: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// Token ko cookie me set karne wala function. verify-otp route me use hota hai.
function cookieOptions(withMaxAge) {
    const isProd = process.env.NODE_ENV === "production" || Boolean(process.env.VERCEL);
    const options = {
        // JavaScript se cookie padhi na ja sake (safe).
        httpOnly: true,
        // Production/Vercel me sirf https par cookie jaye.
        secure: isProd,
        // Cross-domain Vercel frontend -> backend requests ke liye production me "none" zaroori hai.
        sameSite: isProd ? "none" : "lax",
    };
    if (withMaxAge) {
        // Cookie 7 din tak chalegi (milliseconds me).
        options.maxAge = 7 * 24 * 60 * 60 * 1000;
    }
    return options;
}

function setToken(res, token) {
    // cookies: response me "token" naam ki cookie set kar rahe hain.
    res.cookie("token", token, cookieOptions(true));
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: onlyDigits: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// Sirf 0-9 wale digits hain ya nahi
function onlyDigits(text) {
    // Text ko string bana liya.
    const value = String(text);

    // Har letter check karo ki wo digit hai, aur sab letters digit hon to true.
    return (
        // value (upar ke call / list ka hissa)
        value
            // chain: pichle result par .split call karte hain
            .split("")
            // .filter: list ke items par kaam karta hai
            .filter((letter) => "0123456789".includes(letter))
            // chain: pichle result par .length call karte hain
            .length === value.length
    // return ke UI / value ka end
    );
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: validCountryCode: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// +91 jaisa code: pehle +, phir 1 se 4 digits
function validCountryCode(code) {
    // Code ko string bana liya.
    const value = String(code);

    // Pehla letter +, length 2 se 5 ke beech, aur + ke baad sirf digits.
    return (
        // value (upar ke call / list ka hissa)
        value.charAt(0) === "+" &&
        // value (upar ke call / list ka hissa)
        value.length >= 2 &&
        // value (upar ke call / list ka hissa)
        value.length <= 5 &&
        // onlyDigits (upar ke call / list ka hissa)
        onlyDigits(value.slice(1))
    // return ke UI / value ka end
    );
// function ka end (yahan function band hota hai)
}

// POST /api/auth/register: naya account banata hai aur OTP bhejta hai.
router.post("/register", async (req, res) => {
    // try: yaha error aa sakta hai isliye try me rakha (async/await use ho raha hai).
    try {
        // req.body: frontend se aaya hua data nikala.
        const { name, email, password, phone, countryCode } =
            // req (upar ke call / list ka hissa)
            req.body;

        // Zaroori fields me se koi khaali hai to.
        if (!name || !email || !password) {
            // 400 error json me bhejo.
            res.status(400).json({
                // message = "Complete all required fields."
                message: "Complete all required fields.",
            // object ka end
            });

            // Aage ka code mat chalao.
            return;
        // if block ka end
        }

        // Phone diya hai par wo galat hai (digits nahi ya length galat) to.
        if (
            // phone (upar ke call / list ka hissa)
            phone &&
            // (!onlyDigits(phone) ||
            (!onlyDigits(phone) ||
                // String (upar ke call / list ka hissa)
                String(phone).length < 6 ||
                // String (upar ke call / list ka hissa)
                String(phone).length > 14)
        // if ka end
        ) {
            // 400 error json me bhejo.
            res.status(400).json({
                // message = "Enter a valid phone number (digits o...
                message:
                    // value: "Enter a valid phone number (digits o...
                    "Enter a valid phone number (digits only).",
            // object ka end
            });

            // Aage ka code mat chalao.
            return;
        // if block ka end
        }

        // Country code diya hai par galat hai to.
        if (countryCode && !validCountryCode(countryCode)) {
            // 400 error json me bhejo.
            res.status(400).json({
                // message = "Invalid country code."
                message: "Invalid country code.",
            // object ka end
            });

            // Aage ka code mat chalao.
            return;
        // if block ka end
        }

        // Password 8 letters se chhota hai to.
        if (password.length < 8) {
            // 400 error json me bhejo.
            res.status(400).json({
                // message = "Use at least 8 characters for your p...
                message:
                    // value: "Use at least 8 characters for your p...
                    "Use at least 8 characters for your password.",
            // object ka end
            });

            // Aage ka code mat chalao.
            return;
        // if block ka end
        }

        // async/await: database me dekho ki is email ka user pehle se hai ya nahi.
        const found = await User.findOne({
            // email = email.toLowerCase()
            email: email.toLowerCase(),
        // object ka end
        });

        // Agar user mil gaya to.
        if (found) {
            // 409 (already exists) error json me bhejo.
            res.status(409).json({
                // message = "An account already exists for this e...
                message:
                    // value: "An account already exists for this e...
                    "An account already exists for this email.",
            // object ka end
            });

            // Aage ka code mat chalao.
            return;
        // if block ka end
        }

        // Default role "user" rakha.
        let role = "user";

        // Agar email ADMIN_EMAIL (.env) se match kare to.
        if (
            // email (upar ke call / list ka hissa)
            email.toLowerCase() ===
            // String (upar ke call / list ka hissa)
            String(process.env.ADMIN_EMAIL || "").toLowerCase()
        // if ka end
        ) {
            // Role admin kar do.
            role = "admin";
        // if block ka end
        }

        // Model.create: naya user database me save kiya, password hash karke.
        const user = await User.create({
            // name = name
            name: name,
            // email = email
            email: email,
            // password = await bcrypt.hash(password, 12)
            password: await bcrypt.hash(password, 12),
            // phone = phone ? String(phone) : ""
            phone: phone ? String(phone) : "",
            // countryCode = phone ? String(countryCode || "") : ""
            countryCode: phone ? String(countryCode || "") : "",
            // role = role
            role: role,
        // object ka end
        });

        // Account banate hi email par OTP jata hai. OTP sahi hone par hi login hota hai.
        const otp = await issueOtp(user, "login", {
            // variant = "signup"
            variant: "signup",
        // object ka end
        });

        // if: OTP nahi ban paya (jaise 30 second ka wait ya email band) to sach batao.
        if (otp.ok === false) {
            // otp ka status aur message bhejo.
            res.status(otp.status || 503).json({
                // message = otp.message
                message: "Account created, but " + String(otp.message || "the code could not be sent") + " Please use Sign in to get a new code.",
            // object ka end
            });
            // Aage ka code mat chalao.
            return;
        // if block ka end
        }

        // 201 (created) ke saath json response bhejo.
        res.status(201).json({
            // Dev mode me code terminal me print hota hai, warna email par jata hai.
            message: otp.devMode
                // ternary: shart sach ho to ye value / UI
                ? "Account created. Email is not working yet, so the code is printed in the backend terminal."
                // ternary: shart galat ho to ye value / UI
                : "Account created. We sent a 6 digit code to your email.",
            // Frontend ko batao ki OTP chahiye.
            otpRequired: true,
            // User ka email wapas bheja.
            email: user.email,
            // devMode ko true/false bana ke bheja.
            devMode: Boolean(otp.devMode),
        // object ka end
        });
    // catch: try me error aaye to yahan aata hai
    } catch (error) {
        // catch: error aaya to yaha pakda.
        // Asli error terminal me print karo taaki wajah pata chale.
        console.log("REGISTER ERROR:", error.message);
        // Error ke text se madad ka message banate hain.
        const reason = String(error.message || "");
        // hint: shuru me khaali.
        let hint = "";
        // if: Atlas user ko likhne ki permission nahi hai.
        if (reason.includes("not authorized") || reason.includes("requires authentication")) {
            // hint: Atlas me Database Access me readWrite permission do.
            hint = " Database user ko Atlas me 'Read and write to any database' permission do.";
        }
        // if: database se connection nahi hai ya time out hua.
        if (reason.includes("buffering timed out") || reason.includes("Server selection") || reason.includes("ECONNREFUSED") || reason.includes("ENOTFOUND")) {
            // hint: Atlas Network Access me 0.0.0.0/0 add karo.
            hint = " Database se connection nahi hai. Atlas me Network Access me 0.0.0.0/0 add karo.";
        }
        // if: duplicate email (race condition).
        if (reason.includes("E11000")) {
            // hint: email pehle se hai.
            hint = " Is email ka account pehle se bana hua hai, Sign in karo.";
        }
        // 500 error json me bhejo.
        res.status(500).json({
            // message = "Registration failed." + hint
            message: "Registration failed." + hint,
        // object ka end
        });
    // catch block ka end
    }
// function ka end (yahan function band hota hai)
});

// Step 1: email + password sahi hon to email par OTP jata hai
router.post("/login", async (req, res) => {
    // try: yaha error aa sakta hai isliye try me rakha.
    try {
        // req.body: email aur password nikale.
        const { email, password } = req.body;

        // Email ya password khaali hai to.
        if (!email || !password) {
            // 400 error json me bhejo.
            res.status(400).json({
                // message = "Email and password are required."
                message: "Email and password are required.",
            // object ka end
            });

            // Aage ka code mat chalao.
            return;
        // if block ka end
        }

        // async/await: database se user dhundho.
        const found = await User.findOne({
            // email = email.toLowerCase()
            email: email.toLowerCase(),
        // object ka end
        });

        // User nahi mila ya password match nahi hua to.
        if (
            // !found ||
            !found ||
            // !(await bcrypt.compare(password, found.password))
            !(await bcrypt.compare(password, found.password))
        // if ka end
        ) {
            // 401 error json me bhejo.
            res.status(401).json({
                // message = "Invalid email or password."
                message: "Invalid email or password.",
            // object ka end
            });

            // Aage ka code mat chalao.
            return;
        // if block ka end
        }

        // User blocked hai to.
        if (found.status === "blocked") {
            // 403 error json me bhejo.
            res.status(403).json({
                // message = "This account has been blocked. Pleas...
                message:
                    // value: "This account has been blocked. Pleas...
                    "This account has been blocked. Please contact support.",
            // object ka end
            });

            // Aage ka code mat chalao.
            return;
        // if block ka end
        }

        // OTP bhejo (login ke liye).
        const otp = await issueOtp(found, "login");

        // OTP bhejne me dikkat aayi to.
        if (!otp.ok) {
            // Jo status mila wo, nahi to 500, ke saath error json me bhejo.
            res.status(otp.status || 500).json({
                // message = otp.message
                message: otp.message,
            // object ka end
            });

            // Aage ka code mat chalao.
            return;
        // if block ka end
        }

        // json: success response bhejo.
        res.json({
            // Frontend ko batao ki OTP chahiye.
            otpRequired: true,
            // User ka email wapas bheja.
            email: found.email,
            // devMode ko true/false bana ke bheja.
            devMode: Boolean(otp.devMode),
            // Dev mode me code terminal me print hota hai, warna email par jata hai.
            message: otp.devMode
                // ternary: shart sach ho to ye value / UI
                ? "Email is not set up on the server. The code is printed in the backend terminal."
                // ternary: shart galat ho to ye value / UI
                : "We sent a 6 digit code to your email.",
        // object ka end
        });
    // catch: try me error aaye to yahan aata hai
    } catch (error) {
        // catch: error aaya to yaha pakda.
        // 500 error json me bhejo.
        res.status(500).json({
            // message = "Login failed."
            message: "Login failed.",
        // object ka end
        });
    // catch block ka end
    }
// function ka end (yahan function band hota hai)
});

// Step 2: OTP sahi hone par login hota hai
router.post("/verify-otp", async (req, res) => {
    // try: yaha error aa sakta hai isliye try me rakha.
    try {
        // req.body: email aur otp nikale.
        const { email, otp } = req.body;

        // Email ya otp khaali hai to.
        if (!email || !otp) {
            // 400 error json me bhejo.
            res.status(400).json({
                // message = "Enter the 6 digit code."
                message: "Enter the 6 digit code.",
            // object ka end
            });

            // Aage ka code mat chalao.
            return;
        // if block ka end
        }

        // OTP sahi hai ya nahi check karo.
        const result = await checkOtp(email, "login", otp);

        // OTP galat ya expire hai to.
        if (!result.ok) {
            // 401 error json me bhejo.
            res.status(401).json({
                // message = result.message
                message: result.message,
            // object ka end
            });

            // Aage ka code mat chalao.
            return;
        // if block ka end
        }

        // Update se pehle user nikala, taaki pata chale pehli baar login hai ya nahi.
        const before = await User.findOne({
            // email = String(email).toLowerCase().trim()
            email: String(email).toLowerCase().trim(),
        // object ka end
        });

        // User hai aur lastLogin nahi hai to ye pehli baar hai.
        const firstTime = Boolean(before) && !before.lastLogin;

        // findOneAndUpdate: user ka lastLogin abhi ke time par set kiya aur naya user wapas liya.
        const user = await User.findOneAndUpdate(
            // argument: { email: String(email).toLowerCase()....
            { email: String(email).toLowerCase().trim() },
            // argument: { $set: { lastLogin: new Date() } }
            { $set: { lastLogin: new Date() } },
            // argument: { new: true }
            { new: true },
        // call ka end: User.findOneAndUpdate(...) ke arguments yahan khatam
        );

        // Pehli baar verify hone par welcome email
        if (user && firstTime) {
            // .then: email bhejne ke baad result aane par ye chalega.
            sendWelcomeEmail(user).then((sent) => {
                // Email gaya ya nahi, terminal me likh do.
                console.log(
                    // sent (upar ke call / list ka hissa)
                    sent
                        // ternary: shart sach ho to ye value / UI
                        ? "Welcome email sent to " + user.email
                        // ternary: shart galat ho to ye value / UI
                        : "Welcome email not sent (check SMTP in .env)",
                // call ka end: console.log(...) ke arguments yahan khatam
                );
            // function ka end (yahan function band hota hai)
            });
        // if block ka end
        }

        // User nahi mila ya blocked hai to.
        if (!user || user.status === "blocked") {
            // 403 error json me bhejo.
            res.status(403).json({
                // message = "This account cannot sign in."
                message: "This account cannot sign in.",
            // object ka end
            });

            // Aage ka code mat chalao.
            return;
        // if block ka end
        }

        // cookies: JWT token banake cookie me set kiya.
        setToken(res, tokenFor(user));

        // json: login success response bhejo.
        res.json({
            // message = "Welcome back."
            message: "Welcome back.",
            // user: andar ka object shuru
            user: {
                // id = user._id
                id: user._id,
                // name = user.name
                name: user.name,
                // email = user.email
                email: user.email,
            // object ka end
            },
        // object ka end
        });
    // catch: try me error aaye to yahan aata hai
    } catch (error) {
        // catch: error aaya to yaha pakda.
        // 500 error json me bhejo.
        res.status(500).json({
            // message = "Could not verify the code."
            message: "Could not verify the code.",
        // object ka end
        });
    // catch block ka end
    }
// function ka end (yahan function band hota hai)
});

// Forgot password step 1: OTP bhejo (user hai ya nahi, ye bahar nahi batate)
router.post("/forgot", async (req, res) => {
    // try: yaha error aa sakta hai isliye try me rakha.
    try {
        // req.body: email nikala, chhota (lowercase) kiya aur extra space hataya.
        const email = String(req.body.email || "")
            // chain: pichle result par .toLowerCase call karte hain
            .toLowerCase()
            // chain: pichle result par .trim call karte hain
            .trim();

        // Email khaali hai to.
        if (!email) {
            // 400 error json me bhejo.
            res.status(400).json({
                // message = "Enter your email."
                message: "Enter your email.",
            // object ka end
            });

            // Aage ka code mat chalao.
            return;
        // if block ka end
        }

        // Database me user dhundho.
        const found = await User.findOne({ email: email });

        // Pehle devMode false rakha.
        let devMode = false;

        // User mila aur blocked nahi hai to.
        if (found && found.status !== "blocked") {
            // Reset ke liye OTP bhejo.
            const otp = await issueOtp(found, "reset");

            // Bahut zyada request (429) aayi to.
            if (!otp.ok && otp.status === 429) {
                // 429 error json me bhejo.
                res.status(429).json({
                    // message = otp.message
                    message: otp.message,
                // object ka end
                });

                // Aage ka code mat chalao.
                return;
            // if block ka end
            }

            // devMode ko true/false bana ke rakha.
            devMode = Boolean(otp.devMode);
        // if block ka end
        }

        // json: hamesha same message bhejo, taaki pata na chale email registered hai ya nahi.
        res.json({
            // message = "If this email has an account, a 6 di...
            message:
                // value: "If this email has an account, a 6 di...
                "If this email has an account, a 6 digit code has been sent.",
            // devMode = devMode
            devMode: devMode,
        // object ka end
        });
    // catch: try me error aaye to yahan aata hai
    } catch (error) {
        // catch: error aaya to yaha pakda.
        // 500 error json me bhejo.
        res.status(500).json({
            // message = "Could not send the code."
            message: "Could not send the code.",
        // object ka end
        });
    // catch block ka end
    }
// function ka end (yahan function band hota hai)
});

// Forgot password step 2: OTP + naya password
router.post("/reset", async (req, res) => {
    // try: yaha error aa sakta hai isliye try me rakha.
    try {
        // req.body: email, otp aur naya password nikale.
        const { email, otp, password } = req.body;

        // Teeno me se koi khaali hai to.
        if (!email || !otp || !password) {
            // 400 error json me bhejo.
            res.status(400).json({
                // message = "Enter the code and your new password."
                message:
                    // value: "Enter the code and your new password."
                    "Enter the code and your new password.",
            // object ka end
            });

            // Aage ka code mat chalao.
            return;
        // if block ka end
        }

        // Naya password 8 letters se chhota hai to.
        if (String(password).length < 8) {
            // 400 error json me bhejo.
            res.status(400).json({
                // message = "Use at least 8 characters for your n...
                message:
                    // value: "Use at least 8 characters for your n...
                    "Use at least 8 characters for your new password.",
            // object ka end
            });

            // Aage ka code mat chalao.
            return;
        // if block ka end
        }

        // OTP check karo (reset wala).
        const result = await checkOtp(email, "reset", otp);

        // OTP galat ya expire hai to.
        if (!result.ok) {
            // 401 error json me bhejo.
            res.status(401).json({
                // message = result.message
                message: result.message,
            // object ka end
            });

            // Aage ka code mat chalao.
            return;
        // if block ka end
        }

        // findOneAndUpdate: user ka password naye hash se badal diya.
        await User.findOneAndUpdate(
            // argument: { email: String(email).toLowerCase()....
            { email: String(email).toLowerCase().trim() },
            // argument: { $set: { password: await bcrypt.hash...
            {
                // $set: andar ka object shuru
                $set: {
                    // password = await bcrypt.hash( String(password), ...
                    password: await bcrypt.hash(
                        // String (upar ke call / list ka hissa)
                        String(password),
                        // argument: 12
                        12,
                    // call ka end: bcrypt.hash(...) ke arguments yahan khatam
                    ),
                // object ka end
                },
            // object ka end
            },
        // call ka end: User.findOneAndUpdate(...) ke arguments yahan khatam
        );

        // json: success message bhejo.
        res.json({
            // message = "Password changed. You can sign in wi...
            message:
                // value: "Password changed. You can sign in wi...
                "Password changed. You can sign in with your new password.",
        // object ka end
        });
    // catch: try me error aaye to yahan aata hai
    } catch (error) {
        // catch: error aaya to yaha pakda.
        // 500 error json me bhejo.
        res.status(500).json({
            // message = "Could not reset the password."
            message: "Could not reset the password.",
        // object ka end
        });
    // catch block ka end
    }
// function ka end (yahan function band hota hai)
});

// POST /api/auth/logout: token cookie hata kar user ko logout karta hai.
router.post("/logout", (req, res) => {
    // cookies: "token" cookie clear kar di (wahi options jo set karte waqt the).
    res.clearCookie("token", cookieOptions(false));

    // json: logout ka message bhejo.
    res.json({
        // message = "Signed out."
        message: "Signed out.",
    // object ka end
    });
// function ka end (yahan function band hota hai)
});

// Kahan call hota hai: publicUser: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// User ka sirf safe data (password ke bina) bahar bhejne wala function. /me aur /profile me use hota hai.
function publicUser(user) {
    // Sirf zaroori fields wala object wapas bhejo.
    return {
        // id = user._id
        id: user._id,
        // name = user.name
        name: user.name,
        // email = user.email
        email: user.email,
        // role = user.role
        role: user.role,
        // phone = user.phone
        phone: user.phone,
        // countryCode = user.countryCode
        countryCode: user.countryCode,
        // avatar = user.avatar || ""
        avatar: user.avatar || "",
        // preferredLanguage = user.preferredLanguage
        preferredLanguage: user.preferredLanguage,
        // preferredCurrency = user.preferredCurrency
        preferredCurrency: user.preferredCurrency,
    // object ka end
    };
// function ka end (yahan function band hota hai)
}

// GET /api/auth/me: logged in user ka data deta hai. protect middleware pehle login check karta hai.
router.get("/me", protect, (req, res) => {
    // json: req.user (protect se aaya) ka public data bhejo.
    res.json({
        // user = publicUser(req.user)
        user: publicUser(req.user),
    // object ka end
    });
// function ka end (yahan function band hota hai)
});

// Profile page ka "Save profile" button yahan save karta hai
router.put("/profile", protect, async (req, res) => {
    // try: yaha error aa sakta hai isliye try me rakha.
    try {
        // req.body: frontend se aaya data.
        const body = req.body;

        // Naam string bana ke extra space hataya.
        const name = String(body.name || "").trim();

        // Phone string bana ke extra space hataya.
        const phone = String(body.phone || "").trim();

        // Country code string bana ke extra space hataya.
        const countryCode = String(
            // body (upar ke call / list ka hissa)
            body.countryCode || "",
        // call ka end: String(...) ke arguments yahan khatam
        ).trim();

        // Avatar (photo) string bana li.
        const avatar = String(body.avatar || "");

        // Naam khaali hai to.
        if (!name) {
            // 400 error json me bhejo.
            res.status(400).json({
                // message = "Please enter your name."
                message: "Please enter your name.",
            // object ka end
            });

            // Aage ka code mat chalao.
            return;
        // if block ka end
        }

        // Phone diya hai par galat hai to.
        if (
            // phone (upar ke call / list ka hissa)
            phone &&
            // (!onlyDigits(phone) ||
            (!onlyDigits(phone) ||
                // phone (upar ke call / list ka hissa)
                phone.length < 6 ||
                // phone (upar ke call / list ka hissa)
                phone.length > 14)
        // if ka end
        ) {
            // 400 error json me bhejo.
            res.status(400).json({
                // message = "Enter a valid phone number (digits o...
                message:
                    // value: "Enter a valid phone number (digits o...
                    "Enter a valid phone number (digits only).",
            // object ka end
            });

            // Aage ka code mat chalao.
            return;
        // if block ka end
        }

        // Country code diya hai par galat hai to.
        if (countryCode && !validCountryCode(countryCode)) {
            // 400 error json me bhejo.
            res.status(400).json({
                // message = "Invalid country code."
                message: "Invalid country code.",
            // object ka end
            });

            // Aage ka code mat chalao.
            return;
        // if block ka end
        }

        // Avatar image nahi hai ya bahut bada hai to.
        if (
            // avatar (upar ke call / list ka hissa)
            avatar &&
            // (!avatar.startsWith("data:image/") ||
            (!avatar.startsWith("data:image/") ||
                // avatar (upar ke call / list ka hissa)
                avatar.length > 600000)
        // if ka end
        ) {
            // 400 error json me bhejo.
            res.status(400).json({
                // message = "Profile photo is invalid or too large."
                message:
                    // value: "Profile photo is invalid or too large."
                    "Profile photo is invalid or too large.",
            // object ka end
            });

            // Aage ka code mat chalao.
            return;
        // if block ka end
        }

        // findOneAndUpdate: logged in user ki profile update ki aur naya user wapas liya.
        const user = await User.findOneAndUpdate(
            // argument: { _id: req.user._id }
            { _id: req.user._id },
            // argument: { $set: { name: name, phone: phone, c...
            {
                // $set: andar ka object shuru
                $set: {
                    // name = name
                    name: name,
                    // phone = phone
                    phone: phone,
                    // countryCode = phone ? countryCode : ""
                    countryCode: phone ? countryCode : "",
                    // avatar = avatar
                    avatar: avatar,
                    // preferredLanguage = String( body.preferredLanguage || "en...
                    preferredLanguage: String(
                        // body (upar ke call / list ka hissa)
                        body.preferredLanguage || "en",
                    // call ka end: String(...) ke arguments yahan khatam
                    ).slice(0, 10),
                    // preferredCurrency = String( body.preferredCurrency || "IN...
                    preferredCurrency: String(
                        // body (upar ke call / list ka hissa)
                        body.preferredCurrency || "INR",
                    // call ka end: String(...) ke arguments yahan khatam
                    ).slice(0, 5),
                // object ka end
                },
            // object ka end
            },
            // argument: { new: true }
            { new: true },
        // call ka end: User.findOneAndUpdate(...) ke arguments yahan khatam
        );

        // json: success message aur updated user bhejo.
        res.json({
            // message = "Profile saved."
            message: "Profile saved.",
            // user = publicUser(user)
            user: publicUser(user),
        // object ka end
        });
    // catch: try me error aaye to yahan aata hai
    } catch (error) {
        // catch: error aaya to yaha pakda.
        // 500 error json me bhejo.
        res.status(500).json({
            // message = "Could not save profile."
            message: "Could not save profile.",
        // object ka end
        });
    // catch block ka end
    }
// function ka end (yahan function band hota hai)
});

// Ye export hoti hai, ab ise server.js me require kiya jata hai (app.use("/api/auth", ...)).

// Account-delete me hatane wale models.
const TravelDocument = require("../models/TravelDocument");
const Trip = require("../models/Trip");
const Expense = require("../models/Expense");
const Journal = require("../models/Journal");
const Chat = require("../models/Chat");
const Notification = require("../models/Notification");
const PackingList = require("../models/PackingList");
const PriceAlert = require("../models/PriceAlert");
const Otp = require("../models/Otp");

// PUT /api/auth/password: purana password sahi ho to naya password set karta hai.
router.put("/password", protect, async (req, res) => {
    // try: bcrypt ya database me error aa sakta hai.
    try {
        // req.body se dono password.
        const current = String(req.body.currentPassword || "");
        const next = String(req.body.newPassword || "");
        // Naya password 8 se chhota nahi hona chahiye.
        if (next.length < 8) {
            res.status(400).json({ message: "Naya password kam se kam 8 characters ka rakho." });
            return;
        }
        // Naya password purane jaisa nahi hona chahiye.
        if (next === current) {
            res.status(400).json({ message: "Naya password purane se alag rakho." });
            return;
        }
        // Purana password check.
        if (!(await bcrypt.compare(current, req.user.password))) {
            res.status(401).json({ message: "Purana password galat hai." });
            return;
        }
        // updateOne: naya hash save.
        await User.updateOne({ _id: req.user._id }, { $set: { password: await bcrypt.hash(next, 12) } });
        // Jawab.
        res.json({ message: "Password badal diya gaya." });
    } catch (error) {
        // Error.
        res.status(500).json({ message: "Password badla nahi ja saka." });
    }
});

// POST /api/auth/email/request: naya email dene par us email par OTP bhejta hai (password zaruri).
router.post("/email/request", protect, async (req, res) => {
    // try: database ya email me error aa sakta hai.
    try {
        // Naya email aur password.
        const newEmail = String(req.body.newEmail || "").trim().toLowerCase();
        const password = String(req.body.password || "");
        // Email ka simple format check.
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newEmail)) {
            res.status(400).json({ message: "Sahi email likho." });
            return;
        }
        // Wahi email to nahi.
        if (newEmail === req.user.email) {
            res.status(400).json({ message: "Ye aapka abhi ka email hai." });
            return;
        }
        // Password check.
        if (!(await bcrypt.compare(password, req.user.password))) {
            res.status(401).json({ message: "Password galat hai." });
            return;
        }
        // Naya email pehle se kisi ka to nahi.
        if (await User.findOne({ email: newEmail })) {
            res.status(409).json({ message: "Is email ka account pehle se hai." });
            return;
        }
        // OTP naye email par bhejo.
        const otp = await issueOtp({ name: req.user.name, email: newEmail }, "email", {});
        // OTP nahi ban paya.
        if (otp.ok === false) {
            res.status(otp.status || 503).json({ message: otp.message });
            return;
        }
        // Jawab.
        res.json({ message: otp.devMode ? "Email set up nahi hai, OTP backend terminal me print hua hai." : "Naye email par 6 digit code bheja gaya hai.", devMode: Boolean(otp.devMode) });
    } catch (error) {
        // Error.
        res.status(500).json({ message: "Email change shuru nahi ho paya." });
    }
});

// POST /api/auth/email/verify: OTP sahi ho to email badal deta hai.
router.post("/email/verify", protect, async (req, res) => {
    // try: database error aa sakta hai.
    try {
        // Naya email aur OTP.
        const newEmail = String(req.body.newEmail || "").trim().toLowerCase();
        // checkOtp se code check.
        const result = await checkOtp(newEmail, "email", req.body.otp);
        // Galat code.
        if (!result.ok) {
            res.status(401).json({ message: result.message });
            return;
        }
        // Dobara check ki email abhi bhi khaali hai.
        if (await User.findOne({ email: newEmail })) {
            res.status(409).json({ message: "Is email ka account pehle se hai." });
            return;
        }
        // findOneAndUpdate: email badlo.
        const user = await User.findOneAndUpdate({ _id: req.user._id }, { $set: { email: newEmail } }, { new: true });
        // Jawab.
        res.json({ message: "Email badal diya gaya.", user: publicUser(user) });
    } catch (error) {
        // Error.
        res.status(500).json({ message: "Email badla nahi ja saka." });
    }
});

// DELETE /api/auth/account: password aur "DELETE" likhne par account aur personal data hata deta hai.
router.delete("/account", protect, async (req, res) => {
    // try: database error aa sakta hai.
    try {
        // Admin account ko yahan se delete nahi karte.
        if (req.user.role === "admin") {
            res.status(403).json({ message: "Admin account yahan se delete nahi hota." });
            return;
        }
        // Password check.
        if (!(await bcrypt.compare(String(req.body.password || ""), req.user.password))) {
            res.status(401).json({ message: "Password galat hai." });
            return;
        }
        // "DELETE" likhna zaruri.
        if (String(req.body.confirm || "").trim() !== "DELETE") {
            res.status(400).json({ message: "Confirm ke liye DELETE likho." });
            return;
        }
        // User ka personal data hatao (bookings accounts ke record ke liye rehti hain).
        const id = req.user._id;
        await Promise.all([
            TravelDocument.deleteMany({ user: id }),
            Trip.deleteMany({ user: id }),
            Expense.deleteMany({ user: id }),
            Journal.deleteMany({ user: id }),
            Chat.deleteMany({ user: id }),
            Notification.deleteMany({ user: id }),
            PackingList.deleteMany({ user: id }),
            PriceAlert.deleteMany({ user: id }),
            Otp.deleteMany({ email: req.user.email }),
        ]);
        // User khud hatao.
        await User.deleteOne({ _id: id });
        // Login cookie hatao.
        res.clearCookie("token", cookieOptions(false));
        // Jawab.
        res.json({ message: "Aapka account delete kar diya gaya." });
    } catch (error) {
        // Error.
        res.status(500).json({ message: "Account delete nahi ho paya." });
    }
});

module.exports = router;
