import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { CurrencyCode, CurrencyConfig } from "@/types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const CURRENCIES: Record<CurrencyCode, CurrencyConfig> = {
  USD: { code: "USD", symbol: "$", rate: 1.0, label: "USD ($)" },
  EUR: { code: "EUR", symbol: "€", rate: 0.92, label: "EUR (€)" },
  GBP: { code: "GBP", symbol: "£", rate: 0.79, label: "GBP (£)" },
  CAD: { code: "CAD", symbol: "CA$", rate: 1.36, label: "CAD ($)" },
  AUD: { code: "AUD", symbol: "AU$", rate: 1.52, label: "AUD ($)" },
};

export function formatPrice(amountInUSD: number, currency: CurrencyCode = "USD"): string {
  const config = CURRENCIES[currency] || CURRENCIES.USD;
  const converted = amountInUSD * config.rate;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: config.code,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(converted);
}

export const FREE_SHIPPING_THRESHOLD_USD = 150;

export function calculateShipping(subtotalUSD: number, method: "standard" | "express" = "standard"): number {
  if (method === "express") return 25;
  if (subtotalUSD >= FREE_SHIPPING_THRESHOLD_USD) return 0;
  return 12;
}

export function calculateTax(subtotalUSD: number): number {
  return Math.round(subtotalUSD * 0.08 * 100) / 100; // 8% estimated tax
}

export interface PromoCode {
  code: string;
  type: "percentage" | "fixed";
  value: number; // e.g. 20 for 20% or 25 for $25 off
  minOrder: number;
  description: string;
}

export const VALID_PROMO_CODES: Record<string, PromoCode> = {
  VOGUE20: {
    code: "VOGUE20",
    type: "percentage",
    value: 20,
    minOrder: 100,
    description: "20% off on orders over $100",
  },
  ATELIER15: {
    code: "ATELIER15",
    type: "percentage",
    value: 15,
    minOrder: 50,
    description: "15% off your entire fashion order",
  },
  FIRSTDROP: {
    code: "FIRSTDROP",
    type: "fixed",
    value: 30,
    minOrder: 150,
    description: "$30 off first seasonal drop order over $150",
  },
};
