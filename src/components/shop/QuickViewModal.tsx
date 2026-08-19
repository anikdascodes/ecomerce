"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useStore } from "@/context/StoreContext";
import { formatPrice } from "@/lib/utils";
import { Size } from "@/types";
import {
  X,
  Star,
  ShoppingBag,
  Heart,
  ArrowRight,
  ShieldCheck,
  Check,
  Sparkles,
} from "lucide-react";

export default function QuickViewModal() {
  const {
    quickViewProduct,
    setQuickViewProduct,
    currency,
    addToCart,
    toggleWishlist,
    isInWishlist,
  } = useStore();

  const [selectedColorIndex, setSelectedColorIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState<Size | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  // Reset local state when a new product is selected
  useEffect(() => {
    if (quickViewProduct) {
      setSelectedColorIndex(0);
      setActiveImageIndex(0);
      const firstInStockSize = quickViewProduct.sizes.find((s) => s.stock > 0);
      setSelectedSize(firstInStockSize ? firstInStockSize.size : quickViewProduct.sizes[0]?.size);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [quickViewProduct]);

  if (!quickViewProduct) return null;

  const currentColor = quickViewProduct.colors[selectedColorIndex] || quickViewProduct.colors[0];
  const activeImage = currentColor.images[activeImageIndex] || currentColor.images[0];
  const wishlisted = isInWishlist(quickViewProduct.id);

  const selectedSizeStock = quickViewProduct.sizes.find((s) => s.size === selectedSize)?.stock ?? 0;
  const isOutOfStock = selectedSizeStock <= 0;

  const handleAddToCart = () => {
    if (!selectedSize) return;
    addToCart(
      quickViewProduct,
      currentColor.name,
      currentColor.hex,
      selectedSize,
      1,
      activeImage
    );
    setQuickViewProduct(null);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      <div
        className="relative bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl max-w-4xl w-full shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={() => setQuickViewProduct(null)}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white/80 dark:bg-zinc-800/80 text-zinc-600 dark:text-zinc-300 hover:text-black dark:hover:text-white backdrop-blur-md transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Left: Gallery */}
          <div className="bg-zinc-100 dark:bg-zinc-800/50 p-6 flex flex-col justify-between">
            <div className="relative aspect-[3/4] w-full rounded-2xl overflow-hidden bg-zinc-200 dark:bg-zinc-800">
              <Image
                src={activeImage}
                alt={quickViewProduct.name}
                fill
                className="object-cover"
              />
            </div>

            {/* Thumbnail Strip */}
            {currentColor.images.length > 1 && (
              <div className="flex items-center gap-2 mt-4 overflow-x-auto pb-1">
                {currentColor.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative w-14 h-16 rounded-lg overflow-hidden border-2 transition-all shrink-0 ${
                      activeImageIndex === idx
                        ? "border-zinc-950 dark:border-white scale-105"
                        : "border-transparent opacity-70 hover:opacity-100"
                    }`}
                  >
                    <Image src={img} alt="Thumbnail" fill className="object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Details & Purchase */}
          <div className="p-6 sm:p-8 flex flex-col justify-between">
            <div>
              {/* Category & Rating */}
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs uppercase tracking-widest font-bold text-zinc-500">
                  {quickViewProduct.gender} • {quickViewProduct.category}
                </span>
                {quickViewProduct.reviewCount > 0 && (
                  <div className="flex items-center gap-1 text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span>{quickViewProduct.rating.toFixed(1)}</span>
                    <span className="text-zinc-400">({quickViewProduct.reviewCount})</span>
                  </div>
                )}
              </div>

              {/* Title & Tagline */}
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-zinc-900 dark:text-white">
                {quickViewProduct.name}
              </h2>
              <p className="text-xs text-zinc-500 mt-1">
                {quickViewProduct.tagline}
              </p>

              {/* Price */}
              <div className="flex items-baseline gap-3 my-4">
                <span className="text-2xl font-bold text-zinc-950 dark:text-white">
                  {formatPrice(quickViewProduct.price, currency)}
                </span>
                {quickViewProduct.compareAtPrice && (
                  <span className="text-sm line-through text-zinc-400">
                    {formatPrice(quickViewProduct.compareAtPrice, currency)}
                  </span>
                )}
                {quickViewProduct.isNew && (
                  <span className="text-[10px] bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 font-bold uppercase tracking-wider px-2 py-0.5 rounded-full">
                    SS26 Runway
                  </span>
                )}
              </div>

              {/* Color Selector */}
              <div className="mb-5">
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="font-semibold text-zinc-900 dark:text-white">
                    Color: <span className="font-normal text-zinc-500">{currentColor.name}</span>
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  {quickViewProduct.colors.map((c, idx) => (
                    <button
                      key={c.name}
                      onClick={() => {
                        setSelectedColorIndex(idx);
                        setActiveImageIndex(0);
                      }}
                      className={`w-7 h-7 rounded-full border flex items-center justify-center transition-all ${
                        selectedColorIndex === idx
                          ? "ring-2 ring-zinc-950 dark:ring-white ring-offset-2 scale-110 border-transparent"
                          : "border-black/20 hover:scale-105"
                      }`}
                      style={{ backgroundColor: c.hex }}
                      title={c.name}
                    >
                      {selectedColorIndex === idx && (
                        <Check className={`w-3.5 h-3.5 ${c.hex === "#FFFFFF" || c.hex === "#F5F5DC" || c.hex === "#F7E7CE" ? "text-black" : "text-white"}`} />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Size Selector */}
              <div className="mb-6">
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="font-semibold text-zinc-900 dark:text-white">
                    Select Size
                  </span>
                  {selectedSizeStock > 0 && selectedSizeStock <= 5 && (
                    <span className="text-[11px] font-semibold text-rose-500">
                      Only {selectedSizeStock} left in stock
                    </span>
                  )}
                </div>
                <div className="grid grid-cols-4 sm:grid-cols-5 gap-2">
                  {quickViewProduct.sizes.map((s) => {
                    const isSelected = selectedSize === s.size;
                    const disabled = s.stock <= 0;
                    return (
                      <button
                        key={s.size}
                        disabled={disabled}
                        onClick={() => setSelectedSize(s.size)}
                        className={`py-2 rounded-xl text-xs font-semibold border transition-all ${
                          isSelected
                            ? "bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 border-zinc-950 dark:border-white shadow-sm"
                            : disabled
                            ? "bg-zinc-100 dark:bg-zinc-800/40 text-zinc-400 border-zinc-200 dark:border-zinc-800 line-through cursor-not-allowed opacity-50"
                            : "bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-200 border-zinc-200 dark:border-zinc-700 hover:border-zinc-400"
                        }`}
                      >
                        {s.size}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-3 pt-4 border-t border-zinc-200 dark:border-zinc-800">
              <div className="flex items-center gap-3">
                <button
                  disabled={isOutOfStock || !selectedSize}
                  onClick={handleAddToCart}
                  className="flex-1 bg-zinc-950 hover:bg-zinc-800 dark:bg-white dark:hover:bg-zinc-200 text-white dark:text-zinc-950 font-bold py-3.5 px-4 rounded-xl text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-md disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>
                    {isOutOfStock
                      ? "Sold Out"
                      : `Add to Bag • ${formatPrice(quickViewProduct.price, currency)}`}
                  </span>
                </button>

                <button
                  onClick={() => toggleWishlist(quickViewProduct.id)}
                  className={`p-3.5 rounded-xl border transition-all ${
                    wishlisted
                      ? "bg-red-500 text-white border-red-500"
                      : "border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-300 hover:text-red-500"
                  }`}
                  aria-label="Wishlist"
                >
                  <Heart className={`w-4 h-4 ${wishlisted ? "fill-white" : ""}`} />
                </button>
              </div>

              {/* View Full Product Page Link */}
              <Link
                href={`/product/${quickViewProduct.slug}`}
                onClick={() => setQuickViewProduct(null)}
                className="w-full text-center text-xs text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white font-semibold py-1 flex items-center justify-center gap-1 group"
              >
                <span>View Complete Editorial Details & Size Guide</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
