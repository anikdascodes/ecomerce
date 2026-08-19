"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Product } from "@/types";
import { useStore } from "@/context/StoreContext";
import { formatPrice } from "@/lib/utils";
import { Heart, Eye, ShoppingBag, Star, Sparkles } from "lucide-react";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const {
    currency,
    toggleWishlist,
    isInWishlist,
    setQuickViewProduct,
    addToCart,
  } = useStore();

  const [selectedColorIndex, setSelectedColorIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const currentColor = product.colors[selectedColorIndex] || product.colors[0];
  const primaryImage = currentColor.images[0] || product.colors[0].images[0];
  const hoverImage =
    currentColor.images[1] ||
    product.colors[0].images[1] ||
    primaryImage;

  const wishlisted = isInWishlist(product.id);

  // Calculate total stock across all sizes
  const totalStock = product.sizes.reduce((acc, s) => acc + s.stock, 0);
  const isOutOfStock = totalStock <= 0;
  const isLowStock = totalStock > 0 && totalStock <= 5;

  const discountPercent = product.compareAtPrice
    ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
    : 0;

  return (
    <div
      className="group flex flex-col relative bg-white dark:bg-zinc-900/30 rounded-2xl overflow-hidden border border-zinc-200/80 dark:border-zinc-800/80 transition-all duration-300 hover:shadow-xl hover:border-zinc-300 dark:hover:border-zinc-700"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Product Image Container */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-zinc-100 dark:bg-zinc-800/50">
        <Link href={`/product/${product.slug}`} className="block w-full h-full">
          {/* Primary Image */}
          <Image
            src={primaryImage}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className={`object-cover object-center transition-all duration-700 ${
              isHovered && hoverImage !== primaryImage
                ? "opacity-0 scale-105"
                : "opacity-100 scale-100"
            }`}
          />
          {/* Hover On-Model Image */}
          {hoverImage !== primaryImage && (
            <Image
              src={hoverImage}
              alt={`${product.name} alternate view`}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className={`object-cover object-center transition-all duration-700 absolute inset-0 ${
                isHovered ? "opacity-100 scale-105" : "opacity-0 scale-100"
              }`}
            />
          )}
        </Link>

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10 pointer-events-none">
          {product.isNew && (
            <span className="bg-zinc-950 text-white text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-full shadow-sm">
              New Drop
            </span>
          )}
          {discountPercent > 0 && (
            <span className="bg-amber-600 text-white text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 rounded-full shadow-sm">
              -{discountPercent}%
            </span>
          )}
          {isLowStock && (
            <span className="bg-rose-600 text-white text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 rounded-full shadow-sm">
              Only {totalStock} Left
            </span>
          )}
          {isOutOfStock && (
            <span className="bg-zinc-800 text-zinc-300 text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 rounded-full shadow-sm">
              Sold Out
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            toggleWishlist(product.id);
          }}
          className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-all duration-300 z-10 ${
            wishlisted
              ? "bg-red-500 text-white shadow-md scale-110"
              : "bg-white/80 dark:bg-black/60 text-zinc-700 dark:text-zinc-300 hover:bg-white dark:hover:bg-black hover:text-red-500"
          }`}
          aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart
            className={`w-4 h-4 transition-transform ${
              wishlisted ? "fill-white" : ""
            }`}
          />
        </button>

        {/* Quick Actions Hover Overlay */}
        <div
          className={`absolute bottom-3 inset-x-3 flex items-center gap-2 transition-all duration-300 z-10 ${
            isHovered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2 pointer-events-none"
          }`}
        >
          <button
            onClick={() => setQuickViewProduct(product)}
            className="flex-1 bg-white/95 dark:bg-zinc-900/95 hover:bg-white dark:hover:bg-zinc-800 text-zinc-900 dark:text-white text-xs font-semibold py-2.5 px-3 rounded-xl shadow-lg backdrop-blur-md flex items-center justify-center gap-1.5 transition-all"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Quick View</span>
          </button>
        </div>
      </div>

      {/* Product Content Details */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          {/* Color Swatch Selector */}
          {product.colors.length > 1 && (
            <div className="flex items-center gap-1.5 mb-2.5">
              {product.colors.map((color, idx) => (
                <button
                  key={color.name}
                  onClick={() => setSelectedColorIndex(idx)}
                  className={`w-4 h-4 rounded-full border transition-all ${
                    selectedColorIndex === idx
                      ? "ring-2 ring-zinc-900 dark:ring-white ring-offset-1 scale-110 border-transparent"
                      : "border-black/20 hover:scale-105"
                  }`}
                  style={{ backgroundColor: color.hex }}
                  title={color.name}
                  aria-label={`Select ${color.name}`}
                />
              ))}
              <span className="text-[10px] text-zinc-400 ml-1 font-medium">
                {product.colors.length} shades
              </span>
            </div>
          )}

          {/* Category & Rating */}
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className="text-[10px] uppercase tracking-widest font-semibold text-zinc-500 capitalize">
              {product.category}
            </span>
            {product.reviewCount > 0 && (
              <div className="flex items-center gap-1 text-[11px] font-medium text-zinc-600 dark:text-zinc-400">
                <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                <span>{product.rating.toFixed(1)}</span>
                <span className="text-zinc-400">({product.reviewCount})</span>
              </div>
            )}
          </div>

          {/* Title */}
          <Link
            href={`/product/${product.slug}`}
            className="block font-serif font-bold text-sm sm:text-base text-zinc-900 dark:text-zinc-100 hover:text-amber-600 dark:hover:text-amber-400 transition-colors line-clamp-1"
          >
            {product.name}
          </Link>
          <p className="text-xs text-zinc-500 line-clamp-1 mt-0.5">
            {product.tagline}
          </p>
        </div>

        {/* Price & Sizes */}
        <div className="mt-3 pt-3 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-sm sm:text-base font-bold text-zinc-950 dark:text-white">
              {formatPrice(product.price, currency)}
            </span>
            {product.compareAtPrice && (
              <span className="text-xs text-zinc-400 line-through">
                {formatPrice(product.compareAtPrice, currency)}
              </span>
            )}
          </div>

          {/* Available Sizes preview */}
          <div className="hidden sm:flex items-center gap-1">
            {product.sizes.slice(0, 4).map((s) => (
              <span
                key={s.size}
                className={`text-[10px] px-1 py-0.5 rounded font-mono ${
                  s.stock > 0
                    ? "text-zinc-600 dark:text-zinc-400"
                    : "text-zinc-300 dark:text-zinc-600 line-through"
                }`}
              >
                {s.size}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
