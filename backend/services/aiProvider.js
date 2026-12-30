// File: backend/services/aiProvider.js
// Kaam: Groq AI ko messages bhejta hai aur jawab (answer) wapas deta hai. Agar GROQ_API_KEY nahi hai to setup ka message deta hai.
// Kahan call hoti hai: routes/ai.js (chat, plan, translate) aur rag/controllers/RagController.js me require ki jati hai.
// Kya export karti hai: { askAI } - ye function routes/ai.js aur RagController.js me use hota hai.

// Kahan call hota hai: askAI: dusri files me call hota hai -> backend/rag/controllers/RagController.js, backend/routes/ai.js; export hota hai aur backend/rag/controllers/RagController.js, backend/routes/ai.js me import / require hota hai
// askAI: messages ki list aur systemPrompt leta hai
// async/await: AI ka jawab aane tak ruk kar kaam karta hai
async function askAI(messages, systemPrompt) {
    // if: agar .env me GROQ_API_KEY nahi hai
    if (!process.env.GROQ_API_KEY) {
        // configured false ke saath setup ka message wapas bhejte hain
        return {
            // configured = false
            configured: false,
            // answer = "AI provider is not configured yet. A...
            answer: "AI provider is not configured yet. Add GROQ_API_KEY to backend/.env to enable personalized responses. This fallback is setup guidance, not a generated itinerary.",
        // object ka end
        };
    // if block ka end
    }

    // Groq API ko request bhejte hain aur jawab ka wait karte hain
    const response = await fetch(
        // argument: "https://api.groq.com/openai/v1/chat/...
        "https://api.groq.com/openai/v1/chat/completions",
        // argument: { // POST method se data bhejte hain ...
        {
            // POST method se data bhejte hain
            method: "POST",
            // headers: API key aur content type
            headers: {
                // Authorization: Groq API key ke saath
                Authorization:
                    // value: "Bearer "
                    "Bearer " + process.env.GROQ_API_KEY,
                // Content-Type: hum json bhej rahe hain
                "Content-Type": "application/json",
            // object ka end
            },
            // body: json (JSON.stringify) me model, messages aur temperature
            body: JSON.stringify({
                // model: .env ka GROQ_MODEL, na ho to default model
                model:
                    // process (upar ke call / list ka hissa)
                    process.env.GROQ_MODEL ||
                    // value: "openai/gpt-oss-120b"
                    "openai/gpt-oss-120b",
                // messages: pehle system prompt, phir user ki baatein
                messages: [
                    // list ka item: { role: "system", content: systemProm...
                    { role: "system", content: systemPrompt },
                    // spread (...): purane data ko yahan phailate hain
                    ...messages,
                // list (array) ka end
                ],
                // temperature: jawab kitna random ho
                temperature: 0.5,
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
        // Error object banate hain
        const error = new Error("AI provider request failed");
        // status 502 lagate hain (bad gateway)
        error.status = 502;
        // error bahar phenkte hain, routes/ai.js ka catch ise pakdega
        throw error;
    // if block ka end
    }

    // configured true aur AI ka answer wapas bhejte hain (na mile to default text)
    return {
        // configured = true
        configured: true,
        // answer = data.choices?.[0]?.message?.content |...
        answer:
            // data (upar ke call / list ka hissa)
            data.choices?.[0]?.message?.content ||
            // value: "The AI provider returned an empty re...
            "The AI provider returned an empty response.",
    // object ka end
    };
// function ka end (yahan function band hota hai)
}

// Ye export hoti hai, ab ise routes/ai.js aur rag/controllers/RagController.js me require kiya jata hai
module.exports = { askAI };
