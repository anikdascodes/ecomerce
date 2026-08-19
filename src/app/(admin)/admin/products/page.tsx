"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useStore } from "@/context/StoreContext";
import { formatPrice } from "@/lib/utils";
import { Size, Product, Category, Gender } from "@/types";
import {
  Package,
  Plus,
  ArrowLeft,
  Search,
  Check,
  Sparkles,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { useToast } from "@/context/ToastContext";

export default function AdminProductsPage() {
  const { products, updateProductStock, addProduct, currency } = useStore();
  const { showToast } = useToast();

  const [searchQuery, setSearchQuery] = useState("");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // New Product Form state
  const [newName, setNewName] = useState("");
  const [newTagline, setNewTagline] = useState("");
  const [newDescription, setNewDescription] = useState("");
  const [newPrice, setNewPrice] = useState(250);
  const [newCategory, setNewCategory] = useState<Category>("outerwear");
  const [newGender, setNewGender] = useState<Gender>("unisex");
  const [newColorName, setNewColorName] = useState("Midnight Obsidian");
  const [newColorHex, setNewColorHex] = useState("#111827");
  const [newImageUrl, setNewImageUrl] = useState("https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=1200");

  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleStockChange = (productId: string, size: Size, newStock: number) => {
    updateProductStock(productId, size, Math.max(0, newStock));
  };

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;

    const slug = newName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

    const newProd: Product = {
      id: `prod-${Date.now()}`,
      slug,
      name: newName,
      tagline: newTagline || "Bespoke seasonal atelier creation",
      description: newDescription || "Handcrafted with premium natural fibers and architectural tailoring.",
      price: Number(newPrice),
      gender: newGender,
      category: newCategory,
      featured: true,
      isNew: true,
      isBestseller: false,
      material: "100% Ethical Virgin Wool",
      careInstructions: ["Dry clean only"],
      sustainability: "Responsible Wool Standard (RWS) certified.",
      fitInfo: "Designed for a modern tailored drape.",
      colors: [
        {
          name: newColorName,
          hex: newColorHex,
          images: [newImageUrl],
        },
      ],
      sizes: [
        { size: "XS", stock: 5 },
        { size: "S", stock: 10 },
        { size: "M", stock: 15 },
        { size: "L", stock: 10 },
        { size: "XL", stock: 5 },
      ],
      completeTheLookProductIds: [],
      rating: 5.0,
      reviewCount: 0,
      reviews: [],
      tags: ["new", "atelier", newCategory],
    };

    addProduct(newProd);
    showToast(`New garment "${newName}" added to atelier catalog!`, "success", "PRODUCT CREATED");
    setIsAddModalOpen(false);
    setNewName("");
    setNewTagline("");
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white pb-24">
      {/* Header */}
      <div className="bg-zinc-900 border-b border-zinc-800 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 text-xs text-amber-400 hover:text-amber-300 font-semibold mb-2"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Executive Suite</span>
            </Link>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight">
              Garment Inventory & Size Matrix
            </h1>
            <p className="text-xs text-zinc-400 mt-1">
              Adjust size stock levels in real time to simulate inventory changes for clients.
            </p>
          </div>

          <button
            onClick={() => setIsAddModalOpen(true)}
            className="bg-amber-500 hover:bg-amber-400 text-zinc-950 text-xs font-bold px-4 py-2.5 rounded-xl transition-all shadow-sm flex items-center gap-1.5 self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            <span>Add New Garment</span>
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-6">
        {/* Search */}
        <div className="flex items-center gap-3 max-w-md bg-zinc-900 border border-zinc-800 rounded-2xl px-3.5 py-2">
          <Search className="w-4 h-4 text-zinc-400" />
          <input
            type="text"
            placeholder="Search catalog by name or category..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent text-xs text-white placeholder:text-zinc-500 focus:outline-none flex-1"
          />
        </div>

        {/* Product Matrix Table */}
        <div className="bg-zinc-900/80 border border-zinc-800 rounded-3xl overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-zinc-900 text-zinc-500 font-semibold uppercase tracking-wider border-b border-zinc-800">
                <tr>
                  <th className="py-3.5 px-4">Garment</th>
                  <th className="py-3.5 px-4">Category</th>
                  <th className="py-3.5 px-4">Price</th>
                  <th className="py-3.5 px-4 text-center">Stock by Size (XS - XXL)</th>
                  <th className="py-3.5 px-4 text-right">Total Units</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/60 text-zinc-300">
                {filteredProducts.map((product) => {
                  const totalUnits = product.sizes.reduce((acc, s) => acc + s.stock, 0);

                  return (
                    <tr key={product.id} className="hover:bg-zinc-800/40 transition-colors">
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-3">
                          <div className="relative w-12 h-14 rounded-xl overflow-hidden bg-zinc-800 shrink-0">
                            <Image
                              src={product.colors[0].images[0]}
                              alt={product.name}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <div>
                            <Link
                              href={`/product/${product.slug}`}
                              className="font-bold text-white hover:text-amber-400 transition-colors line-clamp-1"
                            >
                              {product.name}
                            </Link>
                            <span className="text-[10px] text-zinc-400 capitalize">
                              {product.gender}
                            </span>
                          </div>
                        </div>
                      </td>

                      <td className="py-4 px-4 uppercase font-semibold text-zinc-400">
                        {product.category}
                      </td>

                      <td className="py-4 px-4 font-bold text-white">
                        {formatPrice(product.price, currency)}
                      </td>

                      <td className="py-4 px-4">
                        <div className="flex items-center justify-center gap-1.5 flex-wrap">
                          {product.sizes.map((s) => (
                            <div
                              key={s.size}
                              className="flex flex-col items-center bg-zinc-950 border border-zinc-800 rounded-lg p-1 min-w-[42px]"
                            >
                              <span className="text-[9px] font-mono text-zinc-500 font-bold">
                                {s.size}
                              </span>
                              <input
                                type="number"
                                min="0"
                                max="99"
                                value={s.stock}
                                onChange={(e) =>
                                  handleStockChange(product.id, s.size, parseInt(e.target.value) || 0)
                                }
                                className={`w-9 text-center bg-transparent text-xs font-bold focus:outline-none focus:ring-1 focus:ring-amber-400 rounded ${
                                  s.stock <= 2
                                    ? "text-rose-400"
                                    : "text-white"
                                }`}
                              />
                            </div>
                          ))}
                        </div>
                      </td>

                      <td className="py-4 px-4 text-right">
                        <span
                          className={`font-mono font-bold px-2 py-0.5 rounded-md ${
                            totalUnits <= 5
                              ? "bg-rose-950/60 text-rose-300 border border-rose-800/60"
                              : "bg-zinc-800 text-zinc-200"
                          }`}
                        >
                          {totalUnits} units
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Add New Product Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl animate-in zoom-in-95 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-zinc-800 mb-4">
              <h3 className="font-serif text-xl font-bold text-white">
                Add New Garment to Catalog
              </h3>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="p-1 text-zinc-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateProduct} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-zinc-300 mb-1">
                  Garment Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Sculpted Alpaca Wrap Cardigan"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-2.5 text-white"
                />
              </div>

              <div>
                <label className="block font-bold text-zinc-300 mb-1">
                  Editorial Tagline
                </label>
                <input
                  type="text"
                  placeholder="e.g. 100% Peruvian alpaca with horn pin closure"
                  value={newTagline}
                  onChange={(e) => setNewTagline(e.target.value)}
                  className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-2.5 text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-zinc-300 mb-1">
                    Price ($ USD) *
                  </label>
                  <input
                    type="number"
                    required
                    value={newPrice}
                    onChange={(e) => setNewPrice(Number(e.target.value))}
                    className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-2.5 text-white"
                  />
                </div>
                <div>
                  <label className="block font-bold text-zinc-300 mb-1">
                    Category *
                  </label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as Category)}
                    className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-2.5 text-white capitalize"
                  >
                    <option value="outerwear">Outerwear</option>
                    <option value="knitwear">Knitwear</option>
                    <option value="tops">Tops</option>
                    <option value="bottoms">Bottoms</option>
                    <option value="dresses">Dresses</option>
                    <option value="footwear">Footwear</option>
                    <option value="accessories">Accessories</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold text-zinc-300 mb-1">
                  Primary Color Name & Hex
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newColorName}
                    onChange={(e) => setNewColorName(e.target.value)}
                    placeholder="e.g. Midnight Obsidian"
                    className="flex-1 bg-zinc-800 border border-zinc-700 rounded-xl p-2.5 text-white"
                  />
                  <input
                    type="color"
                    value={newColorHex}
                    onChange={(e) => setNewColorHex(e.target.value)}
                    className="w-10 h-10 p-1 bg-zinc-800 border border-zinc-700 rounded-xl cursor-pointer"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-zinc-300 mb-1">
                  Unsplash Image URL
                </label>
                <input
                  type="url"
                  value={newImageUrl}
                  onChange={(e) => setNewImageUrl(e.target.value)}
                  className="w-full bg-zinc-800 border border-zinc-700 rounded-xl p-2.5 text-white text-[11px]"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-zinc-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold px-5 py-2.5 rounded-xl uppercase tracking-wider"
                >
                  Add Garment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
