// File: backend/routes/payments.js
// Kaam: Express router: /api/payments ke endpoints (GET /status, POST /create-order, POST /verify) yahan likhe hain.
// Kahan call hoti hai: backend/server.js
// Export: module.exports = router.

// require: express ko package "express" se laate hain
const express = require("express");
// require: User ko project ki file "../models/User" se laate hain
const User = require("../models/User");
// require: { protect } ko project ki file "../middleware/auth" se laate hain
const { protect } = require("../middleware/auth");
// require: razorpay ko project ki file "../services/razorpay" se laate hain
const razorpay = require("../services/razorpay");

// router naam ka variable banate hain: express.Router()
const router = express.Router();

// plans naam ka object (key: value ka data) banate hain
const plans = {
    // monthly: andar ka object shuru
    monthly: { amount: 199, name: "RK World Premium Monthly" },
    // yearly: andar ka object shuru
    yearly: { amount: 1999, name: "RK World Premium Yearly" },
    // object ka end
};

// Route GET /status: is URL par request aane par ye chalta hai
router.get("/status", async (req, res) => {
    // try: yahan error aa sakta hai, isliye try me chalate hain
    try {
        // async/await: jawab aane tak ruk kar info me rakhte hain
        const info = await razorpay.checkKeys();
        // json: client ko JSON jawab bhejte hain
        res.json({
            // configured = info.configured
            configured: info.configured,
            // ok = info.ok
            ok: info.ok,
            // mode = info.mode || ""
            mode: info.mode || "",
            // keyId = info.keyId || ""
            keyId: info.keyId || "",
            // message = info.message
            message: info.message,
            // object ka end
        });
        // catch: try me error aaye to yahan aata hai
    } catch (error) {
        // json: client ko JSON jawab bhejte hain
        res.status(500).json({
            // message = "Razorpay check nahi ho paya."
            message: "Razorpay check nahi ho paya.",
            // object ka end
        });
        // catch block ka end
    }
    // function ka end (yahan function band hota hai)
});

// Route POST /create-order: is URL par request aane par ye chalta hai
router.post("/create-order", protect, async (req, res) => {
    // try: yahan error aa sakta hai, isliye try me chalate hain
    try {
        // if: agar !razorpay.isConfigured() to neeche ka kaam hota hai
        if (!razorpay.isConfigured()) {
            // json: client ko JSON jawab bhejte hain
            res.status(503).json({
                // message = "Razorpay keys backend/.env me nahi m...
                message:
                    // value: "Razorpay keys backend/.env me nahi m...
                    "Razorpay keys backend/.env me nahi mili (RAZORPAY_KEY_ID aur RAZORPAY_KEY_SECRET).",
                // object ka end
            });
            // return: function yahin rok dete hain
            return;
            // if block ka end
        }
        // plan naam ka variable banate hain: plans[req.body.plan]
        const plan = plans[req.body.plan];
        // if: agar !plan to neeche ka kaam hota hai
        if (!plan) {
            // json: client ko JSON jawab bhejte hain
            res.status(400).json({
                // message = "Choose a valid subscription plan."
                message: "Choose a valid subscription plan.",
                // object ka end
            });
            // return: function yahin rok dete hain
            return;
            // if block ka end
        }
        // async/await: jawab aane tak ruk kar order me rakhte hain
        const order = await razorpay.createOrder(
            // plan (upar ke call / list ka hissa)
            plan.amount,
            // value: "vx_"
            "vx_" + Date.now(),
            // argument: { userId: String(req.user._id), plan:...
            {
                // userId = String(req.user._id)
                userId: String(req.user._id),
                // plan = req.body.plan
                plan: req.body.plan,
                // object ka end
            },
            // call ka end: razorpay.createOrder(...) ke arguments yahan khatam
        );
        // json: client ko JSON jawab bhejte hain
        res.json({
            // order = order
            order: order,
            // keyId = razorpay.credentials().keyId
            keyId: razorpay.credentials().keyId,
            // plan = req.body.plan
            plan: req.body.plan,
            // name = plan.name
            name: plan.name,
            // object ka end
        });
        // catch: try me error aaye to yahan aata hai
    } catch (error) {
        // console: terminal / browser console me likhte hain
        console.log(
            // value: "Razorpay create-order failed: "
            "Razorpay create-order failed: " + error.message,
            // call ka end: console.log(...) ke arguments yahan khatam
        );
        // json: client ko JSON jawab bhejte hain
        res.status(502).json({
            // message = error.message || "Payment service una...
            message:
                // error (upar ke call / list ka hissa)
                error.message || "Payment service unavailable.",
            // object ka end
        });
        // catch block ka end
    }
    // function ka end (yahan function band hota hai)
});

// Route POST /verify: is URL par request aane par ye chalta hai
router.post("/verify", protect, async (req, res) => {
    // try: yahan error aa sakta hai, isliye try me chalate hain
    try {
        // req.body: client ka bheja hua data { razorpay_order_id, razorpay_payment_id, razorpay_signature, plan } me nikalte hain
        const {
            // razorpay_order_id ko object se nikal kar variable banate hain
            razorpay_order_id,
            // razorpay_payment_id ko object se nikal kar variable banate hain
            razorpay_payment_id,
            // razorpay_signature ko object se nikal kar variable banate hain
            razorpay_signature,
            // plan ko object se nikal kar variable banate hain
            plan,
            // object ka end
        } = req.body;
        // if: agar !plans[plan] || !razorpay_order_id || !razorpay_payment_id || !razo... to neeche ka kaam hota hai
        if (
            // !plans[plan] ||
            !plans[plan] ||
            // !razorpay_order_id ||
            !razorpay_order_id ||
            // !razorpay_payment_id ||
            !razorpay_payment_id ||
            // !razorpay_signature
            !razorpay_signature
            // if ka end
        ) {
            // json: client ko JSON jawab bhejte hain
            res.status(400).json({
                // message = "Payment verification details are inc...
                message:
                    // value: "Payment verification details are inc...
                    "Payment verification details are incomplete.",
                // object ka end
            });
            // return: function yahin rok dete hain
            return;
            // if block ka end
        }
        // if: agar !razorpay.verifySignature( razorpay_order_id, razorpay_payment_id, ... to neeche ka kaam hota hai
        if (
            // !razorpay.verifySignature(
            !razorpay.verifySignature(
                // argument: razorpay_order_id
                razorpay_order_id,
                // argument: razorpay_payment_id
                razorpay_payment_id,
                // argument: razorpay_signature
                razorpay_signature,
                // call ka end: razorpay.verifySignature(...) ke arguments yahan khatam
            )
            // if ka end
        ) {
            // json: client ko JSON jawab bhejte hain
            res.status(400).json({
                // message = "Payment signature verification failed."
                message:
                    // value: "Payment signature verification failed."
                    "Payment signature verification failed.",
                // object ka end
            });
            // return: function yahin rok dete hain
            return;
            // if block ka end
        }
        // async/await: jawab aane tak ruk kar order me rakhte hain
        const order = await razorpay.fetchOrder(
            // argument: razorpay_order_id
            razorpay_order_id,
            // call ka end: razorpay.fetchOrder(...) ke arguments yahan khatam
        );
        // if: agar String(order.notes && order.notes.userId) !== String(req.user._id) ... to neeche ka kaam hota hai
        if (
            // String (upar ke call / list ka hissa)
            String(order.notes && order.notes.userId) !==
                // String (upar ke call / list ka hissa)
                String(req.user._id) ||
            // (order.notes && order.notes.plan) !== plan ||
            (order.notes && order.notes.plan) !== plan ||
            // order (upar ke call / list ka hissa)
            order.status !== "paid"
            // if ka end
        ) {
            // json: client ko JSON jawab bhejte hain
            res.status(400).json({
                // message = "This payment order does not match yo...
                message:
                    // value: "This payment order does not match yo...
                    "This payment order does not match your account or is not paid.",
                // object ka end
            });
            // return: function yahin rok dete hain
            return;
            // if block ka end
        }
        // expiresAt ke liye naya Date object banate hain
        const expiresAt = new Date();
        // expiresAt.setDate ko call karte hain
        expiresAt.setDate(
            // expiresAt (upar ke call / list ka hissa)
            expiresAt.getDate() +
                // argument: expiresAt.getDate() + (plan === "year...
                (plan === "yearly" ? 365 : 30),
            // call ka end: expiresAt.setDate(...) ke arguments yahan khatam
        );
        // findOneAndUpdate: document dhundh kar update karte hain (async/await: jawab aane tak ruk kar user me rakhte hain)
        const user = await User.findOneAndUpdate(
            // argument: { _id: req.user._id }
            { _id: req.user._id },
            // argument: { $set: { subscription: { plan: plan,...
            {
                // $set: andar ka object shuru
                $set: {
                    // subscription: andar ka object shuru
                    subscription: {
                        // plan = plan
                        plan: plan,
                        // status = "active"
                        status: "active",
                        // paymentId = razorpay_payment_id
                        paymentId: razorpay_payment_id,
                        // expiresAt = expiresAt
                        expiresAt: expiresAt,
                        // object ka end
                    },
                    // object ka end
                },
                // object ka end
            },
            // argument: { new: true }
            { new: true },
            // call ka end: User.findOneAndUpdate(...) ke arguments yahan khatam
        );
        // json: client ko JSON jawab bhejte hain
        res.json({
            // message = "Payment verified. Premium activated."
            message: "Payment verified. Premium activated.",
            // subscription = user.subscription
            subscription: user.subscription,
            // object ka end
        });
        // catch: try me error aaye to yahan aata hai
    } catch (error) {
        // console: terminal / browser console me likhte hain
        console.log("Razorpay verify failed: " + error.message);
        // json: client ko JSON jawab bhejte hain
        res.status(500).json({
            // message = "Could not verify payment."
            message: "Could not verify payment.",
            // object ka end
        });
        // catch block ka end
    }
    // function ka end (yahan function band hota hai)
});

// module.exports: ye export hoti hai, dusri files isse require karti hain
module.exports = router;
