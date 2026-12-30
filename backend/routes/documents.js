// File: backend/routes/documents.js
// Kaam: User ke travel documents (passport, visa, aadhaar etc.) ko save, dekhna, update aur delete karna.
//       Document number encrypt hokar save hota hai aur browser ko sirf masked number jata hai.
// Kahan call hoti hai: backend/server.js me app.use("/api/documents", require("./routes/documents")) se.
// Export: module.exports = router. Ye router server.js me require hokar "/api/documents" par lagta hai.

// express package se Router banane ke liye express import kiya
const express = require("express");
// models/TravelDocument.js se TravelDocument model aata hai, isse database me documents save/find hote hain
const TravelDocument = require("../models/TravelDocument");
// middleware/auth.js se protect aata hai, ye check karta hai ki user login hai ya nahi
const { protect } = require("../middleware/auth");
// services/secret.js se encryptText (number encrypt karne ke liye) aur maskNumber (number chhupane ke liye) aate hain
const {
    // encryptText ko object se nikal kar variable banate hain
    encryptText,
    // maskNumber ko object se nikal kar variable banate hain
    maskNumber,
// object ka end
} = require("../services/secret");

// Naya router bana rahe hain, isme saare document routes judenge
const router = express.Router();

// Allowed document types ki list (enum jaisa kaam karti hai)
const types = [
    // Driving licence type
    "driving_licence",
    // Passport type
    "passport",
    // Visa type
    "visa",
    // Aadhaar type
    "aadhaar",
    // PAN type
    "pan",
    // Voter ID type
    "voter_id",
    // National ID type
    "national_id",
    // ID card type
    "id_card",
    // Vehicle RC type
    "vehicle_rc",
    // Travel insurance type
    "travel_insurance",
    // Vaccination type
    "vaccination",
    // Baaki sab ke liye other type
    "other",
// list (array) ka end
];

// Kahan call hota hai: publicDocument: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// Browser ko number kabhi poora nahi bhejte, sirf aakhri 4 character
// publicDocument function: database ke document se safe object banata hai jo browser ko bhej sakte hain
function publicDocument(doc, withPhoto) {
    // Browser ko bhejne wala chhota object
    const item = {
        // Document ki id
        id: doc._id,
        // Document ka type
        type: doc.type,
        // Document holder ka naam
        holderName: doc.holderName,
        // Number masked form me (poora number nahi)
        maskedNumber: maskNumber(
            // doc (upar ke call / list ka hissa)
            doc.numberLength,
            // doc (upar ke call / list ka hissa)
            doc.lastChars,
        // call ka end: maskNumber(...) ke arguments yahan khatam
        ),
        // Country ka naam
        country: doc.country,
        // Note, agar nahi hai to khaali string
        note: doc.note || "",
        // Issue date
        issueDate: doc.issueDate,
        // Expiry date
        expiryDate: doc.expiryDate,
        // Photo hai ya nahi (true/false)
        hasPhoto: Boolean(doc.photo),
    // object ka end
    };

    // if: agar photo bhi chahiye to
    if (withPhoto) {
        // Photo item me jod di
        item.photo = doc.photo;
    // if block ka end
    }

    // Taiyar object wapas bheja
    return item;
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: readBody: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// readBody function: req.body se data nikal kar saaf (trim, slice) karta hai
function readBody(body) {
    // req.body ka number string banaya, trim kiya aur max 40 character rakhe
    const number = String(body.number || "")
        // chain: pichle result par .trim call karte hain
        .trim()
        // .slice: list ke items par kaam karta hai
        .slice(0, 40);

    // Saaf kiya hua data object wapas bhejte hain
    return {
        // Type string me
        type: String(body.type || ""),
        // Holder name max 80 character
        holderName: String(body.holderName || "")
            // chain: pichle result par .trim call karte hain
            .trim()
            // .slice: list ke items par kaam karta hai
            .slice(0, 80),
        // Upar nikala hua number
        number: number,
        // Country max 60 character
        country: String(body.country || "")
            // chain: pichle result par .trim call karte hain
            .trim()
            // .slice: list ke items par kaam karta hai
            .slice(0, 60),
        // Note max 120 character
        note: String(body.note || "")
            // chain: pichle result par .trim call karte hain
            .trim()
            // .slice: list ke items par kaam karta hai
            .slice(0, 120),
        // Issue date max 10 character (YYYY-MM-DD)
        issueDate: String(body.issueDate || "").slice(0, 10),
        // Expiry date max 10 character
        expiryDate: String(body.expiryDate || "").slice(0, 10),
        // Photo (base64 data) string me
        photo: String(body.photo || ""),
    // object ka end
    };
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: problemWith: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// problemWith function: data me galti ho to message deta hai, sab theek ho to khaali string
function problemWith(data, needNumber) {
    // if: type allowed list me nahi hai to
    if (!types.includes(data.type)) {
        // Galti ka message
        return "Choose a document type.";
    // if block ka end
    }

    // if: number zaroori hai aur 4 se kam character ka hai to
    if (needNumber && data.number.length < 4) {
        // Galti ka message
        return "Enter the full document number.";
    // if block ka end
    }

    // if: photo hai lekin image nahi hai ya bahut badi hai to
    if (
        // data (upar ke call / list ka hissa)
        data.photo &&
        // (!data.photo.startsWith("data:image/") ||
        (!data.photo.startsWith("data:image/") ||
            // data (upar ke call / list ka hissa)
            data.photo.length > 900000)
    // if ka end
    ) {
        // Galti ka message
        return "The photo is invalid or too large.";
    // if block ka end
    }

    // Koi galti nahi, khaali string
    return "";
// function ka end (yahan function band hota hai)
}

// GET /api/documents: login user ke saare documents ki list (photo ke bina)
router.get("/", protect, async (req, res) => {
    // try: yaha error aa sakta hai isliye try me rakha
    try {
        // async/await: database se user ke documents naye se purane order me liye
        const list = await TravelDocument.find({
            // user = req.user._id
            user: req.user._id,
        // object ka end
        }).sort({ createdAt: -1 });
        // json: har document ko safe form me badal kar bheja
        res.json({
            // documents = list.map((doc) => publicDocument(doc,...
            documents: list.map((doc) =>
                // publicDocument (upar ke call / list ka hissa)
                publicDocument(doc, false),
            // call ka end: list.map(...) ke arguments yahan khatam
            ),
        // object ka end
        });
    // catch: try me error aaye to yahan aata hai
    } catch (error) {
        // catch: error aaye to ye chalega
        // json: 500 error ka message
        res.status(500).json({
            // message = "Could not load documents."
            message: "Could not load documents.",
        // object ka end
        });
    // catch block ka end
    }
// function ka end (yahan function band hota hai)
});

// Ek document ki photo dekhne ke liye (sirf owner)
// GET /api/documents/:id: ek document photo ke saath
router.get("/:id", protect, async (req, res) => {
    // try: yaha error aa sakta hai isliye try me rakha
    try {
        // params: URL se id leke sirf us user ka document dhundha
        const doc = await TravelDocument.findOne({
            // _id = req.params.id
            _id: req.params.id,
            // user = req.user._id
            user: req.user._id,
        // object ka end
        });

        // if: document nahi mila to
        if (!doc) {
            // json: 404 ka message
            res.status(404).json({
                // message = "Document not found."
                message: "Document not found.",
            // object ka end
            });
            // Function yahin rok diya
            return;
        // if block ka end
        }

        // json: document photo ke saath bheja
        res.json({ document: publicDocument(doc, true) });
    // catch: try me error aaye to yahan aata hai
    } catch (error) {
        // catch: error aaye to ye chalega
        // json: 500 error ka message
        res.status(500).json({
            // message = "Could not load the document."
            message: "Could not load the document.",
        // object ka end
        });
    // catch block ka end
    }
// function ka end (yahan function band hota hai)
});

// POST /api/documents: naya document save karna
router.post("/", protect, async (req, res) => {
    // try: yaha error aa sakta hai isliye try me rakha
    try {
        // req.body ka data saaf karke liya
        const data = readBody(req.body);
        // Data me galti hai ya nahi check ki (number zaroori hai)
        const problem = problemWith(data, true);

        // if: galti mili to
        if (problem) {
            // json: 400 ke saath galti ka message
            res.status(400).json({ message: problem });
            // Function yahin rok diya
            return;
        // if block ka end
        }

        // Model.create: database me naya document banaya
        const doc = await TravelDocument.create({
            // Document kis user ka hai
            user: req.user._id,
            // Type
            type: data.type,
            // Holder name
            holderName: data.holderName,
            // Number encrypt karke save kiya
            numberEncrypted: encryptText(data.number),
            // Number ke aakhri 4 character
            lastChars: data.number.slice(-4),
            // Number ki lambai
            numberLength: data.number.length,
            // Country
            country: data.country,
            // Note
            note: data.note,
            // Issue date
            issueDate: data.issueDate,
            // Expiry date
            expiryDate: data.expiryDate,
            // Photo
            photo: data.photo,
        // object ka end
        });

        // json: 201 ke saath saved document (photo ke bina) bheja
        res.status(201).json({
            // message = "Document saved."
            message: "Document saved.",
            // document = publicDocument(doc, false)
            document: publicDocument(doc, false),
        // object ka end
        });
    // catch: try me error aaye to yahan aata hai
    } catch (error) {
        // catch: error aaye to ye chalega
        // json: 500 error ka message
        res.status(500).json({
            // message = "Could not save the document."
            message: "Could not save the document.",
        // object ka end
        });
    // catch block ka end
    }
// function ka end (yahan function band hota hai)
});

// PUT /api/documents/:id: document update karna
router.put("/:id", protect, async (req, res) => {
    // try: yaha error aa sakta hai isliye try me rakha
    try {
        // req.body ka data saaf karke liya
        const data = readBody(req.body);
        // Data me galti hai ya nahi check ki (number zaroori nahi)
        const problem = problemWith(data, false);

        // if: galti mili to
        if (problem) {
            // json: 400 ke saath galti ka message
            res.status(400).json({ message: problem });
            // Function yahin rok diya
            return;
        // if block ka end
        }

        // Jo fields hamesha badal sakte hain unka object
        const changes = {
            // Type
            type: data.type,
            // Holder name
            holderName: data.holderName,
            // Country
            country: data.country,
            // Note
            note: data.note,
            // Issue date
            issueDate: data.issueDate,
            // Expiry date
            expiryDate: data.expiryDate,
        // object ka end
        };

        // Number sirf tab badalta hai jab user naya number likhe
        // if: user ne naya number bheja hai to
        if (data.number) {
            // if: number 4 character se chhota hai to
            if (data.number.length < 4) {
                // json: 400 ka message
                res.status(400).json({
                    // message = "Enter the full document number."
                    message: "Enter the full document number.",
                // object ka end
                });
                // Function yahin rok diya
                return;
            // if block ka end
            }

            // Naya number encrypt karke changes me daala
            changes.numberEncrypted = encryptText(data.number);
            // Naye number ke aakhri 4 character
            changes.lastChars = data.number.slice(-4);
            // Naye number ki lambai
            changes.numberLength = data.number.length;
        // if block ka end
        }

        // if: nayi photo aayi hai to
        if (data.photo) {
            // Photo changes me daali
            changes.photo = data.photo;
        // if block ka end
        }

        // findOneAndUpdate: sirf is user ka document dhundh kar update kiya, new: true se naya data wapas milta hai
        const doc = await TravelDocument.findOneAndUpdate(
            // params: id aur user se document dhundha
            { _id: req.params.id, user: req.user._id },
            // $set se sirf changes wale fields badle
            { $set: changes },
            // Update ke baad wala document wapas do
            { new: true },
        // call ka end: TravelDocument.findOneAndUp...(...) ke arguments yahan khatam
        );

        // if: document nahi mila to
        if (!doc) {
            // json: 404 ka message
            res.status(404).json({
                // message = "Document not found."
                message: "Document not found.",
            // object ka end
            });
            // Function yahin rok diya
            return;
        // if block ka end
        }

        // json: updated document bheja
        res.json({
            // message = "Document updated."
            message: "Document updated.",
            // document = publicDocument(doc, false)
            document: publicDocument(doc, false),
        // object ka end
        });
    // catch: try me error aaye to yahan aata hai
    } catch (error) {
        // catch: error aaye to ye chalega
        // json: 500 error ka message
        res.status(500).json({
            // message = "Could not update the document."
            message: "Could not update the document.",
        // object ka end
        });
    // catch block ka end
    }
// function ka end (yahan function band hota hai)
});

// DELETE /api/documents/:id: document delete karna
router.delete("/:id", protect, async (req, res) => {
    // try: yaha error aa sakta hai isliye try me rakha
    try {
        // params: id aur user se document delete kiya
        await TravelDocument.deleteOne({
            // _id = req.params.id
            _id: req.params.id,
            // user = req.user._id
            user: req.user._id,
        // object ka end
        });
        // json: delete hone ka message
        res.json({ message: "Document deleted." });
    // catch: try me error aaye to yahan aata hai
    } catch (error) {
        // catch: error aaye to ye chalega
        // json: 500 error ka message
        res.status(500).json({
            // message = "Could not delete the document."
            message: "Could not delete the document.",
        // object ka end
        });
    // catch block ka end
    }
// function ka end (yahan function band hota hai)
});

// Ye export hoti hai, ab ise backend/server.js me require kiya jata hai
module.exports = router;
