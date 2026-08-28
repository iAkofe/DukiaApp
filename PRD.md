# Dukia — Product Requirements Document

**Status:** Draft v1.0
**Last updated:** 2026-07-14
**Owner:** _TBD_

---

## 1. Overview

Dukia is a **Nigeria-focused** real-estate marketplace that connects renters, buyers,
homeowners/landlords, and professional service providers. It supports both **rentals and
sales**. It differentiates from classic listing sites by offering **immersive property
discovery** — video tours, 3D walkthroughs, and map-based location context — so users can
evaluate a property before an in-person visit.

**Launch markets (v1):** Lagos, Ibadan, Ogun, Abuja, and Port Harcourt. Prices are in
Nigerian Naira (₦). Expansion to additional Nigerian cities follows.

The current codebase is a **marketing landing page + early product shell** (React + Vite
frontend, thin Express API). Core browsing screens exist as UI; most product logic
(auth, search, persistence, media pipeline) is not yet wired up.

### 1.1 Goals

- Let renters **and buyers** discover, filter, and inspect properties through rich media.
- Let landlords/sellers list and manage properties (for rent or sale) with minimal friction.
- Let service providers offer and be discovered for property-related services.
- Establish trust through verified listings and a clean, premium experience.
- Serve the Nigerian market with local pricing (₦), locations, and payment expectations.

### 1.2 Non-goals (for v1)

- In-app payments / rent collection / sale escrow.
- Legal contract generation or e-signing.
- Native mobile apps (responsive web only).
- Markets outside the five launch cities.

---

## 2. Personas & Roles

| Role | Registration | Core permissions |
|------|--------------|------------------|
| **Renter / Buyer** | Email or Google | Browse & filter listings (rent or sale), view tours, save favorites, contact landlords/sellers |
| **Landlord / Seller** | Email or Google | Create/edit/manage listings (rent or sale), upload media, view & respond to inquiries |
| **Service provider** | Email or Google | Create a service profile, be discovered, respond to inquiries |
| **Guest** | — | Browse listings and view details; prompted to sign up to save/contact |

---

## 3. Core User Flows

### 3.1 Renter
1. Land on home page → "Join Waitlist" / "Get started".
2. Select user type → sign up / log in.
3. Browse `/listings`, apply filters (price, beds, type, location).
4. Open a listing → watch video tour, explore 3D walkthrough, check map.
5. Save to favorites and/or contact the landlord.

### 3.2 Landlord
1. Sign up as Landlord.
2. Create a listing: details, amenities, photos, video, (optional) 3D model, map pin.
3. Submit for verification → published.
4. Receive and respond to inquiries from a dashboard.

### 3.3 Service provider
1. Sign up as Service provider.
2. Create a profile (service type, coverage area, portfolio).
3. Get discovered and respond to inquiries.

---

## 4. Feature Requirements

### 4.1 Marketing / Home (built)
- Hero, "trusted partner", services, how-it-works, why-choose-us, testimonials
  carousel, FAQ, CTA. **Status: implemented.**

### 4.2 Authentication (partially built — UI only)
- Email/password signup & login screens exist but **do not submit anywhere**.
- **Required:** real auth (JWT/session), Google OAuth, email verification,
  password reset, protected routes, persisted session.

### 4.3 Listings browse (partially built)
- Grid of `PropertyCard`s from mock data. **Status: UI implemented.**
- **Required:** functional filters (price/beds/type/location), sorting,
  pagination/infinite scroll, empty & loading states, server-backed search.

### 4.4 Listing details (partially built)
- Media tabs (video / 3D), stats, amenities, description, contact form.
- **Required:** real 3D model loading (currently a placeholder cube), working
  contact form submission, favorite toggle persistence, share, an actual **map**
  (arch calls for Mapbox/Leaflet — not yet integrated), image gallery/lightbox.

### 4.5 Favorites (not built)
- Heart buttons exist but are non-functional. **Required:** save/unsave, persisted
  per user, a "Saved" view.

### 4.6 Landlord dashboard (not built)
- Create/edit/delete listings, media upload, inquiry inbox, listing status.

### 4.7 Service provider profiles (not built)
- Profile creation and a discovery/directory surface.

### 4.8 Theming (partially built)
- Light/dark toggle via Zustand, applied through per-component conditionals.
- **Required:** persist preference; migrate to Tailwind `dark:` class strategy to
  remove ~hundreds of inline `isDark ?` branches.

---

## 5. Technical Architecture

| Layer | Current | Target |
|-------|---------|--------|
| Frontend | React 18 + TS + Vite + Tailwind + React Router + Zustand | Same |
| Backend | Express 4, 2 read-only routes over in-memory mock data | REST (or tRPC) with auth, listings, inquiries, uploads |
| Data | In-memory `mockData.ts` (frontend imports it directly, bypassing the API) | Real DB (Postgres/SQLite), Prisma/Drizzle; frontend fetches via API |
| Media | HTML5 video from sample URL; Three.js placeholder box | Video hosting/CDN, glTF models via `@react-three/drei` `useGLTF`, image CDN |
| Maps | None | Mapbox GL JS or Leaflet |
| 3D | `@react-three/fiber` + `drei` installed | Load real property models |

### 5.1 Routes (current)
`/` · `/listings` · `/listings/:id` · `/select-type` · `/login` · `/signup`

### 5.2 Data model (Property)
`id, title, address, price, bedrooms, bathrooms, sqft, type, amenities[],
videoUrl, modelUrl, location{lat,lng}, images[]`
Add for v1: `description, landlordId, status, createdAt, verified,
listingType ('rent' | 'sale'), currency ('NGN'), city (Lagos | Ibadan | Ogun |
Abuja | Port Harcourt), state`.
Pricing is stored and displayed in **Naira (₦)**; for rentals include a period
(e.g. per year, common in Nigeria) rather than assuming per-month.

---

## 6. Known Gaps & Issues

**Correctness / wiring**
- Frontend imports `mockData` directly; the Express API is effectively dead code.
- Auth, contact form, filters, favorites, share are all non-functional UI.
- 3D "walkthrough" is a hardcoded blue cube; `modelUrl` is empty for all data.
- Map view button present but no map component exists.

**Branding / content (placeholder leakage)**
- Header on `/select-type` reads "**GTAhomes**"; signup footer references
  "**Vintblocker's** Terms of Service"; testimonials use "**Stripe / Kellen /
  Lucian**". These must be replaced with **Dukia** copy and Nigerian testimonials
  before any release.
- The brand is **Dukia**. The primary color is **green** (`#1F4D41`) with a gold
  accent (`#E0A82E`) — this is the implemented design system.
- Mock data uses **US (SF Bay Area)** addresses, USD `$`, and per-month rent.
  Replace with Nigerian cities (Lagos, Ibadan, Ogun, Abuja, Port Harcourt),
  Naira (₦), and locally-appropriate rent periods.

**Repo hygiene**
- Nested `Dukiaa/` contains a **separate git repo** (original static HTML design)
  plus a committed `.DS_Store` — should be removed or moved out of the app.
- Very large committed assets: `dukia.png` (~4.6 MB), `2329 copy.svg` (~4.1 MB).
  Optimize/relocate to a CDN; keep the repo lean.
- No `.DS_Store` ignore coverage inside subfolders.

**Quality**
- No tests, no error boundaries, no loading/empty states, no form validation.
- Accessibility: ensure focus states, labelled inputs, and keyboard nav on the
  carousel and custom controls.

---

## 7. Recommendations (prioritized)

**P0 — Make it real**
1. Wire the frontend to the API; move mock data behind the Express routes (or a DB).
2. Implement real auth (signup/login/session) + protected routes.
3. Make filters, favorites, and the contact form actually work.
4. Fix placeholder branding ("GTAhomes", "Vintblocker", stock testimonials) → **Dukia**.
5. Localize to Nigeria: **green** design system, **Naira (₦)** pricing, the five launch
   cities, a **rent/sale** toggle across browse + details + listing creation.

**P1 — Deliver the differentiator**
6. Integrate a real map (Mapbox/Leaflet) on details + a listings map view.
7. Load real 3D models (`useGLTF`) and host real video; add an image lightbox.
8. Build the landlord/seller dashboard (create/manage listings, media upload, inquiries).

**P2 — Polish & scale**
9. Migrate theming to Tailwind `dark:` strategy; persist preference.
10. Add loading/empty/error states, form validation, and error boundaries.
11. Add tests (unit + a couple of E2E flows) and CI lint/build gate.
12. Repo hygiene: remove nested `Dukiaa/` repo, optimize/relocate large assets.
13. Performance: image optimization, code-split the Three.js/route bundles.

---

## 8. Success Metrics (proposed)

- Activation: % of visitors who create an account.
- Engagement: listings viewed per session; % of detail views that play a tour.
- Supply: new listings published / week; time-to-publish for landlords.
- Conversion: inquiries sent per listing; landlord response rate.
- Quality: % verified listings; Lighthouse performance & a11y ≥ 90.

---

## 9. Resolved Decisions

- **Brand:** Dukia. All placeholder names ("GTAhomes", "Vintblocker", stock
  testimonials) are bugs to be fixed.
- **Primary color:** green (`#1F4D41`) with a gold accent (`#E0A82E`).
- **Offering:** both **rent and sale** — every browse/detail/creation surface needs a
  rent/sale distinction.
- **Geography:** Nigeria, launching in **Lagos, Ibadan, Ogun, Abuja, Port Harcourt**.
  Pricing in **Naira (₦)**. Mock data (SF Bay Area, USD) is to be replaced.

## 10. Open Questions

- Waitlist vs. open signup for launch? (hero says "Join Waitlist")
- For sale listings: is Dukia a listing/lead platform only, or does it handle
  transactions/payments?
- Rent period convention for Nigeria (annual vs. monthly display)?
