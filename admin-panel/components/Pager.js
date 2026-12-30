// File: admin-panel/components/Pager.js
// Kaam: Page 1, 2, 3 wale Previous / Next buttons dikhata hai (pagination).
// Kahan call hoti hai: Activity.js, Bookings.js, Messages.js aur Users.js isse import karte hain.
// Kya export karti hai: Pager (default export) component, jo upar wali 4 files me use hota hai.

// use client: ye component browser me chalta hai
"use client";

// Kahan call hota hai: Pager: dusri files me call hota hai -> admin-panel/components/Activity.js, admin-panel/components/Bookings.js, admin-panel/components/Messages.js, admin-panel/components/Users.js; export hota hai aur admin-panel/components/Activity.js, admin-panel/components/Bookings.js, admin-panel/components/Messages.js ... me import / require hota hai
// Page 1, 2, 3 wale buttons
// props: page, pages aur onChange parent component se aate hain
// Pager: ye export hota hai, ab ise Activity.js, Bookings.js, Messages.js aur Users.js me import kiya jata hai
export default function Pager(props) {
    // agar sirf ek hi page hai to
    if (props.pages <= 1) {
        // kuch mat dikhao
        return null;
    // if block ka end
    }

    // buttons ka layout return karo
    return (
        // pager ka dabba
        <div className="ad-pager">
            {/* Previous button: pehle page par disabled rehta hai */}
            <button
                // disabled: band hone ki shart (props.page <= 1)
                disabled={
                    // props (upar ke call / list ka hissa)
                    props.page <= 1
                // JSX ke andar wale JS expression ka end
                }
                // prop onClick: ye event hone par ye function chalta hai
                onClick={() =>
                    // props (upar ke call / list ka hissa)
                    props.onChange(
                        // props (upar ke call / list ka hissa)
                        props.page - 1,
                    // call ka end: props.onChange(...) ke arguments yahan khatam
                    )
                // JSX ke andar wale JS expression ka end
                }
            // tag ka end: <button> ke props yahan khatam
            >
                Previous
            {/* </button>: ye element yahan band hota hai */}
            </button>
            {/* abhi kaun sa page hai */}
            <span>
                Page {props.page} of{" "}
                {/* JSX me value dikhate hain: props.pages */}
                {props.pages}
            {/* </span>: ye element yahan band hota hai */}
            </span>
            {/* Next button: aakhri page par disabled rehta hai */}
            <button
                // disabled: band hone ki shart (props.page >= props.pages)
                disabled={
                    // props (upar ke call / list ka hissa)
                    props.page >=
                    // props (upar ke call / list ka hissa)
                    props.pages
                // JSX ke andar wale JS expression ka end
                }
                // prop onClick: ye event hone par ye function chalta hai
                onClick={() =>
                    // props (upar ke call / list ka hissa)
                    props.onChange(
                        // props (upar ke call / list ka hissa)
                        props.page + 1,
                    // call ka end: props.onChange(...) ke arguments yahan khatam
                    )
                // JSX ke andar wale JS expression ka end
                }
            // tag ka end: <button> ke props yahan khatam
            >
                Next
            {/* </button>: ye element yahan band hota hai */}
            </button>
        {/* </div>: ye element yahan band hota hai */}
        </div>
    // return ke UI / value ka end
    );
// function ka end (yahan function band hota hai)
}
