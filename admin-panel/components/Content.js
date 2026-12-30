// File: admin-panel/components/Content.js
// Kaam: Website ki saari photos, videos aur text (home page, login page, footer, brand) yaha se badli jati hain. File upload bhi yahi se hota hai.
// Kahan call hoti hai: admin-panel/app/page.js isse import karta hai ("Website content" section me).
// Kya export karti hai: Content (default export) component, jo app/page.js me <Content /> ki tarah use hota hai. LinkField, TextField aur uploadFile sirf isi file ke andar use hote hain.

// use client: ye component browser me chalta hai
"use client";
// react se useEffect aur useState aa rahe hain, data laane aur yaad rakhne ke liye
import {
    // useEffect (upar ke call / list ka hissa)
    useEffect,
    // useState (upar ke call / list ka hissa)
    useState,
// ye bracket upar ke block / call ko band karta hai
} from "react";
// lib/api.js se api (backend call) aur API (backend ka base URL) aa rahe hain
import { api, API } from "../lib/api";

// emptyMedia: saari content fields ki shuruaati khali values
const emptyMedia = {
    // heroVideo = ""
    heroVideo: "",
    // heroImage = ""
    heroImage: "",
    // heroImages: list (array) shuru
    heroImages: [],
    // bandVideo = ""
    bandVideo: "",
    // bandImage = ""
    bandImage: "",
    // storyVideo = ""
    storyVideo: "",
    // storyImage = ""
    storyImage: "",
    // busVideo = ""
    busVideo: "",
    // carVideo = ""
    carVideo: "",
    // flightVideo = ""
    flightVideo: "",
    // pageBanner = ""
    pageBanner: "",
    // authImage = ""
    authImage: "",
    // logo = ""
    logo: "",
    // brandName = ""
    brandName: "",
    // brandTagline = ""
    brandTagline: "",
    // heroEyebrow = ""
    heroEyebrow: "",
    // heroLine1 = ""
    heroLine1: "",
    // heroLine2 = ""
    heroLine2: "",
    // heroSubtext = ""
    heroSubtext: "",
    // statement = ""
    statement: "",
    // bandLine1 = ""
    bandLine1: "",
    // bandLine2 = ""
    bandLine2: "",
    // storyEyebrow = ""
    storyEyebrow: "",
    // storyLine1 = ""
    storyLine1: "",
    // storyLine2 = ""
    storyLine2: "",
    // experiences: list (array) shuru
    experiences: [],
    // featuredSlugs: list (array) shuru
    featuredSlugs: [],
    // social: andar ka object shuru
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
    // destinationImages: andar ka object shuru
    destinationImages: {},
// object ka end
};

// Kahan call hota hai: previewLink: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// previewLink: /uploads/ wale link ke aage backend ka URL jodta hai taaki preview dikhe
function previewLink(value) {
    // agar link /uploads/ se shuru hota hai to API jodo, nahi to jaisa hai waisa
    return String(
        // value (upar ke call / list ka hissa)
        value || "",
    // call ka end: String(...) ke arguments yahan khatam
    ).startsWith("/uploads/")
        // ternary: shart sach ho to ye value / UI
        ? API + value
        // ternary: shart galat ho to ye value / UI
        : value;
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: uploadFile: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// Photo / video ko server par bhejta hai, jawab me uska link milta hai
// uploadFile: async/await, file upload karke uska link wapas deta hai
async function uploadFile(file) {
    // formData: file ko server par bhejne ke liye dabba
    const formData = new FormData();
    // file ko formData me daalo
    formData.append("file", file);

    // try: yaha network error aa sakta hai isliye try me rakha
    try {
        // await: server ka jawab aane tak ruko (multer server par file leta hai)
        const response = await fetch(
            // API (upar ke call / list ka hissa)
            API +
                // value: "/api/admin/media/upload"
                "/api/admin/media/upload",
            // argument: { method: "POST", credentials: "inclu...
            {
                // method = "POST"
                method: "POST",
                // credentials = "include"
                credentials: "include",
                // body = formData
                body: formData,
            // object ka end
            },
        // call ka end: fetch(...) ke arguments yahan khatam
        );
        // json: jawab ko json me badlo
        const data =
            // await response.json() ki value yahan se aati hai
            await response.json();
        // sahi raha to file ka url, nahi to khali text
        return response.ok
            // ternary: shart sach ho to ye value / UI
            ? data.url
            // ternary: shart galat ho to ye value / UI
            : "";
    // catch: try me error aaye to yahan aata hai
    } catch (error) {
        // catch: error aaye to khali text wapas do
        return "";
    // catch block ka end
    }
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: LinkField: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// Ek link wali jagah: link likho ya file upload karo
// LinkField: props label, value, onChange, kind, help parent se aate hain
function LinkField(props) {
    // useState: upload chal raha hai ya nahi
    const [busy, setBusy] =
        // useState (upar ke call / list ka hissa)
        useState(false);
    // value: abhi ka link (khali ho sakta hai)
    const value = props.value || "";
    // isVideo: ye field video ke liye hai ya nahi
    const isVideo =
        // props (upar ke call / list ka hissa)
        props.kind === "video";

    // pick: async/await, file chunne par chalta hai
    async function pick(event) {
        // chuni hui pehli file
        const file =
            // event (upar ke call / list ka hissa)
            event.target.files[0];

        // agar file nahi chuni
        if (!file) {
            // kuch mat karo
            return;
        // if block ka end
        }

        // upload shuru
        setBusy(true);
        // await: upload hone tak ruko
        const url =
            // await uploadFile(file) ki value yahan se aati hai
            await uploadFile(file);
        // upload khatam
        setBusy(false);

        // agar link mila
        if (url) {
            // props: naya link parent ko do
            props.onChange(url);
        // else: agar upar ki shart galat ho to ye chalta hai
        } else {
            // nahi to user ko batao
            window.alert(
                // argument: "Upload nahi hua. File jpg/png/webp/m...
                "Upload nahi hua. File jpg/png/webp/mp4/webm ho aur 80 MB se chhoti ho.",
            // call ka end: window.alert(...) ke arguments yahan khatam
            );
        // if block ka end
        }
    // function ka end (yahan function band hota hai)
    }

    // field ka layout return karo
    return (
        // <div> element: UI ka ek hissa, class "ct-field"
        <div className="ct-field">
            {/* <label> element: UI ka ek hissa */}
            <label>{props.label}</label>
            {/* link ka input, upload button aur clear button */}
            <div className="ct-row">
                {/* input: UI ka ek hissa */}
                <input
                    // value: input ki value (value)
                    value={value}
                    // placeholder: input khali ho to ye text dikhta hai
                    placeholder="https://... ya upload karo"
                    // prop onChange: ye event hone par ye function chalta hai
                    onChange={(e) =>
                        // props (upar ke call / list ka hissa)
                        props.onChange(
                            // e (upar ke call / list ka hissa)
                            e.target
                                // chain: pichle result par .value call karte hain
                                .value,
                        // call ka end: props.onChange(...) ke arguments yahan khatam
                        )
                    // JSX ke andar wale JS expression ka end
                    }
                // tag ka end: <input> ke props yahan khatam
                />
                {/* upload button: chhupa hua file input */}
                <label className="ad-btn ct-upload">
                    {/* ternary: busy ke hisaab se alag UI dikhta hai */}
                    {busy
                        // ternary: shart sach ho to ye value / UI
                        ? "Uploading..."
                        // ternary: shart galat ho to ye value / UI
                        : "Upload"}

                    {/* input: UI ka ek hissa */}
                    <input
                        // type: element ka type ("file")
                        type="file"
                        // props hidden = true dete hain
                        hidden
                        // props accept = isVideo ? "video/mp4,video/webm" : "i... dete hain
                        accept={
                            // isVideo (upar ke call / list ka hissa)
                            isVideo
                                // ternary: shart sach ho to ye value / UI
                                ? "video/mp4,video/webm"
                                // ternary: shart galat ho to ye value / UI
                                : "image/*"
                        // JSX ke andar wale JS expression ka end
                        }
                        // prop onChange: ye event hone par ye function chalta hai
                        onChange={pick}
                    // tag ka end: <input> ke props yahan khatam
                    />
                {/* </label>: ye element yahan band hota hai */}
                </label>
                {/* Clear button, sirf tab jab link ho */}
                {value ? (
                    // <button> element: UI ka ek hissa, class "ad-btn"
                    <button
                        // type: element ka type ("button")
                        type="button"
                        // className: is element par CSS class lagate hain ("ad-btn")
                        className="ad-btn"
                        // prop onClick: ye event hone par ye function chalta hai
                        onClick={() =>
                            // props (upar ke call / list ka hissa)
                            props.onChange(
                                // argument: ""
                                "",
                            // call ka end: props.onChange(...) ke arguments yahan khatam
                            )
                        // JSX ke andar wale JS expression ka end
                        }
                    // tag ka end: <button> ke props yahan khatam
                    >
                        Clear
                    {/* </button>: ye element yahan band hota hai */}
                    </button>
                // JSX ke andar wale JS expression ka end
                ) : null}
            {/* </div>: ye element yahan band hota hai */}
            </div>
            {/* photo ka preview */}
            {value && !isVideo ? (
                // <img> (self-closing) element: UI ka ek hissa, class "ct-preview"
                <img
                    // className: is element par CSS class lagate hain ("ct-preview")
                    className="ct-preview"
                    // src: image / video ka path (previewLink( value, ))
                    src={previewLink(
                        // argument: value
                        value,
                    // call ka end: previewLink(...) ke arguments yahan khatam
                    )}
                    // alt: image ka naam (screen reader ke liye)
                    alt=""
                // tag ka end: <img> ke props yahan khatam
                />
            // JSX ke andar wale JS expression ka end
            ) : null}
            {/* video ka preview */}
            {value && isVideo ? (
                // <video> (self-closing) element: UI ka ek hissa, class "ct-preview"
                <video
                    // className: is element par CSS class lagate hain ("ct-preview")
                    className="ct-preview"
                    // src: image / video ka path (previewLink( value, ))
                    src={previewLink(
                        // argument: value
                        value,
                    // call ka end: previewLink(...) ke arguments yahan khatam
                    )}
                    // props muted = true dete hain
                    muted
                    // props controls = true dete hain
                    controls
                // tag ka end: <video> ke props yahan khatam
                />
            // JSX ke andar wale JS expression ka end
            ) : null}
            {/* help text, sirf tab jab ho */}
            {props.help ? (
                // <small> element: UI ka ek hissa, class "ad-muted"
                <small className="ad-muted">
                    {/* JSX me value dikhate hain: props.help */}
                    {props.help}
                {/* </small>: ye element yahan band hota hai */}
                </small>
            // JSX ke andar wale JS expression ka end
            ) : null}
        {/* </div>: ye element yahan band hota hai */}
        </div>
    // return ke UI / value ka end
    );
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: TextField: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// TextField: ek text input ya (long ho to) textarea
// props: label, value, onChange, long, placeholder parent se aate hain
function TextField(props) {
    // field ka layout return karo
    return (
        // <div> element: UI ka ek hissa, class "ct-field"
        <div className="ct-field">
            {/* <label> element: UI ka ek hissa */}
            <label>{props.label}</label>
            {/* long hai to textarea, nahi to chhota input */}
            {props.long ? (
                // <textarea> (self-closing) element: UI ka ek hissa
                <textarea
                    // props rows = "3" dete hain
                    rows="3"
                    // value: input ki value (props.value || "")
                    value={
                        // props (upar ke call / list ka hissa)
                        props.value ||
                        // value: ""
                        ""
                    // JSX ke andar wale JS expression ka end
                    }
                    // prop onChange: ye event hone par ye function chalta hai
                    onChange={(e) =>
                        // props (upar ke call / list ka hissa)
                        props.onChange(
                            // e (upar ke call / list ka hissa)
                            e.target
                                // chain: pichle result par .value call karte hain
                                .value,
                        // call ka end: props.onChange(...) ke arguments yahan khatam
                        )
                    // JSX ke andar wale JS expression ka end
                    }
                // tag ka end: <textarea> ke props yahan khatam
                />
            // JSX ke andar wale JS expression ka end
            ) : (
                // <input> (self-closing) element: UI ka ek hissa
                <input
                    // value: input ki value (props.value || "")
                    value={
                        // props (upar ke call / list ka hissa)
                        props.value ||
                        // value: ""
                        ""
                    // JSX ke andar wale JS expression ka end
                    }
                    // placeholder: input khali ho to ye text dikhta hai
                    placeholder={
                        // props (upar ke call / list ka hissa)
                        props.placeholder ||
                        // value: ""
                        ""
                    // JSX ke andar wale JS expression ka end
                    }
                    // prop onChange: ye event hone par ye function chalta hai
                    onChange={(e) =>
                        // props (upar ke call / list ka hissa)
                        props.onChange(
                            // e (upar ke call / list ka hissa)
                            e.target
                                // chain: pichle result par .value call karte hain
                                .value,
                        // call ka end: props.onChange(...) ke arguments yahan khatam
                        )
                    // JSX ke andar wale JS expression ka end
                    }
                // tag ka end: <input> ke props yahan khatam
                />
            // ye bracket upar ke block / call ko band karta hai
            )}
        {/* </div>: ye element yahan band hota hai */}
        </div>
    // return ke UI / value ka end
    );
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: Content: dusri files me call hota hai -> admin-panel/app/page.js; export hota hai aur admin-panel/app/page.js me import / require hota hai
// Website ki saari photo, video aur text yahin se badalti hai
// Content: ye export hota hai, ab ise app/page.js me import kiya jata hai
export default function Content() {
    // useState: poora content data (m)
    const [m, setM] =
        // useState (upar ke call / list ka hissa)
        useState(emptyMedia);
    // useState: destination photo ki rows [slug, link]
    const [photoRows, setPhotoRows] =
        // useState (upar ke call / list ka hissa)
        useState([]);
    // useState: info ya error message
    const [message, setMessage] =
        // useState (upar ke call / list ka hissa)
        useState("");

    // useEffect: component khulte hi saved content laao
    useEffect(() => {
        // .then: backend ka jawab aane ke baad ye chalta hai
        api("/api/admin/media").then(
            // argument: (result) => { // agar sab sahi raha i...
            (result) => {
                // agar sab sahi raha
                if (result.ok) {
                    // saved: khali values ke upar saved values
                    const saved = {
                        // spread (...): purane data ko yahan phailate hain
                        ...emptyMedia,
                        // spread (...): purane data ko yahan phailate hain
                        ...result.data
                            // chain: pichle result par .media call karte hain
                            .media,
                    // object ka end
                    };
                    // social links ko bhi merge karo
                    saved.social = {
                        // spread (...): purane data ko yahan phailate hain
                        ...emptyMedia.social,
                        // spread (...): purane data ko yahan phailate hain
                        ...(saved.social ||
                            // {}),
                            {}),
                    // object ka end
                    };
                    // content state me rakho
                    setM(saved);
                    // destinationImages ko rows me badlo
                    setPhotoRows(
                        // Object (upar ke call / list ka hissa)
                        Object.keys(
                            // saved (upar ke call / list ka hissa)
                            saved.destinationImages ||
                                // {},
                                {},
                        // call ka end: Object.keys(...) ke arguments yahan khatam
                        ).map(
                            // argument: (slug) => [ slug, saved .destinationI...
                            (slug) => [
                                // list ka item: slug
                                slug,
                                // saved (upar ke call / list ka hissa)
                                saved
                                    // chain: pichle result par .destinationImages call karte hain
                                    .destinationImages[
                                    // slug (upar ke call / list ka hissa)
                                    slug
                                // ye bracket upar ke block / call ko band karta hai
                                ],
                            // list (array) ka end
                            ],
                        // call ka end: Object.keys().map(...) ke arguments yahan khatam
                        ),
                    // call ka end: setPhotoRows(...) ke arguments yahan khatam
                    );
                // else: agar upar ki shart galat ho to ye chalta hai
                } else {
                    // nahi to error message rakho
                    setMessage(
                        // result (upar ke call / list ka hissa)
                        result.data
                            // chain: pichle result par .message call karte hain
                            .message,
                    // call ka end: setMessage(...) ke arguments yahan khatam
                    );
                // if block ka end
                }
            // function ka end (yahan function band hota hai)
            },
        // call ka end: api().then(...) ke arguments yahan khatam
        );
    // function ka end (yahan function band hota hai)
    }, []);

    // set: content ki ek field badalta hai
    function set(name, value) {
        // purani values rakho aur ek field naya karo
        setM((old) => ({
            // spread (...): purane data ko yahan phailate hain
            ...old,
            // name = value
            [name]: value,
        // object ka end
        }));
    // function ka end (yahan function band hota hai)
    }

    // setExperience: experiences list ki ek row ki ek field badalta hai
    function setExperience(
        // parameter: index
        index,
        // parameter: name
        name,
        // parameter: value
        value,
    // function ka end
    ) {
        // list: sirf chuni hui row badlo, baaki same
        const list = m.experiences.map(
            // argument: (row, i) => i === index ? { ...row, [...
            (row, i) =>
                // i (upar ke call / list ka hissa)
                i === index
                    // ternary: shart sach ho to ye value / UI
                    ? {
                          // spread (...): purane data ko yahan phailate hain
                          ...row,
                          // name = value
                          [name]: value,
                      // object ka end
                      }
                    // ternary: shart galat ho to ye value / UI
                    : row,
        // call ka end: m.experiences.map(...) ke arguments yahan khatam
        );
        // nayi list save karo
        set("experiences", list);
    // function ka end (yahan function band hota hai)
    }

    // save: async/await, saara content backend me save karta hai
    async function save() {
        // body: content ki copy jo bhejni hai
        const body = { ...m };
        // destinationImages naye sire se banao
        body.destinationImages = {};
        // har photo row ko dekho
        photoRows.forEach((row) => {
            // agar slug aur link dono hain
            if (row[0] && row[1]) {
                // slug ko chhota letter karke link rakho
                body.destinationImages[
                    // row (upar ke call / list ka hissa)
                    row[0]
                        // chain: pichle result par .trim call karte hain
                        .trim()
                        // chain: pichle result par .toLowerCase call karte hain
                        .toLowerCase()
                // ye bracket upar ke block / call ko band karta hai
                ] = row[1];
            // if block ka end
            }
        // function ka end (yahan function band hota hai)
        });

        // req.body: poora content PUT request me bhejte hain
        const result = await api(
            // argument: "/api/admin/media"
            "/api/admin/media",
            // argument: "PUT"
            "PUT",
            // argument: body
            body,
        // call ka end: api(...) ke arguments yahan khatam
        );
        // backend ka message dikhao
        setMessage(result.data.message);
        // page ko upar scroll karo
        window.scrollTo({
            // top = 0
            top: 0,
            // behavior = "smooth"
            behavior: "smooth",
        // object ka end
        });
    // function ka end (yahan function band hota hai)
    }

    // page ka layout return karo
    return (
        // <div> element: UI ka ek hissa, class "ct-wrap"
        <div className="ct-wrap">
            {/* upar ka heading aur Save all button */}
            <div className="ad-panel ct-top">
                {/* div: UI ka ek hissa */}
                <div>
                    {/* <h3> element: UI ka ek hissa */}
                    <h3>
                        Website content
                    {/* </h3>: ye element yahan band hota hai */}
                    </h3>
                    {/* <p> element: UI ka ek hissa, class "ad-muted" */}
                    <p className="ad-muted">
                        Home page, login
                        page aur footer
                        ki saari photos,
                        videos aur text
                        yahin se badalte
                        hain. Khaali
                        chhodoge to
                        website ka
                        default dikhega.
                    {/* </p>: ye element yahan band hota hai */}
                    </p>
                {/* </div>: ye element yahan band hota hai */}
                </div>
                {/* <button> element: UI ka ek hissa, class "ad-btn gold" */}
                <button
                    // className: is element par CSS class lagate hain ("ad-btn gold")
                    className="ad-btn gold"
                    // prop onClick: ye event hone par ye function chalta hai
                    onClick={save}
                // tag ka end: <button> ke props yahan khatam
                >
                    Save all
                {/* </button>: ye element yahan band hota hai */}
                </button>
            {/* </div>: ye element yahan band hota hai */}
            </div>
            {/* message, sirf tab jab ho */}
            {message ? (
                // <p> element: UI ka ek hissa, class "ad-note"
                <p className="ad-note">
                    {/* JSX me value dikhate hain: message */}
                    {message}
                {/* </p>: ye element yahan band hota hai */}
                </p>
            // JSX ke andar wale JS expression ka end
            ) : null}

            {/* section 1: home ki pehli video (Hero) */}
            <section className="ad-panel ct-block">
                {/* <h3> element: UI ka ek hissa */}
                <h3>
                    1. Home: pehli video
                    (Hero)
                {/* </h3>: ye element yahan band hota hai */}
                </h3>
                {/* LinkField: UI ka ek hissa */}
                <LinkField
                    // props label = "Hero video (mp4)" dete hain
                    label="Hero video (mp4)"
                    // props kind = "video" dete hain
                    kind="video"
                    // value: input ki value (m.heroVideo)
                    value={m.heroVideo}
                    // prop onChange: ye event hone par ye function chalta hai
                    onChange={(v) =>
                        // set (upar ke call / list ka hissa)
                        set(
                            // argument: "heroVideo"
                            "heroVideo",
                            // argument: v
                            v,
                        // call ka end: set(...) ke arguments yahan khatam
                        )
                    // JSX ke andar wale JS expression ka end
                    }
                    // props help = "10 se 20 MB ki video best rehti hai." dete hain
                    help="10 se 20 MB ki video best rehti hai."
                // tag ka end: <LinkField> ke props yahan khatam
                />
                {/* LinkField: UI ka ek hissa */}
                <LinkField
                    // props label = "Hero photo (video load hone se pehle... dete hain
                    label="Hero photo (video load hone se pehle / video na ho to)"
                    // value: input ki value (m.heroImage)
                    value={m.heroImage}
                    // prop onChange: ye event hone par ye function chalta hai
                    onChange={(v) =>
                        // set (upar ke call / list ka hissa)
                        set(
                            // argument: "heroImage"
                            "heroImage",
                            // argument: v
                            v,
                        // call ka end: set(...) ke arguments yahan khatam
                        )
                    // JSX ke andar wale JS expression ka end
                    }
                // tag ka end: <LinkField> ke props yahan khatam
                />
                {/* slideshow photos: har line me ek link */}
                <div className="ct-field">
                    {/* <label> element: UI ka ek hissa */}
                    <label>
                        Slideshow photos
                        (video na ho to
                        ye chalengi).
                        Har line me ek
                        link
                    {/* </label>: ye element yahan band hota hai */}
                    </label>
                    {/* textarea: UI ka ek hissa */}
                    <textarea
                        // props rows = "4" dete hain
                        rows="4"
                        // value: input ki value (( m.heroImages || [] ).join("\n"))
                        value={(
                            // m (upar ke call / list ka hissa)
                            m.heroImages ||
                            // []
                            []
                        // call ka end: .join(...) ke arguments yahan khatam
                        ).join("\n")}
                        // prop onChange: ye event hone par ye function chalta hai
                        onChange={(e) =>
                            // set (upar ke call / list ka hissa)
                            set(
                                // argument: "heroImages"
                                "heroImages",
                                // e (upar ke call / list ka hissa)
                                e.target.value
                                    // chain: pichle result par .split call karte hain
                                    .split(
                                        // argument: "\n"
                                        "\n",
                                    // call ka end: e.target.value.split(...) ke arguments yahan khatam
                                    )
                                    // .map: list ke items par kaam karta hai
                                    .map(
                                        // argument: ( line, ) => line.trim()
                                        (
                                            // parameter: line
                                            line,
                                        // function ka end
                                        ) =>
                                            // line (upar ke call / list ka hissa)
                                            line.trim(),
                                    // call ka end: e.target.value.split().map(...) ke arguments yahan khatam
                                    )
                                    // .filter: list ke items par kaam karta hai
                                    .filter(
                                        // argument: ( line, ) => line
                                        (
                                            // parameter: line
                                            line,
                                        // function ka end
                                        ) =>
                                            // line (upar ke call / list ka hissa)
                                            line,
                                    // call ka end: e.target.value.split().map(...(...) ke arguments yahan khatam
                                    ),
                            // call ka end: set(...) ke arguments yahan khatam
                            )
                        // JSX ke andar wale JS expression ka end
                        }
                    // tag ka end: <textarea> ke props yahan khatam
                    />
                    {/* upload button: photo upload karke list me jodta hai */}
                    <label className="ad-btn ct-upload">
                        Upload photo aur
                        list me jodo
                        {/* input: UI ka ek hissa */}
                        <input
                            // type: element ka type ("file")
                            type="file"
                            // props hidden = true dete hain
                            hidden
                            // props accept = "image/*" dete hain
                            accept="image/*"
                            // prop onChange: ye event hone par ye function chalta hai
                            onChange={async (
                                // parameter: e
                                e,
                            // function ka end
                            ) => {
                                // async/await: file chuni hui pehli file
                                const file =
                                    // e (upar ke call / list ka hissa)
                                    e
                                        // chain: pichle result par .target call karte hain
                                        .target
                                        // chain: pichle result par .files call karte hain
                                        .files[0];
                                // agar file chuni hai
                                if (
                                    // file (upar ke call / list ka hissa)
                                    file
                                // if ka end
                                ) {
                                    // await: upload hone tak ruko
                                    const url =
                                        // await uploadFile( file, ) ki value yahan se aati hai
                                        await uploadFile(
                                            // argument: file
                                            file,
                                        // call ka end: uploadFile(...) ke arguments yahan khatam
                                        );
                                    // agar link mila
                                    if (
                                        // url (upar ke call / list ka hissa)
                                        url
                                    // if ka end
                                    ) {
                                        // list me naya link jodo
                                        set(
                                            // argument: "heroImages"
                                            "heroImages",
                                            // argument: [ ...(m.heroImages || []), url, ]
                                            [
                                                // spread (...): purane data ko yahan phailate hain
                                                ...(m.heroImages ||
                                                    // []),
                                                    []),
                                                // list ka item: url
                                                url,
                                            // list (array) ka end
                                            ],
                                        // call ka end: set(...) ke arguments yahan khatam
                                        );
                                    // if block ka end
                                    }
                                // if block ka end
                                }
                            // function ka end (yahan function band hota hai)
                            }}
                        // tag ka end: <input> ke props yahan khatam
                        />
                    {/* </label>: ye element yahan band hota hai */}
                    </label>
                {/* </div>: ye element yahan band hota hai */}
                </div>
                {/* TextField: UI ka ek hissa */}
                <TextField
                    // props label = "Chhoti line (upar)" dete hain
                    label="Chhoti line (upar)"
                    // value: input ki value (m.heroEyebrow)
                    value={
                        // m (upar ke call / list ka hissa)
                        m.heroEyebrow
                    // JSX ke andar wale JS expression ka end
                    }
                    // placeholder: input khali ho to ye text dikhta hai
                    placeholder="CURATED JOURNEYS · INTELLIGENTLY PLANNED"
                    // prop onChange: ye event hone par ye function chalta hai
                    onChange={(v) =>
                        // set (upar ke call / list ka hissa)
                        set(
                            // argument: "heroEyebrow"
                            "heroEyebrow",
                            // argument: v
                            v,
                        // call ka end: set(...) ke arguments yahan khatam
                        )
                    // JSX ke andar wale JS expression ka end
                    }
                // tag ka end: <TextField> ke props yahan khatam
                />
                {/* TextField: UI ka ek hissa */}
                <TextField
                    // props label = "Bada heading, line 1" dete hain
                    label="Bada heading, line 1"
                    // value: input ki value (m.heroLine1)
                    value={m.heroLine1}
                    // placeholder: input khali ho to ye text dikhta hai
                    placeholder="Travel beyond"
                    // prop onChange: ye event hone par ye function chalta hai
                    onChange={(v) =>
                        // set (upar ke call / list ka hissa)
                        set(
                            // argument: "heroLine1"
                            "heroLine1",
                            // argument: v
                            v,
                        // call ka end: set(...) ke arguments yahan khatam
                        )
                    // JSX ke andar wale JS expression ka end
                    }
                // tag ka end: <TextField> ke props yahan khatam
                />
                {/* TextField: UI ka ek hissa */}
                <TextField
                    // props label = "Bada heading, line 2" dete hain
                    label="Bada heading, line 2"
                    // value: input ki value (m.heroLine2)
                    value={m.heroLine2}
                    // placeholder: input khali ho to ye text dikhta hai
                    placeholder="the ordinary"
                    // prop onChange: ye event hone par ye function chalta hai
                    onChange={(v) =>
                        // set (upar ke call / list ka hissa)
                        set(
                            // argument: "heroLine2"
                            "heroLine2",
                            // argument: v
                            v,
                        // call ka end: set(...) ke arguments yahan khatam
                        )
                    // JSX ke andar wale JS expression ka end
                    }
                // tag ka end: <TextField> ke props yahan khatam
                />
                {/* TextField: UI ka ek hissa */}
                <TextField
                    // props label = "Heading ke neeche ka text" dete hain
                    label="Heading ke neeche ka text"
                    // props long = true dete hain
                    long
                    // value: input ki value (m.heroSubtext)
                    value={
                        // m (upar ke call / list ka hissa)
                        m.heroSubtext
                    // JSX ke andar wale JS expression ka end
                    }
                    // prop onChange: ye event hone par ye function chalta hai
                    onChange={(v) =>
                        // set (upar ke call / list ka hissa)
                        set(
                            // argument: "heroSubtext"
                            "heroSubtext",
                            // argument: v
                            v,
                        // call ka end: set(...) ke arguments yahan khatam
                        )
                    // JSX ke andar wale JS expression ka end
                    }
                // tag ka end: <TextField> ke props yahan khatam
                />
            {/* </section>: ye element yahan band hota hai */}
            </section>

            {/* section 2: statement text */}
            <section className="ad-panel ct-block">
                {/* <h3> element: UI ka ek hissa */}
                <h3>
                    2. Home: statement
                    (shabd ek ek karke
                    jagte hain)
                {/* </h3>: ye element yahan band hota hai */}
                </h3>
                {/* TextField: UI ka ek hissa */}
                <TextField
                    // props label = "Statement text" dete hain
                    label="Statement text"
                    // props long = true dete hain
                    long
                    // value: input ki value (m.statement)
                    value={m.statement}
                    // prop onChange: ye event hone par ye function chalta hai
                    onChange={(v) =>
                        // set (upar ke call / list ka hissa)
                        set(
                            // argument: "statement"
                            "statement",
                            // argument: v
                            v,
                        // call ka end: set(...) ke arguments yahan khatam
                        )
                    // JSX ke andar wale JS expression ka end
                    }
                // tag ka end: <TextField> ke props yahan khatam
                />
            {/* </section>: ye element yahan band hota hai */}
            </section>

            {/* section 3: destinations gallery */}
            <section className="ad-panel ct-block">
                {/* <h3> element: UI ka ek hissa */}
                <h3>
                    3. Home:
                    destinations gallery
                {/* </h3>: ye element yahan band hota hai */}
                </h3>
                {/* TextField: UI ka ek hissa */}
                <TextField
                    // props label = "Kaun se destinations dikhane hain (s... dete hain
                    label="Kaun se destinations dikhane hain (slug, comma se alag)"
                    // value: input ki value (( m.featuredSlugs || [] ).join("...)
                    value={(
                        // m (upar ke call / list ka hissa)
                        m.featuredSlugs ||
                        // []
                        []
                    // call ka end: .join(...) ke arguments yahan khatam
                    ).join(", ")}
                    // placeholder: input khali ho to ye text dikhta hai
                    placeholder="kyoto, bali, jaipur, maldives"
                    // prop onChange: ye event hone par ye function chalta hai
                    onChange={(v) =>
                        // set (upar ke call / list ka hissa)
                        set(
                            // argument: "featuredSlugs"
                            "featuredSlugs",
                            // v (upar ke call / list ka hissa)
                            v
                                // chain: pichle result par .split call karte hain
                                .split(
                                    // argument: ","
                                    ",",
                                // call ka end: v.split(...) ke arguments yahan khatam
                                )
                                // .map: list ke items par kaam karta hai
                                .map(
                                    // argument: ( item, ) => item.trim()
                                    (
                                        // parameter: item
                                        item,
                                    // function ka end
                                    ) =>
                                        // item (upar ke call / list ka hissa)
                                        item.trim(),
                                // call ka end: v.split().map(...) ke arguments yahan khatam
                                )
                                // .filter: list ke items par kaam karta hai
                                .filter(
                                    // argument: ( item, ) => item
                                    (
                                        // parameter: item
                                        item,
                                    // function ka end
                                    ) =>
                                        // item (upar ke call / list ka hissa)
                                        item,
                                // call ka end: v.split().map().filter(...) ke arguments yahan khatam
                                ),
                        // call ka end: set(...) ke arguments yahan khatam
                        )
                    // JSX ke andar wale JS expression ka end
                    }
                // tag ka end: <TextField> ke props yahan khatam
                />
                {/* destination ki photo badalne ki rows */}
                <div className="ct-field">
                    {/* <label> element: UI ka ek hissa */}
                    <label>
                        Destination ki
                        photo badlo
                        (slug aur photo
                        link)
                    {/* </label>: ye element yahan band hota hai */}
                    </label>
                    {/* har row: slug, photo link, upload aur X button */}
                    {photoRows.map(
                        // argument: ( row, index, ) => ( <div className="...
                        (
                            // parameter: row
                            row,
                            // parameter: index
                            index,
                        // function ka end
                        ) => (
                            // <div> element: UI ka ek hissa, class "ct-row"
                            <div
                                // className: is element par CSS class lagate hain ("ct-row")
                                className="ct-row"
                                // key: list ke har item ki alag pehchaan
                                key={
                                    // index (upar ke call / list ka hissa)
                                    index
                                // JSX ke andar wale JS expression ka end
                                }
                            // tag ka end: <div> ke props yahan khatam
                            >
                                {/* input (class: ct-slug): UI ka ek hissa */}
                                <input
                                    // className: is element par CSS class lagate hain ("ct-slug")
                                    className="ct-slug"
                                    // value: input ki value (row[0])
                                    value={
                                        // row (upar ke call / list ka hissa)
                                        row[0]
                                    // JSX ke andar wale JS expression ka end
                                    }
                                    // placeholder: input khali ho to ye text dikhta hai
                                    placeholder="slug, jaise kyoto"
                                    // prop onChange: ye event hone par ye function chalta hai
                                    onChange={(
                                        // parameter: e
                                        e,
                                    // function ka end
                                    ) =>
                                        // setPhotoRows (upar ke call / list ka hissa)
                                        setPhotoRows(
                                            // photoRows (upar ke call / list ka hissa)
                                            photoRows.map(
                                                // argument: ( r, i, ) => i === index ? [ e .targe...
                                                (
                                                    // parameter: r
                                                    r,
                                                    // parameter: i
                                                    i,
                                                // function ka end
                                                ) =>
                                                    // i (upar ke call / list ka hissa)
                                                    i ===
                                                    // index (upar ke call / list ka hissa)
                                                    index
                                                        // ternary: shart sach ho to ye value / UI
                                                        ? [
                                                              // e (upar ke call / list ka hissa)
                                                              e
                                                                  // chain: pichle result par .target call karte hain
                                                                  .target
                                                                  // chain: pichle result par .value call karte hain
                                                                  .value,
                                                              // r (upar ke call / list ka hissa)
                                                              r[1],
                                                          // list (array) ka end
                                                          ]
                                                        // ternary: shart galat ho to ye value / UI
                                                        : r,
                                            // call ka end: photoRows.map(...) ke arguments yahan khatam
                                            ),
                                        // call ka end: setPhotoRows(...) ke arguments yahan khatam
                                        )
                                    // JSX ke andar wale JS expression ka end
                                    }
                                // tag ka end: <input> ke props yahan khatam
                                />
                                {/* input: UI ka ek hissa */}
                                <input
                                    // value: input ki value (row[1])
                                    value={
                                        // row (upar ke call / list ka hissa)
                                        row[1]
                                    // JSX ke andar wale JS expression ka end
                                    }
                                    // placeholder: input khali ho to ye text dikhta hai
                                    placeholder="https://... photo link"
                                    // prop onChange: ye event hone par ye function chalta hai
                                    onChange={(
                                        // parameter: e
                                        e,
                                    // function ka end
                                    ) =>
                                        // setPhotoRows (upar ke call / list ka hissa)
                                        setPhotoRows(
                                            // photoRows (upar ke call / list ka hissa)
                                            photoRows.map(
                                                // argument: ( r, i, ) => i === index ? [ r[0], e ...
                                                (
                                                    // parameter: r
                                                    r,
                                                    // parameter: i
                                                    i,
                                                // function ka end
                                                ) =>
                                                    // i (upar ke call / list ka hissa)
                                                    i ===
                                                    // index (upar ke call / list ka hissa)
                                                    index
                                                        // ternary: shart sach ho to ye value / UI
                                                        ? [
                                                              // r (upar ke call / list ka hissa)
                                                              r[0],
                                                              // e (upar ke call / list ka hissa)
                                                              e
                                                                  // chain: pichle result par .target call karte hain
                                                                  .target
                                                                  // chain: pichle result par .value call karte hain
                                                                  .value,
                                                          // list (array) ka end
                                                          ]
                                                        // ternary: shart galat ho to ye value / UI
                                                        : r,
                                            // call ka end: photoRows.map(...) ke arguments yahan khatam
                                            ),
                                        // call ka end: setPhotoRows(...) ke arguments yahan khatam
                                        )
                                    // JSX ke andar wale JS expression ka end
                                    }
                                // tag ka end: <input> ke props yahan khatam
                                />
                                {/* upload button: photo upload karke is row me link bharta hai */}
                                <label className="ad-btn ct-upload">
                                    Upload
                                    {/* input: UI ka ek hissa */}
                                    <input
                                        // type: element ka type ("file")
                                        type="file"
                                        // props hidden = true dete hain
                                        hidden
                                        // props accept = "image/*" dete hain
                                        accept="image/*"
                                        // prop onChange: ye event hone par ye function chalta hai
                                        onChange={async (
                                            // parameter: e
                                            e,
                                        // function ka end
                                        ) => {
                                            // async/await: chuni hui pehli file
                                            const file =
                                                // e (upar ke call / list ka hissa)
                                                e
                                                    // chain: pichle result par .target call karte hain
                                                    .target
                                                    // chain: pichle result par .files call karte hain
                                                    .files[0];
                                            // agar file chuni hai
                                            if (
                                                // file (upar ke call / list ka hissa)
                                                file
                                            // if ka end
                                            ) {
                                                // await: upload hone tak ruko
                                                const url =
                                                    // await uploadFile( file, ) ki value yahan se aati hai
                                                    await uploadFile(
                                                        // argument: file
                                                        file,
                                                    // call ka end: uploadFile(...) ke arguments yahan khatam
                                                    );
                                                // agar link mila
                                                if (
                                                    // url (upar ke call / list ka hissa)
                                                    url
                                                // if ka end
                                                ) {
                                                    // is row me naya link rakho
                                                    setPhotoRows(
                                                        // photoRows (upar ke call / list ka hissa)
                                                        photoRows.map(
                                                            // argument: ( r, i, ) => i === index ? [ r[0], ur...
                                                            (
                                                                // parameter: r
                                                                r,
                                                                // parameter: i
                                                                i,
                                                            // function ka end
                                                            ) =>
                                                                // i (upar ke call / list ka hissa)
                                                                i ===
                                                                // index (upar ke call / list ka hissa)
                                                                index
                                                                    // ternary: shart sach ho to ye value / UI
                                                                    ? [
                                                                          // r (upar ke call / list ka hissa)
                                                                          r[0],
                                                                          // list ka item: url
                                                                          url,
                                                                      // list (array) ka end
                                                                      ]
                                                                    // ternary: shart galat ho to ye value / UI
                                                                    : r,
                                                        // call ka end: photoRows.map(...) ke arguments yahan khatam
                                                        ),
                                                    // call ka end: setPhotoRows(...) ke arguments yahan khatam
                                                    );
                                                // if block ka end
                                                }
                                            // if block ka end
                                            }
                                        // function ka end (yahan function band hota hai)
                                        }}
                                    // tag ka end: <input> ke props yahan khatam
                                    />
                                {/* </label>: ye element yahan band hota hai */}
                                </label>
                                {/* X button: ye row hata deta hai */}
                                <button
                                    // type: element ka type ("button")
                                    type="button"
                                    // className: is element par CSS class lagate hain ("ad-btn danger")
                                    className="ad-btn danger"
                                    // prop onClick: ye event hone par ye function chalta hai
                                    onClick={() =>
                                        // setPhotoRows (upar ke call / list ka hissa)
                                        setPhotoRows(
                                            // photoRows (upar ke call / list ka hissa)
                                            photoRows.filter(
                                                // argument: ( r, i, ) => i !== index
                                                (
                                                    // parameter: r
                                                    r,
                                                    // parameter: i
                                                    i,
                                                // function ka end
                                                ) =>
                                                    // i (upar ke call / list ka hissa)
                                                    i !==
                                                    // index (upar ke call / list ka hissa)
                                                    index,
                                            // call ka end: photoRows.filter(...) ke arguments yahan khatam
                                            ),
                                        // call ka end: setPhotoRows(...) ke arguments yahan khatam
                                        )
                                    // JSX ke andar wale JS expression ka end
                                    }
                                // tag ka end: <button> ke props yahan khatam
                                >
                                    X
                                {/* </button>: ye element yahan band hota hai */}
                                </button>
                            {/* </div>: ye element yahan band hota hai */}
                            </div>
                        // function ka end
                        ),
                    // call ka end: photoRows.map(...) ke arguments yahan khatam
                    )}
                    {/* naya photo row jodne ka button */}
                    <button
                        // type: element ka type ("button")
                        type="button"
                        // className: is element par CSS class lagate hain ("ad-btn")
                        className="ad-btn"
                        // prop onClick: ye event hone par ye function chalta hai
                        onClick={() =>
                            // setPhotoRows (upar ke call / list ka hissa)
                            setPhotoRows(
                                // argument: [ ...photoRows, [ "", "", ], ]
                                [
                                    // spread (...): purane data ko yahan phailate hain
                                    ...photoRows,
                                    // list ka item: [ "", "", ]
                                    [
                                        // list ka item: ""
                                        "",
                                        // list ka item: ""
                                        "",
                                    // list (array) ka end
                                    ],
                                // list (array) ka end
                                ],
                            // call ka end: setPhotoRows(...) ke arguments yahan khatam
                            )
                        // JSX ke andar wale JS expression ka end
                        }
                    // tag ka end: <button> ke props yahan khatam
                    >
                        + Photo jodo
                    {/* </button>: ye element yahan band hota hai */}
                    </button>
                    {/* <small> element: UI ka ek hissa, class "ad-muted" */}
                    <small className="ad-muted">
                        Naye places
                        "Places" section
                        se jodo. Wahan
                        photo, meta
                        title aur
                        description sab
                        milta hai.
                    {/* </small>: ye element yahan band hota hai */}
                    </small>
                {/* </div>: ye element yahan band hota hai */}
                </div>
            {/* </section>: ye element yahan band hota hai */}
            </section>

            {/* bus, car aur flights page ki videos */}
            <section className="ad-panel ct-block">
                {/* <h3> element: UI ka ek hissa */}
                <h3>
                    Bus, Car rental aur
                    Flights page ki
                    scroll video
                {/* </h3>: ye element yahan band hota hai */}
                </h3>
                {/* LinkField: UI ka ek hissa */}
                <LinkField
                    // props label = "Bus page video (mp4)" dete hain
                    label="Bus page video (mp4)"
                    // props kind = "video" dete hain
                    kind="video"
                    // value: input ki value (m.busVideo)
                    value={m.busVideo}
                    // prop onChange: ye event hone par ye function chalta hai
                    onChange={(v) =>
                        // set (upar ke call / list ka hissa)
                        set(
                            // argument: "busVideo"
                            "busVideo",
                            // argument: v
                            v,
                        // call ka end: set(...) ke arguments yahan khatam
                        )
                    // JSX ke andar wale JS expression ka end
                    }
                    // props help = "Khaali = website ki default bus vide... dete hain
                    help="Khaali = website ki default bus video. Lambi (9:16) video best dikhti hai."
                // tag ka end: <LinkField> ke props yahan khatam
                />
                {/* LinkField: UI ka ek hissa */}
                <LinkField
                    // props label = "Car rental page video (mp4)" dete hain
                    label="Car rental page video (mp4)"
                    // props kind = "video" dete hain
                    kind="video"
                    // value: input ki value (m.carVideo)
                    value={m.carVideo}
                    // prop onChange: ye event hone par ye function chalta hai
                    onChange={(v) =>
                        // set (upar ke call / list ka hissa)
                        set(
                            // argument: "carVideo"
                            "carVideo",
                            // argument: v
                            v,
                        // call ka end: set(...) ke arguments yahan khatam
                        )
                    // JSX ke andar wale JS expression ka end
                    }
                // tag ka end: <LinkField> ke props yahan khatam
                />
                {/* LinkField: UI ka ek hissa */}
                <LinkField
                    // props label = "Flights page video (mp4)" dete hain
                    label="Flights page video (mp4)"
                    // props kind = "video" dete hain
                    kind="video"
                    // value: input ki value (m.flightVideo)
                    value={
                        // m (upar ke call / list ka hissa)
                        m.flightVideo
                    // JSX ke andar wale JS expression ka end
                    }
                    // prop onChange: ye event hone par ye function chalta hai
                    onChange={(v) =>
                        // set (upar ke call / list ka hissa)
                        set(
                            // argument: "flightVideo"
                            "flightVideo",
                            // argument: v
                            v,
                        // call ka end: set(...) ke arguments yahan khatam
                        )
                    // JSX ke andar wale JS expression ka end
                    }
                // tag ka end: <LinkField> ke props yahan khatam
                />
            {/* </section>: ye element yahan band hota hai */}
            </section>

            {/* section 4: beech wali badi video (band) */}
            <section className="ad-panel ct-block">
                {/* <h3> element: UI ka ek hissa */}
                <h3>
                    4. Home: beech wali
                    badi video (Stay.
                    Savour. Explore.)
                {/* </h3>: ye element yahan band hota hai */}
                </h3>
                {/* LinkField: UI ka ek hissa */}
                <LinkField
                    // props label = "Video (mp4)" dete hain
                    label="Video (mp4)"
                    // props kind = "video" dete hain
                    kind="video"
                    // value: input ki value (m.bandVideo)
                    value={m.bandVideo}
                    // prop onChange: ye event hone par ye function chalta hai
                    onChange={(v) =>
                        // set (upar ke call / list ka hissa)
                        set(
                            // argument: "bandVideo"
                            "bandVideo",
                            // argument: v
                            v,
                        // call ka end: set(...) ke arguments yahan khatam
                        )
                    // JSX ke andar wale JS expression ka end
                    }
                // tag ka end: <LinkField> ke props yahan khatam
                />
                {/* LinkField: UI ka ek hissa */}
                <LinkField
                    // props label = "Photo (video na ho to)" dete hain
                    label="Photo (video na ho to)"
                    // value: input ki value (m.bandImage)
                    value={m.bandImage}
                    // prop onChange: ye event hone par ye function chalta hai
                    onChange={(v) =>
                        // set (upar ke call / list ka hissa)
                        set(
                            // argument: "bandImage"
                            "bandImage",
                            // argument: v
                            v,
                        // call ka end: set(...) ke arguments yahan khatam
                        )
                    // JSX ke andar wale JS expression ka end
                    }
                // tag ka end: <LinkField> ke props yahan khatam
                />
                {/* TextField: UI ka ek hissa */}
                <TextField
                    // props label = "Heading line 1" dete hain
                    label="Heading line 1"
                    // value: input ki value (m.bandLine1)
                    value={m.bandLine1}
                    // placeholder: input khali ho to ye text dikhta hai
                    placeholder="Stay. Savour."
                    // prop onChange: ye event hone par ye function chalta hai
                    onChange={(v) =>
                        // set (upar ke call / list ka hissa)
                        set(
                            // argument: "bandLine1"
                            "bandLine1",
                            // argument: v
                            v,
                        // call ka end: set(...) ke arguments yahan khatam
                        )
                    // JSX ke andar wale JS expression ka end
                    }
                // tag ka end: <TextField> ke props yahan khatam
                />
                {/* TextField: UI ka ek hissa */}
                <TextField
                    // props label = "Heading line 2" dete hain
                    label="Heading line 2"
                    // value: input ki value (m.bandLine2)
                    value={m.bandLine2}
                    // placeholder: input khali ho to ye text dikhta hai
                    placeholder="Explore."
                    // prop onChange: ye event hone par ye function chalta hai
                    onChange={(v) =>
                        // set (upar ke call / list ka hissa)
                        set(
                            // argument: "bandLine2"
                            "bandLine2",
                            // argument: v
                            v,
                        // call ka end: set(...) ke arguments yahan khatam
                        )
                    // JSX ke andar wale JS expression ka end
                    }
                // tag ka end: <TextField> ke props yahan khatam
                />
            {/* </section>: ye element yahan band hota hai */}
            </section>

            {/* section 5: signature experiences ki list */}
            <section className="ad-panel ct-block">
                {/* <h3> element: UI ka ek hissa */}
                <h3>
                    5. Home: Signature
                    experiences (list)
                {/* </h3>: ye element yahan band hota hai */}
                </h3>
                {/* har experience ki ek row: title, text, link aur X button */}
                {(
                    // m (upar ke call / list ka hissa)
                    m.experiences || []
                // call ka end: .map(...) ke arguments yahan khatam
                ).map((row, index) => (
                    // <div> element: UI ka ek hissa, class "ct-row ct-exp"
                    <div
                        // className: is element par CSS class lagate hain ("ct-row ct-exp")
                        className="ct-row ct-exp"
                        // key: list ke har item ki alag pehchaan
                        key={index}
                    // tag ka end: <div> ke props yahan khatam
                    >
                        {/* input: UI ka ek hissa */}
                        <input
                            // value: input ki value (row.title)
                            value={
                                // row (upar ke call / list ka hissa)
                                row.title
                            // JSX ke andar wale JS expression ka end
                            }
                            // placeholder: input khali ho to ye text dikhta hai
                            placeholder="Title (Flights)"
                            // prop onChange: ye event hone par ye function chalta hai
                            onChange={(
                                // parameter: e
                                e,
                            // function ka end
                            ) =>
                                // setExperience (upar ke call / list ka hissa)
                                setExperience(
                                    // argument: index
                                    index,
                                    // argument: "title"
                                    "title",
                                    // e (upar ke call / list ka hissa)
                                    e
                                        // chain: pichle result par .target call karte hain
                                        .target
                                        // chain: pichle result par .value call karte hain
                                        .value,
                                // call ka end: setExperience(...) ke arguments yahan khatam
                                )
                            // JSX ke andar wale JS expression ka end
                            }
                        // tag ka end: <input> ke props yahan khatam
                        />
                        {/* input: UI ka ek hissa */}
                        <input
                            // value: input ki value (row.text)
                            value={
                                // row (upar ke call / list ka hissa)
                                row.text
                            // JSX ke andar wale JS expression ka end
                            }
                            // placeholder: input khali ho to ye text dikhta hai
                            placeholder="Chhoti line"
                            // prop onChange: ye event hone par ye function chalta hai
                            onChange={(
                                // parameter: e
                                e,
                            // function ka end
                            ) =>
                                // setExperience (upar ke call / list ka hissa)
                                setExperience(
                                    // argument: index
                                    index,
                                    // argument: "text"
                                    "text",
                                    // e (upar ke call / list ka hissa)
                                    e
                                        // chain: pichle result par .target call karte hain
                                        .target
                                        // chain: pichle result par .value call karte hain
                                        .value,
                                // call ka end: setExperience(...) ke arguments yahan khatam
                                )
                            // JSX ke andar wale JS expression ka end
                            }
                        // tag ka end: <input> ke props yahan khatam
                        />
                        {/* input: UI ka ek hissa */}
                        <input
                            // value: input ki value (row.href)
                            value={
                                // row (upar ke call / list ka hissa)
                                row.href
                            // JSX ke andar wale JS expression ka end
                            }
                            // placeholder: input khali ho to ye text dikhta hai
                            placeholder="/live-search?tab=flights"
                            // prop onChange: ye event hone par ye function chalta hai
                            onChange={(
                                // parameter: e
                                e,
                            // function ka end
                            ) =>
                                // setExperience (upar ke call / list ka hissa)
                                setExperience(
                                    // argument: index
                                    index,
                                    // argument: "href"
                                    "href",
                                    // e (upar ke call / list ka hissa)
                                    e
                                        // chain: pichle result par .target call karte hain
                                        .target
                                        // chain: pichle result par .value call karte hain
                                        .value,
                                // call ka end: setExperience(...) ke arguments yahan khatam
                                )
                            // JSX ke andar wale JS expression ka end
                            }
                        // tag ka end: <input> ke props yahan khatam
                        />
                        {/* button (class: ad-btn danger): UI ka ek hissa */}
                        <button
                            // type: element ka type ("button")
                            type="button"
                            // className: is element par CSS class lagate hain ("ad-btn danger")
                            className="ad-btn danger"
                            // prop onClick: ye event hone par ye function chalta hai
                            onClick={() =>
                                // set (upar ke call / list ka hissa)
                                set(
                                    // argument: "experiences"
                                    "experiences",
                                    // m (upar ke call / list ka hissa)
                                    m.experiences.filter(
                                        // argument: ( r, i, ) => i !== index
                                        (
                                            // parameter: r
                                            r,
                                            // parameter: i
                                            i,
                                        // function ka end
                                        ) =>
                                            // i (upar ke call / list ka hissa)
                                            i !==
                                            // index (upar ke call / list ka hissa)
                                            index,
                                    // call ka end: m.experiences.filter(...) ke arguments yahan khatam
                                    ),
                                // call ka end: set(...) ke arguments yahan khatam
                                )
                            // JSX ke andar wale JS expression ka end
                            }
                        // tag ka end: <button> ke props yahan khatam
                        >
                            X
                        {/* </button>: ye element yahan band hota hai */}
                        </button>
                    {/* </div>: ye element yahan band hota hai */}
                    </div>
                // function ka end
                ))}
                {/* naya experience row jodne ka button */}
                <button
                    // type: element ka type ("button")
                    type="button"
                    // className: is element par CSS class lagate hain ("ad-btn")
                    className="ad-btn"
                    // prop onClick: ye event hone par ye function chalta hai
                    onClick={() =>
                        // set (upar ke call / list ka hissa)
                        set(
                            // argument: "experiences"
                            "experiences",
                            // argument: [ ...(m.experiences || []), { title: ...
                            [
                                // spread (...): purane data ko yahan phailate hain
                                ...(m.experiences ||
                                    // []),
                                    []),
                                // list ka item: { title: "", text: "", href: "", }
                                {
                                    // title = ""
                                    title: "",
                                    // text = ""
                                    text: "",
                                    // href = ""
                                    href: "",
                                // object ka end
                                },
                            // list (array) ka end
                            ],
                        // call ka end: set(...) ke arguments yahan khatam
                        )
                    // JSX ke andar wale JS expression ka end
                    }
                // tag ka end: <button> ke props yahan khatam
                >
                    + Row jodo
                {/* </button>: ye element yahan band hota hai */}
                </button>
                {/* <small> element: UI ka ek hissa, class "ad-muted" */}
                <small className="ad-muted">
                    Khaali chhodo to
                    default 6 services
                    dikhengi. Zyada se
                    zyada 8.
                {/* </small>: ye element yahan band hota hai */}
                </small>
            {/* </section>: ye element yahan band hota hai */}
            </section>

            {/* section 6: aakhri section (story) */}
            <section className="ad-panel ct-block">
                {/* <h3> element: UI ka ek hissa */}
                <h3>
                    6. Home: aakhri
                    section (Your story
                    awaits)
                {/* </h3>: ye element yahan band hota hai */}
                </h3>
                {/* LinkField: UI ka ek hissa */}
                <LinkField
                    // props label = "Video (mp4)" dete hain
                    label="Video (mp4)"
                    // props kind = "video" dete hain
                    kind="video"
                    // value: input ki value (m.storyVideo)
                    value={m.storyVideo}
                    // prop onChange: ye event hone par ye function chalta hai
                    onChange={(v) =>
                        // set (upar ke call / list ka hissa)
                        set(
                            // argument: "storyVideo"
                            "storyVideo",
                            // argument: v
                            v,
                        // call ka end: set(...) ke arguments yahan khatam
                        )
                    // JSX ke andar wale JS expression ka end
                    }
                // tag ka end: <LinkField> ke props yahan khatam
                />
                {/* LinkField: UI ka ek hissa */}
                <LinkField
                    // props label = "Photo (video na ho to)" dete hain
                    label="Photo (video na ho to)"
                    // value: input ki value (m.storyImage)
                    value={m.storyImage}
                    // prop onChange: ye event hone par ye function chalta hai
                    onChange={(v) =>
                        // set (upar ke call / list ka hissa)
                        set(
                            // argument: "storyImage"
                            "storyImage",
                            // argument: v
                            v,
                        // call ka end: set(...) ke arguments yahan khatam
                        )
                    // JSX ke andar wale JS expression ka end
                    }
                // tag ka end: <LinkField> ke props yahan khatam
                />
                {/* TextField: UI ka ek hissa */}
                <TextField
                    // props label = "Chhoti line" dete hain
                    label="Chhoti line"
                    // value: input ki value (m.storyEyebrow)
                    value={
                        // m (upar ke call / list ka hissa)
                        m.storyEyebrow
                    // JSX ke andar wale JS expression ka end
                    }
                    // prop onChange: ye event hone par ye function chalta hai
                    onChange={(v) =>
                        // set (upar ke call / list ka hissa)
                        set(
                            // argument: "storyEyebrow"
                            "storyEyebrow",
                            // argument: v
                            v,
                        // call ka end: set(...) ke arguments yahan khatam
                        )
                    // JSX ke andar wale JS expression ka end
                    }
                // tag ka end: <TextField> ke props yahan khatam
                />
                {/* TextField: UI ka ek hissa */}
                <TextField
                    // props label = "Heading line 1" dete hain
                    label="Heading line 1"
                    // value: input ki value (m.storyLine1)
                    value={m.storyLine1}
                    // placeholder: input khali ho to ye text dikhta hai
                    placeholder="Your story"
                    // prop onChange: ye event hone par ye function chalta hai
                    onChange={(v) =>
                        // set (upar ke call / list ka hissa)
                        set(
                            // argument: "storyLine1"
                            "storyLine1",
                            // argument: v
                            v,
                        // call ka end: set(...) ke arguments yahan khatam
                        )
                    // JSX ke andar wale JS expression ka end
                    }
                // tag ka end: <TextField> ke props yahan khatam
                />
                {/* TextField: UI ka ek hissa */}
                <TextField
                    // props label = "Heading line 2" dete hain
                    label="Heading line 2"
                    // value: input ki value (m.storyLine2)
                    value={m.storyLine2}
                    // placeholder: input khali ho to ye text dikhta hai
                    placeholder="awaits."
                    // prop onChange: ye event hone par ye function chalta hai
                    onChange={(v) =>
                        // set (upar ke call / list ka hissa)
                        set(
                            // argument: "storyLine2"
                            "storyLine2",
                            // argument: v
                            v,
                        // call ka end: set(...) ke arguments yahan khatam
                        )
                    // JSX ke andar wale JS expression ka end
                    }
                // tag ka end: <TextField> ke props yahan khatam
                />
            {/* </section>: ye element yahan band hota hai */}
            </section>

            {/* section 7: baaki pages ki photos */}
            <section className="ad-panel ct-block">
                {/* <h3> element: UI ka ek hissa */}
                <h3>
                    7. Baaki pages ki
                    photos
                {/* </h3>: ye element yahan band hota hai */}
                </h3>
                {/* LinkField: UI ka ek hissa */}
                <LinkField
                    // props label = "Inner pages ke top banner ki photo" dete hain
                    label="Inner pages ke top banner ki photo"
                    // value: input ki value (m.pageBanner)
                    value={m.pageBanner}
                    // prop onChange: ye event hone par ye function chalta hai
                    onChange={(v) =>
                        // set (upar ke call / list ka hissa)
                        set(
                            // argument: "pageBanner"
                            "pageBanner",
                            // argument: v
                            v,
                        // call ka end: set(...) ke arguments yahan khatam
                        )
                    // JSX ke andar wale JS expression ka end
                    }
                // tag ka end: <LinkField> ke props yahan khatam
                />
                {/* LinkField: UI ka ek hissa */}
                <LinkField
                    // props label = "Login / Register page ki photo" dete hain
                    label="Login / Register page ki photo"
                    // value: input ki value (m.authImage)
                    value={m.authImage}
                    // prop onChange: ye event hone par ye function chalta hai
                    onChange={(v) =>
                        // set (upar ke call / list ka hissa)
                        set(
                            // argument: "authImage"
                            "authImage",
                            // argument: v
                            v,
                        // call ka end: set(...) ke arguments yahan khatam
                        )
                    // JSX ke andar wale JS expression ka end
                    }
                // tag ka end: <LinkField> ke props yahan khatam
                />
            {/* </section>: ye element yahan band hota hai */}
            </section>

            {/* section 8: brand aur logo */}
            <section className="ad-panel ct-block">
                {/* <h3> element: UI ka ek hissa */}
                <h3>
                    8. Brand aur logo
                {/* </h3>: ye element yahan band hota hai */}
                </h3>
                {/* <LinkField> (self-closing) element: UI ka ek hissa */}
                <LinkField
                    // props label = "Logo (round)" dete hain
                    label="Logo (round)"
                    // value: input ki value (m.logo)
                    value={m.logo}
                    // prop onChange: ye event hone par ye function chalta hai
                    onChange={(v) =>
                        // set (upar ke call / list ka hissa)
                        set("logo", v)
                    // JSX ke andar wale JS expression ka end
                    }
                // tag ka end: <LinkField> ke props yahan khatam
                />
                {/* TextField: UI ka ek hissa */}
                <TextField
                    // props label = "Brand name" dete hain
                    label="Brand name"
                    // value: input ki value (m.brandName)
                    value={m.brandName}
                    // placeholder: input khali ho to ye text dikhta hai
                    placeholder="RK World"
                    // prop onChange: ye event hone par ye function chalta hai
                    onChange={(v) =>
                        // set (upar ke call / list ka hissa)
                        set(
                            // argument: "brandName"
                            "brandName",
                            // argument: v
                            v,
                        // call ka end: set(...) ke arguments yahan khatam
                        )
                    // JSX ke andar wale JS expression ka end
                    }
                // tag ka end: <TextField> ke props yahan khatam
                />
                {/* TextField: UI ka ek hissa */}
                <TextField
                    // props label = "Tagline" dete hain
                    label="Tagline"
                    // value: input ki value (m.brandTagline)
                    value={
                        // m (upar ke call / list ka hissa)
                        m.brandTagline
                    // JSX ke andar wale JS expression ka end
                    }
                    // prop onChange: ye event hone par ye function chalta hai
                    onChange={(v) =>
                        // set (upar ke call / list ka hissa)
                        set(
                            // argument: "brandTagline"
                            "brandTagline",
                            // argument: v
                            v,
                        // call ka end: set(...) ke arguments yahan khatam
                        )
                    // JSX ke andar wale JS expression ka end
                    }
                // tag ka end: <TextField> ke props yahan khatam
                />
            {/* </section>: ye element yahan band hota hai */}
            </section>

            {/* section 9: footer ke social links */}
            <section className="ad-panel ct-block">
                {/* <h3> element: UI ka ek hissa */}
                <h3>
                    9. Footer ke social
                    links
                {/* </h3>: ye element yahan band hota hai */}
                </h3>
                {/* har social site ke liye ek text field */}
                {[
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
                ].map((name) => (
                    // <TextField> (self-closing) element: UI ka ek hissa
                    <TextField
                        // key: list ke har item ki alag pehchaan
                        key={name}
                        // props label = name dete hain
                        label={name}
                        // value: input ki value (m.social[ name ])
                        value={
                            // m (upar ke call / list ka hissa)
                            m.social[
                                // name (upar ke call / list ka hissa)
                                name
                            // ye bracket upar ke block / call ko band karta hai
                            ]
                        // JSX ke andar wale JS expression ka end
                        }
                        // placeholder: input khali ho to ye text dikhta hai
                        placeholder={
                            // value: "https://"
                            "https://" +
                            // name (upar ke call / list ka hissa)
                            name +
                            // value: ".com/yourpage"
                            ".com/yourpage"
                        // JSX ke andar wale JS expression ka end
                        }
                        // prop onChange: ye event hone par ye function chalta hai
                        onChange={(v) =>
                            // set (upar ke call / list ka hissa)
                            set(
                                // argument: "social"
                                "social",
                                // argument: { ...m.social, [name]: v, }
                                {
                                    // spread (...): purane data ko yahan phailate hain
                                    ...m.social,
                                    // name = v
                                    [name]: v,
                                // object ka end
                                },
                            // call ka end: set(...) ke arguments yahan khatam
                            )
                        // JSX ke andar wale JS expression ka end
                        }
                    // tag ka end: <TextField> ke props yahan khatam
                    />
                // function ka end
                ))}
            {/* </section>: ye element yahan band hota hai */}
            </section>

            {/* neeche ka Save all button aur message */}
            <div className="ct-save">
                {/* <button> element: UI ka ek hissa, class "ad-btn gold" */}
                <button
                    // className: is element par CSS class lagate hain ("ad-btn gold")
                    className="ad-btn gold"
                    // prop onClick: ye event hone par ye function chalta hai
                    onClick={save}
                // tag ka end: <button> ke props yahan khatam
                >
                    Save all
                {/* </button>: ye element yahan band hota hai */}
                </button>
                {/* ternary: message ke hisaab se alag UI dikhta hai */}
                {message ? (
                    // <span> element: UI ka ek hissa, class "ad-note"
                    <span className="ad-note">
                        {/* JSX me value dikhate hain: message */}
                        {message}
                    {/* </span>: ye element yahan band hota hai */}
                    </span>
                // JSX ke andar wale JS expression ka end
                ) : null}
            {/* </div>: ye element yahan band hota hai */}
            </div>
        {/* </div>: ye element yahan band hota hai */}
        </div>
    // return ke UI / value ka end
    );
// function ka end (yahan function band hota hai)
}
