// File: frontend/public/sw.js
// Kaam: Is project ki file (sw).
// Kahan call hoti hai: Kisi dusri file se import nahi hoti (ya Next.js / browser khud load karta hai).
// Export: Kuch export nahi karti (side effect ya server start ke liye chalti hai).

// CACHE naam ka variable banate hain: "rkworld-shell-v1"
const CACHE = "rkworld-shell-v1";
// .then: promise ka jawab aane par ye kaam chalta hai
self.addEventListener(
    // argument: "install"
    "install",
    // argument: (event) => { event.waitUntil( caches ...
    (event) => {
        // .then: promise ka jawab aane par ye kaam chalta hai
        event.waitUntil(
            // caches (upar ke call / list ka hissa)
            caches
                // chain: pichle result par .open call karte hain
                .open(CACHE)
                // .then: promise ka jawab aane par ye kaam chalta hai
                .then((cache) =>
                    // cache (upar ke call / list ka hissa)
                    cache.addAll([
                        // list ka item: "/"
                        "/",
                        // list ka item: "/manifest.json"
                        "/manifest.json",
                    // list (array) ka end
                    ]),
                // call ka end: caches.open().then(...) ke arguments yahan khatam
                ),
        // call ka end: event.waitUntil(...) ke arguments yahan khatam
        );
        // self.skipWaiting ko call karte hain
        self.skipWaiting();
    // function ka end (yahan function band hota hai)
    },
// call ka end: self.addEventListener(...) ke arguments yahan khatam
);
// self.addEventListener ko call karte hain
self.addEventListener(
    // argument: "activate"
    "activate",
    // argument: (event) => { event.waitUntil( self.cl...
    (event) => {
        // event.waitUntil ko call karte hain
        event.waitUntil(
            // self (upar ke call / list ka hissa)
            self.clients.claim(),
        // call ka end: event.waitUntil(...) ke arguments yahan khatam
        );
    // function ka end (yahan function band hota hai)
    },
// call ka end: self.addEventListener(...) ke arguments yahan khatam
);
// .then: promise ka jawab aane par ye kaam chalta hai
self.addEventListener(
    // argument: "fetch"
    "fetch",
    // argument: (event) => { if ( event.request.metho...
    (event) => {
        // if: agar event.request.method !== "GET" to neeche ka kaam hota hai
        if (
            // event (upar ke call / list ka hissa)
            event.request.method !==
            // value: "GET"
            "GET"
        // if ka end
        )
            // return: function yahin rok dete hain
            return;
        // .then: promise ka jawab aane par ye kaam chalta hai
        event.respondWith(
            // fetch (upar ke call / list ka hissa)
            fetch(event.request).catch(
                // argument: () => caches.match( event.request, )
                () =>
                    // caches (upar ke call / list ka hissa)
                    caches.match(
                        // event (upar ke call / list ka hissa)
                        event.request,
                    // call ka end: caches.match(...) ke arguments yahan khatam
                    ),
            // call ka end: fetch().catch(...) ke arguments yahan khatam
            ),
        // call ka end: event.respondWith(...) ke arguments yahan khatam
        );
    // function ka end (yahan function band hota hai)
    },
// call ka end: self.addEventListener(...) ke arguments yahan khatam
);
