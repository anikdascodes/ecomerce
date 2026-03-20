"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X } from "lucide-react";
import { products, Product } from "@/data/products";
import Link from "next/link";
import StoreImage from "@/components/StoreImage";

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const handleClose = () => {
    setQuery("");
    onClose();
  };

  // Focus input when modal opens
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      document.body.style.overflow = "hidden"; // Prevent background scrolling
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setQuery("");
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  // Simple and fast fuzzy matching search
  const filteredProducts = products.filter((product) => {
    const searchTerms = query.toLowerCase().split(" ").filter(Boolean);
    if (searchTerms.length === 0) return true; // Show all or none? Let's show none if empty, or featured. Let's show none.

    const searchableText =
      `${product.name} ${product.description} ${product.category} ${product.subcategory} ${product.fabric}`.toLowerCase();
    // Return true if ALL search terms are found somewhere in the text
    return searchTerms.every((term) => searchableText.includes(term));
  });

  const showResults = query.trim().length > 0;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-background/80 backdrop-blur-sm z-[100]"
            onClick={handleClose}
          />
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed top-[10%] left-1/2 -translate-x-1/2 w-full max-w-2xl bg-background rounded-2xl shadow-2xl border border-border z-[101] overflow-hidden flex flex-col max-h-[80vh]"
          >
            {/* Search Input Header */}
            <div className="flex items-center gap-3 px-6 py-4 border-b border-border">
              <Search className="w-5 h-5 text-muted-foreground" />
              <input
                ref={inputRef}
                type="text"
                placeholder="Search products..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="flex-1 bg-transparent border-none outline-none text-lg font-medium placeholder:text-muted-foreground/60"
              />
              <button
                onClick={handleClose}
                className="p-2 rounded-full hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
                aria-label="Close search"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Results Area */}
            <div className="flex-1 overflow-y-auto p-2">
              {!showResults ? (
                <div className="py-14 text-center text-muted-foreground flex flex-col items-center gap-2">
                  <Search className="w-8 h-8 opacity-20 mb-2" />
                  <p>Type to start searching</p>
                  <p className="text-xs opacity-60">
                    Search by name, category, fabric, or product type
                  </p>
                </div>
              ) : filteredProducts.length > 0 ? (
                <div className="flex flex-col gap-1 p-2">
                  <p className="px-3 pb-3 text-xs font-semibold text-muted-foreground tracking-wider uppercase">
                    Products ({filteredProducts.length})
                  </p>
                  {filteredProducts.map((product: Product) => (
                    <Link
                      key={product.id}
                      href={`/product/${product.id}`}
                      onClick={handleClose}
                      className="flex items-center gap-4 p-3 rounded-xl hover:bg-muted transition-colors group"
                    >
                      <div className="w-16 h-16 rounded-lg bg-border/50 overflow-hidden flex-shrink-0 relative">
                        <StoreImage
                          src={product.images[0]}
                          alt={product.name}
                          fallbackSrc={
                            product.category === "Men"
                              ? "/placeholders/men-fashion.svg"
                              : product.category === "Women"
                                ? "/placeholders/women-fashion.svg"
                                : "/placeholders/children-fashion.svg"
                          }
                          className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                      </div>
                      <div className="flex-1 flex flex-col gap-1 min-w-0">
                        <div className="flex justify-between items-center gap-2">
                          <h4 className="font-semibold text-foreground truncate">
                            {product.name}
                          </h4>
                          <span className="font-medium flex-shrink-0">
                            Rs. {product.price.toLocaleString("en-IN")}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground line-clamp-1">
                          {product.description}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="py-14 text-center text-muted-foreground">
                  <p>No products found for &quot;{query}&quot;</p>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
