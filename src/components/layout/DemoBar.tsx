"use client";

import React, { useState } from "react";
import { useStore } from "@/context/StoreContext";
import { CURRENCIES } from "@/lib/utils";
import { CurrencyCode } from "@/types";
import {
  ShieldCheck,
  User,
  RotateCcw,
  Sparkles,
  ExternalLink,
  ChevronDown,
  Info,
} from "lucide-react";
import Link from "next/link";

export default function DemoBar() {
  const { currency, setCurrency, demoRole, setDemoRole, resetDemoData } = useStore();
  const [showInfo, setShowInfo] = useState(false);

  return (
    <div className="bg-gradient-to-r from-zinc-900 via-zinc-800 to-zinc-900 text-white text-xs border-b border-zinc-700/60 sticky top-0 z-40 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-1.5 flex flex-wrap items-center justify-between gap-2">
        {/* Left: Demo badge */}
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1.5 bg-amber-500/20 text-amber-300 border border-amber-500/30 px-2 py-0.5 rounded-full font-semibold text-[10px] tracking-wider uppercase">
            <Sparkles className="w-3 h-3 text-amber-400" />
            Client Live Demo
          </span>
          <button
            onClick={() => setShowInfo(!showInfo)}
            className="text-zinc-400 hover:text-white flex items-center gap-1 text-[11px] transition-colors"
          >
            <Info className="w-3 h-3" />
            <span className="hidden sm:inline">Features Included</span>
          </button>
        </div>

        {/* Center/Right: Actions */}
        <div className="flex items-center gap-2 sm:gap-4 ml-auto">
          {/* Currency Switcher */}
          <div className="relative flex items-center">
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
              className="bg-zinc-800 hover:bg-zinc-700 text-zinc-100 text-[11px] font-medium py-1 px-2.5 rounded-lg border border-zinc-600 focus:outline-none focus:ring-1 focus:ring-amber-400 cursor-pointer appearance-none pr-6"
            >
              {Object.keys(CURRENCIES).map((c) => (
                <option key={c} value={c}>
                  {CURRENCIES[c as CurrencyCode].label}
                </option>
              ))}
            </select>
            <ChevronDown className="w-3 h-3 text-zinc-400 absolute right-2 pointer-events-none" />
          </div>

          {/* Quick Role Switcher */}
          <div className="flex items-center bg-zinc-950 p-0.5 rounded-lg border border-zinc-700">
            <Link
              href="/"
              onClick={() => setDemoRole("customer")}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-medium transition-all ${
                demoRole === "customer"
                  ? "bg-zinc-800 text-white shadow-sm"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              <User className="w-3 h-3" />
              <span>Storefront</span>
            </Link>
            <Link
              href="/admin"
              onClick={() => setDemoRole("admin")}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-medium transition-all ${
                demoRole === "admin"
                  ? "bg-amber-500 text-zinc-950 font-bold shadow-sm"
                  : "text-zinc-400 hover:text-amber-300"
              }`}
            >
              <ShieldCheck className="w-3 h-3" />
              <span>Admin Panel</span>
            </Link>
          </div>

          {/* Reset Demo Data Button */}
          <button
            onClick={resetDemoData}
            title="Reset demo data (cart, stock, orders) to initial defaults"
            className="flex items-center gap-1 bg-zinc-800 hover:bg-zinc-700 active:bg-zinc-900 text-zinc-300 hover:text-white px-2.5 py-1 rounded-lg border border-zinc-600 transition-colors text-[11px]"
          >
            <RotateCcw className="w-3 h-3" />
            <span className="hidden md:inline">Reset Demo</span>
          </button>
        </div>
      </div>

      {/* Expandable Feature Info for Client Pitch */}
      {showInfo && (
        <div className="bg-zinc-950 border-t border-zinc-800 px-4 py-3 text-xs text-zinc-300">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div>
              <p className="font-semibold text-white mb-1">
                👗 Ready-to-Deploy Fashion E-Commerce Architecture:
              </p>
              <p className="text-zinc-400 text-[11px]">
                Features: Color swatches, Size inventory matrix, Shoppable Lookbooks with hotspot pins, Complete the Look upsells, Stripe sandbox checkout, and Real-time Admin inventory management.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-[11px] text-emerald-400 bg-emerald-950/60 border border-emerald-800/60 px-2 py-0.5 rounded">
                ⚡ 100% Free Hosting Ready on Vercel
              </span>
              <button
                onClick={() => setShowInfo(false)}
                className="text-zinc-400 hover:text-white underline text-[11px]"
              >
                Dismiss
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
