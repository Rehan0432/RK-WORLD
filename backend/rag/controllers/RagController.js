// File: backend/rag/controllers/RagController.js
// Kaam: RAG (PDF se sawal jawab) ka controller. PDF upload karke uske chunks aur embeddings banata hai,
//       sawal aane par sabse milte chunks dhundhta hai, AI se jawab banwata hai, documents ki list aur delete bhi karta hai.
// Kahan call hota hai: backend/routes/rag.js me require hota hai aur routes ke handlers ki tarah use hota hai.
// Export: { RagController } (module.exports). Ise backend/routes/rag.js use karta hai.

// node ka fs module: file delete karne ke liye
const fs = require("fs");
// node ka path module: file ka path jodne ke liye
const path = require("path");
// node ka crypto module: unique documentId (UUID) banane ke liye
const crypto = require("crypto");
// ../services/PDFService.js se PDFService aata hai, ye PDF se text nikalta hai aur chunks banata hai
const { PDFService } = require("../services/PDFService");
// ../services/EmbeddingService.js se EmbeddingService aata hai, ye text ko number vector (embedding) me badalta hai
const {
    // EmbeddingService ko object se nikal kar variable banate hain
    EmbeddingService,
// object ka end
} = require("../services/EmbeddingService");
// ../services/VectorService.js se VectorService aata hai, ye chunks save, search, list aur delete karta hai
const { VectorService } = require("../services/VectorService");
// ../../services/aiProvider.js se askAI aata hai, ye AI se jawab mangta hai
const { askAI } = require("../../services/aiProvider");

// uploads folder ka path jahan PDF files rakhi hoti hain
const uploadPath = process.env.VERCEL ? "/tmp/rk-rag-uploads" : path.join(__dirname, "../uploads");

// controller object jisme saare handlers hain
let RagController = {
    // POST /api/rag/pdf  (form-data: pdf)
    // PDF upload karke index karta hai
    pdfCreate: async (req, res) => {
        // try: yaha error aa sakta hai isliye try me rakha
        try {
            // multer (multer) ne jo file upload ki wo req.file me hoti hai
            const file = req.file;

            // if: file nahi aayi to error bhejo
            if (!file) {
                // json: 400 ka jawab
                return res.status(400).json({
                    // status = false
                    status: false,
                    // message = "Please upload a PDF file."
                    message: "Please upload a PDF file.",
                // object ka end
                });
            // if block ka end
            }

            // login user ki id ko string me badalta hai
            const userId = String(req.user._id);

            // Rag flow
            // async/await: PDF padhne me time lagta hai
            const PDFText = await PDFService.extractText(
                // file (upar ke call / list ka hissa)
                file.path,
            // call ka end: PDFService.extractText(...) ke arguments yahan khatam
            ); // pdf to text
            // text ko chhote chunks me todta hai
            const chunks = PDFService.createChunks(PDFText); // text to chunks

            // if: koi chunk nahi bana yaani PDF me text nahi hai
            if (chunks.length === 0) {
                // uploaded file delete kar deta hai
                fs.unlink(file.path, () => {});
                // json: 422 ka jawab
                return res.status(422).json({
                    // status = false
                    status: false,
                    // message = "This PDF has no readable text (it ma...
                    message:
                        // value: "This PDF has no readable text (it ma...
                        "This PDF has no readable text (it may be a scanned image).",
                // object ka end
                });
            // if block ka end
            }

            // har chunk ka embedding banata hai
            const embeddings =
                // await EmbeddingService.generateMultip... ki value yahan se aati hai
                await EmbeddingService.generateMultipleEmbeddings(
                    // argument: chunks
                    chunks,
                // call ka end: EmbeddingService.generateMu...(...) ke arguments yahan khatam
                ); // embeddings

            // is document ki unique id
            const documentId = crypto.randomUUID();

            // har chunk ke liye ek object banata hai jo store hoga
            const vectorData = chunks.map((chunk, index) => {
                // ek chunk ka data
                return {
                    // userId = userId
                    userId: userId,
                    // documentId = documentId
                    documentId: documentId,
                    // filename = file.filename
                    filename: file.filename,
                    // originalName = file.originalname
                    originalName: file.originalname,
                    // chunkIndex = index
                    chunkIndex: index,
                    // text = chunk
                    text: chunk,
                    // embeddings = embeddings[index]
                    embeddings: embeddings[index],
                // object ka end
                };
            // function ka end (yahan function band hota hai)
            });

            // chunks ko vector store me save karta hai
            VectorService.saveChunks(vectorData);

            // json: success ka jawab
            res.status(200).json({
                // status = true
                status: true,
                // message = "PDF uploaded and indexed."
                message: "PDF uploaded and indexed.",
                // data: andar ka object shuru
                data: {
                    // documentId = documentId
                    documentId,
                    // originalName = file.originalname
                    originalName: file.originalname,
                    // size = file.size
                    size: file.size,
                    // chunks = chunks.length
                    chunks: chunks.length,
                // object ka end
                },
            // object ka end
            });
        // catch: try me error aaye to yahan aata hai
        } catch (error) {
            // catch: error aane par yaha pakadta hai
            // error terminal me dikhata hai
            console.log(error.message);
            // json: 500 ka jawab
            res.status(500).json({
                // status = false
                status: false,
                // message = "Could not process this PDF."
                message: "Could not process this PDF.",
                // error = error.message
                error: error.message,
            // object ka end
            });
        // catch block ka end
        }
    // function ka end (yahan function band hota hai)
    },

    // POST /api/rag/ask  (json: { question, documentId? })
    // sawal ka jawab document se deta hai
    ask: async (req, res) => {
        // try: yaha error aa sakta hai isliye try me rakha
        try {
            // req.body se sawal leta hai, space hatata hai aur 2000 letters tak rakhta hai
            const question = String(req.body.question || "")
                // chain: pichle result par .trim call karte hain
                .trim()
                // .slice: list ke items par kaam karta hai
                .slice(0, 2000);
            // req.body se documentId leta hai, nahi diya to null
            const documentId = req.body.documentId
                // ternary: shart sach ho to ye value / UI
                ? String(req.body.documentId)
                // ternary: shart galat ho to ye value / UI
                : null;

            // if: sawal khaali ho
            if (!question) {
                // json: 400 ka jawab
                return res.status(400).json({
                    // status = false
                    status: false,
                    // message = "Please type a question."
                    message: "Please type a question.",
                // object ka end
                });
            // if block ka end
            }

            // login user ki id
            const userId = String(req.user._id);

            // sawal ka embedding banata hai
            const questionEmbedding =
                // await EmbeddingService.generateEmbedd... ki value yahan se aati hai
                await EmbeddingService.generateEmbedding(
                    // argument: question
                    question,
                // call ka end: EmbeddingService.generateEm...(...) ke arguments yahan khatam
                );

            // sabse milte 4 chunks dhundhta hai
            const matches = VectorService.searchSimilarChunks(
                // argument: questionEmbedding
                questionEmbedding,
                // argument: userId
                userId,
                // argument: documentId
                documentId,
                // argument: 4
                4,
            // call ka end: VectorService.searchSimilar...(...) ke arguments yahan khatam
            );

            // if: koi chunk nahi mila
            if (matches.length === 0) {
                // json: document nahi mila ka jawab
                return res.status(200).json({
                    // status = true
                    status: true,
                    // answer = "No document found. Please upload a P...
                    answer: "No document found. Please upload a PDF first.",
                    // sources: list (array) shuru
                    sources: [],
                // object ka end
                });
            // if block ka end
            }

            // milte chunks ko jodkar AI ke liye context banata hai
            const context = matches
                // har chunk ko number aur file ke naam ke saath likhta hai
                .map(
                    // argument: (item, i) => "[" + (i + 1) + "] (" + ...
                    (item, i) =>
                        // value: "["
                        "[" +
                        // (i + 1) +
                        (i + 1) +
                        // value: "] ("
                        "] (" +
                        // item (upar ke call / list ka hissa)
                        item.originalName +
                        // value: ") "
                        ") " +
                        // item (upar ke call / list ka hissa)
                        item.text,
                // call ka end: matches.map(...) ke arguments yahan khatam
                )
                // chunks ke beech khaali line
                .join("\n\n");

            // AI ko batane wala system prompt
            const systemPrompt =
                // value: "You are RK World document assistant....
                "You are RK World document assistant. Answer the user's question ONLY from the document context given below. " +
                // value: "If the answer is not in the context,...
                "If the answer is not in the context, say clearly that it is not in the uploaded document. " +
                // value: "Do not invent facts. Keep the answer...
                "Do not invent facts. Keep the answer short and clear.\n\nDOCUMENT CONTEXT:\n" +
                // context (upar ke call / list ka hissa)
                context;

            // AI se jawab mangta hai
            const result = await askAI(
                // argument: [{ role: "user", content: question }]
                [{ role: "user", content: question }],
                // argument: systemPrompt
                systemPrompt,
            // call ka end: askAI(...) ke arguments yahan khatam
            );

            // jawab ke saath sources (kin chunks se jawab aaya) banata hai
            const sources = matches.map((item) => {
                // ek source ka data
                return {
                    // originalName = item.originalName
                    originalName: item.originalName,
                    // chunkIndex = item.chunkIndex
                    chunkIndex: item.chunkIndex,
                    // score = Number(item.score.toFixed(3))
                    score: Number(item.score.toFixed(3)),
                    // text = item.text
                    text: item.text,
                // object ka end
                };
            // function ka end (yahan function band hota hai)
            });

            // json: jawab bhejta hai
            res.status(200).json({
                // status = true
                status: true,
                // aiConfigured = result.configured
                aiConfigured: result.configured,
                // answer = result.answer
                answer: result.answer,
                // sources = sources
                sources,
            // object ka end
            });
        // catch: try me error aaye to yahan aata hai
        } catch (error) {
            // catch: error aane par yaha pakadta hai
            // error terminal me dikhata hai
            console.log(error.message);
            // json: error ka jawab
            res.status(error.status || 500).json({
                // status = false
                status: false,
                // message = "Could not answer from the document r...
                message:
                    // value: "Could not answer from the document r...
                    "Could not answer from the document right now.",
            // object ka end
            });
        // catch block ka end
        }
    // function ka end (yahan function band hota hai)
    },

    // GET /api/rag/documents
    // user ke documents ki list deta hai
    listDocuments: (req, res) => {
        // try: yaha error aa sakta hai isliye try me rakha
        try {
            // user ke documents ki list leta hai
            const documents = VectorService.listDocuments(
                // String (upar ke call / list ka hissa)
                String(req.user._id),
            // call ka end: VectorService.listDocuments(...) ke arguments yahan khatam
            );
            // json: list bhejta hai
            res.status(200).json({ status: true, documents });
        // catch: try me error aaye to yahan aata hai
        } catch (error) {
            // catch: error aane par yaha pakadta hai
            // json: error ka jawab
            res.status(500).json({
                // status = false
                status: false,
                // message = "Could not load documents."
                message: "Could not load documents.",
            // object ka end
            });
        // catch block ka end
        }
    // function ka end (yahan function band hota hai)
    },

    // DELETE /api/rag/documents/:documentId
    // ek document delete karta hai
    deleteDocument: (req, res) => {
        // try: yaha error aa sakta hai isliye try me rakha
        try {
            // params: URL se documentId leta hai aur store se delete karta hai, file ka naam wapas aata hai
            const filename = VectorService.deleteDocument(
                // String (upar ke call / list ka hissa)
                String(req.user._id),
                // req (upar ke call / list ka hissa)
                req.params.documentId,
            // call ka end: VectorService.deleteDocument(...) ke arguments yahan khatam
            );

            // if: document mila hi nahi
            if (!filename) {
                // json: 404 ka jawab
                return res
                    // chain: pichle result par .status call karte hain
                    .status(404)
                    // chain: pichle result par .json call karte hain
                    .json({
                        // status = false
                        status: false,
                        // message = "Document not found."
                        message: "Document not found.",
                    // object ka end
                    });
            // if block ka end
            }

            // uploads folder se PDF file bhi delete karta hai
            fs.unlink(
                // path (upar ke call / list ka hissa)
                path.join(uploadPath, path.basename(filename)),
                // argument: () => {}
                () => {},
            // call ka end: fs.unlink(...) ke arguments yahan khatam
            );

            // json: delete ho gaya ka jawab
            res.status(200).json({
                // status = true
                status: true,
                // message = "Document deleted."
                message: "Document deleted.",
            // object ka end
            });
        // catch: try me error aaye to yahan aata hai
        } catch (error) {
            // catch: error aane par yaha pakadta hai
            // json: error ka jawab
            res.status(500).json({
                // status = false
                status: false,
                // message = "Could not delete document."
                message: "Could not delete document.",
            // object ka end
            });
        // catch block ka end
        }
    // function ka end (yahan function band hota hai)
    },
// object ka end
};

// Ye export hota hai, ab ise backend/routes/rag.js me require kiya jata hai
module.exports = { RagController };
