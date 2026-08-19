"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useStore } from "@/context/StoreContext";
import { formatPrice, FREE_SHIPPING_THRESHOLD_USD, calculateTax } from "@/lib/utils";
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  Sparkles,
  Tag,
  ShieldCheck,
  Truck,
  RotateCcw,
} from "lucide-react";

export default function CartPage() {
  const {
    cart,
    cartCount,
    cartSubtotal,
    updateCartQuantity,
    removeFromCart,
    currency,
    appliedPromo,
    applyPromoCode,
    removePromoCode,
  } = useStore();

  const [promoInput, setPromoInput] = useState("");

  const discountAmount = appliedPromo
    ? appliedPromo.type === "percentage"
      ? (cartSubtotal * appliedPromo.value) / 100
      : appliedPromo.value
    : 0;

  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD_USD - cartSubtotal);
  const freeShippingProgress = Math.min(
    100,
    Math.round((cartSubtotal / FREE_SHIPPING_THRESHOLD_USD) * 100)
  );

  const estimatedShipping = remainingForFreeShipping === 0 ? 0 : 12;
  const estimatedTax = calculateTax(Math.max(0, cartSubtotal - discountAmount));
  const finalTotal = Math.max(0, cartSubtotal - discountAmount) + estimatedShipping + estimatedTax;

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoInput.trim()) {
      const success = applyPromoCode(promoInput.trim());
      if (success) setPromoInput("");
    }
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-8 text-center bg-white dark:bg-zinc-950">
        <div className="w-20 h-20 rounded-full bg-zinc-100 dark:bg-zinc-900 flex items-center justify-center mb-4 text-zinc-400">
          <ShoppingBag className="w-10 h-10 stroke-1" />
        </div>
        <h1 className="font-serif text-3xl font-bold text-zinc-950 dark:text-white mb-2">
          Your Shopping Bag is Empty
        </h1>
        <p className="text-xs sm:text-sm text-zinc-500 max-w-md mb-8 leading-relaxed">
          Discover our architectural tailoring, cashmere knits, and silk evening silhouettes from the SS26 runway.
        </p>
        <Link
          href="/shop"
          className="bg-zinc-950 hover:bg-zinc-800 dark:bg-white dark:hover:bg-zinc-200 text-white dark:text-zinc-950 font-bold text-xs uppercase tracking-widest px-8 py-4 rounded-full transition-all shadow-md"
        >
          Explore Collection
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 pb-24">
      {/* Header */}
      <div className="bg-white dark:bg-zinc-900/60 border-b border-zinc-200 dark:border-zinc-800 py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-zinc-950 dark:text-white">
            Shopping Bag ({cartCount} {cartCount === 1 ? "Piece" : "Pieces"})
          </h1>
          <p className="text-xs text-zinc-500 mt-1">
            Complimentary worldwide express shipping & 30-day doorstep exchanges.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Items Table (8 cols) */}
          <div className="lg:col-span-8 space-y-6">
            {/* Free shipping banner */}
            <div className="bg-white dark:bg-zinc-900 p-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-xs">
              <div className="flex items-center justify-between text-xs font-semibold mb-2">
                {remainingForFreeShipping > 0 ? (
                  <span>
                    Add <strong className="text-amber-600 dark:text-amber-400">{formatPrice(remainingForFreeShipping, currency)}</strong> more for <strong>Free Worldwide Shipping</strong>
                  </span>
                ) : (
                  <span className="text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                    <Sparkles className="w-4 h-4" /> You&apos;ve unlocked Complimentary Express Delivery!
                  </span>
                )}
                <span className="text-zinc-400">{freeShippingProgress}%</span>
              </div>
              <div className="w-full bg-zinc-100 dark:bg-zinc-800 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-zinc-950 dark:bg-amber-400 h-full transition-all duration-500"
                  style={{ width: `${freeShippingProgress}%` }}
                />
              </div>
            </div>

            {/* List */}
            <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 divide-y divide-zinc-200 dark:divide-zinc-800 overflow-hidden shadow-xs">
              {cart.map((item) => (
                <div key={item.id} className="p-4 sm:p-6 flex flex-col sm:flex-row gap-4 sm:gap-6">
                  {/* Image */}
                  <div className="relative w-24 h-32 rounded-2xl overflow-hidden bg-zinc-100 dark:bg-zinc-800 shrink-0">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover"
                    />
                  </div>

                  {/* Info */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <Link
                          href={`/product/${item.slug}`}
                          className="font-serif font-bold text-base sm:text-lg text-zinc-950 dark:text-white hover:text-amber-500 transition-colors"
                        >
                          {item.name}
                        </Link>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-zinc-400 hover:text-red-500 p-1 transition-colors"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="flex items-center gap-3 mt-1.5 text-xs text-zinc-500">
                        <span className="flex items-center gap-1.5">
                          <span
                            className="w-3 h-3 rounded-full border border-black/10"
                            style={{ backgroundColor: item.colorHex }}
                          />
                          {item.colorName}
                        </span>
                        <span>•</span>
                        <span>
                          Size: <strong>{item.size}</strong>
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between mt-4 pt-3 border-t border-zinc-100 dark:border-zinc-800/80">
                      {/* Quantity */}
                      <div className="flex items-center border border-zinc-200 dark:border-zinc-700 rounded-xl bg-zinc-50 dark:bg-zinc-800">
                        <button
                          onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                          className="p-1.5 text-zinc-500 hover:text-black dark:hover:text-white"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-3 text-xs font-bold text-zinc-900 dark:text-white">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                          disabled={item.quantity >= item.maxStock}
                          className="p-1.5 text-zinc-500 hover:text-black dark:hover:text-white disabled:opacity-30"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="text-right">
                        <span className="text-base font-bold text-zinc-950 dark:text-white">
                          {formatPrice(item.price * item.quantity, currency)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Order Summary Sidebar (4 cols) */}
          <div className="lg:col-span-4 bg-white dark:bg-zinc-900 p-6 sm:p-8 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-6">
            <h2 className="font-serif text-xl font-bold text-zinc-950 dark:text-white">
              Order Summary
            </h2>

            {/* Promo Code Input */}
            {appliedPromo ? (
              <div className="flex items-center justify-between bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 px-3.5 py-2.5 rounded-xl text-xs">
                <div className="flex items-center gap-2 font-medium">
                  <Tag className="w-4 h-4" />
                  <span>
                    Code <strong>{appliedPromo.code}</strong> applied (-
                    {appliedPromo.type === "percentage"
                      ? `${appliedPromo.value}%`
                      : `$${appliedPromo.value}`}
                    )
                  </span>
                </div>
                <button
                  onClick={removePromoCode}
                  className="text-xs text-red-500 hover:underline font-semibold"
                >
                  Remove
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplyPromo} className="flex gap-2">
                <input
                  type="text"
                  placeholder="Promo Code (e.g. VOGUE20)"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  className="flex-1 text-xs bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl px-3.5 py-2.5 text-zinc-900 dark:text-white uppercase font-mono placeholder:text-zinc-400 focus:outline-none"
                />
                <button
                  type="submit"
                  className="bg-zinc-950 hover:bg-zinc-800 dark:bg-white dark:hover:bg-zinc-200 text-white dark:text-zinc-950 text-xs font-bold px-4 py-2.5 rounded-xl transition-colors"
                >
                  Apply
                </button>
              </form>
            )}

            {/* Price lines */}
            <div className="space-y-3 text-xs text-zinc-500 border-t border-b border-zinc-100 dark:border-zinc-800 py-4">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-semibold text-zinc-950 dark:text-white">
                  {formatPrice(cartSubtotal, currency)}
                </span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-600 dark:text-emerald-400 font-medium">
                  <span>Promo Code Discount</span>
                  <span>-{formatPrice(discountAmount, currency)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Estimated Express Shipping</span>
                <span className="font-semibold text-zinc-950 dark:text-white">
                  {estimatedShipping === 0 ? "Complimentary" : formatPrice(estimatedShipping, currency)}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Estimated Duties & Tax</span>
                <span className="font-semibold text-zinc-950 dark:text-white">
                  {formatPrice(estimatedTax, currency)}
                </span>
              </div>
              <div className="flex justify-between text-base font-bold text-zinc-950 dark:text-white pt-2 border-t border-zinc-200 dark:border-zinc-800">
                <span>Estimated Total</span>
                <span>{formatPrice(finalTotal, currency)}</span>
              </div>
            </div>

            {/* Checkout Link */}
            <Link
              href="/checkout"
              className="w-full bg-zinc-950 hover:bg-zinc-800 dark:bg-white dark:hover:bg-zinc-200 text-white dark:text-zinc-950 font-bold py-4 px-6 rounded-xl flex items-center justify-center gap-2 transition-all shadow-md uppercase text-xs tracking-widest group"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>

            <div className="flex items-center justify-center gap-2 text-[10px] text-zinc-400 uppercase tracking-wider">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
              <span>Stripe Test Mode Sandbox Active</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
