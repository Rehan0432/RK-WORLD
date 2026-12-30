// File: backend/routes/rag.js
// Kaam: PDF upload (multer se) aur uske upar sawal-jawab (RAG): pdf upload, ask, documents ki list aur document delete.
// Kahan call hoti hai: server.js me app.use("/api/rag", require("./routes/rag")) se lagayi jati hai.
// Kya export karti hai: router (express Router) - ye server.js me /api/rag par use hota hai.

// express package se express aata hai, router banane ke liye
const express = require("express");

// multer package se multer aata hai, PDF file upload karne ke liye
const multer = require("multer");

// path: node ka built-in module, folder ka path banane ke liye
const path = require("path");

// fs: node ka built-in module, folder check/banane ke liye
const fs = require("fs");

// middleware/auth.js se protect aa raha hai, login check karne ke liye
const { protect } = require("../middleware/auth");

// rag/controllers/RagController.js se RagController aa raha hai, pdfCreate/ask/listDocuments/deleteDocument ke functions ke liye
const {
    // RagController ko object se nikal kar variable banate hain
    RagController,
// object ka end
} = require("../rag/controllers/RagController");

// router: is file ke saare routes yaha jodenge
const router = express.Router();

// uploadPath: PDF files kahan save hongi (Vercel par /tmp writable hai)
const uploadPath = process.env.VERCEL ? "/tmp/rk-rag-uploads" : path.join(__dirname, "../rag/uploads");

// multer: disk par file kahan aur kis naam se save hogi
const storage = multer.diskStorage({
    // destination: file kis folder me jayegi
    destination: function (req, file, cb) {
        if (!fs.existsSync(uploadPath)) {
            fs.mkdirSync(uploadPath, { recursive: true });
        }
        // upload folder batao
        cb(null, uploadPath);
    // function ka end (yahan function band hota hai)
    },

    // filename: file ka naam kya hoga
    filename: function (req, file, cb) {
        // safeName: naam chhote letters me, galat characters ko _ se badlo
        const safeName = file.originalname
            // chain: pichle result par .toLowerCase call karte hain
            .toLowerCase()
            // chain: pichle result par .replace call karte hain
            .replace(/[^a-z0-9._-]/g, "_");
        // time aur safeName jodkar naam do
        cb(null, Date.now() + "-" + safeName);
    // function ka end (yahan function band hota hai)
    },
// object ka end
});

// Kahan call hota hai: fileFilter: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// fileFilter: sirf PDF file allow karta hai
const fileFilter = (req, file, cb) => {
    // if: agar file PDF hai
    if (file.mimetype === "application/pdf") {
        // file allow karo
        cb(null, true);
    // if block ka end
    }
    // else: PDF nahi hai
    else {
        // error ke saath file reject karo
        cb(new Error("Only PDF files are allowed"), false);
    // if block ka end
    }
// function ka end (yahan function band hota hai)
};

// upload: multer ka final setup (storage, filter aur max size 15 MB)
const upload = multer({
    // storage = storage
    storage: storage,
    // fileFilter = fileFilter
    fileFilter: fileFilter,
    // limits: andar ka object shuru
    limits: { fileSize: 15 * 1024 * 1024 },
// object ka end
});

// Kahan call hota hai: uploadPdf: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// multer ke errors ko JSON me convert karta hai
function uploadPdf(req, res, next) {
    // multer: "pdf" naam ki ek file upload karo
    upload.single("pdf")(req, res, function (error) {
        // if: agar upload me error aaya
        if (error) {
            // 400 status ke saath json message bhejo
            res.status(400).json({
                // status = false
                status: false,
                // message = error.message
                message: error.message,
            // object ka end
            });
            // function yahin rok do
            return;
        // if block ka end
        }

        // next: ab agla function (controller) chalega
        next();
    // function ka end (yahan function band hota hai)
    });
// function ka end (yahan function band hota hai)
}

// POST /api/rag/pdf - login, phir PDF upload, phir controller
router.post(
    // argument: "/pdf"
    "/pdf",
    // argument: protect
    protect,
    // argument: uploadPdf
    uploadPdf,
    // RagController (upar ke call / list ka hissa)
    RagController.pdfCreate,
// call ka end: router.post(...) ke arguments yahan khatam
);

// POST /api/rag/ask - PDF se sawal poochna
router.post("/ask", protect, RagController.ask);

// GET /api/rag/documents - user ke documents ki list
router.get("/documents", protect, RagController.listDocuments);

// DELETE /api/rag/documents/:documentId - ek document delete karna
router.delete(
    // argument: "/documents/:documentId"
    "/documents/:documentId",
    // argument: protect
    protect,
    // RagController (upar ke call / list ka hissa)
    RagController.deleteDocument,
// call ka end: router.delete(...) ke arguments yahan khatam
);

// Ye export hoti hai, ab ise server.js me require kiya jata hai
module.exports = router;
