# ClothVerse Launch-Ready Merchant Template

This project is a WhatsApp-first fashion storefront built for boutique merchants who want a premium branded storefront without a full cart checkout stack.

## What is included

- Brand-first landing page
- Distinct Men, Women, and Children collection pages
- Product detail pages with WhatsApp ordering flow
- Search, stock states, catalog filters, and size guides
- Support and legal pages:
  - FAQ
  - Shipping & Returns
  - Contact
  - Privacy Policy
  - Terms
- Technical launch files:
  - `manifest.webmanifest`
  - `robots.txt`
  - `sitemap.xml`

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Merchant launch checklist

Before using this for a real business, update these items:

1. Brand and contact data in `src/data/site.ts`
2. Collection content in `src/data/store.ts`
3. Product catalog, pricing, stock, and care info in `src/data/products.ts`
4. Policy wording in:
   - `src/data/site.ts`
   - `src/app/faq/page.tsx`
   - `src/app/shipping-returns/page.tsx`
   - `src/app/privacy-policy/page.tsx`
   - `src/app/terms/page.tsx`
5. Real domain via `NEXT_PUBLIC_SITE_URL`

## Environment

Create an `.env.local` file for production-like metadata:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

If this value is missing, the template falls back to a placeholder domain for metadata and sitemap generation.

## Core customization points

- `src/data/site.ts`
  - brand name
  - WhatsApp number
  - address
  - email and support email
  - navigation
  - policy content
  - size guides
- `src/data/store.ts`
  - home collection cards
  - category storytelling content
- `src/data/products.ts`
  - prices
  - images
  - stock state
  - care instructions
  - badges
  - highlights

## Verification

Run these before handoff or launch:

```bash
npm run lint
npm run build
```

## Recommended next integrations

If you want to move beyond template launch readiness into live store operations, the next integrations should be:

1. Analytics and pixel hooks
2. Payment-link or COD confirmation workflow
3. Lead logging for WhatsApp clicks
4. CMS or admin-driven catalog editing
