// File: frontend/data/pageBanners.js
// Kaam: Jis page ke hero (upar wali badi patti) me admin ne photo nahi lagayi, uske liye default photo.
// Kahan call hoti hai: components/AppShell.js
// Note: Admin panel se "pageBanner" set hoga to wahi sabse upar rahegi, ye sirf khali jagah bharta hai.

// U naam ka chhota helper: Unsplash photo ka link banata hai
const U = (id) => "https://images.unsplash.com/photo-" + id + "?w=1600&q=70";

// pageBanners: page ke path ke hisaab se photo ka address
export const pageBanners = {
    // Ye 3 photo project ke public/videos me pehle se hain (hamesha chalti hain)
    "/flights": "/videos/flight.jpg",
    "/bus": "/videos/bus.jpg",
    "/rental": "/videos/car.jpg",
    "/train": U("1474487548417-781cb71f2e4d"),
    "/hotels": U("1566073771259-6a8506099945"),
    "/packages": U("1507525428034-b723cf961d3e"),
    "/places": U("1493976040374-85c8e12f0c0e"),
    "/explore": U("1488646953014-85cb44e25828"),
    "/nearby": U("1469854523086-cc02fe5d8800"),
    "/food": U("1414235077428-338989a2e8c0"),
    "/maps": U("1524661135-423995f22d0b"),
    "/routes": U("1469854523086-cc02fe5d8800"),
    "/weather": U("1534088568595-a066f410bcda"),
    "/visa": U("1436491865332-7a61a109cc05"),
    "/planner": U("1476514525535-07fb3b4ae5f1"),
    "/budget": U("1553729459-efe14ef6055d"),
    "/currency": U("1553729459-efe14ef6055d"),
    "/translator": U("1488646953014-85cb44e25828"),
    "/groups": U("1530789253388-582c481c54b0"),
    "/journal": U("1488085061387-422e29b40080"),
    "/activities": U("1537996194471-e657df975ab4"),
    "/membership": U("1507525428034-b723cf961d3e"),
    "/pricing": U("1507525428034-b723cf961d3e"),
    "/offers": U("1507525428034-b723cf961d3e"),
    "/packing": U("1553531384-cc64ac80f931"),
    "/price-alerts": U("1436491865332-7a61a109cc05"),
    "/my-bookings": U("1436491865332-7a61a109cc05"),
    "/trips": U("1476514525535-07fb3b4ae5f1"),
    "/wishlist": U("1533105079780-92b9be482077"),
    "/reviews": U("1531366936337-7c912a4589a7"),
    "/safety": U("1469854523086-cc02fe5d8800"),
    "/support": U("1488646953014-85cb44e25828"),
    "/notifications": U("1476514525535-07fb3b4ae5f1"),
    "/account": U("1488646953014-85cb44e25828"),
    "/profile": U("1488646953014-85cb44e25828"),
    "/destinations": U("1537996194471-e657df975ab4"),
    "/faqs": U("1488646953014-85cb44e25828"),
    "/contact": U("1488646953014-85cb44e25828"),
    "/blog": U("1488085061387-422e29b40080"),
};

// defaultBanner: koi match na mile to ye photo
const defaultBanner = U("1488646953014-85cb44e25828");

// getBanner: path dekhkar sahi photo ka address wapas deta hai
export function getBanner(path) {
    // path nahi mila to default photo
    if (!path) return defaultBanner;
    // sabse lamba match dhundhte hain (jaise /destinations/kyoto -> /destinations)
    const keys = Object.keys(pageBanners)
        .filter((k) => path === k || path.startsWith(k + "/"))
        .sort((a, b) => b.length - a.length);
    // match mila to uski photo, warna default
    return keys.length ? pageBanners[keys[0]] : defaultBanner;
}
