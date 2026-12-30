// File: backend/rag/services/PDFService.js
// Kaam: PDF file se text nikalta hai aur us text ko chhote overlapping chunks me todta hai.
// Kahan call hota hai: backend/rag/controllers/RagController.js me require hota hai (PDF upload karte waqt).
// Export: { PDFService } (module.exports). Ise backend/rag/controllers/RagController.js use karta hai.

// pdf-parse package se: PDF ka text padhne ke liye
const pdfParse = require("pdf-parse");
// node ka fs module: file padhne ke liye
const fs = require("fs");

// service object jisme saare functions hain
const PDFService = {
    // PDF file se saara text nikalta hai
    extractText: async (filePath) => {
        // file ko buffer me padhta hai
        const buffer = fs.readFileSync(filePath);

        // async/await: PDF parse hone me time lagta hai
        const pdfData = await pdfParse(buffer);

        // PDF ka text wapas deta hai
        return pdfData.text;
    // function ka end (yahan function band hota hai)
    },

    // text ko chunks me todta hai (chunkSize letters ka ek chunk, overlap letters dono chunks me common)
    createChunks: (text, chunkSize = 1000, overlap = 150) => {
        // extra spaces hatakar text saaf karta hai
        const cleanText = text
            // saari spaces / new lines ko ek space banata hai
            .replace(/\s+/g, " ")
            // shuru aur end ki space hatata hai
            .trim();

        // chunks yaha jama honge
        const chunks = [];

        // chunk kaha se shuru hoga
        let start = 0;

        // jab tak poora text khatam na ho
        while (start < cleanText.length) {
            // chunk kaha khatam hoga (text ki length se zyada nahi)
            const end = Math.min(
                // start (upar ke call / list ka hissa)
                start + chunkSize,
                // cleanText (upar ke call / list ka hissa)
                cleanText.length,
            // call ka end: Math.min(...) ke arguments yahan khatam
            );

            // text ka itna hissa kaat leta hai
            const chunk = cleanText.slice(start, end);

            // if: chunk khaali nahi hai
            if (chunk.trim()) {
                // list me jodta hai
                chunks.push(chunk.trim());
            // if block ka end
            }

            // if: text khatam ho gaya to loop rok do
            if (end === cleanText.length) break;

            // agla chunk overlap letters peeche se shuru hoga
            start = end - overlap;
        // loop ka end
        }

        // saare chunks wapas deta hai
        return chunks;
    // function ka end (yahan function band hota hai)
    },
// object ka end
};

// Ye export hota hai, ab ise backend/rag/controllers/RagController.js me require kiya jata hai
module.exports = { PDFService };
