// File: frontend/data/media.js
// Kaam: Data file: page ka content/data yahan rakha hai, code isse padhta hai.
// Kahan call hoti hai: frontend/context/MediaContext.js
// Export: named exports: media.

// RK World: video / photo ki jagah (slots).
// Apni video aur photos yahan laga sakte ho. Kuch bhi khaali chhodo to default image / gradient dikhega.
//
// Video kaise lagayein:
//   1. Apni video (mp4) ko  frontend/public/videos/hero.mp4  naam se rakho
//   2. Neeche heroVideo me  "/videos/hero.mp4"  likho
//   Ya koi bhi seedha mp4 link bhi chalega, jaise "https://example.com/my-video.mp4"
//
// Photo kaise lagayein:
//   frontend/public/images/ me photo rakho aur yahan "/images/hero.jpg" likho, ya koi bhi image link.

// export: ye dusri files me import ho sakta hai
export const media = {
    // Bus, Car rental aur Flights page ki scroll wali video (scroll karne par chalti hai).
    // Apni video lagani ho to frontend/public/videos/ me rakho ya admin panel se upload karo.
    busVideo: "/videos/bus.mp4",
    // carVideo = "/videos/car.mp4"
    carVideo: "/videos/car.mp4",
    // flightVideo = "/videos/flight.mp4"
    flightVideo: "/videos/flight.mp4",

    // Home page ki full-screen video. Khaali = sirf heroImage dikhegi.
    heroVideo: "https://assets-preprod1-528v2.tajhotels.com/video/TAJ/homepage/taj-homepage-video-web-test.mp4",

    // Home page ke beech wali badi video band (Stay · Savour · Explore). Khaali = photo dikhegi.
    bandVideo: "",
    // bandImage = "https://images.unsplash.com/photo-15...
    bandImage:
        // value: "https://images.unsplash.com/photo-15...
        "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=2000",

    // Neeche "Your story awaits" wale section ki video. Khaali = photo dikhegi.
    storyVideo: "",
    // storyImage = "https://images.unsplash.com/photo-15...
    storyImage:
        // value: "https://images.unsplash.com/photo-15...
        "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=2000",

    // Video load hone se pehle / video na ho to ye photo dikhegi.
    heroImage:
        // value: "https://images.unsplash.com/photo-15...
        "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=2000",

    // Video na ho to ye photos video jaisi slow slideshow me chalti hain. Apni photos yahan daal do.
    heroImages: [
        // list ka item: "https://images.unsplash.com/photo-15...
        "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=2000",
        // list ka item: "https://images.unsplash.com/photo-15...
        "https://images.unsplash.com/photo-1533105079780-92b9be482077?w=2000",
        // list ka item: "https://images.unsplash.com/photo-15...
        "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=2000",
        // list ka item: "https://images.unsplash.com/photo-14...
        "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=2000",
    // list (array) ka end
    ],

    // Inner pages (About, Contact, Flights, Hotels...) ke top banner ki photo. Khaali = gold-green gradient.
    pageBanner: "",

    // Login / Register page ki left side ki photo. Khaali = gold-green gradient.
    authImage: "",

    // Footer ke social links. Sirf jo bharoge wahi dikhenge. Example: instagram: "https://instagram.com/yourpage"
    social: {
        // instagram = ""
        instagram: "",
        // facebook = ""
        facebook: "",
        // youtube = ""
        youtube: "",
        // x = ""
        x: "",
        // linkedin = ""
        linkedin: "",
    // object ka end
    },

    // Round logo (header, footer). Apna logo badalna ho to frontend/public/images/logo-round.png replace karo.
    logo: "/images/logo-round.png",

    // Brand
    brandName: "RK World",
    // brandTagline = "Curated journeys · Intelligently pla...
    brandTagline:
        // value: "Curated journeys · Intelligently pla...
        "Curated journeys · Intelligently planned",
// object ka end
};
