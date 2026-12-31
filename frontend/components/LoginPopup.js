"use client";
// File: frontend/components/LoginPopup.js
// Sign-in prompt modal with new bespoke BrandLogo and Obsidian/Alabaster design.

import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { X } from "lucide-react";
import SignInFlow from "./SignInFlow";
import BrandLogo from "./BrandLogo";
import { useAuth } from "../context/AuthContext";

const hiddenPaths = [
    "/login",
    "/register",
    "/forgot-password",
    "/auth/forgot-password",
];

export default function LoginPopup() {
    const auth = useAuth();
    const router = useRouter();
    const path = usePathname();
    const [closed, setClosed] = useState(false);

    const hidden = hiddenPaths.includes(path);

    if (closed || hidden || !auth.ready || auth.user) {
        return null;
    }

    function closePopup() {
        setClosed(true);
    }

    return (
        <div className="rk-popup-back" onClick={closePopup}>
            <div
                className="rk-popup"
                role="dialog"
                aria-modal="true"
                aria-label="Sign in to RK World"
                onClick={(event) => event.stopPropagation()}
            >
                <button
                    className="rk-popup-close"
                    onClick={closePopup}
                    aria-label="Close"
                >
                    <X size={18} />
                </button>

                <div className="rk-popup-side">
                    <BrandLogo tone="light" size="md" showTagline={false} />
                    <span className="eyebrow">RK WORLD CIRCLE</span>
                    <h2>
                        Journeys, <em>remembered.</em>
                    </h2>
                    <p>
                        Sign in to save trips, track bookings and unlock private
                        member privileges across every destination.
                    </p>
                </div>

                <SignInFlow
                    className="rk-popup-form"
                    onDone={() => {
                        closePopup();
                        router.refresh();
                    }}
                    onNavigate={closePopup}
                >
                    <h3>Welcome back</h3>
                </SignInFlow>
            </div>
        </div>
    );
}
