"use client";

import React, { useState, useEffect } from "react";
import { Sparkles, ChevronRight, Truck, Tag } from "lucide-react";
import Link from "next/link";

const ANNOUNCEMENTS = [
  {
    icon: Sparkles,
    text: "THE SS26 EDITORIAL CAPSULE IS NOW LIVE — EXPLORE THE RUNWAY",
    linkText: "Discover Now",
    href: "/shop?sort=newest",
  },
  {
    icon: Truck,
    text: "COMPLIMENTARY WORLDWIDE EXPRESS SHIPPING ON ORDERS OVER $150",
    linkText: "Details",
    href: "/shop",
  },
  {
    icon: Tag,
    text: "CLIENT DEMO: USE PROMO CODE 'VOGUE20' FOR 20% OFF AT CHECKOUT",
    linkText: "Copy Code",
    href: "/shop",
  },
];

export default function AnnouncementBar() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const current = ANNOUNCEMENTS[currentIndex];
  const Icon = current.icon;

  return (
    <aside aria-label="Announcement" className="bg-zinc-950 text-zinc-300 text-xs tracking-widest uppercase border-b border-zinc-800/80 py-2 px-4 select-none">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="hidden md:flex items-center gap-2 text-[11px] text-zinc-400">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span>MILAN • PARIS • TOKYO • NEW YORK</span>
        </div>

        <div className="flex-1 flex items-center justify-center gap-2 text-center transition-all duration-500 min-h-[20px]">
          <Icon className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
          <span className="font-medium text-[11px] sm:text-xs text-white">
            {current.text}
          </span>
          <Link
            href={current.href}
            className="inline-flex items-center gap-0.5 underline text-zinc-300 hover:text-white ml-1.5 font-semibold text-[11px]"
          >
            {current.linkText}
            <ChevronRight className="w-3 h-3" />
          </Link>
        </div>

        <div className="hidden md:flex items-center gap-4 text-[11px] text-zinc-400">
          <span>DUTIES & TAXES INCLUDED</span>
        </div>
      </div>
    </aside>
  );
}
