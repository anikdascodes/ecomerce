# 🤖 AI AGENT HANDOFF & ARCHITECTURAL ROADMAP

> **Project:** AURA ATELIER — Luxury Fashion E-Commerce Demo Platform  
> **Target Audience:** High-End Fashion Brands, Boutiques, Apparel Designers, and E-Commerce Clients  
> **Hosting Cost Strategy:** 100% Free Hosting (Vercel + Supabase + Stripe Sandbox)  
> **Current Version:** Phase 1 & Phase 2 Complete (Multi-Zone Subdomain Architecture)

---

## 🎯 1. What We Set Out to Build

The goal is to create a **high-converting, editorial luxury fashion e-commerce demonstration platform** to pitch to apparel clients. 

Fashion brands do not buy generic e-commerce templates — they buy **lifestyle storytelling, high-fashion typography, seamless mobile discovery, and effortless merchant inventory control**.

### Key Architectural Mandates:
1. **Zero Cold Starts / 0s Sleep Delay:** Must load instantly for live client video calls (unlike free backend containers that sleep).
2. **Physical Separation of Storefront & Admin:**
   - **Customer Storefront (`/` or `store.domain.com`):** 100% pure luxury boutique, ZERO admin links, promo bars, or back-office leaks.
   - **Merchant Admin Portal (`/admin` or `admin.domain.com`):** Dedicated dark-mode executive back-office with live revenue KPI cards, size stock matrix (`XS`–`XXL`), and fulfillment tracking.
3. **Fashion-Specific UX:**
   - Dual image hover swap (on-model alternate view).
   - Live color swatches on product cards and detail pages.
   - Size Matrix with inventory stock indicators (*"Only X Left"*, *"Sold Out"*).
   - Interactive Centimeters (CM) / Inches (IN) Size Guide modal.
   - "Complete the Look" 15% outfit upsell bundle builder.
   - Interactive Shoppable Lookbook with clickable runway hotspot coordinates (`+`).
   - Slide-over bag with free shipping progress meter and Klarna / Afterpay BNPL preview.
   - Stripe Sandbox test checkout with 1-click demo autofill and celebration confetti.
   - Live order milestone timeline (*Confirmed ➔ Tailoring ➔ In Transit ➔ Delivered*).

---

## ✅ 2. What Is Already Built & Fully Working

### A. Next.js 16 Route Groups & Subdomain Proxy
* **Root Provider (`src/app/layout.tsx`):** Pure provider (`StoreProvider`, `ToastProvider`, Google Fonts `Playfair_Display` + `Geist`) without any UI coupling.
* **Storefront Route Group (`src/app/(store)`):**
  - [`(store)/layout.tsx`](file:///workspaces/ecomerce/src/app/(store)/layout.tsx) — Announcement bar, Luxury Navbar, Cart Drawer, Wishlist Drawer, Quick View Modal, Footer.
  - [`(store)/page.tsx`](file:///workspaces/ecomerce/src/app/(store)/page.tsx) — Hero slider, Category Bento grid, Shoppable Lookbook preview, Bestsellers, Atelier Craftsmanship.
  - [`(store)/shop/page.tsx`](file:///workspaces/ecomerce/src/app/(store)/shop/page.tsx) — Faceted filter catalog (Department, Category, Size, Color, Price slider, 3/4-col grid toggle).
  - [`(store)/product/[slug]/page.tsx`](file:///workspaces/ecomerce/src/app/(store)/product/%5Bslug%5D/page.tsx) — Multi-angle zoom gallery, swatch switcher, size stock matrix, size guide modal, outfit bundles, reviews.
  - [`(store)/lookbook/page.tsx`](file:///workspaces/ecomerce/src/app/(store)/lookbook/page.tsx) — Interactive runway hotspot gallery.
  - [`(store)/cart/page.tsx`](file:///workspaces/ecomerce/src/app/(store)/cart/page.tsx) — Bag with free shipping meter and promo engine (`VOGUE20`, `ATELIER15`).
  - [`(store)/checkout/page.tsx`](file:///workspaces/ecomerce/src/app/(store)/checkout/page.tsx) — Multi-step checkout with 1-click demo autofill and Stripe card test charge.
  - [`(store)/order-success/[id]/page.tsx`](file:///workspaces/ecomerce/src/app/(store)/order-success/%5Bid%5D/page.tsx) — Live order milestone progress tracker and PDF invoice mock.
* **Admin Route Group (`src/app/(admin)`):**
  - [`(admin)/admin/layout.tsx`](file:///workspaces/ecomerce/src/app/(admin)/admin/layout.tsx) — Executive dark sidebar, `STORE LIVE` status, currency switcher, reset store data utility.
  - [`(admin)/admin/page.tsx`](file:///workspaces/ecomerce/src/app/(admin)/admin/page.tsx) — Gross sales revenue charts, client orders, AOV, recent transactions.
  - [`(admin)/admin/products/page.tsx`](file:///workspaces/ecomerce/src/app/(admin)/admin/products/page.tsx) — Real-time Size Stock Matrix (`XS`–`XXL`) and Add Garment modal.
  - [`(admin)/admin/orders/page.tsx`](file:///workspaces/ecomerce/src/app/(admin)/admin/orders/page.tsx) — Order fulfillment stages and courier tracking number assignment.

### B. Shared Context, State & Data
* [`src/context/StoreContext.tsx`](file:///workspaces/ecomerce/src/context/StoreContext.tsx) — Centralized state management for Cart, Wishlist, Currency (`USD`, `EUR`, `GBP`, `CAD`, `AUD`), Products, Orders, and 1-Click Demo Reset with `localStorage` persistence.
* [`src/context/ToastContext.tsx`](file:///workspaces/ecomerce/src/context/ToastContext.tsx) — Luxury notification toast queue.
* [`src/data/products.ts`](file:///workspaces/ecomerce/src/data/products.ts) — 15+ curated high-fashion products with multi-angle photos, color variants, size stocks, and reviews.
* [`src/data/lookbooks.ts`](file:///workspaces/ecomerce/src/data/lookbooks.ts) — Pinned shoppable lookbook datasets.
* [`src/data/categories.ts`](file:///workspaces/ecomerce/src/data/categories.ts) — Category taxonomy and high-res imagery.
* [`src/data/orders.ts`](file:///workspaces/ecomerce/src/data/orders.ts) — Pre-seeded demonstration orders for tracking and fulfillment.

### C. Automated Testing
* [`test_browser.py`](file:///workspaces/ecomerce/test_browser.py) — End-to-end automated Playwright browser test script that verifies the complete customer journey and merchant back-office with 7 captured visual screenshots.

---

## 🗺️ 3. Directory Map

```
/workspaces/ecomerce/
├── src/
│   ├── proxy.ts                       # Next.js 16 Multi-Zone Subdomain Proxy
│   ├── app/
│   │   ├── layout.tsx                 # Root layout (Fonts, StoreProvider, ToastProvider)
│   │   ├── globals.css                # Tailwind v4, custom scrollbars, fashion serif typography
│   │   │
│   │   ├── (store)/                   # CUSTOMER STOREFRONT ROUTE GROUP
│   │   │   ├── layout.tsx             # AnnouncementBar, Navbar, Footer, Drawers
│   │   │   ├── page.tsx               # Homepage
│   │   │   ├── shop/page.tsx          # Catalog
│   │   │   ├── product/[slug]/page.tsx# Product Details & Size Guide
│   │   │   ├── lookbook/page.tsx      # Lookbook Gallery
│   │   │   ├── cart/page.tsx          # Bag
│   │   │   ├── checkout/page.tsx      # Stripe Checkout
│   │   │   └── order-success/[id]/page.tsx # Order Tracking
│   │   │
│   │   └── (admin)/                   # MERCHANT ADMIN ROUTE GROUP
│   │       └── admin/
│   │           ├── layout.tsx         # Executive Sidebar, Live Status, Currency, Reset
│   │           ├── page.tsx           # Sales Analytics Dashboard
│   │           ├── products/page.tsx  # Size Inventory Matrix CRUD
│   │           └── orders/page.tsx    # Order Fulfillment Logistics
│   │
│   ├── components/
│   │   ├── home/                      # HeroBanner, CategoryGrid, ShoppableLookbook, FeaturedProducts, EditorialStory
│   │   ├── shop/                      # ProductCard, QuickViewModal, FilterSidebar
│   │   ├── product/                   # SizeGuideModal, CompleteTheLook
│   │   ├── cart/                      # CartDrawer, WishlistDrawer
│   │   └── layout/                    # AnnouncementBar, Navbar, MobileNav, SearchModal, Footer
│   │
│   ├── context/                       # StoreContext, ToastContext
│   ├── data/                          # products, categories, lookbooks, orders
│   ├── lib/                           # utils (formatPrice, currencies, promo codes, shipping/tax)
│   └── types/                         # TypeScript interfaces (Product, CartItem, Order, Size, Color, etc.)
│
├── test_browser.py                    # Automated Browser Testing Suite
├── README.md                          # User-facing manual & Vercel deployment guide
└── AI_AGENT_ROADMAP.md                # This handoff roadmap
```

---

## 🚀 4. Next Steps to Build in Local Development

When you clone and open this project on your local machine, here are the recommended enhancement phases:

### Phase 3: Live Database & Authentication (Optional Production Upgrade)
1. **Supabase PostgreSQL Setup:**
   - Create a free Supabase project (`500MB free database`).
   - Run Prisma or Drizzle ORM schema migration for `Product`, `Variant`, `Order`, `Customer`, and `Review` tables.
   - Swap the local storage fallback in `StoreContext.tsx` with Supabase Client / Server Actions for multi-user data persistence.
2. **Supabase Storage / Cloudinary for Lookbook Uploads:**
   - Enable direct image file drag-and-drop uploads in the Admin Panel (`/admin/products`).

### Phase 4: Production Payment & Email Webhooks
1. **Stripe Elements Live Integration:**
   - Add `@stripe/stripe-js` and create `/api/checkout_sessions` route handler using live/sandbox API secret keys (`STRIPE_SECRET_KEY`).
   - Support Apple Pay, Google Pay, and Klarna Webhooks for instant payment reconciliation.
2. **Resend Transactional Emails:**
   - Connect free Resend account (`resend.com` - 3,000 emails/month free).
   - Send branded HTML order confirmation receipts with tracking links directly to customer inbox upon checkout.

### Phase 5: Interactive Lookbook Visual Pin Dropper
1. Build an admin tool in `/admin` where the store owner can upload a lookbook photo, click anywhere on the photo to drop a coordinate pin, and search their catalog to attach a garment.

---

## 💻 Quick Commands for Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Build & test production bundle
npm run build
npm run start

# 4. Run automated browser tests (Headless Chromium)
python3 test_browser.py
```
