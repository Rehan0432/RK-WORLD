// File: backend/rag/services/EmbeddingService.js
// Kaam: Text ko number vector (embedding) me badalta hai taaki milte-julte text dhundhe ja sakein.
//       Model pehli baar use hone par hi load hota hai.
// Kahan call hota hai: backend/rag/controllers/RagController.js me require hota hai (PDF upload aur sawal puchte waqt).
// Export: { EmbeddingService } (module.exports). Ise backend/rag/controllers/RagController.js use karta hai.

// model ko ek baar load karke yaha rakhte hain, shuru me khaali
let extractor = null;

// service object jisme saare functions hain
const EmbeddingService = {
    // model load karta hai (agar pehle se load nahi hai)
    loadModel: async () => {
        // if: model abhi load nahi hua
        if (!extractor) {
            const { pipeline, env } = require("@xenova/transformers");
            if (process.env.VERCEL) {
                env.cacheDir = "/tmp/transformers-cache";
            }
            // load shuru hone ka message
            console.log("Loading Embedding Model...");

            // async/await: model load hone me time lagta hai
            extractor = await pipeline(
                // argument: "feature-extraction"
                "feature-extraction",
                // argument: "Xenova/all-MiniLM-L6-v2"
                "Xenova/all-MiniLM-L6-v2",
            // call ka end: pipeline(...) ke arguments yahan khatam
            );

            // load hone ka message
            console.log("Embedding Model Loaded");
        // if block ka end
        }

        // load hua model wapas deta hai
        return extractor;
    // function ka end (yahan function band hota hai)
    },

    // ek text ka embedding banata hai
    generateEmbedding: async (text) => {
        // model leta hai
        const model = await EmbeddingService.loadModel();

        // text ko model me daalkar output leta hai
        const output = await model(text, {
            // pooling = "mean"
            pooling: "mean",
            // normalize = true
            normalize: true,
        // object ka end
        });

        // output ko normal array me badalkar pehla vector deta hai
        return output.tolist()[0];
    // function ka end (yahan function band hota hai)
    },

    // kai chunks ke embeddings banata hai
    generateMultipleEmbeddings: async (chunks) => {
        // embeddings yaha jama honge
        const embeddings = [];

        // har chunk ke liye loop
        for (const chunk of chunks) {
            // ek chunk ka embedding banata hai
            const vector =
                // await EmbeddingService.generateEmbedd... ki value yahan se aati hai
                await EmbeddingService.generateEmbedding(chunk);

            // list me jodta hai
            embeddings.push(vector);
        // loop ka end
        }

        // saare embeddings wapas deta hai
        return embeddings;
    // function ka end (yahan function band hota hai)
    },
// object ka end
};

// Ye export hota hai, ab ise backend/rag/controllers/RagController.js me require kiya jata hai
module.exports = { EmbeddingService };
