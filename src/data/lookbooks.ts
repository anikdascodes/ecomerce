import { Lookbook } from "@/types";

export const LOOKBOOKS: Lookbook[] = [
  {
    id: "lookbook-ss26-1",
    title: "The Minimalist Tailoring Capsule",
    season: "Spring / Summer 2026",
    tagline: "Architectural proportions, flowing wool pleats, and double-faced outerwear.",
    coverImage: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=1600",
    hotspots: [
      {
        id: "hs-1",
        productId: "prod-1",
        xPercent: 48,
        yPercent: 32,
        label: "The Oversized Camel Wool Coat ($495)",
      },
      {
        id: "hs-2",
        productId: "prod-6",
        xPercent: 52,
        yPercent: 68,
        label: "Pleated Wide-Leg Wool Trousers ($220)",
      },
    ],
  },
  {
    id: "lookbook-ss26-2",
    title: "Sensual Evening Silk & Cashmere",
    season: "Evening Edition",
    tagline: "Luminous Mulberry silk bias cuts draped beneath cocooning cashmere coats.",
    coverImage: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=1600",
    hotspots: [
      {
        id: "hs-3",
        productId: "prod-8",
        xPercent: 50,
        yPercent: 45,
        label: "Bias-Cut Silk Satin Slip Dress ($290)",
      },
      {
        id: "hs-4",
        productId: "prod-13",
        xPercent: 38,
        yPercent: 58,
        label: "The Form Leather Crossbody ($280)",
      },
    ],
  },
  {
    id: "lookbook-ss26-3",
    title: "Contemporary Sartorial Studio",
    season: "Atelier Permanent",
    tagline: "Sharp shoulder architecture, heavy poplin shirts, and handcrafted Tuscan leather.",
    coverImage: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=1600",
    hotspots: [
      {
        id: "hs-5",
        productId: "prod-5",
        xPercent: 50,
        yPercent: 35,
        label: "Architectural Wool Tailored Blazer ($360)",
      },
      {
        id: "hs-6",
        productId: "prod-15",
        xPercent: 52,
        yPercent: 18,
        label: "Sculpted Acetate Sunglasses ($190)",
      },
    ],
  },
];
