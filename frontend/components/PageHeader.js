// File: frontend/components/PageHeader.js
// Kaam: React component PageHeader: screen ka ek hissa dikhata hai.
// Kahan call hoti hai: frontend/components/RagWorkspace.js
// Export: export default PageHeader.

// import: AmbientScene ko project ki file "./motion/AmbientScene" se laate hain
import AmbientScene from "./motion/AmbientScene";
// import: ExpressiveText ko project ki file "./motion/ExpressiveText" se laate hain
import ExpressiveText from "./motion/ExpressiveText";

// Kahan call hota hai: PageHeader: dusri files me call hota hai -> frontend/components/MyBookings.js, frontend/components/RagWorkspace.js; export hota hai aur frontend/components/MyBookings.js, frontend/components/RagWorkspace.js me import / require hota hai
// export default: dusri files isse import kar sakti hain
export default function PageHeader({
    // eyebrow ko object se nikal kar variable banate hain
    eyebrow,
    // title ko object se nikal kar variable banate hain
    title,
    // description ko object se nikal kar variable banate hain
    description,
    // action ko object se nikal kar variable banate hain
    action,
// object ka end
}) {
    // return: screen par ye UI (JSX) dikhate hain
    return (
        // <div> element: UI ka ek hissa, class "page-heading"
        <div className="page-heading">
            {/* <AmbientScene> (self-closing) element: UI ka ek hissa */}
            <AmbientScene />
            {/* <div> element: UI ka ek hissa */}
            <div>
                {/* <div> element: UI ka ek hissa, class "eyebrow" */}
                <div className="eyebrow">
                    {/* eyebrow khali ho to dusri value (default) dikhate hain */}
                    {eyebrow ||
                        // value: "YOUR WORLD, CONNECTED"
                        "YOUR WORLD, CONNECTED"}
                {/* </div>: ye element yahan band hota hai */}
                </div>
                {/* <ExpressiveText> (self-closing) element: UI ka ek hissa */}
                <ExpressiveText
                    // props as = "h1" dete hain
                    as="h1"
                    // props text = String(title) dete hain
                    text={String(title)}
                    // props size = 84 dete hain
                    size={84}
                // tag ka end: <ExpressiveText> ke props yahan khatam
                />
                {/* <p> element: UI ka ek hissa */}
                <p>{description}</p>
            {/* </div>: ye element yahan band hota hai */}
            </div>
            {/* action khali ho to dusri value (default) dikhate hain */}
            {action || null}
        {/* </div>: ye element yahan band hota hai */}
        </div>
    // return ke UI / value ka end
    );
// function ka end (yahan function band hota hai)
}
