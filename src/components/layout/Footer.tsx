"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useStore } from "@/context/StoreContext";
import { useToast } from "@/context/ToastContext";
import {
  ArrowRight,
  ShieldCheck,
  Truck,
  RotateCcw,
  Sparkles,
  Globe,
  Lock,
} from "lucide-react";
import { CURRENCIES } from "@/lib/utils";
import { CurrencyCode } from "@/types";

export default function Footer() {
  const { currency, setCurrency } = useStore();
  const { showToast } = useToast();
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      showToast(
        `Thank you for subscribing to the AURA Atelier Gazette! A 15% welcome voucher has been sent to ${email}`,
        "success",
        "WELCOME PRIVILEGE"
      );
      setEmail("");
    }
  };

  return (
    <footer className="bg-zinc-950 text-zinc-300 border-t border-zinc-900 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Brand Value Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-16 border-b border-zinc-800/80">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-zinc-900 border border-zinc-800 rounded-xl text-amber-400 shrink-0">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs uppercase tracking-widest font-bold text-white mb-1">
                Complimentary Express
              </h4>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Free carbon-neutral courier delivery worldwide on orders over $150.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="p-3 bg-zinc-900 border border-zinc-800 rounded-xl text-amber-400 shrink-0">
              <RotateCcw className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs uppercase tracking-widest font-bold text-white mb-1">
                30-Day Atelier Returns
              </h4>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Prepaid return label and complimentary doorstep courier pickups.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="p-3 bg-zinc-900 border border-zinc-800 rounded-xl text-amber-400 shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs uppercase tracking-widest font-bold text-white mb-1">
                Italian & Japanese Craft
              </h4>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Constructed from 100% natural wools, Giza cottons, and Okayama selvedge.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="p-3 bg-zinc-900 border border-zinc-800 rounded-xl text-amber-400 shrink-0">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs uppercase tracking-widest font-bold text-white mb-1">
                Secure 256-Bit Checkout
              </h4>
              <p className="text-xs text-zinc-400 leading-relaxed">
                End-to-end encrypted payments with Stripe, Apple Pay, and Klarna BNPL.
              </p>
            </div>
          </div>
        </div>

        {/* Middle Navigation & Newsletter */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 py-16 border-b border-zinc-800/80">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="inline-block">
              <span className="font-serif text-2xl tracking-[0.25em] font-bold text-white uppercase">
                AURA
              </span>
              <span className="block text-[9px] tracking-[0.4em] text-zinc-500 uppercase">
                ATELIER MILANO
              </span>
            </Link>
            <p className="text-xs text-zinc-400 max-w-sm leading-relaxed">
              Founded on the principles of architectural minimalism and enduring craftsmanship. We design quiet luxury garments crafted in limited seasonal drops to reduce environmental impact.
            </p>
            <div className="flex items-center gap-2 pt-2">
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-400" />
              <span className="text-[11px] text-zinc-400 font-mono uppercase tracking-wider">
                Atelier: Via Montenapoleone 8, Milano
              </span>
            </div>
          </div>

          {/* Collections Column */}
          <div>
            <h4 className="text-xs uppercase tracking-widest font-bold text-white mb-4">
              Collections
            </h4>
            <ul className="space-y-2.5 text-xs text-zinc-400">
              <li>
                <Link href="/shop?sort=newest" className="hover:text-white transition-colors">
                  SS26 Runway Edition
                </Link>
              </li>
              <li>
                <Link href="/shop?gender=women" className="hover:text-white transition-colors">
                  Women&apos;s Tailoring
                </Link>
              </li>
              <li>
                <Link href="/shop?gender=men" className="hover:text-white transition-colors">
                  Men&apos;s Sartorial
                </Link>
              </li>
              <li>
                <Link href="/shop?gender=unisex" className="hover:text-white transition-colors">
                  Unisex Essentials
                </Link>
              </li>
              <li>
                <Link href="/lookbook" className="hover:text-white transition-colors text-amber-400">
                  Shoppable Lookbook
                </Link>
              </li>
            </ul>
          </div>

          {/* Client Experience Column */}
          <div>
            <h4 className="text-xs uppercase tracking-widest font-bold text-white mb-4">
              Client Care
            </h4>
            <ul className="space-y-2.5 text-xs text-zinc-400">
              <li>
                <Link href="/shop" className="hover:text-white transition-colors">
                  Size & Fit Guide
                </Link>
              </li>
              <li>
                <Link href="/shop" className="hover:text-white transition-colors">
                  Shipping & Duties
                </Link>
              </li>
              <li>
                <Link href="/shop" className="hover:text-white transition-colors">
                  Garment Longevity & Care
                </Link>
              </li>
              <li>
                <Link href="/shop" className="hover:text-white transition-colors">
                  Sustainability Manifesto
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div>
            <h4 className="text-xs uppercase tracking-widest font-bold text-white mb-2">
              Atelier Gazette
            </h4>
            <p className="text-xs text-zinc-400 mb-4 leading-relaxed">
              Receive private runway invitations and early access to limited capsule releases.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  required
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder:text-zinc-500 focus:outline-none focus:border-amber-400 pr-10"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 p-1.5 bg-white hover:bg-zinc-200 text-zinc-950 rounded-lg transition-colors"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
              <p className="text-[10px] text-zinc-500">
                By subscribing you agree to our Privacy Policy. Unsubscribe anytime.
              </p>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <div className="flex items-center gap-4">
            <p>© {new Date().getFullYear()} AURA ATELIER. All Rights Reserved.</p>
            <span>•</span>
            <span className="text-amber-400/80">Client E-Commerce Demonstration</span>
          </div>

          {/* Payment Providers Showcase */}
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[10px] uppercase font-bold tracking-wider text-zinc-400 bg-zinc-900 px-2 py-1 rounded border border-zinc-800">
              Stripe
            </span>
            <span className="text-[10px] uppercase font-bold tracking-wider text-zinc-400 bg-zinc-900 px-2 py-1 rounded border border-zinc-800">
              Apple Pay
            </span>
            <span className="text-[10px] uppercase font-bold tracking-wider text-zinc-400 bg-zinc-900 px-2 py-1 rounded border border-zinc-800">
              Google Pay
            </span>
            <span className="text-[10px] uppercase font-bold tracking-wider text-pink-400 bg-zinc-900 px-2 py-1 rounded border border-zinc-800">
              Klarna
            </span>
            <span className="text-[10px] uppercase font-bold tracking-wider text-cyan-400 bg-zinc-900 px-2 py-1 rounded border border-zinc-800">
              Afterpay
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
