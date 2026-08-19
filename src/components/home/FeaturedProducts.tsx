"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useStore } from "@/context/StoreContext";
import ProductCard from "@/components/shop/ProductCard";
import { Sparkles, ArrowRight } from "lucide-react";
import { Category } from "@/types";

export default function FeaturedProducts() {
  const { products } = useStore();
  const [selectedTab, setSelectedTab] = useState<string>("all");

  const tabs = [
    { id: "all", label: "Runway Highlights" },
    { id: "outerwear", label: "Coats & Tailoring" },
    { id: "knitwear", label: "Luxury Knitwear" },
    { id: "bottoms", label: "Trousers & Denim" },
    { id: "accessories", label: "Leather & Accents" },
  ];

  const filteredProducts = products.filter((p) => {
    if (selectedTab === "all") return p.featured || p.isBestseller;
    return p.category === selectedTab;
  });

  return (
    <section className="py-20 bg-white dark:bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-amber-600 dark:text-amber-400 mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Seasonal Highlights</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-zinc-950 dark:text-white">
            Iconic Runway Pieces
          </h2>
          <p className="text-sm text-zinc-500 mt-3 leading-relaxed">
            Meticulously engineered silhouettes created in limited quantities with sustainable Italian wools and Mulberry silks.
          </p>
        </div>

        {/* Tab Filter */}
        <div className="flex items-center justify-center gap-2 overflow-x-auto pb-4 mb-10 no-scrollbar">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedTab(tab.id)}
              className={`text-xs uppercase tracking-wider font-semibold px-4 py-2 rounded-full transition-all whitespace-nowrap ${
                selectedTab === tab.id
                  ? "bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 shadow-md scale-105"
                  : "bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {filteredProducts.slice(0, 8).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* View All CTA */}
        <div className="mt-14 text-center">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 bg-zinc-950 hover:bg-zinc-800 dark:bg-white dark:hover:bg-zinc-200 text-white dark:text-zinc-950 font-bold text-xs uppercase tracking-widest px-8 py-4 rounded-full transition-all shadow-md group"
          >
            <span>Explore All {products.length} Garments</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}
