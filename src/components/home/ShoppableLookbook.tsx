"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { LOOKBOOKS } from "@/data/lookbooks";
import { useStore } from "@/context/StoreContext";
import { formatPrice } from "@/lib/utils";
import { Sparkles, ArrowRight, Eye, ShoppingBag, Plus } from "lucide-react";
import { LookbookHotspot } from "@/types";

export default function ShoppableLookbook() {
  const { products, currency, setQuickViewProduct } = useStore();
  const [activeLookbookIndex, setActiveLookbookIndex] = useState(0);
  const [activeHotspot, setActiveHotspot] = useState<LookbookHotspot | null>(null);

  const lookbook = LOOKBOOKS[activeLookbookIndex];

  return (
    <section className="py-20 bg-zinc-950 text-white relative overflow-hidden">
      {/* Background Subtle Gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(217,119,6,0.08),transparent_50%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="flex items-center gap-2 text-amber-400 text-xs font-semibold uppercase tracking-widest mb-2">
              <Sparkles className="w-4 h-4" />
              <span>Interactive Editorial Experience</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
              Shoppable Runway Lookbook
            </h2>
            <p className="text-sm text-zinc-400 max-w-xl mt-2 leading-relaxed">
              Explore curated styling directly from the Milan runway. Click the glowing pins on the editorial photography to inspect and acquire each garment.
            </p>
          </div>

          {/* Capsule Tab Switcher */}
          <div className="flex items-center gap-2 bg-zinc-900/80 p-1.5 rounded-2xl border border-zinc-800 shrink-0">
            {LOOKBOOKS.map((lb, idx) => (
              <button
                key={lb.id}
                onClick={() => {
                  setActiveLookbookIndex(idx);
                  setActiveHotspot(null);
                }}
                className={`text-xs px-3.5 py-2 rounded-xl font-medium transition-all ${
                  activeLookbookIndex === idx
                    ? "bg-white text-zinc-950 font-bold shadow-md"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                Look {idx + 1}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Lookbook Main Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Main Hotspot Photo (8 cols) */}
          <div className="lg:col-span-8 relative aspect-[4/5] sm:aspect-[16/10] lg:aspect-[4/3] rounded-3xl overflow-hidden bg-zinc-900 border border-zinc-800 shadow-2xl group">
            <Image
              src={lookbook.coverImage}
              alt={lookbook.title}
              fill
              priority
              className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
            />

            {/* Dark gradient overlay for text readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

            {/* Editorial Caption */}
            <div className="absolute bottom-6 left-6 right-6 pointer-events-none">
              <span className="text-xs uppercase tracking-widest text-amber-400 font-bold">
                {lookbook.season}
              </span>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-white mt-0.5">
                {lookbook.title}
              </h3>
              <p className="text-xs text-zinc-300 max-w-md mt-1 hidden sm:block">
                {lookbook.tagline}
              </p>
            </div>

            {/* Hotspot Pins */}
            {lookbook.hotspots.map((hotspot) => {
              const product = products.find((p) => p.id === hotspot.productId);
              if (!product) return null;
              const isSelected = activeHotspot?.id === hotspot.id;

              return (
                <div
                  key={hotspot.id}
                  className="absolute z-20"
                  style={{
                    top: `${hotspot.yPercent}%`,
                    left: `${hotspot.xPercent}%`,
                    transform: "translate(-50%, -50%)",
                  }}
                >
                  {/* Pin Button */}
                  <button
                    onClick={() => setActiveHotspot(isSelected ? null : hotspot)}
                    className={`relative w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                      isSelected
                        ? "bg-amber-400 text-zinc-950 scale-125 shadow-lg shadow-amber-400/50"
                        : "bg-white/90 text-zinc-900 hover:bg-amber-400 hover:text-zinc-950 hover:scale-110 shadow-md backdrop-blur-md"
                    }`}
                    aria-label={hotspot.label}
                  >
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-60 pointer-events-none" />
                    <Plus className={`w-4 h-4 transition-transform ${isSelected ? "rotate-45" : ""}`} />
                  </button>

                  {/* Floating Tooltip */}
                  {isSelected && (
                    <div className="absolute top-10 left-1/2 -translate-x-1/2 w-64 bg-zinc-900/95 border border-zinc-700 text-white p-3 rounded-2xl shadow-2xl backdrop-blur-xl z-30 animate-in fade-in zoom-in-95">
                      <div className="flex gap-2.5 items-center">
                        <div className="relative w-12 h-14 rounded-lg overflow-hidden bg-zinc-800 shrink-0">
                          <Image
                            src={product.colors[0].images[0]}
                            alt={product.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-semibold truncate text-white">
                            {product.name}
                          </p>
                          <p className="text-xs font-bold text-amber-400 mt-0.5">
                            {formatPrice(product.price, currency)}
                          </p>
                          <div className="flex items-center gap-2 mt-1.5">
                            <button
                              onClick={() => setQuickViewProduct(product)}
                              className="text-[10px] bg-white text-zinc-950 px-2 py-1 rounded-md font-bold hover:bg-zinc-200 transition-colors flex items-center gap-1"
                            >
                              <Eye className="w-3 h-3" /> Quick View
                            </button>
                            <Link
                              href={`/product/${product.slug}`}
                              className="text-[10px] text-zinc-400 hover:text-white underline"
                            >
                              Details
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Shoppable Outfit Breakdown Panel (4 cols) */}
          <div className="lg:col-span-4 bg-zinc-900/60 border border-zinc-800 rounded-3xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs uppercase tracking-widest font-bold text-amber-400">
                  Featured Ensemble
                </span>
                <span className="text-xs text-zinc-400">
                  {lookbook.hotspots.length} items pinned
                </span>
              </div>

              <div className="space-y-4">
                {lookbook.hotspots.map((hs) => {
                  const product = products.find((p) => p.id === hs.productId);
                  if (!product) return null;

                  return (
                    <div
                      key={hs.id}
                      onClick={() => setActiveHotspot(hs)}
                      className={`flex gap-3.5 p-3 rounded-2xl border transition-all cursor-pointer ${
                        activeHotspot?.id === hs.id
                          ? "bg-zinc-800/90 border-amber-400/60 shadow-md"
                          : "bg-zinc-900/40 border-zinc-800/80 hover:bg-zinc-800/50 hover:border-zinc-700"
                      }`}
                    >
                      <div className="relative w-16 h-20 rounded-xl overflow-hidden bg-zinc-800 shrink-0">
                        <Image
                          src={product.colors[0].images[0]}
                          alt={product.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1 flex flex-col justify-between min-w-0">
                        <div>
                          <span className="text-[10px] uppercase tracking-wider font-semibold text-zinc-400">
                            {product.category}
                          </span>
                          <h4 className="text-xs sm:text-sm font-bold text-white line-clamp-1">
                            {product.name}
                          </h4>
                          <p className="text-xs font-bold text-zinc-200 mt-1">
                            {formatPrice(product.price, currency)}
                          </p>
                        </div>
                        <div className="flex items-center gap-2 mt-2">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setQuickViewProduct(product);
                            }}
                            className="text-[11px] bg-white hover:bg-zinc-200 text-zinc-950 font-semibold px-2.5 py-1 rounded-lg transition-colors flex items-center gap-1"
                          >
                            <ShoppingBag className="w-3 h-3" /> Select Size
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Lookbook CTA */}
            <div className="pt-6 mt-6 border-t border-zinc-800">
              <Link
                href="/lookbook"
                className="w-full bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-semibold py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-colors uppercase tracking-wider"
              >
                <span>View Full Runway Lookbook Gallery</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
