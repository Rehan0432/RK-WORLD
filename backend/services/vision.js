// File: backend/services/vision.js
// Kaam: Photo ko AI (Groq vision model) se samajhne ke liye ek hi jagah. Image aur prompt bhejta hai aur AI ka jawab wapas deta hai.
// Kahan call hoti hai: routes/ai.js (POST /api/ai/vision) aur routes/lens.js me require ki jati hai.
// Kya export karti hai: { askVision, visionModel } - ye dono functions routes/ai.js aur routes/lens.js me use hote hain.

// Ye purana model Groq se hat chuka hai. Agar .env me ye likha ho to ise ignore karte hain.
// RETIRED_MODELS: purane model ke naamon ki list
const RETIRED_MODELS = [
    // list ka item: "meta-llama/llama-4-scout-17b-16e-ins...
    "meta-llama/llama-4-scout-17b-16e-instruct",
    // list ka item: "meta-llama/llama-4-maverick-17b-128e...
    "meta-llama/llama-4-maverick-17b-128e-instruct",
// list (array) ka end
];

// DEFAULT_MODEL: jab .env me model na ho tab ye model use hoga
const DEFAULT_MODEL = "qwen/qwen3.8-27b";

// Kahan call hota hai: visionModel: sirf isi file ke andar call hota hai; export hota hai aur backend/routes/ai.js, backend/routes/lens.js me import / require hota hai
// visionModel: ye function batata hai ki kaun sa vision model use karna hai
function visionModel() {
    // .env se model ka naam lete hain, khaali ho to "" bana dete hain aur spaces hata dete hain
    const fromEnv = String(
        // process (upar ke call / list ka hissa)
        process.env.GROQ_VISION_MODEL || "",
    // call ka end: String(...) ke arguments yahan khatam
    ).trim();

    // if: agar model likha hi nahi hai ya purane model ki list me hai
    if (!fromEnv || RETIRED_MODELS.includes(fromEnv)) {
        // default model wapas bhej do
        return DEFAULT_MODEL;
    // if block ka end
    }

    // warna .env wala model wapas bhej do
    return fromEnv;
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: askVision: dusri files me call hota hai -> backend/routes/ai.js, backend/routes/lens.js; export hota hai aur backend/routes/ai.js, backend/routes/lens.js me import / require hota hai
// image: data:image/... wala text, prompt: AI ko kya poochna hai
// async/await: AI ka jawab aane tak ruk kar kaam karta hai
async function askVision(image, prompt) {
    // Kaun sa model use karna hai ye pata karo
    const model = visionModel();

    // Groq ki API ko request bhejo aur jawab ka wait karo
    const response = await fetch(
        // argument: "https://api.groq.com/openai/v1/chat/...
        "https://api.groq.com/openai/v1/chat/completions",
        // argument: { // POST method se data bhejte hain ...
        {
            // POST method se data bhejte hain
            method: "POST",
            // headers: API key aur content type bhejte hain
            headers: {
                // Authorization: Groq API key ke saath
                Authorization:
                    // value: "Bearer "
                    "Bearer " + process.env.GROQ_API_KEY,
                // Content-Type: hum json bhej rahe hain
                "Content-Type": "application/json",
            // object ka end
            },
            // body: json (JSON.stringify) me model, message aur temperature
            body: JSON.stringify({
                // model ka naam
                model: model,
                // messages: AI ko bheji jane wali baatein
                messages: [
                    // list ka item: { // role: ye message user ki taraf s...
                    {
                        // role: ye message user ki taraf se hai
                        role: "user",
                        // content: text prompt aur image dono
                        content: [
                            // text part: prompt ke pehle 3000 characters
                            {
                                // type = "text"
                                type: "text",
                                // text = String(prompt).slice( 0, 3000, )
                                text: String(prompt).slice(
                                    // argument: 0
                                    0,
                                    // argument: 3000
                                    3000,
                                // call ka end: String().slice(...) ke arguments yahan khatam
                                ),
                            // object ka end
                            },
                            // image part: image ka data url
                            {
                                // type = "image_url"
                                type: "image_url",
                                // image_url: andar ka object shuru
                                image_url: { url: image },
                            // object ka end
                            },
                        // list (array) ka end
                        ],
                    // object ka end
                    },
                // list (array) ka end
                ],
                // temperature: kam value matlab kam random jawab
                temperature: 0.2,
            // object ka end
            }),
        // object ka end
        },
    // call ka end: fetch(...) ke arguments yahan khatam
    );

    // Jawab ko json me badalte hain
    const data = await response.json();

    // if: agar provider ne error diya
    if (!response.ok) {
        // Error object banate hain (provider ka message ya default message)
        const error = new Error(
            // argument: (data.error && data.error.message) ||...
            (data.error && data.error.message) ||
                // value: "Vision provider request failed."
                "Vision provider request failed.",
        // new object banane ke arguments ka end
        );
        // status 502 lagate hain (bad gateway)
        error.status = 502;
        // error ko bahar phenkte hain, routes/ai.js ka catch ise pakdega
        throw error;
    // if block ka end
    }

    // AI ke jawab ka text nikalte hain, na mile to khaali text
    let answer =
        // (data.choices && data.choices[0] && d... ki value yahan se aati hai
        (data.choices &&
            // data (upar ke call / list ka hissa)
            data.choices[0] &&
            // data (upar ke call / list ka hissa)
            data.choices[0].message &&
            // data (upar ke call / list ka hissa)
            data.choices[0].message.content) ||
        // value: ""
        "";

    // Kuch models <think>...</think> likhte hain, use hata do
    answer = answer
        // chain: pichle result par .replace call karte hain
        .replace(/<think>[\s\S]*?<\/think>/g, "")
        // chain: pichle result par .trim call karte hain
        .trim();

    // Jawab aur model ka naam wapas bhejte hain
    return {
        // answer = answer
        answer: answer,
        // model = model
        model: model,
    // object ka end
    };
// function ka end (yahan function band hota hai)
}

// Ye export hoti hai, ab ise routes/ai.js aur routes/lens.js me require kiya jata hai
module.exports = { askVision, visionModel };
