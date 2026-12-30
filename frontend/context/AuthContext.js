"use client";
// File: frontend/context/AuthContext.js
// Kaam: React Context (createContext/useContext): data ko poori app me share karta hai.
// Kahan call hoti hai: frontend/app/layout.js, frontend/app/register/page.js, frontend/components/AppShell.js, frontend/components/FeaturePage.js, frontend/components/LoginPopup.js, frontend/components/RagWorkspace.js aur 1 files
// Export: named exports: AuthProvider, useAuth.

// import: createContext, useContext, useEffect, useState ko package "react" se laate hain
import {
    // createContext (upar ke call / list ka hissa)
    createContext,
    // useContext (upar ke call / list ka hissa)
    useContext,
    // useEffect (upar ke call / list ka hissa)
    useEffect,
    // useState (upar ke call / list ka hissa)
    useState,
// ye bracket upar ke block / call ko band karta hai
} from "react";

// createContext: shared data ke liye context banate hain
const AuthContext = createContext(null);
// API naam ka variable banate hain: process.env.NEXT_PUBLIC_API_URL || "http://loca...
const API =
    // process (upar ke call / list ka hissa)
    process.env.NEXT_PUBLIC_API_URL ||
    // value: "http://localhost:5000"
    "http://localhost:5000";

// Kahan call hota hai: post: sirf isi file ke andar call hota hai; export nahi hota (sirf isi file me use)
// Backend ko JSON bhejne ka chhota helper
async function post(path, body) {
    // fetch: server (API) ko request bhejte hain (async/await: jawab aane tak ruk kar response me rakhte hain)
    const response = await fetch(
        // API (upar ke call / list ka hissa)
        API + path,
        // argument: { method: "POST", headers: { "Content...
        {
            // method = "POST"
            method: "POST",
            // headers: andar ka object shuru
            headers: {
                // Content-Type = "application/json"
                "Content-Type":
                    // value: "application/json"
                    "application/json",
            // object ka end
            },
            // credentials = "include"
            credentials: "include",
            // body = JSON.stringify(body)
            body: JSON.stringify(body),
        // object ka end
        },
    // call ka end: fetch(...) ke arguments yahan khatam
    );
    // json: data ko JSON ki tarah bhejte / padhte hain (async/await: jawab aane tak ruk kar data me rakhte hain)
    const data = await response.json();

    // return: { ok: response.ok, data: data, } wapas bhejte hain
    return {
        // ok = response.ok
        ok: response.ok,
        // data = data
        data: data,
    // object ka end
    };
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: AuthProvider: dusri files me call hota hai -> frontend/app/layout.js; export hota hai aur frontend/app/layout.js, frontend/app/register/page.js, frontend/components/AppShell.js ... me import / require hota hai
// export: ye dusri files me import ho sakta hai
export function AuthProvider({
    // children ko object se nikal kar variable banate hain
    children,
// object ka end
}) {
    // useState: user, setUser (state value aur use badalne wala function)
    const [user, setUser] =
        // useState (upar ke call / list ka hissa)
        useState(null);
    // useState: ready, setReady (state value aur use badalne wala function)
    const [ready, setReady] =
        // useState (upar ke call / list ka hissa)
        useState(false);

    // Function loadUser(): async/await use karta hai, isliye jawab aane tak ruk jata hai
    async function loadUser() {
        // try: yahan error aa sakta hai, isliye try me chalate hain
        try {
            // fetch: server (API) ko request bhejte hain (async/await: jawab aane tak ruk kar response me rakhte hain)
            const response =
                // await fetch( API + "/api/auth/me", { ... ki value yahan se aati hai
                await fetch(
                    // API (upar ke call / list ka hissa)
                    API +
                        // value: "/api/auth/me"
                        "/api/auth/me",
                    // argument: { credentials: "include", }
                    {
                        // credentials = "include"
                        credentials:
                            // value: "include"
                            "include",
                    // object ka end
                    },
                // call ka end: fetch(...) ke arguments yahan khatam
                );
            // json: data ko JSON ki tarah bhejte / padhte hain (async/await: jawab aane tak ruk kar data me rakhte hain)
            const data =
                // await response.json() ki value yahan se aati hai
                await response.json();

            // if: agar response.ok to neeche ka kaam hota hai
            if (response.ok) {
                // setUser: User state ki value badalte hain (screen dobara banti hai)
                setUser(data.user);
            // if block ka end
            }
        // catch: try me error aaye to yahan aata hai
        } catch (error) {
            // console: terminal / browser console me likhte hain
            console.log(
                // argument: "Authentication service unavailable"
                "Authentication service unavailable",
            // call ka end: console.log(...) ke arguments yahan khatam
            );
        // catch block ka end
        }

        // setReady: Ready state ki value badalte hain (screen dobara banti hai)
        setReady(true);
    // function ka end (yahan function band hota hai)
    }

    // useEffect: component dikhne par (ya dependency badalne par) ye code chalta hai
    useEffect(() => {
        // loadUser ko call karte hain
        loadUser();
    // function ka end (yahan function band hota hai)
    }, []);

    // Step 1: email + password. Sahi hone par backend OTP email karta hai.
    async function login(
        // parameter: email
        email,
        // parameter: password
        password,
    // function ka end
    ) {
        // async/await: jawab aane tak ruk kar result me rakhte hain
        const result = await post(
            // argument: "/api/auth/login"
            "/api/auth/login",
            // argument: { email: email, password: password, }
            {
                // email = email
                email: email,
                // password = password
                password: password,
            // object ka end
            },
        // call ka end: post(...) ke arguments yahan khatam
        );
        // return: result.data wapas bhejte hain
        return result.data;
    // function ka end (yahan function band hota hai)
    }

    // Step 2: OTP daalne par login poora hota hai
    async function verifyOtp(
        // parameter: email
        email,
        // parameter: otp
        otp,
    // function ka end
    ) {
        // async/await: jawab aane tak ruk kar result me rakhte hain
        const result = await post(
            // argument: "/api/auth/verify-otp"
            "/api/auth/verify-otp",
            // argument: { email: email, otp: otp }
            { email: email, otp: otp },
        // call ka end: post(...) ke arguments yahan khatam
        );

        // if: agar result.ok to neeche ka kaam hota hai
        if (result.ok) {
            // async/await: loadUser ka kaam khatam hone tak ruk jate hain
            await loadUser();
        // if block ka end
        }

        // return: result.data wapas bhejte hain
        return result.data;
    // function ka end (yahan function band hota hai)
    }

    // Function register(name, email, password, phone, countryCode): async/await use karta hai, isliye jawab aane tak ruk jata hai
    async function register(
        // parameter: name
        name,
        // parameter: email
        email,
        // parameter: password
        password,
        // parameter: phone
        phone,
        // parameter: countryCode
        countryCode,
    // function ka end
    ) {
        // async/await: jawab aane tak ruk kar result me rakhte hain
        const result = await post(
            // argument: "/api/auth/register"
            "/api/auth/register",
            // argument: { name: name, email: email, password:...
            {
                // name = name
                name: name,
                // email = email
                email: email,
                // password = password
                password: password,
                // phone = phone
                phone: phone,
                // countryCode = countryCode
                countryCode:
                    // countryCode (upar ke call / list ka hissa)
                    countryCode,
            // object ka end
            },
        // call ka end: post(...) ke arguments yahan khatam
        );

        // if: agar result.ok to neeche ka kaam hota hai
        if (result.ok) {
            // async/await: loadUser ka kaam khatam hone tak ruk jate hain
            await loadUser();
        // if block ka end
        }

        // return: result.data wapas bhejte hain
        return result.data;
    // function ka end (yahan function band hota hai)
    }

    // Function logout(): async/await use karta hai, isliye jawab aane tak ruk jata hai
    async function logout() {
        // fetch: server (API) ko request bhejte hain (async/await)
        await fetch(
            // API (upar ke call / list ka hissa)
            API + "/api/auth/logout",
            // argument: { method: "POST", credentials: "inclu...
            {
                // method = "POST"
                method: "POST",
                // credentials = "include"
                credentials: "include",
            // object ka end
            },
        // call ka end: fetch(...) ke arguments yahan khatam
        );
        // setUser: User state ki value badalte hain (screen dobara banti hai)
        setUser(null);
    // function ka end (yahan function band hota hai)
    }

    // Profile save hone ke baad header wagera me naya naam / photo dikhane ke liye
    function refreshUser() {
        // return: loadUser() wapas bhejte hain
        return loadUser();
    // function ka end (yahan function band hota hai)
    }

    // return: screen par ye UI (JSX) dikhate hain
    return (
        // <AuthContext.Provider> element: UI ka ek hissa
        <AuthContext.Provider
            // value: input ki value ({ user, ready, login, verifyOtp,...)
            value={{
                // user = user
                user,
                // ready = ready
                ready,
                // login = login
                login,
                // verifyOtp = verifyOtp
                verifyOtp,
                // register = register
                register,
                // logout = logout
                logout,
                // refreshUser = refreshUser
                refreshUser,
            // object ka end
            }}
        // tag ka end: <AuthContext.Provider> ke props yahan khatam
        >
            {/* JSX me value dikhate hain: children */}
            {children}
        {/* </AuthContext.Provider>: ye element yahan band hota hai */}
        </AuthContext.Provider>
    // return ke UI / value ka end
    );
// function ka end (yahan function band hota hai)
}

// Kahan call hota hai: useAuth: dusri files me call hota hai -> frontend/app/register/page.js, frontend/components/AppShell.js, frontend/components/FeaturePage.js, frontend/components/LoginPopup.js aur 2 files; export hota hai aur frontend/app/layout.js, frontend/app/register/page.js, frontend/components/AppShell.js ... me import / require hota hai
// export: ye dusri files me import ho sakta hai
export function useAuth() {
    // return: useContext(AuthContext) wapas bhejte hain
    return useContext(AuthContext);
// function ka end (yahan function band hota hai)
}
