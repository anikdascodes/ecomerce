export type Gender = "women" | "men" | "unisex";

export type Category = 
  | "outerwear"
  | "knitwear"
  | "tops"
  | "bottoms"
  | "dresses"
  | "footwear"
  | "accessories";

export type Size = "XS" | "S" | "M" | "L" | "XL" | "XXL" | "One Size";

export interface ColorVariant {
  name: string; // e.g. "Onyx Black", "Camel Beige", "Sage Olive"
  hex: string;  // e.g. "#18181B", "#C2A383", "#708238"
  images: string[]; // [primary, model_hover, detail_1, detail_2]
}

export interface SizeStock {
  size: Size;
  stock: number;
}

export interface Review {
  id: string;
  author: string;
  rating: number; // 1-5
  date: string;
  title: string;
  comment: string;
  verified: boolean;
  fitRating: "Runs Small" | "True to Size" | "Runs Large";
  sizePurchased: Size;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  gender: Gender;
  category: Category;
  colors: ColorVariant[];
  sizes: SizeStock[];
  featured: boolean;
  isNew: boolean;
  isBestseller: boolean;
  material: string;
  careInstructions: string[];
  sustainability: string;
  fitInfo: string;
  completeTheLookProductIds: string[];
  reviews: Review[];
  rating: number;
  reviewCount: number;
  tags: string[];
}

export interface CartItem {
  id: string; // unique item id (productId + color + size)
  productId: string;
  name: string;
  slug: string;
  price: number;
  colorName: string;
  colorHex: string;
  size: Size;
  image: string;
  quantity: number;
  maxStock: number;
}

export interface WishlistItem {
  productId: string;
  addedAt: string;
}

export type CurrencyCode = "USD" | "EUR" | "GBP" | "CAD" | "AUD";

export interface CurrencyConfig {
  code: CurrencyCode;
  symbol: string;
  rate: number; // relative to USD (1.0)
  label: string;
}

export interface LookbookHotspot {
  id: string;
  productId: string;
  xPercent: number; // 0 - 100% position on image
  yPercent: number; // 0 - 100% position on image
  label: string;
}

export interface Lookbook {
  id: string;
  title: string;
  season: string;
  tagline: string;
  coverImage: string;
  hotspots: LookbookHotspot[];
}

export interface OrderCustomer {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

export type OrderStatus = "processing" | "tailoring" | "shipped" | "delivered" | "cancelled";

export interface Order {
  id: string;
  orderNumber: string;
  createdAt: string;
  customer: OrderCustomer;
  items: CartItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  tax: number;
  total: number;
  currency: CurrencyCode;
  paymentMethod: "stripe_card" | "klarna" | "apple_pay" | "cod";
  paymentStatus: "paid" | "pending";
  shippingMethod: "standard" | "express";
  status: OrderStatus;
  trackingNumber?: string;
  estimatedDelivery?: string;
}

export interface FilterState {
  gender: Gender[];
  categories: Category[];
  sizes: Size[];
  colors: string[];
  minPrice: number;
  maxPrice: number;
  inStockOnly: boolean;
  sortBy: "featured" | "newest" | "price-asc" | "price-desc" | "rating";
  searchQuery: string;
}
