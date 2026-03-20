import type { Product } from "@/data/products";
import { siteConfig } from "@/data/site";

type WhatsAppIntent =
  | "order"
  | "shipping"
  | "returns"
  | "styling"
  | "inquiry"
  | "collection";

interface ProductMessageOptions {
  intent?: WhatsAppIntent;
  size?: string | null;
  quantity?: number;
  note?: string;
  productPath?: string;
}

export function createWhatsAppLink(message: string) {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildCollectionMessage(collectionName: string) {
  return `Hi ${siteConfig.brandName}, I'm exploring the ${collectionName} collection and want help choosing the best products.`;
}

export function buildProductMessage(
  product: Product,
  {
    intent = "inquiry",
    size,
    quantity,
    note,
    productPath,
  }: ProductMessageOptions = {},
) {
  const baseLines = [`Hi ${siteConfig.brandName},`, ""];

  const intentLine =
    intent === "order"
      ? "I want to place an order for this product:"
      : intent === "shipping"
        ? "I want to confirm shipping details for this product:"
        : intent === "returns"
          ? "I want to ask about the return or exchange policy for this product:"
          : intent === "styling"
            ? "I need styling help for this product:"
            : "I have a question about this product:";

  const detailLines = [
    intentLine,
    `Product: ${product.name}`,
    `Category: ${product.category} / ${product.subcategory}`,
    `Price: Rs. ${product.price.toLocaleString("en-IN")}`,
  ];

  if (size) {
    detailLines.push(`Size: ${size}`);
  }

  if (quantity) {
    detailLines.push(`Quantity: ${quantity}`);
  }

  if (productPath) {
    detailLines.push(`Page: ${productPath}`);
  }

  if (note?.trim()) {
    detailLines.push(`Notes: ${note.trim()}`);
  }

  return [...baseLines, ...detailLines].join("\n");
}
