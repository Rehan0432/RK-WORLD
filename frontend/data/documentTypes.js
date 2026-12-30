// File: frontend/data/documentTypes.js
// Kaam: Data file: page ka content/data yahan rakha hai, code isse padhta hai.
// Kahan call hoti hai: frontend/components/DocumentsPanel.js, frontend/components/FlightDocuments.js
// Export: named exports: documentTypes, typeInfo, documentGroups, expiryStatus.

// Profile me save hone wale documents ki list.
// group = dropdown me kis heading ke neeche dikhega
export const documentTypes = [
    // list ka item: { id: "passport", group: "Travel", na...
    {
        // id = "passport"
        id: "passport",
        // group = "Travel"
        group: "Travel",
        // name = "Passport"
        name: "Passport",
        // hint = "Needed for international flights. It...
        hint: "Needed for international flights. It should be valid for at least 6 months after your trip.",
        // numberLabel = "Passport number"
        numberLabel: "Passport number",
        // countryLabel = "Country of issue"
        countryLabel:
            // value: "Country of issue"
            "Country of issue",
        // noteLabel = "Place of issue"
        noteLabel: "Place of issue",
    // object ka end
    },
    // list ka item: { id: "visa", group: "Travel", name: ...
    {
        // id = "visa"
        id: "visa",
        // group = "Travel"
        group: "Travel",
        // name = "Visa"
        name: "Visa",
        // hint = "Needed when the country you visit as...
        hint: "Needed when the country you visit asks for a visa. Add one entry for each visa.",
        // numberLabel = "Visa number"
        numberLabel: "Visa number",
        // countryLabel = "Visa is for (country)"
        countryLabel:
            // value: "Visa is for (country)"
            "Visa is for (country)",
        // noteLabel = "Visa type (tourist, business, transi...
        noteLabel:
            // value: "Visa type (tourist, business, transi...
            "Visa type (tourist, business, transit...)",
    // object ka end
    },
    // list ka item: { id: "travel_insurance", group: "Tra...
    {
        // id = "travel_insurance"
        id: "travel_insurance",
        // group = "Travel"
        group: "Travel",
        // name = "Travel insurance"
        name: "Travel insurance",
        // hint = "Some countries ask for proof of insu...
        hint: "Some countries ask for proof of insurance.",
        // numberLabel = "Policy number"
        numberLabel: "Policy number",
        // countryLabel = "Valid for (country)"
        countryLabel:
            // value: "Valid for (country)"
            "Valid for (country)",
        // noteLabel = "Insurance company"
        noteLabel: "Insurance company",
    // object ka end
    },
    // list ka item: { id: "vaccination", group: "Travel",...
    {
        // id = "vaccination"
        id: "vaccination",
        // group = "Travel"
        group: "Travel",
        // name = "Vaccination certificate"
        name: "Vaccination certificate",
        // hint = "For countries that ask for a vaccina...
        hint: "For countries that ask for a vaccination certificate.",
        // numberLabel = "Certificate number"
        numberLabel:
            // value: "Certificate number"
            "Certificate number",
        // countryLabel = "Country"
        countryLabel: "Country",
        // noteLabel = "Vaccine name"
        noteLabel: "Vaccine name",
    // object ka end
    },
    // list ka item: { id: "aadhaar", group: "Identity", n...
    {
        // id = "aadhaar"
        id: "aadhaar",
        // group = "Identity"
        group: "Identity",
        // name = "Aadhaar card"
        name: "Aadhaar card",
        // hint = "Accepted as ID proof for domestic fl...
        hint: "Accepted as ID proof for domestic flights, trains and hotels in India.",
        // numberLabel = "Aadhaar number"
        numberLabel: "Aadhaar number",
        // countryLabel = "Country"
        countryLabel: "Country",
        // noteLabel = "Note (optional)"
        noteLabel: "Note (optional)",
    // object ka end
    },
    // list ka item: { id: "pan", group: "Identity", name:...
    {
        // id = "pan"
        id: "pan",
        // group = "Identity"
        group: "Identity",
        // name = "PAN card"
        name: "PAN card",
        // hint = "Used as an identity and tax proof."
        hint: "Used as an identity and tax proof.",
        // numberLabel = "PAN number"
        numberLabel: "PAN number",
        // countryLabel = "Country"
        countryLabel: "Country",
        // noteLabel = "Note (optional)"
        noteLabel: "Note (optional)",
    // object ka end
    },
    // list ka item: { id: "voter_id", group: "Identity", ...
    {
        // id = "voter_id"
        id: "voter_id",
        // group = "Identity"
        group: "Identity",
        // name = "Voter ID"
        name: "Voter ID",
        // hint = "Accepted as ID proof for domestic tr...
        hint: "Accepted as ID proof for domestic travel.",
        // numberLabel = "Voter ID number"
        numberLabel: "Voter ID number",
        // countryLabel = "Country"
        countryLabel: "Country",
        // noteLabel = "Note (optional)"
        noteLabel: "Note (optional)",
    // object ka end
    },
    // list ka item: { id: "national_id", group: "Identity...
    {
        // id = "national_id"
        id: "national_id",
        // group = "Identity"
        group: "Identity",
        // name = "National ID (other countries)"
        name: "National ID (other countries)",
        // hint = "Emirates ID, SSN card or any governm...
        hint: "Emirates ID, SSN card or any government ID card.",
        // numberLabel = "ID number"
        numberLabel: "ID number",
        // countryLabel = "Country of issue"
        countryLabel:
            // value: "Country of issue"
            "Country of issue",
        // noteLabel = "Note (optional)"
        noteLabel: "Note (optional)",
    // object ka end
    },
    // list ka item: { id: "id_card", group: "Identity", n...
    {
        // id = "id_card"
        id: "id_card",
        // group = "Identity"
        group: "Identity",
        // name = "ID card"
        name: "ID card",
        // hint = "Any other photo ID card."
        hint: "Any other photo ID card.",
        // numberLabel = "ID number"
        numberLabel: "ID number",
        // countryLabel = "Country"
        countryLabel: "Country",
        // noteLabel = "Note (optional)"
        noteLabel: "Note (optional)",
    // object ka end
    },
    // list ka item: { id: "driving_licence", group: "Vehi...
    {
        // id = "driving_licence"
        id: "driving_licence",
        // group = "Vehicle"
        group: "Vehicle",
        // name = "Driving licence"
        name: "Driving licence",
        // hint = "Needed for cab self-drive and car re...
        hint: "Needed for cab self-drive and car rental.",
        // numberLabel = "Licence number"
        numberLabel: "Licence number",
        // countryLabel = "Country of issue"
        countryLabel:
            // value: "Country of issue"
            "Country of issue",
        // noteLabel = "Vehicle class (LMV, MCWG...)"
        noteLabel:
            // value: "Vehicle class (LMV, MCWG...)"
            "Vehicle class (LMV, MCWG...)",
    // object ka end
    },
    // list ka item: { id: "vehicle_rc", group: "Vehicle",...
    {
        // id = "vehicle_rc"
        id: "vehicle_rc",
        // group = "Vehicle"
        group: "Vehicle",
        // name = "Vehicle RC"
        name: "Vehicle RC",
        // hint = "Registration certificate of your own...
        hint: "Registration certificate of your own vehicle.",
        // numberLabel = "Registration number"
        numberLabel:
            // value: "Registration number"
            "Registration number",
        // countryLabel = "Country"
        countryLabel: "Country",
        // noteLabel = "Vehicle name / model"
        noteLabel:
            // value: "Vehicle name / model"
            "Vehicle name / model",
    // object ka end
    },
    // list ka item: { id: "other", group: "Other", name: ...
    {
        // id = "other"
        id: "other",
        // group = "Other"
        group: "Other",
        // name = "Other document"
        name: "Other document",
        // hint = "Anything else you want to keep with ...
        hint: "Anything else you want to keep with your travel documents.",
        // numberLabel = "Document number"
        numberLabel: "Document number",
        // countryLabel = "Country"
        countryLabel: "Country",
        // noteLabel = "What is this document?"
        noteLabel:
            // value: "What is this document?"
            "What is this document?",
    // object ka end
    },
// list (array) ka end
];

// Kahan call hota hai: typeInfo: dusri files me call hota hai -> frontend/components/DocumentsPanel.js, frontend/components/FlightDocuments.js; export hota hai aur frontend/components/DocumentsPanel.js, frontend/components/FlightDocuments.js me import / require hota hai
// export: ye dusri files me import ho sakta hai
export function typeInfo(id) {
    // found naam ka variable banate hain: documentTypes.find( (item) => item.id === id, )
    const found = documentTypes.find(
        // argument: (item) => item.id === id
        (item) => item.id === id,
    // call ka end: documentTypes.find(...) ke arguments yahan khatam
    );

    // if: agar found to neeche ka kaam hota hai
    if (found) {
        // return: found wapas bhejte hain
        return found;
    // if block ka end
    }

    // return: documentTypes[ documentTypes.length - 1 ] wapas bhejte hain
    return documentTypes[
        // documentTypes (upar ke call / list ka hissa)
        documentTypes.length - 1
    // ye bracket upar ke block / call ko band karta hai
    ];
// function ka end (yahan function band hota hai)
}

// export: ye dusri files me import ho sakta hai
export const documentGroups = [
    // list ka item: "Travel"
    "Travel",
    // list ka item: "Identity"
    "Identity",
    // list ka item: "Vehicle"
    "Vehicle",
    // list ka item: "Other"
    "Other",
// list (array) ka end
];

// Kahan call hota hai: expiryStatus: dusri files me call hota hai -> frontend/components/DocumentsPanel.js; export hota hai aur frontend/components/DocumentsPanel.js, frontend/components/FlightDocuments.js me import / require hota hai
// Expiry ka haal: expired / 30 din me khatam / theek
export function expiryStatus(date) {
    // if: agar !date to neeche ka kaam hota hai
    if (!date) {
        // return: null wapas bhejte hain
        return null;
    // if block ka end
    }

    // Math.ceil: number ko upar ki taraf round karte hain
    const days = Math.ceil(
        // argument: (new Date(date).getTime() - Date.now(...
        (new Date(date).getTime() -
            // Date (upar ke call / list ka hissa)
            Date.now()) /
            // value: 86400000
            86400000,
    // call ka end: Math.ceil(...) ke arguments yahan khatam
    );

    // if: agar days < 0 to neeche ka kaam hota hai
    if (days < 0) {
        // return: { text: "Expired", level: "bad", } wapas bhejte hain
        return {
            // text = "Expired"
            text: "Expired",
            // level = "bad"
            level: "bad",
        // object ka end
        };
    // if block ka end
    }

    // if: agar days <= 30 to neeche ka kaam hota hai
    if (days <= 30) {
        // return: { text: "Expires in " + days + " days", level: ... wapas bhejte hain
        return {
            // text = "Expires in " + days + " days"
            text:
                // value: "Expires in "
                "Expires in " +
                // days (upar ke call / list ka hissa)
                days +
                // value: " days"
                " days",
            // level = "warn"
            level: "warn",
        // object ka end
        };
    // if block ka end
    }

    // return: { text: "Valid", level: "ok", } wapas bhejte hain
    return {
        // text = "Valid"
        text: "Valid",
        // level = "ok"
        level: "ok",
    // object ka end
    };
// function ka end (yahan function band hota hai)
}
