"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useStore } from "@/context/StoreContext";
import { CURRENCIES } from "@/lib/utils";
import { CurrencyCode } from "@/types";
import {
  TrendingUp,
  Package,
  Layers,
  ShieldCheck,
  RotateCcw,
  ExternalLink,
  ChevronDown,
  Sparkles,
  Menu,
  X,
  Store,
  CheckCircle2,
} from "lucide-react";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { currency, setCurrency, resetDemoData, orders, products } = useStore();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const pendingOrdersCount = orders.filter(
    (o) => o.status === "processing" || o.status === "tailoring"
  ).length;

  const navItems = [
    { name: "Executive Analytics", href: "/admin", icon: TrendingUp },
    { name: "Inventory & Size Matrix", href: "/admin/products", icon: Package, badge: `${products.length} Items` },
    {
      name: "Order Fulfillment",
      href: "/admin/orders",
      icon: Layers,
      badge: pendingOrdersCount > 0 ? `${pendingOrdersCount} Pending` : undefined,
    },
  ];

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col lg:flex-row antialiased">
      {/* Mobile Top Header */}
      <div className="lg:hidden bg-zinc-900 border-b border-zinc-800 p-4 flex items-center justify-between sticky top-0 z-30 shadow-md">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-2 bg-zinc-800 rounded-xl text-zinc-300 hover:text-white"
            aria-label="Toggle navigation"
          >
            {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          <div>
            <span className="font-serif font-bold text-base tracking-wider text-white">
              AURA HQ
            </span>
            <span className="block text-[8px] font-mono uppercase tracking-widest text-amber-400">
              Merchant Suite
            </span>
          </div>
        </div>

        <Link
          href="/"
          className="flex items-center gap-1.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-semibold px-3 py-1.5 rounded-xl border border-zinc-700 transition-colors"
        >
          <Store className="w-3.5 h-3.5" />
          <span>Store</span>
        </Link>
      </div>

      {/* Admin Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 inset-y-0 left-0 z-40 w-64 bg-zinc-900 border-r border-zinc-800 flex flex-col justify-between p-6 transition-transform duration-300 shadow-2xl lg:shadow-none ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="space-y-6">
          {/* Brand Header */}
          <div className="pb-4 border-b border-zinc-800">
            <div className="flex items-center gap-2 mb-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-400 font-bold">
                STORE LIVE • ZERO SERVER DELAY
              </span>
            </div>
            <h2 className="font-serif text-xl font-bold text-white tracking-wider uppercase">
              AURA ATELIER
            </h2>
            <span className="text-[9px] text-zinc-400 uppercase tracking-widest block font-medium">
              Merchant Executive Portal
            </span>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsSidebarOpen(false)}
                  className={`flex items-center justify-between px-3.5 py-3 rounded-xl text-xs font-semibold transition-all ${
                    isActive
                      ? "bg-amber-500 text-zinc-950 font-bold shadow-md scale-[1.02]"
                      : "text-zinc-400 hover:bg-zinc-800 hover:text-white"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.name}</span>
                  </div>
                  {item.badge && (
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded-full font-mono font-bold ${
                        isActive
                          ? "bg-zinc-950 text-amber-400"
                          : "bg-zinc-800 text-zinc-300 border border-zinc-700"
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Controls */}
        <div className="space-y-3.5 pt-6 border-t border-zinc-800">
          {/* Currency Switcher */}
          <div className="space-y-1">
            <span className="text-[10px] text-zinc-400 uppercase tracking-wider font-bold block">
              Display Currency
            </span>
            <div className="relative">
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                className="w-full bg-zinc-800 text-white text-xs font-medium py-2 px-3 rounded-xl border border-zinc-700 focus:outline-none cursor-pointer appearance-none pr-8"
              >
                {Object.keys(CURRENCIES).map((c) => (
                  <option key={c} value={c}>
                    {CURRENCIES[c as CurrencyCode].label}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-zinc-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          {/* Reset Demo Data Button */}
          <button
            onClick={resetDemoData}
            title="Reset store stock, demo orders and cart to initial clean state"
            className="w-full flex items-center justify-center gap-2 bg-zinc-800 hover:bg-zinc-700 active:bg-zinc-900 text-zinc-200 text-xs font-semibold py-2.5 px-3 rounded-xl border border-zinc-700 transition-colors shadow-xs"
          >
            <RotateCcw className="w-3.5 h-3.5 text-amber-400" />
            <span>Reset Demo Store Data</span>
          </button>

          {/* Direct Link to Storefront */}
          <Link
            href="/"
            className="w-full flex items-center justify-center gap-2 bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 border border-amber-500/30 text-xs font-bold py-2.5 px-3 rounded-xl transition-all"
          >
            <Store className="w-3.5 h-3.5" />
            <span>Open Public Storefront</span>
          </Link>
        </div>
      </aside>

      {/* Main Admin Content Body */}
      <main className="flex-1 min-w-0 bg-zinc-950 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}
