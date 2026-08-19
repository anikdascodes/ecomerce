"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { LOOKBOOKS } from "@/data/lookbooks";
import { useStore } from "@/context/StoreContext";
import { formatPrice } from "@/lib/utils";
import { Sparkles, Plus, Eye, ShoppingBag, ArrowRight } from "lucide-react";
import { LookbookHotspot } from "@/types";

export default function LookbookPage() {
  const { products, currency, setQuickViewProduct } = useStore();
  const [activeHotspots, setActiveHotspots] = useState<Record<string, string | null>>({});

  const toggleHotspot = (lookbookId: string, hotspotId: string) => {
    setActiveHotspots((prev) => ({
      ...prev,
      [lookbookId]: prev[lookbookId] === hotspotId ? null : hotspotId,
    }));
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white pb-24">
      {/* Editorial Header */}
      <div className="py-16 px-4 sm:px-6 lg:px-8 border-b border-zinc-900 text-center max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.3em] text-amber-400 mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Interactive Runway Gallery</span>
        </div>
        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
          The SS26 Runway Lookbook
        </h1>
        <p className="text-xs sm:text-sm text-zinc-400 max-w-xl mx-auto mt-3 leading-relaxed">
          Click on any glowing coordinate pin across our campaign photography to inspect garments and add them directly to your wardrobe.
        </p>
      </div>

      {/* Lookbook Items */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 space-y-24">
        {LOOKBOOKS.map((lookbook, index) => {
          const isReversed = index % 2 !== 0;
          const activeHsId = activeHotspots[lookbook.id];

          return (
            <div
              key={lookbook.id}
              className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center ${
                isReversed ? "lg:flex-row-reverse" : ""
              }`}
            >
              {/* Hotspot Photo Container (7 cols) */}
              <div
                className={`relative aspect-[3/4] sm:aspect-[4/3] rounded-3xl overflow-hidden bg-zinc-900 border border-zinc-800 shadow-2xl group ${
                  isReversed ? "lg:col-span-7 lg:order-2" : "lg:col-span-7"
                }`}
              >
                <Image
                  src={lookbook.coverImage}
                  alt={lookbook.title}
                  fill
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

                <div className="absolute bottom-6 left-6 right-6 pointer-events-none">
                  <span className="text-xs uppercase tracking-widest text-amber-400 font-bold">
                    {lookbook.season}
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-white mt-1">
                    {lookbook.title}
                  </h3>
                </div>

                {/* Hotspots */}
                {lookbook.hotspots.map((hs) => {
                  const product = products.find((p) => p.id === hs.productId);
                  if (!product) return null;
                  const isSelected = activeHsId === hs.id;

                  return (
                    <div
                      key={hs.id}
                      className="absolute z-20"
                      style={{
                        top: `${hs.yPercent}%`,
                        left: `${hs.xPercent}%`,
                        transform: "translate(-50%, -50%)",
                      }}
                    >
                      <button
                        onClick={() => toggleHotspot(lookbook.id, hs.id)}
                        className={`relative w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                          isSelected
                            ? "bg-amber-400 text-zinc-950 scale-125 shadow-lg shadow-amber-400/50"
                            : "bg-white/90 text-zinc-950 hover:bg-amber-400 hover:scale-110 shadow-md backdrop-blur-md"
                        }`}
                        aria-label={hs.label}
                      >
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-60 pointer-events-none" />
                        <Plus className={`w-4 h-4 transition-transform ${isSelected ? "rotate-45" : ""}`} />
                      </button>

                      {/* Tooltip */}
                      {isSelected && (
                        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-60 bg-zinc-900/95 border border-zinc-700 text-white p-3 rounded-2xl shadow-2xl backdrop-blur-xl z-30 animate-in fade-in zoom-in-95">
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

              {/* Garment Details & Outfits (5 cols) */}
              <div
                className={`space-y-6 ${
                  isReversed ? "lg:col-span-5 lg:order-1" : "lg:col-span-5"
                }`}
              >
                <div>
                  <span className="text-xs font-semibold uppercase tracking-widest text-amber-400">
                    Runway Look 0{index + 1}
                  </span>
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold mt-1">
                    {lookbook.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-zinc-400 mt-2 leading-relaxed">
                    {lookbook.tagline}
                  </p>
                </div>

                <div className="space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-300">
                    Featured Garments in Look:
                  </h4>
                  {lookbook.hotspots.map((hs) => {
                    const product = products.find((p) => p.id === hs.productId);
                    if (!product) return null;

                    return (
                      <div
                        key={hs.id}
                        className="flex items-center justify-between p-3.5 rounded-2xl bg-zinc-900/60 border border-zinc-800 hover:border-zinc-700 transition-colors"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="relative w-12 h-14 rounded-lg overflow-hidden bg-zinc-800 shrink-0">
                            <Image
                              src={product.colors[0].images[0]}
                              alt={product.name}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <div className="min-w-0">
                            <p className="text-xs font-bold text-white truncate">
                              {product.name}
                            </p>
                            <p className="text-xs text-amber-400 font-semibold">
                              {formatPrice(product.price, currency)}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            onClick={() => setQuickViewProduct(product)}
                            className="bg-white hover:bg-zinc-200 text-zinc-950 text-xs font-bold px-3 py-1.5 rounded-lg transition-colors"
                          >
                            Acquire
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
