// File: backend/services/serpApi.js
// Kaam: SerpApi helper. Ek hi jagah se saare Google engines call hote hain, cache ke saath.
// Key sirf backend/.env me rehti hai (SERPAPI_KEY), frontend ko kabhi nahi milti.
// Kahan call hoti hai: routes/serp.js, routes/tools.js aur routes/lens.js me require hoti hai.
// Export: serp, SerpError, isConfigured (module.exports se). Inhe routes/serp.js, routes/tools.js, routes/lens.js use karte hain.

// SerpApi ka base url
const BASE_URL = "https://serpapi.com/search.json";

// cache: purane result yaad rakhne ke liye Map (credits bachte hain)
const cache = new Map();

// cache me maximum itni entries rakhni hain
const MAX_CACHE = 500;

// Kahan call hota hai: SerpError: dusri files me call hota hai -> backend/routes/serp.js; export hota hai aur backend/routes/lens.js, backend/routes/serp.js, backend/routes/tools.js me import / require hota hai
// Serp ke error ko alag pehchanne ke liye (isSerpError = true)
// SerpError function: custom error banata hai jisme status aur configured bhi hota hai
function SerpError(message, status, configured) {
    // normal Error banao
    const error = new Error(message);

    // error ka naam set karo
    error.name = "SerpError";

    // flag: ye Serp ka error hai
    error.isSerpError = true;

    // http status code
    error.status = status;

    // key configured thi ya nahi
    error.configured = configured;

    // error return karo
    return error;
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: isConfigured: dusri files me call hota hai -> backend/routes/lens.js, backend/routes/serp.js, backend/routes/tools.js; export hota hai aur backend/routes/lens.js, backend/routes/serp.js, backend/routes/tools.js me import / require hota hai
// isConfigured function: check karta hai ki SERPAPI_KEY .env me hai ya nahi
function isConfigured() {
    // key hai to true, nahi to false
    return Boolean(process.env.SERPAPI_KEY);
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: serp: dusri files me call hota hai -> backend/routes/lens.js, backend/routes/serp.js, backend/routes/tools.js; export hota hai aur backend/routes/lens.js, backend/routes/serp.js, backend/routes/tools.js me import / require hota hai
// engine: SerpApi engine name, params: query params, ttlSeconds: cache time (credits bachane ke liye)
// serp function: SerpApi ko call karke data deta hai (cache ke saath)
async function serp(engine, params, ttlSeconds) {
    // if: agar key configured nahi hai
    if (!isConfigured()) {
        // error throw karo
        throw new SerpError(
            // argument: "SerpApi is not configured. Add SERPA...
            "SerpApi is not configured. Add SERPAPI_KEY to backend/.env.",
            // argument: 503
            503,
            // argument: false
            false,
        // new object banane ke arguments ka end
        );
    // if block ka end
    }

    // clean: sirf kaam ke params rakhne ke liye object
    const clean = { engine };

    // har param par loop chalao
    Object.keys(params || {}).forEach((key) => {
        // value: is key ki value
        const value = params[key];

        // if: khaali value skip karo
        if (
            // value (upar ke call / list ka hissa)
            value !== undefined &&
            // value (upar ke call / list ka hissa)
            value !== null &&
            // value (upar ke call / list ka hissa)
            value !== ""
        // if ka end
        ) {
            // clean me value jodo
            clean[key] = value;
        // if block ka end
        }
    // function ka end (yahan function band hota hai)
    });

    // cacheKey: clean params ko string bana kar cache ki key banao
    const cacheKey = JSON.stringify(clean);

    // hit: cache me pehle se result hai kya
    const hit = cache.get(cacheKey);

    // if: result mila aur abhi expire nahi hua
    if (hit && hit.expires > Date.now()) {
        // cache wala data hi return karo
        return hit.data;
    // if block ka end
    }

    // query: url ke params, api_key ke saath
    const query = new URLSearchParams({
        // spread (...): purane data ko yahan phailate hain
        ...clean,
        // api_key = process.env.SERPAPI_KEY
        api_key: process.env.SERPAPI_KEY,
    // object ka end
    });

    // controller: request ko beech me rokne ke liye
    const controller = new AbortController();

    // timer: 25 second me request abort ho jayegi
    const timer = setTimeout(() => controller.abort(), 25000);

    // response: fetch ka response
    let response;

    // data: response ka json data
    let data = null;

    // try: yaha network error aa sakta hai isliye try me rakha
    try {
        // async/await: SerpApi ko call karo
        response = await fetch(
            // BASE_URL (upar ke call / list ka hissa)
            BASE_URL + "?" + query.toString(),
            // argument: { signal: controller.signal }
            { signal: controller.signal },
        // call ka end: fetch(...) ke arguments yahan khatam
        );

        // try: json parse fail ho sakta hai
        try {
            // json: response ko json me badlo
            data = await response.json();
        // catch: try me error aaye to yahan aata hai
        } catch (parseError) {
            // catch: parse fail hua to data null
            // data null rakho
            data = null;
        // catch block ka end
        }
    // catch: try me error aaye to yahan aata hai
    } catch (networkError) {
        // catch: network error aaya
        // 502 error throw karo
        throw new SerpError(
            // argument: "Could not reach SerpApi right now. P...
            "Could not reach SerpApi right now. Please try again.",
            // argument: 502
            502,
            // argument: true
            true,
        // new object banane ke arguments ka end
        );
    // finally: error aaye ya na aaye, ye hamesha chalta hai
    } finally {
        // timer saaf karo
        clearTimeout(timer);
    // finally block ka end
    }

    // if: response fail hua ya data nahi mila
    if (!response.ok || !data) {
        // if: key galat ya allowed nahi
        if (
            // response (upar ke call / list ka hissa)
            response.status === 401 ||
            // response (upar ke call / list ka hissa)
            response.status === 403
        // if ka end
        ) {
            // invalid key ka error
            throw new SerpError(
                // argument: "SerpApi key is invalid or not allowe...
                "SerpApi key is invalid or not allowed. Check SERPAPI_KEY in backend/.env.",
                // argument: 502
                502,
                // argument: true
                true,
            // new object banane ke arguments ka end
            );
        // if block ka end
        }

        // if: limit khatam
        if (response.status === 429) {
            // limit ka error
            throw new SerpError(
                // argument: "SerpApi monthly search limit or rate...
                "SerpApi monthly search limit or rate limit reached.",
                // argument: 429
                429,
                // argument: true
                true,
            // new object banane ke arguments ka end
            );
        // if block ka end
        }

        // baaki sab cases ka general error
        throw new SerpError(
            // argument: (data && data.error) || "SerpApi requ...
            (data && data.error) || "SerpApi request failed.",
            // argument: 502
            502,
            // argument: true
            true,
        // new object banane ke arguments ka end
        );
    // if block ka end
    }

    // if: data me error likha hai
    if (data.error) {
        // "no results" error nahi hai, bas khaali result hai
        // errorText: error ko chhote akshar me badlo
        const errorText = String(data.error).toLowerCase();

        // if: error ka matlab "koi result nahi"
        if (
            // errorText (upar ke call / list ka hissa)
            errorText.includes("hasn't returned any results") ||
            // errorText (upar ke call / list ka hissa)
            errorText.includes("no results") ||
            // errorText (upar ke call / list ka hissa)
            errorText.includes("did not return any results")
        // if ka end
        ) {
            // khaali result bana do
            data = { empty: true };
        // else: agar upar ki shart galat ho to ye chalta hai
        } else {
            // else: asli error throw karo
            throw new SerpError(
                // String (upar ke call / list ka hissa)
                String(data.error).slice(0, 200),
                // argument: 502
                502,
                // argument: true
                true,
            // new object banane ke arguments ka end
            );
        // if block ka end
        }
    // if block ka end
    }

    // if: cache time diya gaya hai
    if (ttlSeconds) {
        // if: cache bhar gaya to sabse purani entry hatao
        if (cache.size >= MAX_CACHE) {
            // pehli (purani) key delete karo
            cache.delete(cache.keys().next().value);
        // if block ka end
        }

        // naya result expiry time ke saath cache me rakho
        cache.set(cacheKey, {
            // data = data
            data,
            // expires = Date.now() + ttlSeconds * 1000
            expires: Date.now() + ttlSeconds * 1000,
        // object ka end
        });
    // if block ka end
    }

    // data return karo
    return data;
// function ka end (yahan function band hota hai)
}

// Ye export hoti hai, ab ise routes/serp.js, routes/tools.js aur routes/lens.js me require kiya jata hai
module.exports = { serp, SerpError, isConfigured };
