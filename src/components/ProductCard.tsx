"use client";

import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { Product } from "@/data/products";
import { buildProductMessage, createWhatsAppLink } from "@/lib/whatsapp";
import StoreImage from "@/components/StoreImage";

interface ProductCardProps {
  product: Product;
  index: number;
}

const badgeColors: Record<string, string> = {
  "Best Seller": "bg-amber-500 text-white",
  Sale: "bg-red-500 text-white",
  Trending: "bg-rose-500 text-white",
  Popular: "bg-sky-600 text-white",
  "New Arrival": "bg-emerald-600 text-white",
  Festive: "bg-fuchsia-600 text-white",
  "Festive Best": "bg-orange-500 text-white",
  Handloom: "bg-stone-700 text-white",
  Exquisite: "bg-[#7c5530] text-white",
};

const availabilityStyles: Record<Product["availability"], string> = {
  "In Stock": "bg-emerald-50 text-emerald-700 border-emerald-200",
  "Low Stock": "bg-amber-50 text-amber-700 border-amber-200",
  "Made to Order": "bg-sky-50 text-sky-700 border-sky-200",
};

export default function ProductCard({ product, index }: ProductCardProps) {
  const fallbackSrc =
    product.category === "Men"
      ? "/placeholders/men-fashion.svg"
      : product.category === "Women"
        ? "/placeholders/women-fashion.svg"
        : "/placeholders/children-fashion.svg";
  const inquiryLink = createWhatsAppLink(
    buildProductMessage(product, {
      intent: "inquiry",
      productPath: `/product/${product.id}`,
    }),
  );

  return (
    <article
      className="group flex h-full flex-col gap-4"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <Link
        href={`/product/${product.id}`}
        className="relative block aspect-[3/4] overflow-hidden rounded-[1.8rem] border border-border/50 bg-surface soft-shadow"
      >
        {product.badge && (
          <span
            className={`absolute left-4 top-4 z-10 rounded-full px-3 py-1.5 text-[11px] font-semibold tracking-wide shadow-md ${badgeColors[product.badge] || "bg-foreground text-background"}`}
          >
            {product.badge}
          </span>
        )}

        <StoreImage
          src={product.images[0]}
          alt={product.name}
          fallbackSrc={fallbackSrc}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-70" />
        <div className="overlay-card absolute inset-x-4 bottom-4 translate-y-4 rounded-[1.2rem] px-4 py-3 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <span className="inline-flex items-center gap-2 text-sm font-semibold text-foreground">
            View product details
            <ArrowRight className="h-4 w-4" />
          </span>
        </div>
      </Link>

      <div className="flex flex-1 flex-col gap-3 px-1">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
              {product.category} / {product.subcategory}
            </p>
            <h3 className="mt-2 text-lg font-semibold text-foreground">
              {product.name}
            </h3>
          </div>
          <div className="text-right">
            <p className="text-base font-semibold text-foreground">
              Rs. {product.price.toLocaleString("en-IN")}
            </p>
            {product.originalPrice && (
              <p className="text-sm text-muted-foreground line-through">
                Rs. {product.originalPrice.toLocaleString("en-IN")}
              </p>
            )}
          </div>
        </div>

        <p className="text-sm leading-6 text-muted-foreground">
          {product.description}
        </p>

        <div className="flex flex-wrap gap-2">
          <span
            className={`rounded-full border px-3 py-1 text-xs ${availabilityStyles[product.availability]}`}
          >
            {product.availability}
            {product.unitsLeft ? ` · ${product.unitsLeft} left` : ""}
          </span>
          <span className="panel-strong rounded-full px-3 py-1 text-xs text-muted-foreground">
            {product.fabric}
          </span>
          <span className="panel-strong rounded-full px-3 py-1 text-xs text-muted-foreground">
            {product.fit}
          </span>
        </div>

        <div className="mt-auto flex items-center justify-between gap-3 pt-2">
          <Link
            href={`/product/${product.id}`}
            className="text-sm font-semibold text-foreground"
          >
            See details
          </Link>
          <a
            href={inquiryLink}
            target="_blank"
            rel="noopener noreferrer"
            className="panel-strong inline-flex items-center gap-2 rounded-full border border-border px-3 py-2 text-xs font-semibold text-foreground transition-colors hover:border-[#25D366] hover:text-[#25D366]"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            Ask on WhatsApp
          </a>
        </div>
      </div>
    </article>
  );
}
