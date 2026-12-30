// File: frontend/app/layout.js
// Kaam: Next.js layout: / ke pages ko wrap karta hai aur meta title / meta description set karta hai.
// Kahan call hoti hai: Next.js App Router isse khud load karta hai.
// Export: export default RootLayout; named exports: generateMetadata.

// import: side effect ko project ki file "./globals.css" se laate hain
import "./globals.css";
// import: side effect ko package "leaflet/dist/leaflet.css" se laate hain
import "leaflet/dist/leaflet.css";
// import: AppShell ko project ki file "../components/AppShell" se laate hain
import AppShell from "../components/AppShell";
// import: PWARegister ko project ki file "../components/PWARegister" se laate hain
import PWARegister from "../components/PWARegister";
// import: AuthProvider ko project ki file "../context/AuthContext" se laate hain
import { AuthProvider } from "../context/AuthContext";
// import: MediaProvider ko project ki file "../context/MediaContext" se laate hain
import { MediaProvider } from "../context/MediaContext";
// import: getSeo ko project ki file "../lib/seo" se laate hain
import { getSeo } from "../lib/seo";

// Kahan call hota hai: generateMetadata: sirf isi file ke andar call hota hai; export hota hai
// Meta title aur meta description admin panel -> SEO Manager se aate hain
export async function generateMetadata() {
    // async/await: jawab aane tak ruk kar seo me rakhte hain
    const seo = await getSeo("/");

    // return: { title: { absolute: seo.metaTitle, }, descript... wapas bhejte hain
    return {
        // title: andar ka object shuru
        title: {
            // absolute = seo.metaTitle
            absolute: seo.metaTitle,
        // object ka end
        },
        // description = seo.metaDescription
        description:
            // seo (upar ke call / list ka hissa)
            seo.metaDescription,
    // object ka end
    };
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: RootLayout: sirf isi file ke andar call hota hai; export hota hai
// export default: dusri files isse import kar sakti hain
export default function RootLayout({
    // children ko object se nikal kar variable banate hain
    children,
// object ka end
}) {
    // return: screen par ye UI (JSX) dikhate hain
    return (
        // <html> element: UI ka ek hissa
        <html
            // props lang = "en" dete hain
            lang="en"
            // props suppressHydrationWarning = true dete hain
            suppressHydrationWarning
        // tag ka end: <html> ke props yahan khatam
        >
            {/* <body> element: UI ka ek hissa */}
            <body
                // props suppressHydrationWarning = true dete hain
                suppressHydrationWarning
            // tag ka end: <body> ke props yahan khatam
            >
                {/* <PWARegister> (self-closing) element: UI ka ek hissa */}
                <PWARegister />
                {/* <MediaProvider> element: UI ka ek hissa */}
                <MediaProvider>
                    {/* <AuthProvider> element: UI ka ek hissa */}
                    <AuthProvider>
                        {/* <AppShell> element: UI ka ek hissa */}
                        <AppShell>
                            {/* JSX me value dikhate hain: children */}
                            {children}
                        {/* </AppShell>: ye element yahan band hota hai */}
                        </AppShell>
                    {/* </AuthProvider>: ye element yahan band hota hai */}
                    </AuthProvider>
                {/* </MediaProvider>: ye element yahan band hota hai */}
                </MediaProvider>
            {/* </body>: ye element yahan band hota hai */}
            </body>
        {/* </html>: ye element yahan band hota hai */}
        </html>
    // return ke UI / value ka end
    );
// function ka end (yahan function band hota hai)
}
