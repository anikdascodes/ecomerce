"use client";

import { useDeferredValue, useState } from "react";
import { ArrowDownAZ, SlidersHorizontal } from "lucide-react";
import type { Product } from "@/data/products";
import ProductCard from "@/components/ProductCard";

type SortOption = "featured" | "price-asc" | "price-desc" | "name-asc";

interface CollectionBrowserProps {
  products: Product[];
}

export default function CollectionBrowser({
  products,
}: CollectionBrowserProps) {
  const [search, setSearch] = useState("");
  const [subcategory, setSubcategory] = useState("All");
  const [availability, setAvailability] = useState("All");
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const deferredSearch = useDeferredValue(search);

  const subcategories = [
    "All",
    ...Array.from(new Set(products.map((product) => product.subcategory))),
  ];
  const availabilityOptions = ["All", "In Stock", "Low Stock", "Made to Order"];

  const filteredProducts = products
    .filter((product) => {
      if (subcategory !== "All" && product.subcategory !== subcategory) {
        return false;
      }

      if (availability !== "All" && product.availability !== availability) {
        return false;
      }

      if (deferredSearch.trim().length === 0) {
        return true;
      }

      const haystack =
        `${product.name} ${product.description} ${product.subcategory} ${product.fabric} ${product.availability}`.toLowerCase();

      return deferredSearch
        .toLowerCase()
        .split(" ")
        .filter(Boolean)
        .every((term) => haystack.includes(term));
    })
    .slice();

  if (sortBy === "price-asc") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sortBy === "price-desc") {
    filteredProducts.sort((a, b) => b.price - a.price);
  } else if (sortBy === "name-asc") {
    filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
  }

  return (
    <div className="grid gap-8">
      <div className="panel-card rounded-[2rem] border border-border/60 p-6 soft-shadow">
        <div className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.28em] text-muted-foreground">
              <SlidersHorizontal className="h-4 w-4" />
              Merchant-ready catalog controls
            </div>
            <input
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search by product, fabric, or subcategory"
              className="panel-strong w-full rounded-full border border-border px-5 py-3 text-sm text-foreground outline-none transition-colors focus:border-foreground"
            />
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <label className="grid gap-2 text-xs uppercase tracking-[0.24em] text-muted-foreground">
              Availability
              <select
                value={availability}
                onChange={(event) => setAvailability(event.target.value)}
                className="panel-strong rounded-full border border-border px-4 py-3 text-sm text-foreground outline-none"
              >
                {availabilityOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>
            <label className="grid gap-2 text-xs uppercase tracking-[0.24em] text-muted-foreground">
              Sort by
              <select
                value={sortBy}
                onChange={(event) =>
                  setSortBy(event.target.value as SortOption)
                }
                className="panel-strong rounded-full border border-border px-4 py-3 text-sm text-foreground outline-none"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="name-asc">Name: A to Z</option>
              </select>
            </label>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-3">
          {subcategories.map((option) => {
            const isActive = option === subcategory;

            return (
              <button
                key={option}
                onClick={() => setSubcategory(option)}
                className={`rounded-full px-4 py-2 text-sm transition-colors ${
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "panel-soft border border-border text-muted-foreground hover:text-foreground"
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>

        <div className="mt-5 flex items-center gap-2 text-sm text-muted-foreground">
          <ArrowDownAZ className="h-4 w-4" />
          Showing {filteredProducts.length} of {products.length} products
        </div>
      </div>

      {filteredProducts.length > 0 ? (
        <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 xl:grid-cols-4">
          {filteredProducts.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      ) : (
        <div className="panel-card rounded-[2rem] border border-border/60 p-8 text-center soft-shadow">
          <h3 className="text-xl font-semibold text-foreground">
            No products match the current filters.
          </h3>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">
            Try clearing the search text or switching to another availability or
            subcategory view.
          </p>
        </div>
      )}
    </div>
  );
}
