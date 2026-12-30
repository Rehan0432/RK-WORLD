// File: admin-panel/components/Rates.js
// Kaam: Cab, bus aur train ka per km rate dikhata hai aur admin yaha se badal sakta hai.
// Kahan call hoti hai: admin-panel/app/page.js isse import karta hai ("Fare rates" section me).
// Kya export karti hai: Rates (default export) component, jo app/page.js me <Rates /> ki tarah use hota hai.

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
// lib/api.js se api function aa raha hai, backend ko request bhejne ke liye
import { api } from "../lib/api";

// labels: har rate ke input ke upar dikhne wala naam
const labels = {
    // cabMini = "Cab Mini (Rs per km)"
    cabMini: "Cab Mini (Rs per km)",
    // cabSedan = "Cab Sedan (Rs per km)"
    cabSedan: "Cab Sedan (Rs per km)",
    // cabSuv = "Cab SUV (Rs per km)"
    cabSuv: "Cab SUV (Rs per km)",
    // bus = "Bus (Rs per km)"
    bus: "Bus (Rs per km)",
    // train = "Train (Rs per km)"
    train: "Train (Rs per km)",
// object ka end
};

// Kahan call hota hai: Rates: dusri files me call hota hai -> admin-panel/app/page.js; export hota hai aur admin-panel/app/page.js me import / require hota hai
// Cab / bus / train ka per km rate yahin se badalta hai
// Rates: ye export hota hai, ab ise app/page.js me import kiya jata hai
export default function Rates() {
    // useState: backend se aaye saare rates
    const [rates, setRates] = useState(
        // argument: {}
        {},
    // call ka end: useState(...) ke arguments yahan khatam
    );
    // useState: success ya error message
    const [message, setMessage] =
        // useState (upar ke call / list ka hissa)
        useState("");

    // load: async/await, backend se rates laata hai
    async function load() {
        // await: rates aane tak ruko
        const result = await api(
            // argument: "/api/admin/rates"
            "/api/admin/rates",
        // call ka end: api(...) ke arguments yahan khatam
        );

        // agar sab sahi raha
        if (result.ok) {
            // json se aaye rates state me rakho
            setRates(result.data.rates);
        // else: agar upar ki shart galat ho to ye chalta hai
        } else {
            // nahi to error message dikhao
            setMessage(
                // result (upar ke call / list ka hissa)
                result.data.message,
            // call ka end: setMessage(...) ke arguments yahan khatam
            );
        // if block ka end
        }
    // function ka end (yahan function band hota hai)
    }

    // useEffect: component khulte hi ek baar rates laao
    useEffect(() => {
        // load ko call karte hain
        load();
    // function ka end (yahan function band hota hai)
    }, []);

    // save: async/await, form submit par rates backend me save karta hai
    async function save(event) {
        // page reload hone se roko
        event.preventDefault();
        // req.body: rates PUT request me bhejte hain
        const result = await api(
            // argument: "/api/admin/rates"
            "/api/admin/rates",
            // argument: "PUT"
            "PUT",
            // argument: rates
            rates,
        // call ka end: api(...) ke arguments yahan khatam
        );
        // backend ka message dikhao
        setMessage(result.data.message);
    // function ka end (yahan function band hota hai)
    }

    // form ka layout return karo
    return (
        // form: submit par save chalta hai
        <form
            // className: is element par CSS class lagate hain ("ad-panel ad-place-form")
            className="ad-panel ad-place-form"
            // prop onSubmit: ye event hone par ye function chalta hai
            onSubmit={save}
        // tag ka end: <form> ke props yahan khatam
        >
            {/* <h3> element: UI ka ek hissa */}
            <h3>Fare per kilometre</h3>
            {/* <p> element: UI ka ek hissa, class "ad-muted" */}
            <p className="ad-muted">
                Website par route ka
                distance nikalke yahi
                rate se approximate
                kiraya dikhta hai.
            {/* </p>: ye element yahan band hota hai */}
            </p>

            {/* har rate ke liye ek input */}
            <div className="ad-grid-form">
                {/* .map: list ke har item ke liye ye UI banta hai */}
                {Object.keys(
                    // argument: labels
                    labels,
                // call ka end: Object.keys(...) ke arguments yahan khatam
                ).map((name) => (
                    // <label> element: UI ka ek hissa
                    <label key={name}>
                        {/* JSX me value dikhate hain: labels[name] */}
                        {labels[name]}

                        {/* input: UI ka ek hissa */}
                        <input
                            // type: element ka type ("number")
                            type="number"
                            // props step = "0.5" dete hain
                            step="0.5"
                            // props min = "1" dete hain
                            min="1"
                            // value: input ki value (rates[ name ] === undefined ? ""...)
                            value={
                                // rates (upar ke call / list ka hissa)
                                rates[
                                    // name (upar ke call / list ka hissa)
                                    name
                                // ye bracket upar ke block / call ko band karta hai
                                ] ===
                                // undefined (upar ke call / list ka hissa)
                                undefined
                                    // ternary: shart sach ho to ye value / UI
                                    ? ""
                                    // ternary: shart galat ho to ye value / UI
                                    : rates[
                                          // name (upar ke call / list ka hissa)
                                          name
                                      // ye bracket upar ke block / call ko band karta hai
                                      ]
                            // JSX ke andar wale JS expression ka end
                            }
                            // prop onChange: ye event hone par ye function chalta hai
                            onChange={(
                                // parameter: e
                                e,
                            // function ka end
                            ) =>
                                // setRates (upar ke call / list ka hissa)
                                setRates(
                                    // argument: { ...rates, [name]: e .target .value, }
                                    {
                                        // spread (...): purane data ko yahan phailate hain
                                        ...rates,
                                        // name = e .target .value
                                        [name]: e
                                            // chain: pichle result par .target call karte hain
                                            .target
                                            // chain: pichle result par .value call karte hain
                                            .value,
                                    // object ka end
                                    },
                                // call ka end: setRates(...) ke arguments yahan khatam
                                )
                            // JSX ke andar wale JS expression ka end
                            }
                        // tag ka end: <input> ke props yahan khatam
                        />
                    {/* </label>: ye element yahan band hota hai */}
                    </label>
                // function ka end
                ))}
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
            {/* save button */}
            <button className="ad-btn gold">
                Save rates
            {/* </button>: ye element yahan band hota hai */}
            </button>
        {/* </form>: ye element yahan band hota hai */}
        </form>
    // return ke UI / value ka end
    );
// function ka end (yahan function band hota hai)
}
