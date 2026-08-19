"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Sparkles, ChevronLeft, ChevronRight } from "lucide-react";

const HERO_SLIDES = [
  {
    id: 1,
    title: "THE SS26 EDITORIAL CAPSULE",
    subtitle: "QUIET LUXURY & ARCHITECTURAL MINIMALISM",
    description: "Constructed from double-faced Italian virgin wools, hand-finished trench gabardines, and fluid 22-momme Mulberry silks.",
    primaryCta: { label: "Shop Runway Drop", href: "/shop?sort=newest" },
    secondaryCta: { label: "Explore Lookbook", href: "/lookbook" },
    image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=85&w=2000",
    badge: "MILAN FASHION WEEK EDITION",
  },
  {
    id: 2,
    title: "TIMELESS COAT TAILORING",
    subtitle: "THE CAMEL & OBSIDIAN COLLECTION",
    description: "Oversized silhouettes drape effortlessly over tailored separates with unyielding warmth and soft structure.",
    primaryCta: { label: "Discover Outerwear", href: "/shop?category=outerwear" },
    secondaryCta: { label: "Read Craft Story", href: "/shop" },
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=85&w=2000",
    badge: "INVESTMENT PIECES",
  },
  {
    id: 3,
    title: "FLUID EVENING SILKS",
    subtitle: "SENSUAL DRAPING & RAW SELVEDGE",
    description: "Bias-cut pure mulberry silk slips paired with Okayama ring-spun vintage denim and sculpted nappa loafers.",
    primaryCta: { label: "Shop Eveningwear", href: "/shop?category=dresses" },
    secondaryCta: { label: "View Accessories", href: "/shop?category=accessories" },
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=85&w=2000",
    badge: "LIMITED RUNWAY CAPSULE",
  },
];

export default function HeroBanner() {
  const [current, setCurrent] = useState(0);

  // Auto-advance slides every 7 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  const slide = HERO_SLIDES[current];

  return (
    <section className="relative w-full h-[85vh] min-h-[620px] max-h-[900px] bg-zinc-950 text-white overflow-hidden select-none">
      {/* Background Images with Crossfade */}
      {HERO_SLIDES.map((s, idx) => (
        <div
          key={s.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            idx === current ? "opacity-100 scale-100" : "opacity-0 scale-105 pointer-events-none"
          } transition-transform duration-[7000ms]`}
        >
          <Image
            src={s.image}
            alt={s.title}
            fill
            priority={idx === 0}
            className="object-cover object-center"
          />
          {/* Editorial Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/50 to-black/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />
        </div>
      ))}

      {/* Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
        <div className="max-w-2xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-[0.2em] text-amber-300 mb-5 animate-in fade-in slide-in-from-bottom-3 duration-500">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{slide.badge}</span>
          </div>

          {/* Subtitle */}
          <p className="text-xs sm:text-sm font-sans tracking-[0.3em] uppercase text-zinc-300 font-semibold mb-2">
            {slide.subtitle}
          </p>

          {/* Hero Title */}
          <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.08] mb-6">
            {slide.title}
          </h1>

          {/* Description */}
          <p className="text-sm sm:text-base text-zinc-300 max-w-lg mb-8 leading-relaxed">
            {slide.description}
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href={slide.primaryCta.href}
              className="bg-white hover:bg-zinc-200 text-zinc-950 font-bold text-xs uppercase tracking-widest px-8 py-4 rounded-full flex items-center gap-2.5 transition-all shadow-xl hover:scale-105"
            >
              <span>{slide.primaryCta.label}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href={slide.secondaryCta.href}
              className="bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white font-bold text-xs uppercase tracking-widest px-8 py-4 rounded-full transition-all"
            >
              {slide.secondaryCta.label}
            </Link>
          </div>
        </div>

        {/* Carousel Slide Indicators & Controls */}
        <div className="absolute bottom-10 left-4 sm:left-8 right-4 sm:right-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {HERO_SLIDES.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrent(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  current === idx ? "w-10 bg-amber-400" : "w-3 bg-white/40 hover:bg-white/70"
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrent((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
              className="p-2.5 rounded-full bg-black/40 hover:bg-black/80 backdrop-blur-md border border-white/20 text-white transition-colors"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => setCurrent((prev) => (prev + 1) % HERO_SLIDES.length)}
              className="p-2.5 rounded-full bg-black/40 hover:bg-black/80 backdrop-blur-md border border-white/20 text-white transition-colors"
              aria-label="Next slide"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
