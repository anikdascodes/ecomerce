export type ProductCategory = "Men" | "Women" | "Children";

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  description: string;
  images: string[];
  sizes: string[];
  category: ProductCategory;
  subcategory: string;
  fabric: string;
  fit: string;
  leadTime: string;
  availability: "In Stock" | "Low Stock" | "Made to Order";
  unitsLeft?: number;
  badge?: string;
  highlights: string[];
  care: string[];
}

export const products: Product[] = [
  {
    id: "cv-men-kurta-royal",
    name: "Royal Silk Blend Kurta - Deep Blue",
    price: 2499,
    originalPrice: 3299,
    description:
      "A ceremony-ready kurta with a clean straight silhouette, tonal embroidery at the placket, and enough richness for evening occasions.",
    images: [
      "https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?auto=format&fit=crop&q=80&w=900",
      "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&q=80&w=900",
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    category: "Men",
    subcategory: "Kurta",
    fabric: "Silk blend",
    fit: "Regular tailored fit",
    leadTime: "Dispatch in 2-3 working days",
    availability: "Low Stock",
    unitsLeft: 4,
    badge: "Festive Best",
    highlights: [
      "Embroidered placket detail",
      "Light sheen for evening wear",
      "Works with churidar or tapered trousers",
    ],
    care: ["Dry clean only", "Steam lightly before wear"],
  },
  {
    id: "cv-men-panjabi-classic",
    name: "Classic Cotton Panjabi - Ivory",
    price: 1899,
    description:
      "A breathable handloom-inspired panjabi for day events, pujas, and relaxed festive hosting with clean finishing and wooden buttons.",
    images: [
      "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&q=80&w=900",
      "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&q=80&w=900",
    ],
    sizes: ["M", "L", "XL"],
    category: "Men",
    subcategory: "Panjabi",
    fabric: "Handloom cotton",
    fit: "Comfort regular fit",
    leadTime: "Dispatch in 2 working days",
    availability: "In Stock",
    badge: "Handloom",
    highlights: [
      "Soft woven texture",
      "Easy for day-long wear",
      "Polished enough for family gatherings",
    ],
    care: ["Gentle hand wash", "Dry in shade"],
  },
  {
    id: "cv-men-shirt-premium",
    name: "Premium Linen Blend Shirt - Sage Green",
    price: 1499,
    originalPrice: 1999,
    description:
      "A clean smart-casual shirt with breathable drape and a muted color that pairs easily with denim, chinos, or festive layering pieces.",
    images: [
      "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&q=80&w=900",
      "https://images.unsplash.com/photo-1602810316693-3667c854239a?auto=format&fit=crop&q=80&w=900",
    ],
    sizes: ["S", "M", "L", "XL"],
    category: "Men",
    subcategory: "Shirt",
    fabric: "Linen blend",
    fit: "Slim fit",
    leadTime: "Dispatch in 1-2 working days",
    availability: "In Stock",
    badge: "Sale",
    highlights: [
      "Breathable lightweight blend",
      "Button-down collar",
      "Easy to dress up for dinners",
    ],
    care: ["Machine wash cold", "Warm iron if needed"],
  },
  {
    id: "cv-men-jacket-nehru",
    name: "Textured Nehru Jacket - Sand",
    price: 2799,
    description:
      "A versatile layering piece that instantly sharpens a basic kurta set for engagements, receptions, and festive hosting.",
    images: [
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=900",
      "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&q=80&w=900",
    ],
    sizes: ["M", "L", "XL", "XXL"],
    category: "Men",
    subcategory: "Jacket",
    fabric: "Textured jacquard blend",
    fit: "Structured fit",
    leadTime: "Dispatch in 3-4 working days",
    availability: "Made to Order",
    badge: "Best Seller",
    highlights: [
      "Elevates plain kurtas instantly",
      "Clean mandarin collar",
      "Useful for wedding functions and gifting",
    ],
    care: ["Dry clean only", "Store on hanger to retain shape"],
  },
  {
    id: "cv-women-saree-kanjivaram",
    name: "Pure Kanjivaram Silk Saree - Temple Border",
    price: 8999,
    originalPrice: 12499,
    description:
      "A premium silk saree with a contrast temple border and statement zari work, positioned for wedding gifting and elevated festive wear.",
    images: [
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=900",
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&q=80&w=900",
    ],
    sizes: ["Free Size"],
    category: "Women",
    subcategory: "Saree",
    fabric: "Pure silk",
    fit: "Classic drape",
    leadTime: "Dispatch in 3-5 working days",
    availability: "Made to Order",
    badge: "Exquisite",
    highlights: [
      "Includes blouse piece",
      "Traditional zari detailing",
      "Designed for wedding and festive moments",
    ],
    care: ["Dry clean only", "Store folded in muslin cloth"],
  },
  {
    id: "cv-women-kurti-chikankari",
    name: "Lucknowi Chikankari Kurti - Pastel Pink",
    price: 1299,
    description:
      "A light, handwork-inspired kurti with easy elegance, built for daytime events, office festivities, and repeat wear.",
    images: [
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=900",
      "https://images.unsplash.com/photo-1614676471928-2ed0ad1061a4?auto=format&fit=crop&q=80&w=900",
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    category: "Women",
    subcategory: "Kurti",
    fabric: "Soft georgette",
    fit: "Relaxed straight fit",
    leadTime: "Dispatch in 1-2 working days",
    availability: "In Stock",
    badge: "Trending",
    highlights: [
      "Lightweight for long wear",
      "Delicate embroidery feel",
      "Easy to pair with trousers or palazzos",
    ],
    care: ["Gentle hand wash", "Do not wring embroidery areas"],
  },
  {
    id: "cv-women-floral-saree",
    name: "Modern Chiffon Floral Saree",
    price: 2499,
    description:
      "A soft chiffon saree with floral movement and an easy drape for destination events, summer functions, and lighter celebratory dressing.",
    images: [
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=900",
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&q=80&w=900",
    ],
    sizes: ["Free Size"],
    category: "Women",
    subcategory: "Saree",
    fabric: "Printed chiffon",
    fit: "Fluid drape",
    leadTime: "Dispatch in 2-3 working days",
    availability: "Low Stock",
    unitsLeft: 3,
    badge: "Popular",
    highlights: [
      "Lightweight and travel friendly",
      "Bright floral statement",
      "Easy to style with minimal jewelry",
    ],
    care: ["Dry clean preferred", "Low-heat steam only"],
  },
  {
    id: "cv-women-anarkali-wine",
    name: "Embroidered Anarkali Set - Wine",
    price: 3699,
    originalPrice: 4499,
    description:
      "A flowing Anarkali set that delivers festive impact with less styling effort, ideal for guests attending weddings and evening celebrations.",
    images: [
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=900",
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&q=80&w=900",
    ],
    sizes: ["S", "M", "L", "XL"],
    category: "Women",
    subcategory: "Anarkali",
    fabric: "Viscose silk blend",
    fit: "Flared fit",
    leadTime: "Dispatch in 3 working days",
    availability: "Low Stock",
    unitsLeft: 5,
    badge: "Best Seller",
    highlights: [
      "Complete coordinated set",
      "Rich wine tone for evening wear",
      "Low-effort festive styling",
    ],
    care: ["Dry clean or delicate wash", "Iron on reverse side"],
  },
  {
    id: "cv-child-kurta-set",
    name: "Boys Ethnic Kurta Pajama Set",
    price: 999,
    originalPrice: 1499,
    description:
      "A soft cotton-blend kurta set made for festive events, school celebrations, and family gatherings without compromising comfort.",
    images: [
      "https://images.unsplash.com/photo-1594938328870-9623159c8c99?auto=format&fit=crop&q=80&w=900",
      "https://images.unsplash.com/photo-1485546246426-74dc88dec4d9?auto=format&fit=crop&q=80&w=900",
    ],
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y"],
    category: "Children",
    subcategory: "Ethnic Set",
    fabric: "Soft cotton blend",
    fit: "Easy movement fit",
    leadTime: "Dispatch in 1-2 working days",
    availability: "In Stock",
    badge: "New Arrival",
    highlights: [
      "Gentle on skin",
      "Elasticated comfort waistband",
      "Festive-ready without feeling stiff",
    ],
    care: ["Machine wash gentle", "Dry flat for best shape"],
  },
  {
    id: "cv-child-lehenga",
    name: "Girls Festive Lehenga Choli Set",
    price: 1599,
    description:
      "A lightweight lehenga set with shimmer detailing that photographs beautifully while staying practical for long family functions.",
    images: [
      "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&q=80&w=900",
      "https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?auto=format&fit=crop&q=80&w=900",
    ],
    sizes: ["3-4Y", "5-6Y", "7-8Y", "9-10Y"],
    category: "Children",
    subcategory: "Lehenga Set",
    fabric: "Lightweight blended weave",
    fit: "Flexible festive fit",
    leadTime: "Dispatch in 2-3 working days",
    availability: "Low Stock",
    unitsLeft: 2,
    badge: "Festive",
    highlights: [
      "Easy elasticated waist",
      "Comfort-focused lining",
      "Bright event-ready finish",
    ],
    care: ["Spot clean embellishment areas", "Dry in shade"],
  },
  {
    id: "cv-child-waistcoat-set",
    name: "Festive Waistcoat Kurta Set - Mustard",
    price: 1399,
    originalPrice: 1799,
    description:
      "A coordinated kurta and waistcoat set that gives parents a complete dressed-up look with less planning and easy event wear.",
    images: [
      "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?auto=format&fit=crop&q=80&w=900",
      "https://images.unsplash.com/photo-1516257984-b1b4d707412e?auto=format&fit=crop&q=80&w=900",
    ],
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y"],
    category: "Children",
    subcategory: "Waistcoat Set",
    fabric: "Cotton slub blend",
    fit: "Relaxed festive fit",
    leadTime: "Dispatch in 2 working days",
    availability: "In Stock",
    badge: "Popular",
    highlights: [
      "Comes as a complete outfit",
      "Easy closure for quick dressing",
      "Strong value option for gifting",
    ],
    care: ["Gentle wash cycle", "Warm iron for the kurta only"],
  },
];

export const featuredProductIds = [
  "cv-men-jacket-nehru",
  "cv-women-saree-kanjivaram",
  "cv-women-anarkali-wine",
  "cv-child-waistcoat-set",
];
