// File: frontend/lib/api.js
// Kaam: Backend ko call karne ka chhota helper (cookie ke saath, JSON me).
// Kahan call hota hai: components/extras/*.js, components/MyBookings.js, components/NotificationBell.js aur app/verify/[pnr]/page.js me.
// Export: API (backend ka base link) aur api(path, method, body) function.

// Backend ka link (.env.local se, nahi to localhost:5000).
export const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

// api: backend ko request bhejta hai aur { ok, status, data } wapas deta hai.
export async function api(path, method, body) {
    // try: internet / server band ho sakta hai.
    try {
        // fetch: cookie ke saath request.
        const response = await fetch(API + path, {
            method: method || "GET",
            credentials: "include",
            headers: { "Content-Type": "application/json" },
            body: body ? JSON.stringify(body) : undefined,
        });
        // JSON jawab (khaali ho to {}).
        let data = {};
        try {
            data = await response.json();
        } catch (error) {
            data = {};
        }
        // Result wapas do.
        return { ok: response.ok, status: response.status, data: data };
    } catch (error) {
        // Server tak nahi pahunche.
        return { ok: false, status: 0, data: { message: "Server se connect nahi ho paya. Backend chalu hai?" } };
    }
}

// downloadFile: PDF jaisi file download karwata hai (login cookie ke saath).
export async function downloadFile(path, filename) {
    // fetch.
    const response = await fetch(API + path, { credentials: "include" });
    // Galti ho to message dikhao.
    if (!response.ok) {
        let message = "File download nahi ho payi.";
        try {
            message = (await response.json()).message || message;
        } catch (error) {
            // json nahi tha.
        }
        throw new Error(message);
    }
    // Blob banake link se download karwao.
    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
}

// money: Rs 1,234 jaisa text.
export function money(value) {
    // Indian number format.
    return "Rs " + Number(value || 0).toLocaleString("en-IN");
}

// when: date ko padhne layak text me.
export function when(value) {
    // Khaali ho to dash.
    if (!value) {
        return "-";
    }
    // Date text.
    return new Date(value).toLocaleString("en-IN", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
}
