// File: backend/services/secret.js
// Kaam: Documents ke number (jaise passport/Aadhaar) ko AES-256-GCM se chhupana (encrypt), wapas kholna (decrypt) aur mask karna.
// Kahan call hoti hai: routes/documents.js me require hoti hai (encryptText aur maskNumber use hote hain).
// Export: encryptText, decryptText, maskNumber (module.exports se). Inhe routes/documents.js use karta hai.

// crypto: Node ka built-in module, encryption ke kaam aata hai
const crypto = require("crypto");

// Kahan call hota hai: secretKey: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// Documents ke number ko AES-256 se chhupane ke liye.
// Key .env ke DOC_ENCRYPTION_KEY se banti hai (na ho to JWT_SECRET se).
// secretKey function: encryption ki 32 byte key banata hai
function secretKey() {
    // base: .env ki key, na mile to JWT_SECRET, wo bhi na ho to default text
    const base =
        // process (upar ke call / list ka hissa)
        process.env.DOC_ENCRYPTION_KEY ||
        // process (upar ke call / list ka hissa)
        process.env.JWT_SECRET ||
        // value: "rk-world-change-this-secret"
        "rk-world-change-this-secret";

    // sha256 se base ko 32 byte ki key bana kar return karo
    return crypto
        // chain: pichle result par .createHash call karte hain
        .createHash("sha256")
        // chain: pichle result par .update call karte hain
        .update(String(base))
        // chain: pichle result par .digest call karte hain
        .digest();
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: encryptText: dusri files me call hota hai -> backend/routes/documents.js; export hota hai aur backend/routes/documents.js me import / require hota hai
// encryptText function: text ko encrypt karke "iv:tag:encrypted" string banata hai
function encryptText(text) {
    // iv: har baar ek naya random 12 byte ka number
    const iv = crypto.randomBytes(12);

    // cipher: AES-256-GCM encrypt karne wala object
    const cipher = crypto.createCipheriv(
        // argument: "aes-256-gcm"
        "aes-256-gcm",
        // secretKey (upar ke call / list ka hissa)
        secretKey(),
        // argument: iv
        iv,
    // call ka end: crypto.createCipheriv(...) ke arguments yahan khatam
    );

    // encrypted: text ko encrypt karke buffer me jodna
    const encrypted = Buffer.concat([
        // cipher (upar ke call / list ka hissa)
        cipher.update(String(text), "utf8"),
        // cipher (upar ke call / list ka hissa)
        cipher.final(),
    // list (array) ka end
    ]);

    // tag: GCM ka authentication tag (data badla to pakad leta hai)
    const tag = cipher.getAuthTag();

    // teeno ko hex me badal kar ":" se jodkar return karo
    return (
        // iv (upar ke call / list ka hissa)
        iv.toString("hex") +
        // value: ":"
        ":" +
        // tag (upar ke call / list ka hissa)
        tag.toString("hex") +
        // value: ":"
        ":" +
        // encrypted (upar ke call / list ka hissa)
        encrypted.toString("hex")
    // return ke UI / value ka end
    );
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: decryptText: sirf isi file ke andar call hota hai; export hota hai aur backend/routes/documents.js me import / require hota hai
// decryptText function: "iv:tag:encrypted" string ko wapas asli text banata hai
function decryptText(value) {
    // parts: string ko ":" se todna
    const parts = String(value).split(":");

    // if: agar 3 hisse nahi hain to value galat hai
    if (parts.length !== 3) {
        // khaali text return karo
        return "";
    // if block ka end
    }

    // decipher: decrypt karne wala object (iv parts[0] se aata hai)
    const decipher = crypto.createDecipheriv(
        // argument: "aes-256-gcm"
        "aes-256-gcm",
        // secretKey (upar ke call / list ka hissa)
        secretKey(),
        // Buffer (upar ke call / list ka hissa)
        Buffer.from(parts[0], "hex"),
    // call ka end: crypto.createDecipheriv(...) ke arguments yahan khatam
    );

    // tag set karo taaki data check ho sake
    decipher.setAuthTag(Buffer.from(parts[1], "hex"));

    // decrypt karke utf8 text return karo
    return Buffer.concat([
        // decipher (upar ke call / list ka hissa)
        decipher.update(Buffer.from(parts[2], "hex")),
        // decipher (upar ke call / list ka hissa)
        decipher.final(),
    // list (array) ka end
    ]).toString("utf8");
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: maskNumber: dusri files me call hota hai -> backend/routes/documents.js; export hota hai aur backend/routes/documents.js me import / require hota hai
// "AB1234567" -> "*****4567"
// maskNumber function: number ko chhupa kar sirf aakhri characters dikhata hai
function maskNumber(length, lastChars) {
    // stars: kitne * lagane hain (negative na ho isliye Math.max)
    const stars = Math.max(0, length - lastChars.length);

    // * dohrao aur aakhri characters jodkar return karo
    return "*".repeat(stars) + lastChars;
// function ka end (yahan function band hota hai)
}

// Ye export hoti hai, ab ise routes/documents.js me require kiya jata hai
module.exports = { encryptText, decryptText, maskNumber };
