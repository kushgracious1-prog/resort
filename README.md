# Kyma Bay Resort & Spa — Static Build (Path A)

A boutique resort marketing and booking website built for Kyma Bay Resort & Spa, a 42-suite family-run property on the Náxima Coast (Aegean, Greece).

## Tech Stack

- **Framework:** Next.js 15+ (App Router)
- **Language:** TypeScript (Strict typing, no `any`)
- **Styling:** Tailwind CSS v4 with custom brand tokens
- **Typography:** Newsreader (Serif Headings) & Karla (Sans-Serif Body)
- **Transactional Email:** Resend (with fallback handling)
- **Validation:** Zod & HTML5 validation
- **Icons:** Lucide React

## Design System

- **Limewash White:** `#F3EEE3` (Base background)
- **Deep Olive Ink:** `#23281E` (Dark text & footer background)
- **Sea Terracotta:** `#C17A52` (Accent color for links & primary CTAs)
- **Warm Sand-Grey:** `#DAD2C3` (Borders & dividers)
- **Spacing Scale:** `4 / 8 / 16 / 24 / 40 / 64 / 96px`

---

## Environment Variables

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Set the following variables:

- `NEXT_PUBLIC_APP_URL`: Base URL of the deployed application (e.g. `https://kymabayresort.com`)
- `RESEND_API_KEY`: API key from [Resend](https.resend.com) for sending stay requests and contact emails.
- `EMAIL_FROM`: Sender email address (e.g. `Kyma Bay Reservations <reservations@kymabayresort.com>`)

---

## How to Run & Build

### Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
```

---

## Content Management (Static Content Layer)

All resort data is maintained in static TypeScript files inside `src/data/`:

1. **Adding a New Room / Suite (`src/data/rooms.ts`):**
   - Add a new `Room` object to the `ROOMS` array with `id`, `slug`, `name`, `subtitle`, `description`, `category`, `capacity`, `sizeSqMeters`, `bedConfiguration`, `viewType`, `indicativeRateEuro`, `features`, `heroImageCaption`, and `galleryCaptions`.
   - Optionally add `blockedDateRanges` to simulate blocked dates in the booking engine.

2. **Adding an Experience (`src/data/experiences.ts`):**
   - Add an `Experience` object to `EXPERIENCES` specifying `category` (`sailing`, `culinary`, `wellness`, `excursion`), `duration`, `groupSize`, `highlights`, and `imageCaption`.

3. **Adding a Seasonal Offer (`src/data/offers.ts`):**
   - Add an `Offer` object to `OFFERS` specifying `validDates`, `minimumStay`, `inclusions`, and `recommendedRoomSlug`.

4. **Dining & Wellness (`src/data/dining.ts` & `src/data/wellness.ts`):**
   - Modify menus, operating hours, and thalassotherapy treatment lists directly in these files.

---

## Future Enhancements (Path B / Path C Scope)

- **Real-Time Booking Engine:** Integration with PMS (Property Management System) like Mews or Cloudbeds for live inventory hold.
- **Payment Processing:** Integration with Stripe for deposit collection.
- **Headless CMS:** Migration of `src/data/` static content to Sanity or Payload CMS for non-technical staff editing.
