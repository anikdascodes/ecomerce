"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { CATEGORIES } from "@/data/categories";
import { ArrowUpRight } from "lucide-react";

export default function CategoryGrid() {
  return (
    <section className="py-20 bg-zinc-50 dark:bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-zinc-500">
              Curated Wardrobe Anchors
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white mt-1">
              Explore by Category
            </h2>
          </div>
          <Link
            href="/shop"
            className="text-xs uppercase tracking-widest font-semibold text-zinc-900 dark:text-zinc-100 hover:text-amber-600 dark:hover:text-amber-400 mt-4 md:mt-0 flex items-center gap-1 transition-colors group"
          >
            <span>View All Categories</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </div>

        {/* Category Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CATEGORIES.slice(0, 6).map((category, index) => {
            const isLarge = index === 0 || index === 3;
            return (
              <Link
                key={category.id}
                href={`/shop?category=${category.id}`}
                className={`group relative rounded-3xl overflow-hidden bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm hover:shadow-2xl transition-all duration-500 aspect-[4/5] sm:aspect-[3/4] ${
                  isLarge ? "lg:row-span-1" : ""
                }`}
              >
                {/* Background Image */}
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                />

                {/* Subtle dark gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent group-hover:from-black/90 transition-all" />

                {/* Top Item Count Badge */}
                <div className="absolute top-4 right-4">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-300 bg-black/40 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/10">
                    {category.itemCount} Garments
                  </span>
                </div>

                {/* Bottom Content */}
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <p className="text-[11px] uppercase tracking-widest text-amber-300 font-semibold mb-1">
                    {category.tagline}
                  </p>
                  <div className="flex items-center justify-between">
                    <h3 className="font-serif text-xl sm:text-2xl font-bold">
                      {category.name}
                    </h3>
                    <div className="w-9 h-9 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center group-hover:bg-white group-hover:text-zinc-950 transition-all group-hover:rotate-45">
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
