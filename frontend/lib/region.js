// File: frontend/lib/region.js
// Kaam: Helper functions (getRegion, saveRegion): kai jagah kaam aate hain.
// Kahan call hoti hai: frontend/components/PhoneField.js, frontend/components/RegionPicker.js
// Export: named exports: getRegion, saveRegion.

// Chuna hua region browser me save hota hai (localStorage). Phone ka default country-code bhi isi se aata hai.
const KEY = "rkworld-region";

// Kahan call hota hai: getRegion: dusri files me call hota hai -> frontend/components/PhoneField.js, frontend/components/RegionPicker.js; export hota hai aur frontend/components/PhoneField.js, frontend/components/RegionPicker.js me import / require hota hai
// export: ye dusri files me import ho sakta hai
export function getRegion() {
    // try: yahan error aa sakta hai, isliye try me chalate hain
    try {
        // return: localStorage.getItem(KEY) || "IN" wapas bhejte hain
        return (
            // localStorage (upar ke call / list ka hissa)
            localStorage.getItem(KEY) ||
            // value: "IN"
            "IN"
        // return ke UI / value ka end
        );
    // catch: try me error aaye to yahan aata hai
    } catch (error) {
        // return: "IN" wapas bhejte hain
        return "IN";
    // catch block ka end
    }
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: saveRegion: dusri files me call hota hai -> frontend/components/RegionPicker.js; export hota hai aur frontend/components/PhoneField.js, frontend/components/RegionPicker.js me import / require hota hai
// export: ye dusri files me import ho sakta hai
export function saveRegion(iso) {
    // try: yahan error aa sakta hai, isliye try me chalate hain
    try {
        // localStorage.setItem ko call karte hain
        localStorage.setItem(KEY, iso);
    // catch: try me error aaye to yahan aata hai
    } catch (error) {}
// function ka end (yahan function band hota hai)
}
