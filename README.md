# 👗 AURA ATELIER — Multi-Domain Fashion E-Commerce Platform

A production-grade, multi-zone luxury fashion e-commerce platform architected to separate the **Public Customer Storefront** and the **Private Merchant Admin Portal** into distinct domains or subdomains with **100% free hosting on Vercel**.

---

## 🏛️ Two Dedicated Experiences (Subdomain Architecture)

```
┌──────────────────────────────────────────────────┐   ┌──────────────────────────────────────────────────┐
│             PUBLIC STOREFRONT APP                │   │            PRIVATE MERCHANT PORTAL               │
│   🌐 https://aura-store.vercel.app               │   │   🛡️ https://admin-aura-store.vercel.app         │
│      (or https://store.yourfashionbrand.com)     │   │      (or https://admin.yourfashionbrand.com)     │
│                                                  │   │                                                  │
│   • 100% Pure Luxury Boutique Experience         │   │   • Password & PIN Protected Login Gate          │
│   • Editorial Runway Hero & Hotspot Lookbooks    │   │   • Executive Revenue & Sales KPI Dashboard      │
│   • Live Color Swatches & Size Stock Matrix      │   │   • Real-Time Size Inventory Matrix CRUD         │
│   • CM / Inches Measurement Guide Modal          │   │   • Order Logistics & Courier Tracking Number    │
│   • "Complete the Look" 15% Upsell Bundles       │   │   • Multi-Currency Display Settings              │
│   • Stripe Test Checkout & Order Timeline        │   │   • 1-Click Database Reset Utility               │
│   • ZERO Admin Links / Clean Customer UX         │   │   • Dedicated Back-Office Executive Sidebar      │
└─────────────────────────┬────────────────────────┘   └────────────────────────┬─────────────────────────┘
                          │                                                     │
                          └──────────────────────────┬──────────────────────────┘
                                                     ▼
                                      ┌──────────────────────────────┐
                                      │  NEXT.JS 16 MULTI-ZONE PROXY │
                                      │  • Subdomain Hostname Engine │
                                      │  • Shared State & Database   │
                                      └──────────────────────────────┘
```

---

## 🔐 Merchant Admin Credentials (For Client Demos)

When showcasing the private back-office to prospective clients:
* **Admin URL:** `http://localhost:3000/admin` (or `https://admin.yourdomain.com`)
* **Demo Email:** `director@aura-atelier.com`
* **Demo Passcode:** `atelier2026`
* *Tip:* Click the **"⚡ Autofill Credentials"** button on the login screen for instant 1-click access during live calls.

---

## ☁️ 100% Free Deployment to Vercel with Subdomains

1. **Push to GitHub:**
   ```bash
   git add .
   git commit -m "feat: multi-zone storefront and admin portal"
   git push
   ```
2. **Deploy on Vercel:**
   - Go to [Vercel](https://vercel.com) and import this repository.
   - Click **Deploy** (takes ~45 seconds).
3. **Assign Free Subdomains in Vercel:**
   - In your Vercel Project Dashboard ➔ **Settings** ➔ **Domains**:
     - Add `aura-store.vercel.app` (or `store.yourbrand.com`) ➔ Serves the **Storefront**
     - Add `admin.yourbrand.com` (or `admin-aura-store.vercel.app`) ➔ Serves the **Admin Portal**

---

## 💻 Local Testing Commands

```bash
# Start Next.js Development Server
npm run dev

# Test Public Customer Storefront
http://localhost:3000

# Test Private Merchant Back-Office
http://localhost:3000/admin
```
