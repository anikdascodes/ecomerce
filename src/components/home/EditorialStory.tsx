"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Feather, ShieldCheck, Sparkles, Leaf } from "lucide-react";

export default function EditorialStory() {
  return (
    <section className="py-24 bg-zinc-900 text-white overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Visual Side */}
          <div className="relative">
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border border-zinc-800">
              <Image
                src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=1200"
                alt="Atelier Craftsmanship"
                fill
                className="object-cover"
              />
            </div>

            {/* Overlapping Floating Quote Card */}
            <div className="absolute -bottom-6 -right-6 sm:bottom-8 sm:-right-8 bg-zinc-950/90 backdrop-blur-xl border border-zinc-700/80 p-5 sm:p-6 rounded-2xl max-w-xs shadow-2xl">
              <Sparkles className="w-5 h-5 text-amber-400 mb-2" />
              <p className="font-serif italic text-xs sm:text-sm text-zinc-200 leading-relaxed">
                &ldquo;True luxury is quiet. It speaks through the weight of Italian double-faced wool and uncompromised construction.&rdquo;
              </p>
              <span className="block text-[10px] tracking-widest uppercase font-bold text-amber-400 mt-3">
                — MILAN DESIGN ATELIER
              </span>
            </div>
          </div>

          {/* Narrative Content */}
          <div className="space-y-6 lg:pl-6">
            <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest text-amber-300">
              <Feather className="w-3.5 h-3.5" />
              <span>The Atelier Philosophy</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight">
              Crafted in Italy & Japan. Designed for Decades.
            </h2>

            <p className="text-sm text-zinc-300 leading-relaxed">
              We reject the unsustainable pace of micro-trends. Every garment in our collection is developed through months of architectural pattern drafting, utilizing certified natural raw materials from heritage mills in Biella, Florence, and Okayama.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="p-4 rounded-2xl bg-zinc-800/60 border border-zinc-700/60">
                <Leaf className="w-5 h-5 text-emerald-400 mb-2" />
                <h4 className="text-xs uppercase font-bold tracking-wider text-white mb-1">
                  100% Traceable Fibers
                </h4>
                <p className="text-xs text-zinc-400 leading-snug">
                  RWS virgin wools, GOTS organic cottons, and OEKO-TEX Mulberry silks.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-800/60 border border-zinc-700/60">
                <ShieldCheck className="w-5 h-5 text-amber-400 mb-2" />
                <h4 className="text-xs uppercase font-bold tracking-wider text-white mb-1">
                  Lifetime Repair Promise
                </h4>
                <p className="text-xs text-zinc-400 leading-snug">
                  Complimentary stitch repairs and hardware replacements on all tailoring.
                </p>
              </div>
            </div>

            <div className="pt-4">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 bg-white hover:bg-zinc-200 text-zinc-950 font-bold text-xs uppercase tracking-widest px-8 py-3.5 rounded-full transition-all"
              >
                <span>Read Our Sustainability Manifesto</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
