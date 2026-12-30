"use client";
// File: frontend/components/NavLink.js
// Kaam: React component NavLink: screen ka ek hissa dikhata hai.
// Kahan call hoti hai: frontend/app/destinations/[slug]/page.js, frontend/app/login/page.js, frontend/app/page.js, frontend/app/register/page.js, frontend/components/AppShell.js, frontend/components/ChatInterface.js aur 11 files
// Export: export default NavLink.

// import: useRouter ko package "next/navigation" se laate hain
import { useRouter } from "next/navigation";

// Kahan call hota hai: NavLink: dusri files me call hota hai -> frontend/app/destinations/[slug]/page.js, frontend/app/login/page.js, frontend/app/page.js, frontend/app/register/page.js aur 13 files; export hota hai aur frontend/app/destinations/[slug]/page.js, frontend/app/login/page.js, frontend/app/page.js ... me import / require hota hai
// Normal <a> link. Click par page reload nahi hota (router.push se jaata hai),
// aur new tab / ctrl+click / right click browser ke hisab se chalte hain.
export default function NavLink(props) {
    // useRouter: page badalne (navigate) ke liye router
    const router = useRouter();
    // { href, onClick, children, ... } naam ka variable banate hain: props
    const {
        // href ko object se nikal kar variable banate hain
        href,
        // onClick ko object se nikal kar variable banate hain
        onClick,
        // children ko object se nikal kar variable banate hain
        children,
        // rest (...): bacha hua data ek jagah jama karte hain
        ...rest
    // object ka end
    } = props;

    // Function go(event): ye kaam karta hai
    function go(event) {
        // if: agar onClick to neeche ka kaam hota hai
        if (onClick) {
            // onClick ko call karte hain
            onClick(event);
        // if block ka end
        }

        // plainClick naam ka variable banate hain: event.button === 0 && !event.metaKey && !event....
        const plainClick =
            // event (upar ke call / list ka hissa)
            event.button === 0 &&
            // !event.metaKey &&
            !event.metaKey &&
            // !event.ctrlKey &&
            !event.ctrlKey &&
            // !event.shiftKey &&
            !event.shiftKey &&
            // !event.altKey;
            !event.altKey;
        // inside naam ka variable banate hain: typeof href === "string" && href.startsWith("/")
        const inside =
            // typeof href === "string" &&
            typeof href === "string" &&
            // href (upar ke call / list ka hissa)
            href.startsWith("/");

        // if: agar event.defaultPrevented || !plainClick || !inside || rest.target ===... to neeche ka kaam hota hai
        if (
            // event (upar ke call / list ka hissa)
            event.defaultPrevented ||
            // !plainClick ||
            !plainClick ||
            // !inside ||
            !inside ||
            // rest (upar ke call / list ka hissa)
            rest.target === "_blank"
        // if ka end
        ) {
            // return: function yahin rok dete hain
            return;
        // if block ka end
        }

        // event.preventDefault ko call karte hain
        event.preventDefault();
        // useRouter: dusre page par bhejte hain
        router.push(href);
    // function ka end (yahan function band hota hai)
    }

    // return: screen par ye UI (JSX) dikhate hain
    return (
        // <a> element: UI ka ek hissa
        <a
            // href: link ka address (href)
            href={href}
            // prop onClick: ye event hone par ye function chalta hai
            onClick={go}
            // spread props: object ke saare props yahan lagte hain
            {...rest}
        // tag ka end: <a> ke props yahan khatam
        >
            {/* JSX me value dikhate hain: children */}
            {children}
        {/* </a>: ye element yahan band hota hai */}
        </a>
    // return ke UI / value ka end
    );
// function ka end (yahan function band hota hai)
}
