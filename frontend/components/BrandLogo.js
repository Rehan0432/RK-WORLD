"use client";
// File: frontend/components/BrandLogo.js
// Bespoke vector architectural crest & wordmark for RK World.

import { useMedia } from "../context/MediaContext";

export default function BrandLogo({
    tone = "dark",
    size = "md",
    showTagline = true,
    showWordmark = true,
}) {
    const media = useMedia();
    const rawBrand = media && media.brandName ? media.brandName.trim() : "";
    const brandName = !rawBrand || /^rkworld$/i.test(rawBrand) ? "RK World" : rawBrand;

    return (
        <span className={`rk-wordmark rk-wordmark-${tone} rk-wordmark-${size}`}>
            <span className="rk-crest" aria-hidden="true">
                <svg
                    viewBox="0 0 48 48"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="rk-crest-svg"
                >
                    <defs>
                        <linearGradient id="rkGoldGrad" x1="6" y1="6" x2="42" y2="42" gradientUnits="userSpaceOnUse">
                            <stop offset="0%" stopColor="#F0D8A8" />
                            <stop offset="50%" stopColor="#B08D57" />
                            <stop offset="100%" stopColor="#8F6F3C" />
                        </linearGradient>
                    </defs>
                    {/* Outer architectural globe ring */}
                    <circle
                        cx="24"
                        cy="24"
                        r="21.5"
                        stroke="url(#rkGoldGrad)"
                        strokeWidth="1.25"
                        strokeOpacity="0.92"
                    />
                    <circle
                        cx="24"
                        cy="24"
                        r="18"
                        stroke="url(#rkGoldGrad)"
                        strokeWidth="0.65"
                        strokeDasharray="2 3"
                        strokeOpacity="0.6"
                    />
                    {/* Horizon & orbital arcs */}
                    <ellipse
                        cx="24"
                        cy="24"
                        rx="9.5"
                        ry="18"
                        stroke="url(#rkGoldGrad)"
                        strokeWidth="0.8"
                        strokeOpacity="0.5"
                    />
                    <path
                        d="M7 26.5C12.5 23.2 18.2 21.8 24 21.8C29.8 21.8 35.5 23.2 41 26.5"
                        stroke="url(#rkGoldGrad)"
                        strokeWidth="0.9"
                        strokeOpacity="0.65"
                    />
                    {/* Stylized Architectural RK Monogram */}
                    <path
                        d="M14.5 31.5V16.5H19.5C21.8 16.5 23.2 17.8 23.2 20C23.2 22.1 21.8 23.4 19.5 23.4H14.5M19 23.5L23.5 31.5M26.5 16.5V31.5M34 16.5L27 23.8L34.5 31.5"
                        stroke="url(#rkGoldGrad)"
                        strokeWidth="1.85"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                    {/* North compass diamond */}
                    <path
                        d="M24 2.5L25.4 5.3L24 8.1L22.6 5.3L24 2.5Z"
                        fill="url(#rkGoldGrad)"
                    />
                </svg>
            </span>
            {showWordmark && (
                <span className="rk-wordmark-text">
                    <span className="rk-brand-name">{brandName}</span>
                    {showTagline && (
                        <span className="rk-brand-sub">ATELIER OF TRAVEL</span>
                    )}
                </span>
            )}
        </span>
    );
}
