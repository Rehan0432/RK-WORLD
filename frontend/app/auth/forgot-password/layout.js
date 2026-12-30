// File: frontend/app/auth/forgot-password/layout.js
// Kaam: Next.js layout: /auth/forgot-password ke pages ko wrap karta hai aur meta title / meta description set karta hai.
// Kahan call hoti hai: Next.js App Router isse khud load karta hai.
// Export: export default Layout; named exports: generateMetadata.

// import: getSeo ko project ki file "../../../lib/seo" se laate hain
import { getSeo } from "../../../lib/seo";

// Kahan call hota hai: generateMetadata: sirf isi file ke andar call hota hai; export hota hai
// Meta title aur meta description admin panel -> SEO Manager se aate hain
export async function generateMetadata() {
    // async/await: jawab aane tak ruk kar seo me rakhte hain
    const seo = await getSeo(
        // argument: "/auth/forgot-password"
        "/auth/forgot-password",
    // call ka end: getSeo(...) ke arguments yahan khatam
    );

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

// Kahan call hota hai: Layout: sirf isi file ke andar call hota hai; export hota hai
// export default: dusri files isse import kar sakti hain
export default function Layout({
    // children ko object se nikal kar variable banate hain
    children,
// object ka end
}) {
    // return: children wapas bhejte hain
    return children;
// function ka end (yahan function band hota hai)
}
