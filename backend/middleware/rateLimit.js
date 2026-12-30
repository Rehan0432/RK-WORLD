// File: backend/middleware/rateLimit.js
// Kaam: Ek IP se bahut zyada requests aane par rok deta hai (login/OTP par baar-baar try ko rokne ke liye).
// Kahan call hota hai: server.js me routes se pehle lagta hai.
// Export: rateLimit (module.exports se).

// rateLimit: ek limiter banata hai. options = { windowMs, max, message, methods }.
function rateLimit(options) {
    // hits: kis key (IP) ne kitni baar request ki.
    const hits = new Map();
    // Purane records har 5 minute me saaf karo taaki memory na bhare.
    const timer = setInterval(() => {
        // Abhi ka time.
        const now = Date.now();
        // Har record check karo.
        hits.forEach((value, key) => {
            // Window khatam ho gayi to hata do.
            if (now - value.start > options.windowMs) {
                hits.delete(key);
            }
        });
    }, 5 * 60 * 1000);
    // Timer server ko band hone se na roke.
    timer.unref();
    // Middleware function wapas do.
    return function (req, res, next) {
        // Sirf chune hue methods (jaise POST) par limit lagao.
        if (options.methods && !options.methods.includes(req.method)) {
            next();
            return;
        }
        // Key = IP + path ka pehla hissa.
        const key = req.ip + "|" + (options.name || req.baseUrl);
        // Abhi ka time.
        const now = Date.now();
        // Is key ka purana record.
        let record = hits.get(key);
        // Record nahi hai ya window khatam to naya shuru karo.
        if (!record || now - record.start > options.windowMs) {
            record = { start: now, count: 0 };
            hits.set(key, record);
        }
        // Ginti badhao.
        record.count++;
        // Limit paar ho gayi to 429 bhejo.
        if (record.count > options.max) {
            // Kitne second baad try kare.
            const wait = Math.ceil((record.start + options.windowMs - now) / 1000);
            // Retry-After header.
            res.setHeader("Retry-After", String(wait));
            // 429 (Too Many Requests) json me bhejo.
            res.status(429).json({
                message: options.message || "Bahut zyada koshish ho gayi. " + Math.ceil(wait / 60) + " minute baad dobara try karo.",
            });
            return;
        }
        // Sab theek hai, aage badho.
        next();
    };
}

// Export.
module.exports = { rateLimit };
