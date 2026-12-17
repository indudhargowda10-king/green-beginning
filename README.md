# Green Beginning — By Parisara Samrakshana Foundation

**One Birth. One Tree. Two Lives. One Beautiful Beginning.**

A focused, mobile-first Next.js, TypeScript and Tailwind CSS website built around three core pillars:

1. **The Story** (`/`) — Why we celebrate a baby’s birth with a tree.
2. **Green Baby Passport** (`/passport`) — Main feature: private hospital-issued tree lookup (`noindex`), status states, and sample preview until backend is connected.
3. **Participating Hospitals** (`/hospitals`) — Approved hospital directory, parent WhatsApp question link, and a simple **Partner With Us** enquiry form.
4. **Our Growing Trees** (`/tree-journey`) — Verified photographs and care updates showing saplings growing.

---

## Quick Start

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

For verification:

```bash
npm run typecheck
npm test
npm run build
```

---

## Adding Verified Content

- **Parisara Samrakshana Foundation Logo:** Stored at `public/images/parisara-logo.jpg` and rendered via `src/components/ParisaraLogo.tsx`.
- **Participating Hospitals:** Add approved hospitals to `HOSPITAL_LISTINGS` in `src/data/hospitals.ts` with `approved: true`.
- **Growing Tree Updates:** Add verified planting photographs and care notes to `TREE_PLANTATION_UPDATES` in `src/data/tree-updates.ts` with `published: true`. Sample records are omitted so unverified numbers are never presented as live achievements.

---

## Configuring WhatsApp & Hospital Enquiries

Copy `.env.example` to `.env.local`:

```env
NEXT_PUBLIC_WHATSAPP_NUMBER=91XXXXXXXXXX
NEXT_PUBLIC_CONTACT_EMAIL=contact@example.org
HOSPITAL_ENQUIRY_WEBHOOK_URL=https://api.example.org/hospital-enquiries
```

- Setting `NEXT_PUBLIC_WHATSAPP_NUMBER` activates the **Ask a Question on WhatsApp** button on `/hospitals` and in the footer.
- Setting `HOSPITAL_ENQUIRY_WEBHOOK_URL` (or `NEXT_PUBLIC_CONTACT_EMAIL` for `mailto:` composition) activates the **Partner With Us** form.
