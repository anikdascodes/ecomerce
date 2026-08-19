"use client";

import React from "react";
import Link from "next/link";
import { X, Sparkles, ShieldCheck, ChevronRight, Heart, ShoppingBag } from "lucide-react";
import { CATEGORIES } from "@/data/categories";
import { useStore } from "@/context/StoreContext";

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileNav({ isOpen, onClose }: MobileNavProps) {
  const { wishlistCount, cartCount, setIsCartOpen, setIsWishlistOpen } = useStore();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden overflow-hidden">
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      <div className="fixed inset-y-0 left-0 max-w-xs w-full bg-white dark:bg-zinc-950 shadow-2xl flex flex-col z-50 border-r border-zinc-200 dark:border-zinc-800 animate-in slide-in-from-left duration-300">
        {/* Top Header */}
        <div className="p-4 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
          <div>
            <span className="font-serif text-xl tracking-[0.2em] font-bold text-zinc-950 dark:text-white uppercase">
              AURA
            </span>
            <span className="block text-[8px] tracking-[0.3em] text-zinc-500 uppercase">
              ATELIER MILANO
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-zinc-400 hover:text-black dark:hover:text-white"
            aria-label="Close navigation"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-2 p-3 bg-zinc-50 dark:bg-zinc-900/60 border-b border-zinc-200 dark:border-zinc-800">
          <button
            onClick={() => {
              onClose();
              setIsWishlistOpen(true);
            }}
            className="flex items-center justify-center gap-2 py-2 px-3 bg-white dark:bg-zinc-800 rounded-lg text-xs font-semibold text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-700"
          >
            <Heart className="w-4 h-4 text-red-500" />
            <span>Wishlist ({wishlistCount})</span>
          </button>
          <button
            onClick={() => {
              onClose();
              setIsCartOpen(true);
            }}
            className="flex items-center justify-center gap-2 py-2 px-3 bg-zinc-950 dark:bg-white rounded-lg text-xs font-semibold text-white dark:text-zinc-950"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Bag ({cartCount})</span>
          </button>
        </div>

        {/* Links */}
        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          <div>
            <p className="text-[10px] uppercase tracking-widest font-bold text-zinc-400 mb-2">
              Collections & Runway
            </p>
            <div className="space-y-1">
              <Link
                href="/shop?sort=newest"
                onClick={onClose}
                className="flex items-center justify-between py-2 px-2 rounded-lg text-sm font-semibold text-amber-600 dark:text-amber-400 hover:bg-zinc-100 dark:hover:bg-zinc-900"
              >
                <span className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4" /> SS26 Runway Drop
                </span>
                <ChevronRight className="w-4 h-4" />
              </Link>
              <Link
                href="/shop?gender=women"
                onClick={onClose}
                className="flex items-center justify-between py-2 px-2 rounded-lg text-sm font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-900"
              >
                <span>Women&apos;s Collection</span>
                <ChevronRight className="w-4 h-4 text-zinc-400" />
              </Link>
              <Link
                href="/shop?gender=men"
                onClick={onClose}
                className="flex items-center justify-between py-2 px-2 rounded-lg text-sm font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-900"
              >
                <span>Men&apos;s Collection</span>
                <ChevronRight className="w-4 h-4 text-zinc-400" />
              </Link>
              <Link
                href="/shop?gender=unisex"
                onClick={onClose}
                className="flex items-center justify-between py-2 px-2 rounded-lg text-sm font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-900"
              >
                <span>Unisex / Atelier</span>
                <ChevronRight className="w-4 h-4 text-zinc-400" />
              </Link>
              <Link
                href="/lookbook"
                onClick={onClose}
                className="flex items-center justify-between py-2 px-2 rounded-lg text-sm font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-900"
              >
                <span>Shoppable Lookbook</span>
                <ChevronRight className="w-4 h-4 text-zinc-400" />
              </Link>
            </div>
          </div>

          <div>
            <p className="text-[10px] uppercase tracking-widest font-bold text-zinc-400 mb-2">
              Shop by Category
            </p>
            <div className="space-y-1">
              {CATEGORIES.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/shop?category=${cat.id}`}
                  onClick={onClose}
                  className="flex items-center justify-between py-2 px-2 rounded-lg text-sm text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900"
                >
                  <span>{cat.name}</span>
                  <span className="text-xs text-zinc-400 font-mono">({cat.itemCount})</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
