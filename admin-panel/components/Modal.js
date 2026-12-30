// File: admin-panel/components/Modal.js
// Kaam: Ek popup (modal) jisme koi bhi detail dikhti hai. Bahar click ya X dabane par band hota hai.
"use client";

// Modal: title, onClose aur children (andar ka content) leta hai
export default function Modal({ title, onClose, children, wide }) {
    // return: popup ka UI
    return (
        // bahar ka parda: click karne par band
        <div className="ad-modal-bg" onClick={onClose}>
            {/* andar ka dabba: click yahan band nahi karta */}
            <div className={"ad-modal" + (wide ? " wide" : "")} onClick={(e) => e.stopPropagation()}>
                {/* upar ki patti: title aur close button */}
                <div className="ad-modal-top">
                    <h3>{title}</h3>
                    <button className="ad-btn small" onClick={onClose}>Close</button>
                </div>
                {/* asli content */}
                <div className="ad-modal-body">{children}</div>
            </div>
        </div>
    );
}
