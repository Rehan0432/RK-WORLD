# RK World — Premium Travel Super App

A Next.js + React + TypeScript-ready travel experience with a separate admin console and Express/MongoDB API.

## Project structure

- `frontend/` — public travel website, user workspace, destination discovery, booking request flows, AI tools and profile.
- `backend/` — Express API, MongoDB models, authentication, AI, booking request PDFs, email delivery and admin metrics.
- `admin-panel/` — independent administrator website on port **3001**.

## Run on Windows

Open three terminals in the project root.

### 1. Backend (port 5000)

```powershell
cd backend
copy .env.example .env
npm install
npm run dev
```

Edit `backend/.env`: set `MONGO_URI`, a long random `JWT_SECRET`, `ADMIN_EMAIL`, Groq and Razorpay keys if using those services. For email delivery, configure `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `MAIL_FROM`, and `SUPPORT_EMAIL`.

### 2. Public website (port 3000)

```powershell
cd frontend
copy .env.local.example .env.local
npm install
npm run dev
```

Open http://localhost:3000.

### 3. Separate admin console (port 3001)

```powershell
cd admin-panel
npm install
npm run dev
```

Open http://localhost:3001. Sign in with the account whose email matches `ADMIN_EMAIL`. Register that account through the public site after configuring the backend. The backend promotes that exact email to the admin role.

## Included user-facing areas

Home, destinations, tour packages, places, about, contact, services, flights, hotels, bus, train, cab/car rental, activities, booking request and checkout routes, booking history, AI planner and assistant, photo AI, camera preview, voice, translator, maps, weather, budget, currency, food discovery, nearby places, smart routes, SOS and emergency contacts, visa/document checklist, group travel, journal, offline essentials, profile/avatar upload, wishlist, notifications, pricing, blog, FAQs and legal pages.

## Important live-service boundaries

- Flight, hotel, bus, train, rental and activity pages collect preferences and create a **booking request**. They do not claim to issue real tickets or confirm live inventory. Connect an authorised travel inventory provider for live fares, seat maps, hotel availability, booking and cancellation APIs.
- The backend can create a booking-request record and generate a PDF request summary. It can email that PDF when SMTP is configured. The PDF clearly states that it is **not a provider-issued ticket or voucher**. Provider-confirmed ticket PDFs require the provider's booking API response.
- Contact messages can be emailed when SMTP and `SUPPORT_EMAIL` are configured.
- Profile avatar and emergency contacts are currently stored locally in the browser. Connect secure user-profile endpoints and object storage for cross-device sync.
- SOS provides direct call/SMS/email actions; it does not silently dispatch emergency services or share live location.
- AI chat, image recognition, translation, weather, currency, maps and payments require their respective API keys/provider permissions for full live operation. Demo/fallback UI is clearly labelled.
- Admin console is separate on port 3001. Current protected admin API exposes user, trip and booking counts; full CRUD moderation, refund and provider management need additional secured endpoints.

## Security notes

Use HTTPS in production, strong secrets, rate limits, input validation, verified email, secure upload scanning, payment webhooks, provider-side booking verification and role-based access controls. Do not commit `.env` files.

## Luxury navigation refresh
- The main navigation is now intentionally minimal: Home, Destinations, About Us, Contact, AI Travel Assistant and Profile.
- The previous left sidebar has been removed from the application shell.
- Travel tools are grouped inside the AI Travel Assistant hub; each category includes a guided prompt and a link to its workspace.
- Visual theme: warm ivory, champagne gold and forest green with editorial serif headings.
- Maps use a client-only React Leaflet load, OpenStreetMap tiles, destination search through Nominatim and browser geolocation after user permission.
- Map search and geolocation require an internet connection; nearby place discovery and turn-by-turn directions still require a dedicated Places/Routing provider.

## RK World luxury refresh
- Brand name is **RK World**. Header: Home, Destinations, Travel (dropdown: flights, hotels, bus, train, cab, activities, packages, places, food, live search, maps, nearby, weather, Document AI), About us, Contact, AI Assistant. Footer has Explore / Travel / Company / Support columns.
- Hero video and photos: edit `frontend/data/media.js` (`heroVideo`, `heroImage`, `pageBanner`). Put your own files in `frontend/public/videos/` or `frontend/public/images/`.
- Styles: `frontend/components/rk.css` (header, footer and the luxury skin for every page), `frontend/components/vx/vx.css` (Home, Destinations, Live search).
- Live travel data (flights, hotels, maps, events...) uses SerpApi: add `SERPAPI_KEY` in `backend/.env`.
- Document AI (`/rag`) answers questions from uploaded PDFs.

---

## Ticket booking, OTP payment aur Razorpay (naya)

**Flow:** Flights / Bus / Train / Rental / Hotels page par "Book and pay" -> traveller ke naam -> fare + email par OTP -> OTP daalo -> payment (Razorpay ya demo) -> seat number wala ticket PDF + email.

- Signup par OTP aata hai, verify hone par "Congratulations, you are now a member" email jata hai.
- Payment se pehle email par alag OTP aata hai ("kya aap ye payment karna chahte ho").
- Payment ke baad ticket PDF (seat / room number, PNR) email me attach hokar aata hai, saath me kya le jana hai aur kab jana hai.
- Meri bookings: `/booking/my-bookings` (ticket download aur cancel).

**Razorpay check:** `backend` folder me `npm run test-razorpay` chalao. Ye batata hai ki key sahi hai ya "Authentication failed" kyu aa raha hai.
Server start hote hi terminal me bhi "Razorpay: ..." line aati hai. Browser me `http://localhost:5000/api/payments/status` bhi khol sakte ho.

"Authentication failed" ke aam karan: Key ID aur Key Secret alag jodi ke hain, Test aur Live mix hain, secret adhura copy hua, ya .env badalne ke baad backend restart nahi kiya.

**Bina Razorpay ke test:** `backend/.env` me `PAYMENT_MODE=demo` likho, tab "Pay (demo)" button se payment hoti hai.
