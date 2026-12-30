// File: backend/services/media.js
// Kaam: Website ki saari photos / videos / brand ki settings (admin panel se badalti hain) ko saaf karke database (Setting model) me save karta hai aur wapas padhta hai.
// Kahan call hoti hai: routes/public.js (getMedia) aur routes/admin.js (getMedia, saveMedia) me require ki jati hai.
// Kya export karti hai: { getMedia, saveMedia, cleanMedia } - ye functions routes/public.js aur routes/admin.js me use hote hain.

// models/Setting.js se Setting model aa raha hai, settings database me save/padhne ke liye
const Setting = require("../models/Setting");

// textKeys: wo keys jinki value link ya chhota text hoti hai
const textKeys = [
    // list ka item: "heroVideo"
    "heroVideo",
    // list ka item: "heroImage"
    "heroImage",
    // list ka item: "bandVideo"
    "bandVideo",
    // list ka item: "bandImage"
    "bandImage",
    // list ka item: "storyVideo"
    "storyVideo",
    // list ka item: "storyImage"
    "storyImage",
    // list ka item: "busVideo"
    "busVideo",
    // list ka item: "carVideo"
    "carVideo",
    // list ka item: "flightVideo"
    "flightVideo",
    // list ka item: "pageBanner"
    "pageBanner",
    // list ka item: "authImage"
    "authImage",
    // list ka item: "logo"
    "logo",
    // list ka item: "brandName"
    "brandName",
    // list ka item: "brandTagline"
    "brandTagline",
// list (array) ka end
];

// Chhote text (heading, line) aur lambe text (statement)
// shortTextKeys: chhote text wali keys
const shortTextKeys = [
    // list ka item: "heroEyebrow"
    "heroEyebrow",
    // list ka item: "heroLine1"
    "heroLine1",
    // list ka item: "heroLine2"
    "heroLine2",
    // list ka item: "bandLine1"
    "bandLine1",
    // list ka item: "bandLine2"
    "bandLine2",
    // list ka item: "storyEyebrow"
    "storyEyebrow",
    // list ka item: "storyLine1"
    "storyLine1",
    // list ka item: "storyLine2"
    "storyLine2",
// list (array) ka end
];

// longTextKeys: lambe text wali keys
const longTextKeys = ["heroSubtext", "statement"];

// socialKeys: social media ke naam
const socialKeys = [
    // list ka item: "instagram"
    "instagram",
    // list ka item: "facebook"
    "facebook",
    // list ka item: "youtube"
    "youtube",
    // list ka item: "x"
    "x",
    // list ka item: "linkedin"
    "linkedin",
// list (array) ka end
];

// Kahan call hota hai: cleanLink: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// Sirf link jaisi value maanta hai: https://..., http://... ya /uploads/...
function cleanLink(value) {
    // value ko text banao aur spaces hatao
    const text = String(value || "").trim();

    // if: agar text khaali hai ya 600 se lamba hai
    if (text.length === 0 || text.length > 600) {
        // khaali text wapas bhejo
        return "";
    // if block ka end
    }

    // if: agar text https://, http:// ya / se shuru hota hai
    if (
        // text (upar ke call / list ka hissa)
        text.startsWith("https://") ||
        // text (upar ke call / list ka hissa)
        text.startsWith("http://") ||
        // text (upar ke call / list ka hissa)
        text.startsWith("/")
    // if ka end
    ) {
        // text sahi link hai, wapas bhejo
        return text;
    // if block ka end
    }

    // warna khaali text wapas bhejo
    return "";
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: cleanText: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// cleanText: chhota text saaf karta hai (max 160 characters)
function cleanText(value) {
    // text banao, spaces hatao aur pehle 160 characters rakho
    return String(value || "")
        // chain: pichle result par .trim call karte hain
        .trim()
        // .slice: list ke items par kaam karta hai
        .slice(0, 160);
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: cleanMedia: sirf isi file ke andar call hota hai; export hota hai aur backend/routes/admin.js, backend/routes/public.js me import / require hota hai
// Admin ne jo bheja use safe form me badalta hai
function cleanMedia(input) {
    // body: input ya khaali object
    const body = input || {};
    // result: saaf data yaha jama hoga
    const result = {};

    // textKeys ki har key ke liye ye chalao
    textKeys.forEach((key) => {
        // if: agar key brandName ya brandTagline hai
        if (key === "brandName" || key === "brandTagline") {
            // ye text hai, cleanText se saaf karo
            result[key] = cleanText(body[key]);
        // if block ka end
        }
        // else: baaki keys link hain
        else {
            // cleanLink se saaf karo
            result[key] = cleanLink(body[key]);
        // if block ka end
        }
    // function ka end (yahan function band hota hai)
    });

    // shortTextKeys ki har key ke liye ye chalao
    shortTextKeys.forEach((key) => {
        // chhota text saaf karke rakho
        result[key] = cleanText(body[key]);
    // function ka end (yahan function band hota hai)
    });

    // longTextKeys ki har key ke liye ye chalao
    longTextKeys.forEach((key) => {
        // lamba text saaf karo, max 600 characters
        result[key] = String(body[key] || "")
            // chain: pichle result par .trim call karte hain
            .trim()
            // .slice: list ke items par kaam karta hai
            .slice(0, 600);
    // function ka end (yahan function band hota hai)
    });

    // Home page ki "Signature experiences" list
    result.experiences = (
        // Array (upar ke call / list ka hissa)
        Array.isArray(body.experiences) ? body.experiences : []
    // call ka end: .map(...) ke arguments yahan khatam
    )
        // har item ko saaf form me badlo
        .map((item) => {
            // row: item ya khaali object
            const row = item || {};

            // title, text aur href saaf karke wapas bhejo
            return {
                // title = cleanText(row.title)
                title: cleanText(row.title),
                // text = cleanText(row.text)
                text: cleanText(row.text),
                // href = cleanLink(row.href)
                href: cleanLink(row.href),
            // object ka end
            };
        // function ka end (yahan function band hota hai)
        })
        // sirf wo items rakho jinka title aur href khaali nahi hai
        .filter(
            // argument: (item) => item.title.length > 0 && it...
            (item) =>
                // item (upar ke call / list ka hissa)
                item.title.length > 0 && item.href.length > 0,
        // call ka end: .map().filter(...) ke arguments yahan khatam
        )
        // maximum 8 items
        .slice(0, 8);

    // Home page ki destinations gallery me kaun se places dikhane hain (slug)
    result.featuredSlugs = (
        // Array (upar ke call / list ka hissa)
        Array.isArray(body.featuredSlugs)
            // ternary: shart sach ho to ye value / UI
            ? body.featuredSlugs
            // ternary: shart galat ho to ye value / UI
            : []
    // call ka end: .map(...) ke arguments yahan khatam
    )
        // har slug ko chhote letters me text banao
        .map((slug) =>
            // String (upar ke call / list ka hissa)
            String(slug || "")
                // chain: pichle result par .trim call karte hain
                .trim()
                // chain: pichle result par .toLowerCase call karte hain
                .toLowerCase(),
        // call ka end: .map(...) ke arguments yahan khatam
        )
        // sirf sahi slug rakho (a-z, 0-9 aur - wale)
        .filter(
            // argument: (slug) => slug.length > 0 && slug.len...
            (slug) =>
                // slug (upar ke call / list ka hissa)
                slug.length > 0 &&
                // slug (upar ke call / list ka hissa)
                slug.length < 80 &&
                // slug (upar ke call / list ka hissa)
                slug
                    // chain: pichle result par .split call karte hain
                    .split("")
                    // .every: list ke items par kaam karta hai
                    .every((letter) =>
                        // value: "abcdefghijklmnopqrstuvwxyz0123456789-"
                        "abcdefghijklmnopqrstuvwxyz0123456789-".includes(
                            // argument: letter
                            letter,
                        // call ka end: .includes(...) ke arguments yahan khatam
                        ),
                    // call ka end: slug.split().every(...) ke arguments yahan khatam
                    ),
        // call ka end: .map().filter(...) ke arguments yahan khatam
        )
        // maximum 12 slugs
        .slice(0, 12);

    // heroImages: hero ki photos ki list, har link saaf karo
    result.heroImages = (
        // Array (upar ke call / list ka hissa)
        Array.isArray(body.heroImages) ? body.heroImages : []
    // call ka end: .map(...) ke arguments yahan khatam
    )
        // har item ko cleanLink se saaf karo
        .map(cleanLink)
        // khaali links hata do
        .filter((item) => item.length > 0)
        // maximum 8 photos
        .slice(0, 8);

    // social: social media ke links ka object
    result.social = {};

    // socialKeys ki har key ke liye ye chalao
    socialKeys.forEach((key) => {
        // link saaf karke rakho
        result.social[key] = cleanLink(
            // body (upar ke call / list ka hissa)
            body.social && body.social[key],
        // call ka end: cleanLink(...) ke arguments yahan khatam
        );
    // function ka end (yahan function band hota hai)
    });

    // destinationImages: har destination (slug) ki photo ka object
    result.destinationImages = {};

    // photos: admin ne jo destination photos bheji
    const photos = body.destinationImages || {};

    // pehli 300 slugs ke liye ye chalao
    Object.keys(photos)
        // .slice: list ke items par kaam karta hai
        .slice(0, 300)
        // .forEach: list ke items par kaam karta hai
        .forEach((slug) => {
            // photo ka link saaf karo
            const link = cleanLink(photos[slug]);

            // slugOk: slug khaali na ho aur sirf a-z, 0-9, - ho
            const slugOk =
                // slug (upar ke call / list ka hissa)
                slug.length > 0 &&
                // slug (upar ke call / list ka hissa)
                slug
                    // chain: pichle result par .split call karte hain
                    .split("")
                    // .every: list ke items par kaam karta hai
                    .every((letter) =>
                        // value: "abcdefghijklmnopqrstuvwxyz0123456789-"
                        "abcdefghijklmnopqrstuvwxyz0123456789-".includes(
                            // argument: letter
                            letter,
                        // call ka end: .includes(...) ke arguments yahan khatam
                        ),
                    // call ka end: slug.split().every(...) ke arguments yahan khatam
                    );

            // if: agar link aur slug dono sahi hain
            if (link && slugOk) {
                // photo ko result me rakh do
                result.destinationImages[slug] = link;
            // if block ka end
            }
        // function ka end (yahan function band hota hai)
        });

    // saaf kiya hua result wapas bhejo
    return result;
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: getMedia: dusri files me call hota hai -> backend/routes/admin.js, backend/routes/public.js; export hota hai aur backend/routes/admin.js, backend/routes/public.js me import / require hota hai
// getMedia: database se media settings padhta hai
// async/await: database ka jawab aane tak ruk kar kaam karta hai
async function getMedia() {
    // Setting me key "media" wali row dhundho
    const row = await Setting.findOne({ key: "media" });

    // row aur uski value ho to value bhejo, warna khaali object
    return row && row.value ? row.value : {};
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: saveMedia: dusri files me call hota hai -> backend/routes/admin.js; export hota hai aur backend/routes/admin.js, backend/routes/public.js me import / require hota hai
// saveMedia: admin ka data saaf karke database me save karta hai
async function saveMedia(input) {
    // pehle input ko saaf karo
    const clean = cleanMedia(input);

    // findOneAndUpdate: key "media" wali row ko update karo, na ho to nayi bana do (upsert)
    await Setting.findOneAndUpdate(
        // argument: { key: "media" }
        { key: "media" },
        // argument: { $set: { value: clean } }
        { $set: { value: clean } },
        // argument: { upsert: true, new: true }
        { upsert: true, new: true },
    // call ka end: Setting.findOneAndUpdate(...) ke arguments yahan khatam
    );

    // saaf kiya hua data wapas bhejo
    return clean;
// function ka end (yahan function band hota hai)
}

// Ye export hoti hai, ab ise routes/public.js aur routes/admin.js me require kiya jata hai
module.exports = { getMedia, saveMedia, cleanMedia };
