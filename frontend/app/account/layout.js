// File: frontend/app/account/layout.js
// Kaam: account page ka meta title aur description (admin ke SEO manager se).
// Kahan call hota hai: Next.js apne aap.
// Export: generateMetadata aur default Layout.
import { getSeo } from "../../lib/seo";

export async function generateMetadata() {
    // SEO text lao.
    const seo = await getSeo("/account");
    // Title aur description do.
    return { title: { absolute: seo.metaTitle }, description: seo.metaDescription };
}

export default function Layout({ children }) {
    return children;
}
