"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, MessageCircle, Search, X } from "lucide-react";
import SearchModal from "./SearchModal";
import { createWhatsAppLink } from "@/lib/whatsapp";
import { primaryNavigation, siteConfig } from "@/data/site";

export default function Navbar() {
  const pathname = usePathname();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const salesLink = createWhatsAppLink(siteConfig.primaryWhatsAppMessage);

  return (
    <>
      <nav className="sticky top-0 z-50 border-b border-border/70 bg-background/90 backdrop-blur-xl">
        <div className="container mx-auto px-4">
          <div className="flex h-18 items-center justify-between gap-4">
            <Link href="/" className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-white text-sm font-semibold tracking-[0.3em] text-foreground">
                {siteConfig.brandMark}
              </span>
              <div className="flex flex-col">
                <span className="font-display text-2xl leading-none tracking-[0.08em]">
                  {siteConfig.brandName}
                </span>
                <span className="hidden text-xs uppercase tracking-[0.24em] text-muted-foreground md:block">
                  {siteConfig.navTagline}
                </span>
              </div>
            </Link>

            <div className="hidden items-center gap-7 lg:flex">
              {primaryNavigation.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === item.href
                    : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`text-sm transition-colors ${
                      isActive
                        ? "text-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsSearchOpen(true)}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-white text-foreground transition-colors hover:border-foreground"
                aria-label="Search products"
              >
                <Search className="h-4 w-4" />
              </button>
              <a
                href={salesLink}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden items-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-semibold text-white shadow-[0_18px_45px_rgba(37,211,102,0.18)] transition-transform hover:-translate-y-0.5 md:inline-flex"
              >
                <MessageCircle className="h-4 w-4" />
                Chat to Order
              </a>
              <button
                onClick={() => setIsMobileMenuOpen((value) => !value)}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-white text-foreground transition-colors hover:border-foreground lg:hidden"
                aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              >
                {isMobileMenuOpen ? (
                  <X className="h-4 w-4" />
                ) : (
                  <Menu className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          {isMobileMenuOpen && (
            <div className="border-t border-border/70 py-5 lg:hidden">
              <div className="flex flex-col gap-4">
                {primaryNavigation.map((item) => {
                  const isActive =
                    item.href === "/"
                      ? pathname === item.href
                      : pathname.startsWith(item.href);

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`text-sm ${
                        isActive ? "text-foreground" : "text-muted-foreground"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
                <a
                  href={salesLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-semibold text-white"
                >
                  <MessageCircle className="h-4 w-4" />
                  Start WhatsApp Order
                </a>
              </div>
            </div>
          )}
        </div>
      </nav>

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
      />
    </>
  );
}
