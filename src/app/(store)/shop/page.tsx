"use client";

import React, { useState, useEffect, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useStore } from "@/context/StoreContext";
import ProductCard from "@/components/shop/ProductCard";
import FilterSidebar from "@/components/shop/FilterSidebar";
import { FilterState, Gender, Category, Size } from "@/types";
import {
  SlidersHorizontal,
  X,
  Sparkles,
  LayoutGrid,
  Grid,
  ChevronDown,
} from "lucide-react";

function ShopContent() {
  const searchParams = useSearchParams();
  const { products } = useStore();

  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);
  const [gridCols, setGridCols] = useState<3 | 4>(3);

  // Initialize filters from URL search params
  const [filters, setFilters] = useState<FilterState>({
    gender: [],
    categories: [],
    sizes: [],
    colors: [],
    minPrice: 0,
    maxPrice: 650,
    inStockOnly: false,
    sortBy: "featured",
    searchQuery: "",
  });

  useEffect(() => {
    const categoryParam = searchParams.get("category") as Category | null;
    const genderParam = searchParams.get("gender") as Gender | null;
    const sortParam = searchParams.get("sort");
    const searchParam = searchParams.get("q");

    setFilters((prev) => ({
      ...prev,
      categories: categoryParam ? [categoryParam] : [],
      gender: genderParam ? [genderParam] : [],
      sortBy: (sortParam as FilterState["sortBy"]) || "featured",
      searchQuery: searchParam || "",
    }));
  }, [searchParams]);

  const handleResetFilters = () => {
    setFilters({
      gender: [],
      categories: [],
      sizes: [],
      colors: [],
      minPrice: 0,
      maxPrice: 650,
      inStockOnly: false,
      sortBy: "featured",
      searchQuery: "",
    });
  };

  // Filter & Sort Logic
  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        // Gender filter
        if (filters.gender.length > 0) {
          const matchGender =
            filters.gender.includes(p.gender) ||
            p.gender === "unisex" ||
            filters.gender.includes("unisex");
          if (!matchGender) return false;
        }

        // Category filter
        if (filters.categories.length > 0 && !filters.categories.includes(p.category)) {
          return false;
        }

        // Sizes filter
        if (filters.sizes.length > 0) {
          const hasSelectedSize = p.sizes.some(
            (s) => filters.sizes.includes(s.size) && s.stock > 0
          );
          if (!hasSelectedSize) return false;
        }

        // Colors filter
        if (filters.colors.length > 0) {
          const hasSelectedColor = p.colors.some((c) => filters.colors.includes(c.name));
          if (!hasSelectedColor) return false;
        }

        // Price filter
        if (p.price < filters.minPrice || p.price > filters.maxPrice) {
          return false;
        }

        // In Stock filter
        if (filters.inStockOnly) {
          const inStock = p.sizes.some((s) => s.stock > 0);
          if (!inStock) return false;
        }

        // Search Query
        if (filters.searchQuery.trim()) {
          const q = filters.searchQuery.toLowerCase();
          const match =
            p.name.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q) ||
            p.tags.some((t) => t.toLowerCase().includes(q));
          if (!match) return false;
        }

        return true;
      })
      .sort((a, b) => {
        if (filters.sortBy === "newest") return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
        if (filters.sortBy === "price-asc") return a.price - b.price;
        if (filters.sortBy === "price-desc") return b.price - a.price;
        if (filters.sortBy === "rating") return b.rating - a.rating;
        // Default: featured
        return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
      });
  }, [products, filters]);

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950">
      {/* Header Banner */}
      <div className="bg-zinc-50 dark:bg-zinc-900/50 border-b border-zinc-200 dark:border-zinc-800 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 text-xs uppercase tracking-widest font-semibold text-zinc-500 mb-2">
            <span>Atelier Catalog</span>
            <span>•</span>
            <span className="text-amber-600 dark:text-amber-400">SS26 Collection</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-zinc-950 dark:text-white">
            {filters.categories.length === 1
              ? `${filters.categories[0].toUpperCase()} COLLECTION`
              : filters.gender.length === 1
              ? `${filters.gender[0].toUpperCase()}'S TAILORING`
              : "THE COMPLETE CATALOG"}
          </h1>
          <p className="text-xs sm:text-sm text-zinc-500 max-w-xl mt-2 leading-relaxed">
            Quiet luxury silhouettes crafted from ethically sourced virgin wools, pure Mulberry silks, and Japanese selvedge denim.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Top Control Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-zinc-200 dark:border-zinc-800">
          <div className="flex items-center gap-3">
            {/* Mobile Filter Toggle */}
            <button
              onClick={() => setIsMobileFiltersOpen(true)}
              className="lg:hidden flex items-center gap-2 bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-white px-4 py-2 rounded-xl text-xs font-semibold"
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>Filters</span>
            </button>

            <p className="text-xs text-zinc-500 font-medium">
              Showing <strong className="text-zinc-900 dark:text-white">{filteredProducts.length}</strong> of {products.length} Garments
            </p>
          </div>

          <div className="flex items-center gap-4 ml-auto">
            {/* Sort Dropdown */}
            <div className="relative flex items-center">
              <span className="text-xs text-zinc-400 mr-2 hidden sm:inline">Sort:</span>
              <select
                value={filters.sortBy}
                onChange={(e) =>
                  setFilters({ ...filters, sortBy: e.target.value as FilterState["sortBy"] })
                }
                className="bg-zinc-100 dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 text-xs font-semibold py-2 px-3 rounded-xl border border-zinc-200 dark:border-zinc-800 focus:outline-none cursor-pointer appearance-none pr-8"
              >
                <option value="featured">Featured Runway</option>
                <option value="newest">Newest Drops</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-zinc-400 absolute right-2.5 pointer-events-none" />
            </div>

            {/* Desktop Grid Switcher */}
            <div className="hidden sm:flex items-center gap-1 bg-zinc-100 dark:bg-zinc-900 p-1 rounded-xl border border-zinc-200 dark:border-zinc-800">
              <button
                onClick={() => setGridCols(3)}
                className={`p-1.5 rounded-lg transition-colors ${
                  gridCols === 3
                    ? "bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white shadow-xs"
                    : "text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
                }`}
                title="3-Column View"
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setGridCols(4)}
                className={`p-1.5 rounded-lg transition-colors ${
                  gridCols === 4
                    ? "bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white shadow-xs"
                    : "text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
                }`}
                title="4-Column View"
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Main Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8">
          {/* Desktop Filter Sidebar (3 cols) */}
          <div className="hidden lg:block lg:col-span-3">
            <div className="sticky top-28 bg-white dark:bg-zinc-950 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800/80 shadow-xs">
              <FilterSidebar
                filters={filters}
                onFilterChange={setFilters}
                onReset={handleResetFilters}
              />
            </div>
          </div>

          {/* Product Grid (9 cols) */}
          <div className="lg:col-span-9">
            {filteredProducts.length === 0 ? (
              <div className="py-20 text-center bg-zinc-50 dark:bg-zinc-900/30 rounded-3xl border border-zinc-200 dark:border-zinc-800">
                <Sparkles className="w-8 h-8 text-zinc-400 mx-auto mb-3" />
                <h3 className="font-serif text-lg font-bold text-zinc-900 dark:text-white">
                  No garments match your filters
                </h3>
                <p className="text-xs text-zinc-500 max-w-sm mx-auto mt-1 mb-6">
                  Try adjusting your price range, color palette, or size options to view available inventory.
                </p>
                <button
                  onClick={handleResetFilters}
                  className="bg-zinc-950 hover:bg-zinc-800 dark:bg-white dark:hover:bg-zinc-200 text-white dark:text-zinc-950 font-bold text-xs uppercase tracking-wider px-6 py-3 rounded-full transition-all"
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              <div
                className={`grid grid-cols-1 sm:grid-cols-2 ${
                  gridCols === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"
                } gap-6 sm:gap-8`}
              >
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {isMobileFiltersOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden lg:hidden">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-xs"
            onClick={() => setIsMobileFiltersOpen(false)}
          />
          <div className="fixed inset-y-0 right-0 max-w-xs w-full bg-white dark:bg-zinc-950 p-6 shadow-2xl flex flex-col z-50 overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-zinc-200 dark:border-zinc-800 mb-6">
              <h3 className="font-serif text-lg font-bold text-zinc-900 dark:text-white">
                Filter Catalog
              </h3>
              <button
                onClick={() => setIsMobileFiltersOpen(false)}
                className="p-1 text-zinc-400 hover:text-black dark:hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <FilterSidebar
              filters={filters}
              onFilterChange={setFilters}
              onReset={handleResetFilters}
              isMobile
            />
            <div className="pt-6 mt-6 border-t border-zinc-200 dark:border-zinc-800 sticky bottom-0 bg-white dark:bg-zinc-950">
              <button
                onClick={() => setIsMobileFiltersOpen(false)}
                className="w-full bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 font-bold py-3.5 rounded-xl text-xs uppercase tracking-wider"
              >
                View {filteredProducts.length} Results
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-xs">Loading Runway Catalog...</div>}>
      <ShopContent />
    </Suspense>
  );
}
