"use client";

import React from "react";
import { FilterState, Gender, Category, Size } from "@/types";
import { CATEGORIES, GENDERS } from "@/data/categories";
import { formatPrice } from "@/lib/utils";
import { useStore } from "@/context/StoreContext";
import { RotateCcw, Check, Sparkles } from "lucide-react";

interface FilterSidebarProps {
  filters: FilterState;
  onFilterChange: (newFilters: FilterState) => void;
  onReset: () => void;
  isMobile?: boolean;
}

const AVAILABLE_SIZES: Size[] = ["XS", "S", "M", "L", "XL", "XXL", "One Size"];

const POPULAR_COLORS = [
  { name: "Onyx Black", hex: "#18181B" },
  { name: "Camel Beige", hex: "#C2A383" },
  { name: "Chalk Cream", hex: "#F5F5DC" },
  { name: "Midnight Navy", hex: "#1E293B" },
  { name: "Olive Sage", hex: "#556B2F" },
  { name: "Champagne Pearl", hex: "#F7E7CE" },
  { name: "Charcoal Slate", hex: "#2F3542" },
  { name: "Deep Raw Indigo", hex: "#1A2639" },
];

export default function FilterSidebar({
  filters,
  onFilterChange,
  onReset,
  isMobile = false,
}: FilterSidebarProps) {
  const { currency } = useStore();

  const toggleGender = (gender: Gender) => {
    const exists = filters.gender.includes(gender);
    const updated = exists
      ? filters.gender.filter((g) => g !== gender)
      : [...filters.gender, gender];
    onFilterChange({ ...filters, gender: updated });
  };

  const toggleCategory = (cat: Category) => {
    const exists = filters.categories.includes(cat);
    const updated = exists
      ? filters.categories.filter((c) => c !== cat)
      : [...filters.categories, cat];
    onFilterChange({ ...filters, categories: updated });
  };

  const toggleSize = (size: Size) => {
    const exists = filters.sizes.includes(size);
    const updated = exists
      ? filters.sizes.filter((s) => s !== size)
      : [...filters.sizes, size];
    onFilterChange({ ...filters, sizes: updated });
  };

  const toggleColor = (colorName: string) => {
    const exists = filters.colors.includes(colorName);
    const updated = exists
      ? filters.colors.filter((c) => c !== colorName)
      : [...filters.colors, colorName];
    onFilterChange({ ...filters, colors: updated });
  };

  const activeFiltersCount =
    filters.gender.length +
    filters.categories.length +
    filters.sizes.length +
    filters.colors.length +
    (filters.inStockOnly ? 1 : 0) +
    (filters.minPrice > 0 || filters.maxPrice < 1000 ? 1 : 0);

  return (
    <aside aria-label="Filters" className="space-y-8 text-xs select-none">
      {/* Filters Header */}
      <div className="flex items-center justify-between pb-4 border-b border-zinc-200 dark:border-zinc-800">
        <div className="flex items-center gap-2">
          <span className="font-serif text-base font-bold text-zinc-950 dark:text-white uppercase tracking-wider">
            Refine Catalog
          </span>
          {activeFiltersCount > 0 && (
            <span className="bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 text-[10px] font-bold px-2 py-0.5 rounded-full">
              {activeFiltersCount}
            </span>
          )}
        </div>
        {activeFiltersCount > 0 && (
          <button
            onClick={onReset}
            className="flex items-center gap-1 text-zinc-500 hover:text-red-500 transition-colors text-[11px]"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset All</span>
          </button>
        )}
      </div>

      {/* Gender / Collection */}
      <div>
        <h4 className="font-bold uppercase tracking-widest text-zinc-900 dark:text-white text-[11px] mb-3">
          Department
        </h4>
        <div className="space-y-2">
          {GENDERS.map((g) => {
            const isChecked = filters.gender.includes(g.id);
            return (
              <label
                key={g.id}
                onClick={() => toggleGender(g.id)}
                className="flex items-center justify-between p-2 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-900 cursor-pointer transition-colors"
              >
                <div className="flex items-center gap-2.5">
                  <div
                    className={`w-4 h-4 rounded-md flex items-center justify-center border transition-all ${
                      isChecked
                        ? "bg-zinc-950 dark:bg-white border-zinc-950 dark:border-white text-white dark:text-zinc-950"
                        : "border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900"
                    }`}
                  >
                    {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                  </div>
                  <span className="text-zinc-700 dark:text-zinc-300 font-medium">
                    {g.label}
                  </span>
                </div>
              </label>
            );
          })}
        </div>
      </div>

      {/* Category */}
      <div>
        <h4 className="font-bold uppercase tracking-widest text-zinc-900 dark:text-white text-[11px] mb-3">
          Category
        </h4>
        <div className="space-y-1.5">
          {CATEGORIES.map((cat) => {
            const isChecked = filters.categories.includes(cat.id);
            return (
              <label
                key={cat.id}
                onClick={() => toggleCategory(cat.id)}
                className="flex items-center justify-between p-2 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-900 cursor-pointer transition-colors"
              >
                <div className="flex items-center gap-2.5">
                  <div
                    className={`w-4 h-4 rounded-md flex items-center justify-center border transition-all ${
                      isChecked
                        ? "bg-zinc-950 dark:bg-white border-zinc-950 dark:border-white text-white dark:text-zinc-950"
                        : "border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900"
                    }`}
                  >
                    {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                  </div>
                  <span className="text-zinc-700 dark:text-zinc-300 font-medium">
                    {cat.name}
                  </span>
                </div>
                <span className="text-[10px] text-zinc-400 font-mono">
                  ({cat.itemCount})
                </span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Sizes */}
      <div>
        <h4 className="font-bold uppercase tracking-widest text-zinc-900 dark:text-white text-[11px] mb-3">
          Size
        </h4>
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
          {AVAILABLE_SIZES.map((size) => {
            const isSelected = filters.sizes.includes(size);
            return (
              <button
                key={size}
                onClick={() => toggleSize(size)}
                className={`py-2 rounded-xl font-semibold border transition-all text-center ${
                  isSelected
                    ? "bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 border-zinc-950 dark:border-white shadow-xs"
                    : "border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:border-zinc-400"
                }`}
              >
                {size}
              </button>
            );
          })}
        </div>
      </div>

      {/* Color Swatches */}
      <div>
        <h4 className="font-bold uppercase tracking-widest text-zinc-900 dark:text-white text-[11px] mb-3">
          Palette
        </h4>
        <div className="grid grid-cols-4 gap-2">
          {POPULAR_COLORS.map((color) => {
            const isSelected = filters.colors.includes(color.name);
            return (
              <button
                key={color.name}
                onClick={() => toggleColor(color.name)}
                className={`flex flex-col items-center gap-1.5 p-2 rounded-xl border transition-all ${
                  isSelected
                    ? "border-zinc-950 dark:border-white bg-zinc-100 dark:bg-zinc-800 shadow-xs"
                    : "border-transparent hover:bg-zinc-100 dark:hover:bg-zinc-900"
                }`}
                title={color.name}
              >
                <span
                  className="w-5 h-5 rounded-full border border-black/20"
                  style={{ backgroundColor: color.hex }}
                />
                <span className="text-[9px] text-zinc-600 dark:text-zinc-400 text-center truncate w-full font-medium">
                  {color.name.split(" ")[0]}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <h4 className="font-bold uppercase tracking-widest text-zinc-900 dark:text-white text-[11px]">
            Max Price
          </h4>
          <span className="font-mono font-bold text-zinc-900 dark:text-white">
            {formatPrice(filters.maxPrice, currency)}
          </span>
        </div>
        <input
          type="range"
          min="50"
          max="650"
          step="25"
          value={filters.maxPrice}
          onChange={(e) =>
            onFilterChange({ ...filters, maxPrice: Number(e.target.value) })
          }
          className="w-full accent-zinc-950 dark:accent-white cursor-pointer"
        />
        <div className="flex justify-between text-[10px] text-zinc-400 font-mono mt-1">
          <span>{formatPrice(50, currency)}</span>
          <span>{formatPrice(650, currency)}</span>
        </div>
      </div>

      {/* In-Stock Toggle */}
      <div className="pt-2 border-t border-zinc-200 dark:border-zinc-800">
        <label className="flex items-center justify-between cursor-pointer">
          <span className="font-semibold text-zinc-800 dark:text-zinc-200">
            In-Stock Garments Only
          </span>
          <input
            type="checkbox"
            checked={filters.inStockOnly}
            onChange={(e) =>
              onFilterChange({ ...filters, inStockOnly: e.target.checked })
            }
            className="w-4 h-4 accent-zinc-950 dark:accent-white rounded cursor-pointer"
          />
        </label>
      </div>
    </aside>
  );
}
