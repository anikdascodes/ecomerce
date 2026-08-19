import { Category, Gender } from "@/types";

export interface CategoryInfo {
  id: Category;
  name: string;
  tagline: string;
  description: string;
  image: string;
  itemCount: number;
}

export const CATEGORIES: CategoryInfo[] = [
  {
    id: "outerwear",
    name: "Outerwear & Coats",
    tagline: "Structured coats, trench coats & architectural blazers",
    description: "Handcrafted wool overcoats, tailored trench coats, and minimalist outerwear designed for silhouette and longevity.",
    image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=1200",
    itemCount: 4,
  },
  {
    id: "knitwear",
    name: "Luxury Knitwear",
    tagline: "Ultra-fine merino, brushed alpaca & organic cashmere",
    description: "Elevated foundational knits spun from ethically sourced virgin wools, cashmere, and alpaca fibers.",
    image: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&q=80&w=1200",
    itemCount: 3,
  },
  {
    id: "tops",
    name: "Tops & Shirts",
    tagline: "Crisp poplin shirts, heavyweight tees & drapey blouses",
    description: "Precision tailoring meets everyday versatility in relaxed silhouettes and breathable natural fibers.",
    image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&q=80&w=1200",
    itemCount: 3,
  },
  {
    id: "bottoms",
    name: "Tailored Trousers & Denim",
    tagline: "Pleated wide-leg wool, linen trousers & selvedge denim",
    description: "Flowing pleats and clean linear silhouettes constructed with traditional Italian craftsmanship.",
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=1200",
    itemCount: 3,
  },
  {
    id: "dresses",
    name: "Dresses & Eveningwear",
    tagline: "Silk slip silhouettes & modern architectural draping",
    description: "Effortless fluid draping, understated neckline contours, and radiant silk satin fabrications.",
    image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&q=80&w=1200",
    itemCount: 2,
  },
  {
    id: "footwear",
    name: "Artisanal Footwear",
    tagline: "Italian nappa loafers & sculpted leather chelsea boots",
    description: "Goodyear welted soles and full-grain Tuscan calfskin designed for enduring comfort.",
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&q=80&w=1200",
    itemCount: 2,
  },
  {
    id: "accessories",
    name: "Leather Goods & Accents",
    tagline: "Crossbody leather bags, alpaca scarves & acetate eyewear",
    description: "Minimalist accents that complete any ensemble with understated luxury.",
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&q=80&w=1200",
    itemCount: 3,
  },
];

export const GENDERS: { id: Gender; label: string; image: string }[] = [
  {
    id: "women",
    label: "Women's Collection",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=1200",
  },
  {
    id: "men",
    label: "Men's Collection",
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=1200",
  },
  {
    id: "unisex",
    label: "Unisex / Atelier",
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=1200",
  },
];
