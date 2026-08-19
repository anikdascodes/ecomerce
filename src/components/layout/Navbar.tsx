"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useStore } from "@/context/StoreContext";
import { formatPrice } from "@/lib/utils";
import {
  Search,
  ShoppingBag,
  Heart,
  Menu,
  X,
  ChevronDown,
  Sparkles,
  ShieldCheck,
} from "lucide-react";
import SearchModal from "./SearchModal";
import MobileNav from "./MobileNav";

export default function Navbar() {
  const pathname = usePathname();
  const { cartCount, cartSubtotal, wishlistCount, setIsCartOpen, setIsWishlistOpen, currency, demoRole } = useStore();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Detect scroll for sticky background blur
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "SS26 Runway", href: "/shop?sort=newest", highlight: true },
    { name: "Women", href: "/shop?gender=women" },
    { name: "Men", href: "/shop?gender=men" },
    { name: "Unisex / Atelier", href: "/shop?gender=unisex" },
    { name: "Shoppable Lookbook", href: "/lookbook" },
    { name: "All Garments", href: "/shop" },
  ];

  return (
    <>
      <header
        className={`sticky top-0 z-30 transition-all duration-300 ${
          isScrolled
            ? "bg-white/95 dark:bg-zinc-950/95 backdrop-blur-md shadow-md border-b border-zinc-200/80 dark:border-zinc-800/80"
            : "bg-white dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Mobile Hamburger */}
            <div className="flex items-center lg:hidden">
              <button
                onClick={() => setIsMobileNavOpen(true)}
                className="p-2 text-zinc-700 dark:text-zinc-300 hover:text-black dark:hover:text-white"
                aria-label="Open menu"
              >
                <Menu className="w-6 h-6" />
              </button>
              <button
                onClick={() => setIsSearchOpen(true)}
                className="p-2 text-zinc-700 dark:text-zinc-300 hover:text-black dark:hover:text-white ml-1"
                aria-label="Search"
              >
                <Search className="w-5 h-5" />
              </button>
            </div>

            {/* Desktop Navigation Links (Left) */}
            <nav className="hidden lg:flex items-center space-x-7">
              {navLinks.slice(0, 4).map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`text-xs uppercase tracking-widest font-semibold transition-colors relative py-1 ${
                      link.highlight
                        ? "text-amber-600 dark:text-amber-400"
                        : isActive
                        ? "text-black dark:text-white"
                        : "text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white"
                    }`}
                  >
                    {link.name}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-black dark:bg-white" />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Central Brand Logo */}
            <div className="flex-1 lg:flex-initial flex justify-center text-center">
              <Link href="/" className="group inline-flex flex-col items-center">
                <span className="font-serif text-2xl sm:text-3xl tracking-[0.25em] font-bold text-zinc-950 dark:text-white uppercase transition-transform group-hover:scale-[1.02]">
                  AURA
                </span>
                <span className="text-[9px] tracking-[0.4em] text-zinc-500 uppercase -mt-1 font-sans">
                  ATELIER MILANO
                </span>
              </Link>
            </div>

            {/* Desktop Navigation Links (Right) & Actions */}
            <div className="flex items-center space-x-4 sm:space-x-6">
              <nav className="hidden lg:flex items-center space-x-6 mr-2">
                <Link
                  href="/lookbook"
                  className="text-xs uppercase tracking-widest font-semibold text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white transition-colors flex items-center gap-1"
                >
                  <Sparkles className="w-3 h-3 text-amber-500" />
                  Lookbook
                </Link>
                <Link
                  href="/shop"
                  className="text-xs uppercase tracking-widest font-semibold text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white transition-colors"
                >
                  Catalog
                </Link>
              </nav>

              {/* Search Button */}
              <button
                onClick={() => setIsSearchOpen(true)}
                className="hidden sm:flex items-center gap-2 text-xs text-zinc-500 bg-zinc-100 dark:bg-zinc-900 hover:bg-zinc-200 dark:hover:bg-zinc-800 px-3 py-1.5 rounded-full border border-zinc-200 dark:border-zinc-800 transition-colors"
                aria-label="Search garments"
              >
                <Search className="w-3.5 h-3.5" />
                <span className="hidden md:inline">Search apparel...</span>
                <kbd className="hidden md:inline text-[10px] bg-zinc-200 dark:bg-zinc-800 px-1.5 py-0.5 rounded font-mono text-zinc-500">
                  ⌘K
                </kbd>
              </button>

              {/* Wishlist Button */}
              <button
                onClick={() => setIsWishlistOpen(true)}
                className="relative p-2 text-zinc-700 dark:text-zinc-300 hover:text-black dark:hover:text-white transition-colors"
                aria-label="View Wishlist"
              >
                <Heart className="w-5 h-5" />
                {wishlistCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 text-[10px] font-bold rounded-full flex items-center justify-center animate-in zoom-in">
                    {wishlistCount}
                  </span>
                )}
              </button>

              {/* Shopping Bag Button */}
              <button
                onClick={() => setIsCartOpen(true)}
                className="relative flex items-center gap-2 bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 px-3 sm:px-4 py-2 rounded-full hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-all shadow-xs group"
                aria-label="View shopping bag"
              >
                <ShoppingBag className="w-4 h-4" />
                <span className="text-xs font-bold font-sans">
                  {cartCount}
                </span>
                {cartSubtotal > 0 && (
                  <span className="hidden sm:inline text-xs font-medium pl-1 border-l border-zinc-700 dark:border-zinc-300">
                    {formatPrice(cartSubtotal, currency)}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Search Modal */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
      />

      {/* Mobile Drawer */}
      <MobileNav
        isOpen={isMobileNavOpen}
        onClose={() => setIsMobileNavOpen(false)}
      />
    </>
  );
}
