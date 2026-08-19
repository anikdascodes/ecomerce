"use client";

import React, { useState, useEffect, use } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { useStore } from "@/context/StoreContext";
import { formatPrice } from "@/lib/utils";
import { Size } from "@/types";
import {
  Star,
  ShoppingBag,
  Heart,
  Truck,
  RotateCcw,
  ShieldCheck,
  Ruler,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Check,
  Feather,
  Leaf,
  Plus,
  Share2,
} from "lucide-react";
import SizeGuideModal from "@/components/product/SizeGuideModal";
import CompleteTheLook from "@/components/product/CompleteTheLook";
import ProductCard from "@/components/shop/ProductCard";
import { useToast } from "@/context/ToastContext";

export default function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = use(params);
  const { slug } = resolvedParams;

  const {
    getProductBySlug,
    products,
    currency,
    addToCart,
    toggleWishlist,
    isInWishlist,
  } = useStore();

  const { showToast } = useToast();

  const product = getProductBySlug(slug);

  const [selectedColorIndex, setSelectedColorIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState<Size | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);

  // Accordion states
  const [openAccordions, setOpenAccordions] = useState<Record<string, boolean>>({
    materials: true,
    care: false,
    shipping: false,
    sustainability: false,
  });

  // Review Form Modal state
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [reviewName, setReviewName] = useState("");
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewTitle, setReviewTitle] = useState("");
  const [reviewComment, setReviewComment] = useState("");

  // Set default in-stock size when product loads
  useEffect(() => {
    if (product) {
      const inStock = product.sizes.find((s) => s.stock > 0);
      setSelectedSize(inStock ? inStock.size : product.sizes[0]?.size);
      setSelectedColorIndex(0);
      setActiveImageIndex(0);
      setQuantity(1);
    }
  }, [product]);

  if (!product) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-8 text-center">
        <h2 className="font-serif text-2xl font-bold mb-2">Garment Not Found</h2>
        <p className="text-xs text-zinc-500 mb-6">
          The requested archival piece may have moved or been updated.
        </p>
        <Link
          href="/shop"
          className="bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 font-bold text-xs uppercase px-6 py-3 rounded-full"
        >
          Return to Catalog
        </Link>
      </div>
    );
  }

  const currentColor = product.colors[selectedColorIndex] || product.colors[0];
  const activeImage = currentColor.images[activeImageIndex] || currentColor.images[0];
  const wishlisted = isInWishlist(product.id);

  const selectedSizeObj = product.sizes.find((s) => s.size === selectedSize);
  const availableStock = selectedSizeObj ? selectedSizeObj.stock : 0;
  const isOutOfStock = availableStock <= 0;

  const toggleAccordion = (key: string) => {
    setOpenAccordions((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleAddToCart = () => {
    if (!selectedSize) return;
    addToCart(
      product,
      currentColor.name,
      currentColor.hex,
      selectedSize,
      quantity,
      activeImage
    );
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: product.name,
        text: product.tagline,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      showToast("Garment link copied to clipboard!", "info");
    }
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewName || !reviewComment) return;

    showToast("Thank you! Your verified client review has been recorded.", "success", "REVIEW RECORDED");
    setIsReviewModalOpen(false);
    setReviewName("");
    setReviewTitle("");
    setReviewComment("");
  };

  // Related products from same category
  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 pb-20">
      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 border-b border-zinc-100 dark:border-zinc-800/80">
        <div className="flex items-center gap-2 text-[11px] uppercase tracking-wider text-zinc-500">
          <Link href="/" className="hover:text-zinc-900 dark:hover:text-white">
            Atelier
          </Link>
          <span>/</span>
          <Link href={`/shop?gender=${product.gender}`} className="hover:text-zinc-900 dark:hover:text-white capitalize">
            {product.gender}
          </Link>
          <span>/</span>
          <Link href={`/shop?category=${product.category}`} className="hover:text-zinc-900 dark:hover:text-white capitalize">
            {product.category}
          </Link>
          <span>/</span>
          <span className="text-zinc-900 dark:text-zinc-100 font-semibold truncate max-w-xs">
            {product.name}
          </span>
        </div>
      </nav>

      {/* Main Product Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left: Gallery (7 Cols) */}
          <div className="lg:col-span-7 space-y-4">
            {/* Primary Display with Zoom Effect */}
            <div className="relative aspect-[3/4] w-full rounded-3xl overflow-hidden bg-zinc-100 dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 shadow-sm group">
              <Image
                src={activeImage}
                alt={product.name}
                fill
                priority
                className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
              />

              {/* Badges */}
              <div className="absolute top-4 left-4 flex flex-col gap-1.5 z-10 pointer-events-none">
                {product.isNew && (
                  <span className="bg-zinc-950 text-white text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full shadow-md">
                    SS26 Runway Edition
                  </span>
                )}
                {product.isBestseller && (
                  <span className="bg-amber-500 text-zinc-950 text-[10px] font-bold tracking-wider uppercase px-2.5 py-0.5 rounded-full shadow-md">
                    Bestseller
                  </span>
                )}
              </div>

              {/* Share & Wishlist Floating Icons */}
              <div className="absolute top-4 right-4 flex items-center gap-2 z-10">
                <button
                  onClick={handleShare}
                  className="p-2.5 rounded-full bg-white/80 dark:bg-black/60 backdrop-blur-md text-zinc-700 dark:text-zinc-300 hover:bg-white dark:hover:bg-black transition-colors"
                  aria-label="Share garment"
                >
                  <Share2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => toggleWishlist(product.id)}
                  className={`p-2.5 rounded-full backdrop-blur-md transition-all ${
                    wishlisted
                      ? "bg-red-500 text-white shadow-md"
                      : "bg-white/80 dark:bg-black/60 text-zinc-700 dark:text-zinc-300 hover:bg-white dark:hover:bg-black hover:text-red-500"
                  }`}
                  aria-label="Wishlist"
                >
                  <Heart className={`w-4 h-4 ${wishlisted ? "fill-white" : ""}`} />
                </button>
              </div>
            </div>

            {/* Thumbnail Strip */}
            {currentColor.images.length > 1 && (
              <div className="flex items-center gap-3 overflow-x-auto pb-2">
                {currentColor.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative w-20 h-24 rounded-2xl overflow-hidden border-2 transition-all shrink-0 ${
                      activeImageIndex === idx
                        ? "border-zinc-950 dark:border-white scale-105 shadow-md"
                        : "border-transparent opacity-60 hover:opacity-100"
                    }`}
                  >
                    <Image src={img} alt="Thumbnail view" fill className="object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Garment Information & Add-to-Bag (5 Cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              {/* Category & Ratings */}
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-xs uppercase tracking-widest font-bold text-amber-600 dark:text-amber-400">
                  {product.gender} • {product.category}
                </span>
                {product.reviewCount > 0 && (
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span>{product.rating.toFixed(1)}</span>
                    <span className="text-zinc-400 underline">({product.reviewCount} client reviews)</span>
                  </div>
                )}
              </div>

              {/* Title & Tagline */}
              <h1 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white">
                {product.name}
              </h1>
              <p className="text-xs sm:text-sm text-zinc-500 mt-1.5 leading-relaxed">
                {product.tagline}
              </p>

              {/* Price & BNPL */}
              <div className="my-5 p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800">
                <div className="flex items-baseline gap-3">
                  <span className="text-2xl sm:text-3xl font-bold text-zinc-950 dark:text-white">
                    {formatPrice(product.price, currency)}
                  </span>
                  {product.compareAtPrice && (
                    <span className="text-sm line-through text-zinc-400 font-medium">
                      {formatPrice(product.compareAtPrice, currency)}
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-zinc-500 mt-1.5">
                  Or 4 interest-free installments of{" "}
                  <strong className="text-zinc-800 dark:text-zinc-200">
                    {formatPrice(product.price / 4, currency)}
                  </strong>{" "}
                  with <span className="font-bold text-pink-500">Klarna</span> or{" "}
                  <span className="font-bold text-cyan-500">Afterpay</span>.
                </p>
              </div>

              {/* Color Swatches */}
              <div className="mb-6">
                <div className="flex items-center justify-between text-xs mb-2.5">
                  <span className="font-bold text-zinc-900 dark:text-white">
                    Color: <span className="font-normal text-zinc-500">{currentColor.name}</span>
                  </span>
                  <span className="text-zinc-400 text-[11px]">{product.colors.length} shades available</span>
                </div>
                <div className="flex items-center gap-3">
                  {product.colors.map((c, idx) => (
                    <button
                      key={c.name}
                      onClick={() => {
                        setSelectedColorIndex(idx);
                        setActiveImageIndex(0);
                      }}
                      className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all ${
                        selectedColorIndex === idx
                          ? "ring-2 ring-zinc-950 dark:ring-white ring-offset-2 scale-110 border-transparent shadow-sm"
                          : "border-black/20 hover:scale-105"
                      }`}
                      style={{ backgroundColor: c.hex }}
                      title={c.name}
                    >
                      {selectedColorIndex === idx && (
                        <Check className={`w-4 h-4 ${c.hex === "#FFFFFF" || c.hex === "#F5F5DC" || c.hex === "#F7E7CE" ? "text-black" : "text-white"}`} />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Size Selector & Size Guide Trigger */}
              <div className="mb-6">
                <div className="flex items-center justify-between text-xs mb-2.5">
                  <span className="font-bold text-zinc-900 dark:text-white">
                    Select Size
                  </span>
                  <button
                    onClick={() => setIsSizeGuideOpen(true)}
                    className="flex items-center gap-1 text-zinc-500 hover:text-zinc-900 dark:hover:text-white underline font-semibold text-[11px]"
                  >
                    <Ruler className="w-3.5 h-3.5 text-amber-500" />
                    <span>Size & Measurement Guide</span>
                  </button>
                </div>

                <div className="grid grid-cols-4 sm:grid-cols-5 gap-2">
                  {product.sizes.map((s) => {
                    const isSelected = selectedSize === s.size;
                    const disabled = s.stock <= 0;
                    return (
                      <button
                        key={s.size}
                        disabled={disabled}
                        onClick={() => setSelectedSize(s.size)}
                        className={`py-3 rounded-xl text-xs font-semibold border transition-all relative ${
                          isSelected
                            ? "bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 border-zinc-950 dark:border-white shadow-md scale-102"
                            : disabled
                            ? "bg-zinc-100 dark:bg-zinc-800/40 text-zinc-400 border-zinc-200 dark:border-zinc-800 line-through cursor-not-allowed opacity-50"
                            : "bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-200 border-zinc-200 dark:border-zinc-700 hover:border-zinc-400"
                        }`}
                      >
                        <span>{s.size}</span>
                        {s.stock > 0 && s.stock <= 3 && (
                          <span className="block text-[8px] text-rose-500 font-bold -mt-0.5">
                            {s.stock} left
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
                {product.fitInfo && (
                  <p className="text-[11px] text-zinc-500 mt-2 italic">
                    💡 Fit note: {product.fitInfo}
                  </p>
                )}
              </div>

              {/* Quantity & Add to Bag Actions */}
              <div className="space-y-3 pt-2">
                <div className="flex items-center gap-3">
                  {/* Quantity */}
                  <div className="flex items-center border border-zinc-200 dark:border-zinc-700 rounded-xl bg-zinc-50 dark:bg-zinc-900 px-2 py-1">
                    <button
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="p-2 text-zinc-500 hover:text-black dark:hover:text-white"
                    >
                      -
                    </button>
                    <span className="px-3 text-xs font-bold text-zinc-900 dark:text-white">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity((q) => Math.min(availableStock, q + 1))}
                      disabled={quantity >= availableStock}
                      className="p-2 text-zinc-500 hover:text-black dark:hover:text-white disabled:opacity-30"
                    >
                      +
                    </button>
                  </div>

                  {/* Main Add Button */}
                  <button
                    disabled={isOutOfStock || !selectedSize}
                    onClick={handleAddToCart}
                    className="flex-1 bg-zinc-950 hover:bg-zinc-800 dark:bg-white dark:hover:bg-zinc-200 text-white dark:text-zinc-950 font-bold py-4 px-6 rounded-xl text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all shadow-lg disabled:opacity-40 disabled:cursor-not-allowed group"
                  >
                    <ShoppingBag className="w-4 h-4 group-hover:scale-110 transition-transform" />
                    <span>
                      {isOutOfStock
                        ? "Sold Out"
                        : `Add to Bag • ${formatPrice(product.price * quantity, currency)}`}
                    </span>
                  </button>
                </div>

                {/* Direct 1-Click Buy Now */}
                <Link
                  href="/checkout"
                  onClick={() => {
                    if (selectedSize) {
                      addToCart(
                        product,
                        currentColor.name,
                        currentColor.hex,
                        selectedSize,
                        quantity,
                        activeImage
                      );
                    }
                  }}
                  className="w-full bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold py-3 px-4 rounded-xl text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-colors shadow-sm"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Instant 1-Click Express Checkout</span>
                </Link>
              </div>

              {/* Value Guarantees */}
              <div className="grid grid-cols-2 gap-3 my-6 pt-4 border-t border-zinc-200 dark:border-zinc-800 text-xs text-zinc-500">
                <div className="flex items-center gap-2">
                  <Truck className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Complimentary Shipping Over $150</span>
                </div>
                <div className="flex items-center gap-2">
                  <RotateCcw className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>30-Day Doorstep Returns</span>
                </div>
              </div>

              {/* Accordions (Materials, Care, Shipping, Sustainability) */}
              <div className="border-t border-zinc-200 dark:border-zinc-800 divide-y divide-zinc-200 dark:divide-zinc-800 text-xs">
                {/* Materials Accordion */}
                <div className="py-3">
                  <button
                    onClick={() => toggleAccordion("materials")}
                    className="w-full flex items-center justify-between text-left font-bold uppercase tracking-wider text-zinc-900 dark:text-white"
                  >
                    <span>Fabric Composition & Description</span>
                    {openAccordions.materials ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>
                  {openAccordions.materials && (
                    <div className="mt-2 text-zinc-600 dark:text-zinc-400 space-y-2 leading-relaxed animate-in fade-in">
                      <p>{product.description}</p>
                      <p className="font-semibold text-zinc-900 dark:text-zinc-200">
                        Composition: {product.material}
                      </p>
                    </div>
                  )}
                </div>

                {/* Care Instructions Accordion */}
                <div className="py-3">
                  <button
                    onClick={() => toggleAccordion("care")}
                    className="w-full flex items-center justify-between text-left font-bold uppercase tracking-wider text-zinc-900 dark:text-white"
                  >
                    <span>Garment Longevity & Care</span>
                    {openAccordions.care ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>
                  {openAccordions.care && (
                    <ul className="mt-2 list-disc list-inside text-zinc-600 dark:text-zinc-400 space-y-1 animate-in fade-in">
                      {product.careInstructions.map((inst, i) => (
                        <li key={i}>{inst}</li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* Sustainability Accordion */}
                <div className="py-3">
                  <button
                    onClick={() => toggleAccordion("sustainability")}
                    className="w-full flex items-center justify-between text-left font-bold uppercase tracking-wider text-zinc-900 dark:text-white"
                  >
                    <span>Ethical Sourcing & Impact</span>
                    {openAccordions.sustainability ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>
                  {openAccordions.sustainability && (
                    <div className="mt-2 text-zinc-600 dark:text-zinc-400 leading-relaxed animate-in fade-in">
                      <p>{product.sustainability}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Complete the Look Upsell */}
        <CompleteTheLook currentProduct={product} />

        {/* Reviews Section */}
        <section className="my-16 pt-12 border-t border-zinc-200 dark:border-zinc-800">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-zinc-950 dark:text-white">
                Client Reviews & Verified Feedback
              </h3>
              <p className="text-xs text-zinc-500 mt-1">
                Authentic experiences from verified atelier purchasers.
              </p>
            </div>
            <button
              onClick={() => setIsReviewModalOpen(true)}
              className="bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded-full self-start sm:self-auto hover:bg-zinc-800 transition-colors"
            >
              Write a Review
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {product.reviews.length > 0 ? (
              product.reviews.map((rev) => (
                <div
                  key={rev.id}
                  className="p-5 rounded-2xl bg-zinc-50 dark:bg-zinc-900/40 border border-zinc-200 dark:border-zinc-800 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-xs text-zinc-900 dark:text-white">
                        {rev.author}
                      </span>
                      {rev.verified && (
                        <span className="text-[10px] text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full font-semibold flex items-center gap-1">
                          <Check className="w-3 h-3" /> Verified Buyer
                        </span>
                      )}
                    </div>
                    <span className="text-[10px] text-zinc-400">{rev.date}</span>
                  </div>

                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3.5 h-3.5 ${
                          i < rev.rating
                            ? "fill-amber-400 text-amber-400"
                            : "text-zinc-300 dark:text-zinc-700"
                        }`}
                      />
                    ))}
                    <span className="text-xs font-bold text-zinc-700 dark:text-zinc-300 ml-2">
                      {rev.title}
                    </span>
                  </div>

                  <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    &ldquo;{rev.comment}&rdquo;
                  </p>

                  <div className="flex items-center gap-3 pt-2 text-[10px] text-zinc-400 border-t border-zinc-200 dark:border-zinc-800">
                    <span>Size Purchased: <strong>{rev.sizePurchased}</strong></span>
                    <span>•</span>
                    <span>Fit: <strong>{rev.fitRating}</strong></span>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-2 py-8 text-center bg-zinc-50 dark:bg-zinc-900/30 rounded-2xl border border-zinc-200 dark:border-zinc-800">
                <p className="text-xs text-zinc-500">
                  Be the first to review this new seasonal runway piece.
                </p>
              </div>
            )}
          </div>
        </section>

        {/* Related Products Carousel */}
        {relatedProducts.length > 0 && (
          <section className="my-16 pt-12 border-t border-zinc-200 dark:border-zinc-800">
            <h3 className="font-serif text-2xl font-bold text-zinc-950 dark:text-white mb-6">
              You May Also Admire
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Size Guide Modal */}
      <SizeGuideModal
        isOpen={isSizeGuideOpen}
        onClose={() => setIsSizeGuideOpen(false)}
        category={product.category}
      />

      {/* Review Modal Form */}
      {isReviewModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl max-w-md w-full p-6 shadow-2xl animate-in zoom-in-95">
            <h3 className="font-serif text-xl font-bold text-zinc-950 dark:text-white mb-1">
              Write an Atelier Review
            </h3>
            <p className="text-xs text-zinc-500 mb-4">
              Share your fit and craftsmanship feedback on {product.name}.
            </p>

            <form onSubmit={handleReviewSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-zinc-700 dark:text-zinc-300 mb-1">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={reviewName}
                  onChange={(e) => setReviewName(e.target.value)}
                  placeholder="e.g. Victoria Sterling"
                  className="w-full bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl p-2.5 text-zinc-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block font-bold text-zinc-700 dark:text-zinc-300 mb-1">
                  Overall Rating
                </label>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      type="button"
                      key={star}
                      onClick={() => setReviewRating(star)}
                      className="p-1 text-amber-400 hover:scale-110 transition-transform"
                    >
                      <Star className={`w-5 h-5 ${star <= reviewRating ? "fill-amber-400" : "text-zinc-300 dark:text-zinc-700"}`} />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-bold text-zinc-700 dark:text-zinc-300 mb-1">
                  Review Headline
                </label>
                <input
                  type="text"
                  required
                  value={reviewTitle}
                  onChange={(e) => setReviewTitle(e.target.value)}
                  placeholder="e.g. Exceptional wool weight and drape"
                  className="w-full bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl p-2.5 text-zinc-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block font-bold text-zinc-700 dark:text-zinc-300 mb-1">
                  Detailed Experience
                </label>
                <textarea
                  rows={3}
                  required
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  placeholder="Describe the silhouette, fabric hand feel, and sizing..."
                  className="w-full bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl p-2.5 text-zinc-900 dark:text-white"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsReviewModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-zinc-500 hover:text-black dark:hover:text-white font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 px-5 py-2 rounded-xl font-bold uppercase tracking-wider"
                >
                  Submit Review
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
