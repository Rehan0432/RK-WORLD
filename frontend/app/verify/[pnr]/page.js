// File: frontend/app/verify/[pnr]/page.js
// Kaam: QR scan par ticket verify page (route /verify/PNR).
// Kahan call hota hai: Next.js apne aap.
// Export: default Page.
"use client";

import { useParams } from "next/navigation";
import VerifyTicket from "../../../components/extras/VerifyTicket";

export default function Page() {
    // params: URL se PNR.
    const params = useParams();
    return <VerifyTicket pnr={String(params.pnr || "")} />;
}
