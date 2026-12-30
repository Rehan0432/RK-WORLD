// File: admin-panel/app/layout.js
// Kaam: Admin panel ka root layout. Har page ko html aur body me lapetta hai aur meta title / meta description set karta hai.
// Kahan call hoti hai: Next.js apne aap isse call karta hai, har admin page (jaise app/page.js) isi layout ke andar dikhta hai.
// Kya export karti hai: metadata (meta title aur meta description) aur RootLayout (default export), dono Next.js khud use karta hai.

// app/style.css se admin panel ki saari styling aa rahi hai
import "./style.css";

// metadata: Next.js is object se meta title aur meta description banata hai
// Ye export hota hai, ab ise Next.js apne aap padhta hai
export const metadata = {
    // meta title: browser tab me dikhne wala title
    title: "RK World | Admin Console",
    // meta description: page ka chhota description
    description:
        // value: "Administrator workspace for RK World"
        "Administrator workspace for RK World",
// object ka end
};

// Kahan call hota hai: RootLayout: sirf isi file ke andar call hota hai; export hota hai
// RootLayout: ye export hota hai, ab ise Next.js har page ke liye use karta hai
// props: children (jo page is layout ke andar dikhana hai)
export default function RootLayout({
    // children ko object se nikal kar variable banate hain
    children,
// object ka end
}) {
    // layout ka html return karo
    return (
        // html tag, suppressHydrationWarning se hydration ki warning band rehti hai
        <html
            // props lang = "en" dete hain
            lang="en"
            // props suppressHydrationWarning = true dete hain
            suppressHydrationWarning
        // tag ka end: <html> ke props yahan khatam
        >
            {/* body: yaha props se aaya children (page) dikhta hai */}
            <body
                // props suppressHydrationWarning = true dete hain
                suppressHydrationWarning
            // tag ka end: <body> ke props yahan khatam
            >
                {/* JSX me value dikhate hain: children */}
                {children}
            {/* </body>: ye element yahan band hota hai */}
            </body>
        {/* </html>: ye element yahan band hota hai */}
        </html>
    // return ke UI / value ka end
    );
// function ka end (yahan function band hota hai)
}
