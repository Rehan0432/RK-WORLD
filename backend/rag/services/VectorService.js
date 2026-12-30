// File: backend/rag/services/VectorService.js
// Kaam: Chunks aur unke embeddings ko ek JSON file (database/vectorStore.json) me save karta hai,
//       sawal ke sabse milte chunks dhundhta hai (cosine similarity se), user ke documents ki list deta hai aur document delete karta hai.
// Kahan call hota hai: backend/rag/controllers/RagController.js me require hota hai.
// Export: { VectorService } (module.exports). Ise backend/rag/controllers/RagController.js use karta hai.

// node ka fs module: file padhne / likhne ke liye
const fs = require("fs");
// node ka path module: file ka path banane ke liye
const path = require("path");

// vector store JSON file ka path (Vercel serverless par /tmp writable hota hai)
const DB_PATH = process.env.VERCEL
    ? "/tmp/rk-vectorStore.json"
    : path.join(
          // argument: __dirname
          __dirname,
          // argument: "../database/vectorStore.json"
          "../database/vectorStore.json",
      // call ka end: path.join(...) ke arguments yahan khatam
      );

// service object jisme saare functions hain
const VectorService = {
    // JSON file se saara data padhta hai
    readData: () => {
        // if: file abhi bani hi nahi
        if (!fs.existsSync(DB_PATH)) {
            // folder banata hai
            fs.mkdirSync(path.dirname(DB_PATH), {
                // recursive = true
                recursive: true,
            // object ka end
            });
            // khaali list ke saath file banata hai
            fs.writeFileSync(DB_PATH, JSON.stringify([]));
        // if block ka end
        }

        // file padhkar JSON ko array me badalta hai
        return JSON.parse(fs.readFileSync(DB_PATH, "utf-8"));
    // function ka end (yahan function band hota hai)
    },

    // poora data JSON file me likhta hai
    writeData: (data) => {
        // file me data save karta hai
        fs.writeFileSync(
            // argument: DB_PATH
            DB_PATH,
            // JSON (upar ke call / list ka hissa)
            JSON.stringify(data),
            // argument: "utf-8"
            "utf-8",
        // call ka end: fs.writeFileSync(...) ke arguments yahan khatam
        );
    // function ka end (yahan function band hota hai)
    },

    // naye chunks purane data ke saath jodkar save karta hai
    saveChunks: (newChunks) => {
        // purana data padhta hai
        const oldData = VectorService.readData();

        // purana aur naya data milakar ek list banata hai
        const updatedData = [...oldData, ...newChunks];

        // list wapas file me likhta hai
        VectorService.writeData(updatedData);

        // kul chunks ki ginti wapas deta hai
        return updatedData.length;
    // function ka end (yahan function band hota hai)
    },

    // do vectors kitne milte hain ye number nikalta hai (1 matlab bilkul same)
    cosineSimilarity: (a, b) => {
        // teen counters, shuru me 0
        let dotProduct = 0;

        // magnitudeA naam ka variable banate hain: 0
        let magnitudeA = 0;

        // magnitudeB naam ka variable banate hain: 0
        let magnitudeB = 0;

        // vector ki har position par loop
        for (let i = 0; i < a.length; i++) {
            // dono ka guna jodta hai
            dotProduct += a[i] * b[i];

            // a ka square jodta hai
            magnitudeA += a[i] * a[i];

            // b ka square jodta hai
            magnitudeB += b[i] * b[i];
        // loop ka end
        }

        // if: koi vector zero ho to similarity 0
        if (!magnitudeA || !magnitudeB) {
            // 0 wapas deta hai
            return 0;
        // if block ka end
        }

        // similarity ka number wapas deta hai
        return (
            // dotProduct (upar ke call / list ka hissa)
            dotProduct /
            // (Math.sqrt(magnitudeA) * Math.sqrt(magnitudeB))
            (Math.sqrt(magnitudeA) * Math.sqrt(magnitudeB))
        // return ke UI / value ka end
        );
    // function ka end (yahan function band hota hai)
    },

    // userId: sirf usi user ke documents me search hoga
    searchSimilarChunks: (
        // parameter: questionEmbedding
        questionEmbedding,
        // parameter: userId
        userId,
        // parameter: documentId
        documentId,
        // limit (upar ke call / list ka hissa)
        limit = 4,
    // function ka end
    ) => {
        // saara data padhta hai
        const data = VectorService.readData();

        // sirf is user ke (aur diye gaye document ke) chunks rakhta hai
        const filteredData = data.filter((item) => {
            // if: dusre user ka chunk ho to hata do
            if (item.userId !== userId)
                // return: false wapas bhejte hain
                return false;

            // documentId nahi diya ya match hua to rakho
            return (
                // !documentId || item.documentId === documentId
                !documentId || item.documentId === documentId
            // return ke UI / value ka end
            );
        // function ka end (yahan function band hota hai)
        });

        // har chunk ko sawal se milne ka score deta hai
        const results = filteredData.map((item) => {
            // chunk ke saath score jodkar wapas deta hai
            return {
                // spread (...): purane data ko yahan phailate hain
                ...item,

                // score = VectorService.cosineSimilarity( quest...
                score: VectorService.cosineSimilarity(
                    // argument: questionEmbedding
                    questionEmbedding,
                    // item (upar ke call / list ka hissa)
                    item.embeddings,
                // call ka end: VectorService.cosineSimilarity(...) ke arguments yahan khatam
                ),
            // object ka end
            };
        // function ka end (yahan function band hota hai)
        });

        // sabse zyada score pehle, phir limit tak chunks
        return (
            // results (upar ke call / list ka hissa)
            results
                // score ke hisaab se bade se chhota sort
                .sort((a, b) => b.score - a.score)
                // sirf pehle limit chunks
                .slice(0, limit)
        // return ke UI / value ka end
        );
    // function ka end (yahan function band hota hai)
    },

    // User ke uploaded documents ki list (chunks se unique documents)
    listDocuments: (userId) => {
        // saara data padhta hai
        const data = VectorService.readData();

        // documents yaha jama honge (documentId key hogi)
        const documents = {};

        // har chunk par loop
        data.forEach((item) => {
            // if: dusre user ka chunk ho to chhod do
            if (item.userId !== userId)
                // return: function yahin rok dete hain
                return;

            // if: ye document list me abhi nahi hai
            if (!documents[item.documentId]) {
                // document ki entry banata hai
                documents[item.documentId] = {
                    // documentId = item.documentId
                    documentId: item.documentId,
                    // originalName = item.originalName
                    originalName: item.originalName,
                    // filename = item.filename
                    filename: item.filename,
                    // chunks = 0
                    chunks: 0,
                // object ka end
                };
            // if block ka end
            }

            // is document ke chunks ki ginti badhata hai
            documents[item.documentId].chunks += 1;
        // function ka end (yahan function band hota hai)
        });

        // object ko array me badalkar wapas deta hai
        return Object.values(documents);
    // function ka end (yahan function band hota hai)
    },

    // Ek document ke saare chunks delete karta hai, filename wapas deta hai
    deleteDocument: (userId, documentId) => {
        // saara data padhta hai
        const data = VectorService.readData();

        // jo chunks delete hone hain unki list
        const removed = data.filter((item) => {
            // is user ka aur is document ka chunk
            return (
                // item (upar ke call / list ka hissa)
                item.userId === userId &&
                // item (upar ke call / list ka hissa)
                item.documentId === documentId
            // return ke UI / value ka end
            );
        // function ka end (yahan function band hota hai)
        });

        // if: kuch mila hi nahi to null wapas
        if (removed.length === 0)
            // null wapas deta hai
            return null;

        // baaki bache hue chunks
        const remaining = data.filter((item) => {
            // jo delete wale nahi hain wo rakhta hai
            return !(
                // item (upar ke call / list ka hissa)
                item.userId === userId &&
                // item (upar ke call / list ka hissa)
                item.documentId === documentId
            // ye bracket upar ke block / call ko band karta hai
            );
        // function ka end (yahan function band hota hai)
        });

        // bacha hua data file me likhta hai
        VectorService.writeData(remaining);

        // delete hue document ki file ka naam wapas deta hai
        return removed[0].filename;
    // function ka end (yahan function band hota hai)
    },
// object ka end
};

// Ye export hota hai, ab ise backend/rag/controllers/RagController.js me require kiya jata hai
module.exports = { VectorService };
