"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types";
import { useStore } from "@/context/StoreContext";
import { formatPrice } from "@/lib/utils";
import { Plus, Check, ShoppingBag, Sparkles } from "lucide-react";
import { useToast } from "@/context/ToastContext";

interface CompleteTheLookProps {
  currentProduct: Product;
}

export default function CompleteTheLook({ currentProduct }: CompleteTheLookProps) {
  const { products, currency, addToCart } = useStore();
  const { showToast } = useToast();

  const matchingProducts = currentProduct.completeTheLookProductIds
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean) as Product[];

  const [selectedIds, setSelectedIds] = useState<string[]>(
    matchingProducts.map((p) => p.id)
  );

  if (matchingProducts.length === 0) return null;

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const selectedItems = matchingProducts.filter((p) => selectedIds.includes(p.id));
  const rawTotal = selectedItems.reduce((acc, p) => acc + p.price, 0);
  const bundleDiscountRate = 0.15; // 15% bundle saving
  const bundleDiscount = rawTotal * bundleDiscountRate;
  const bundlePrice = rawTotal - bundleDiscount;

  const handleAddBundle = () => {
    if (selectedItems.length === 0) return;
    for (const item of selectedItems) {
      const defaultColor = item.colors[0];
      const availableSize = item.sizes.find((s) => s.stock > 0)?.size || item.sizes[0].size;
      addToCart(
        item,
        defaultColor.name,
        defaultColor.hex,
        availableSize,
        1,
        defaultColor.images[0]
      );
    }
    showToast(
      `Added ${selectedItems.length} outfit styling pieces to your bag with 15% bundle privilege!`,
      "success",
      "LOOK COMPLETE"
    );
  };

  return (
    <div className="my-12 p-6 sm:p-8 rounded-3xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800/80">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
        <div>
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400 mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Stylist Recommendation</span>
          </div>
          <h3 className="font-serif text-xl sm:text-2xl font-bold text-zinc-900 dark:text-white">
            Complete the Look
          </h3>
        </div>
        <span className="text-xs bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 px-3 py-1 rounded-full font-semibold self-start sm:self-auto">
          Save 15% on Outfit Bundles
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {matchingProducts.map((prod) => {
          const isSelected = selectedIds.includes(prod.id);
          const color = prod.colors[0];
          return (
            <div
              key={prod.id}
              onClick={() => toggleSelect(prod.id)}
              className={`flex gap-3.5 p-3 rounded-2xl border transition-all cursor-pointer select-none ${
                isSelected
                  ? "bg-white dark:bg-zinc-800 border-zinc-900 dark:border-white shadow-sm"
                  : "bg-zinc-100/50 dark:bg-zinc-900/30 border-zinc-200 dark:border-zinc-800 opacity-60 hover:opacity-100"
              }`}
            >
              <div className="relative w-16 h-20 rounded-xl overflow-hidden bg-zinc-200 dark:bg-zinc-800 shrink-0">
                <Image
                  src={color.images[0]}
                  alt={prod.name}
                  fill
                  className="object-cover"
                />
                <div
                  className={`absolute top-1.5 left-1.5 w-5 h-5 rounded-md flex items-center justify-center transition-all ${
                    isSelected
                      ? "bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 shadow-sm"
                      : "bg-white/80 dark:bg-black/80 text-transparent border border-zinc-300 dark:border-zinc-600"
                  }`}
                >
                  <Check className="w-3 h-3" />
                </div>
              </div>

              <div className="flex-1 min-w-0 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] uppercase tracking-wider font-semibold text-zinc-500">
                    {prod.category}
                  </span>
                  <h4 className="text-xs font-bold text-zinc-900 dark:text-white line-clamp-1">
                    {prod.name}
                  </h4>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-xs font-bold text-zinc-900 dark:text-white">
                    {formatPrice(prod.price, currency)}
                  </span>
                  <span className="text-[10px] text-zinc-400 line-through">
                    {formatPrice(prod.price * 1.15, currency)}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bundle Add Actions */}
      <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-baseline gap-3 text-center sm:text-left">
          <span className="text-xs text-zinc-500">
            Outfit Bundle Total ({selectedItems.length} items):
          </span>
          <span className="text-lg font-bold text-zinc-950 dark:text-white">
            {formatPrice(bundlePrice, currency)}
          </span>
          {bundleDiscount > 0 && (
            <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
              Save {formatPrice(bundleDiscount, currency)}
            </span>
          )}
        </div>

        <button
          disabled={selectedItems.length === 0}
          onClick={handleAddBundle}
          className="w-full sm:w-auto bg-zinc-950 hover:bg-zinc-800 dark:bg-white dark:hover:bg-zinc-200 text-white dark:text-zinc-950 font-bold text-xs uppercase tracking-widest px-6 py-3.5 rounded-xl flex items-center justify-center gap-2 transition-all shadow-md disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <ShoppingBag className="w-4 h-4" />
          <span>Add Outfit Bundle to Bag</span>
        </button>
      </div>
    </div>
  );
}
