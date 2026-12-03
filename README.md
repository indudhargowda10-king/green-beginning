# Green Beginning — Powered by Nappee Mysuru

A warm, mobile-first Next.js, TypeScript and Tailwind CSS website for **Green Beginning**, celebrating every baby born at a participating hospital by planting a tree in their honour.

---

## Quick Start

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

For production verification:

```bash
npm run typecheck
npm test
npm run build
```

---

## Routes & QR Code URLs

Every page has a stable URL suitable for printed hospital cards and QR codes:

| Page | Route |
| --- | --- |
| Homepage | `/` |
| Parents Guide | `/parents-guide` |
| Baby & Diaper Care | `/baby-care` |
| Safe Diaper Disposal | `/safe-disposal` |
| Green Baby Passport (private, `noindex`) | `/passport` or `/passport?code=<CODE>` |
| Tree Plantation Details | `/tree-journey` |
| Nappee Baby Diapers | `/nappee-diapers` |
| Participating Hospitals | `/hospitals` |

---

## 1. Adding or Replacing the Nappee Logo

- Place the original Nappee logo at `public/images/nappee-logo.jpg` (preserving its square aspect ratio and original colours).
- The shared `<NappeeLogo />` component (`src/components/NappeeLogo.tsx`) renders it in the **Hero**, **Footer** and **Nappee Baby Diapers** page with `"Powered by Nappee Mysuru"`.
- If the image file is missing or fails to load, `<NappeeLogo />` automatically falls back to displaying `"Powered by Nappee Mysuru"` as text until the asset is added.

---

## 2. Updating Participating Hospital Listings

Edit `src/data/hospitals.ts`:

- Add each hospital entry to `HOSPITAL_LISTINGS`.
- Set `approved: true` **only after** the hospital has formally approved listing its name and contact details.
- Set `logoApproved: true` and provide `logoUrl` **only after** hospital brand approval.
- Mark any demo/preview entries with `isSample: true`. In production (`NODE_ENV=production`), sample entries are excluded automatically unless `NEXT_PUBLIC_SHOW_SAMPLE_DATA=true`.
- If no approved hospitals are published, `/hospitals` displays a friendly empty state.

---

## 3. Publishing Verified Tree Plantation Records & Parent Guides

- **Plantation updates**: Edit `src/data/tree-updates.ts`. Set `published: true` and `isSample: false` for verified field batches. Verified impact counters on `/tree-journey` count only non-sample records (`isSample: false`).
- **Parents Guide & medical instructions**: Edit `src/data/parents-guide.ts`. Only entries with `reviewStatus: "approved"` appear publicly. Any medical draft with `reviewStatus: "pending_review"` remains unpublished. Clinical hospital guidance can be enabled in `HOSPITAL_APPROVED_CLINICAL_GUIDANCE`.
- **Safe Diaper Disposal**: Edit `src/data/safe-disposal.ts` to customize Home municipal collection rules and Hospital ward protocols, and set `reviewStatus: "reviewed"` once signed off.
- **Nappee Product Specs**: Edit `src/data/nappee-product.ts` and set `verifiedInfoAvailable: true` once verified product photography, sizes and trial details are provided.

---

## 4. Connecting Live Forms & Green Baby Passport Backend

Copy `.env.example` to `.env.local` and configure the environment variables:

```env
NEXT_PUBLIC_SITE_URL=https://your-domain.example
NEXT_PUBLIC_SHOW_SAMPLE_DATA=false

# Server-side Green Baby Passport lookup API
PASSPORT_API_URL=https://api.your-domain.example/passports/lookup
PASSPORT_API_TOKEN=your-server-bearer-token

# Live form submission webhooks
FEEDBACK_WEBHOOK_URL=https://api.your-domain.example/nappee-feedback
HOSPITAL_ENQUIRY_WEBHOOK_URL=https://api.your-domain.example/hospital-enquiries

# Optional footer links (rendered only when populated)
NEXT_PUBLIC_CONTACT_URL=mailto:care@example.com
NEXT_PUBLIC_PRIVACY_URL=/privacy
```

### Security & Privacy Behaviour

- `/passport` and `/passport/[code]` set `robots: { index: false, follow: false }` and are disallowed in `src/app/robots.ts`.
- `/api/passport` runs server-side validation, keeps credentials on the server, sets `Cache-Control: no-store, private`, and strips any unexpected baby/family PII before returning data.
- When `PASSPORT_API_URL`, `FEEDBACK_WEBHOOK_URL` or `HOSPITAL_ENQUIRY_WEBHOOK_URL` are unset, those live submissions stay disabled and display clear preview notices instead of faking success.
