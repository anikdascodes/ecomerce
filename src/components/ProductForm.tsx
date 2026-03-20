"use client";

import { useState } from "react";
import { MessageCircle, Minus, Plus, Ruler, X } from "lucide-react";
import { Product } from "@/data/products";
import { buildProductMessage, createWhatsAppLink } from "@/lib/whatsapp";
import { siteConfig, sizeGuides } from "@/data/site";

interface ProductFormProps {
  product: Product;
}

export default function ProductForm({ product }: ProductFormProps) {
  const [selectedSize, setSelectedSize] = useState<string | null>(
    product.sizes.length === 1 ? product.sizes[0] : null,
  );
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const sizeGuide = sizeGuides[product.category];

  const handleOrder = () => {
    if (!selectedSize) {
      setError("Select a size before starting the WhatsApp order.");
      return;
    }

    const currentPath = window.location.pathname;
    const whatsappUrl = createWhatsAppLink(
      buildProductMessage(product, {
        intent: "order",
        size: selectedSize,
        quantity,
        note: message,
        productPath: currentPath,
      }),
    );

    setError(null);
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="panel-card mt-8 flex flex-col gap-7 rounded-[2rem] border border-border/60 p-6 soft-shadow md:p-7">
      <div>
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-sm font-semibold uppercase tracking-[0.22em] text-foreground">
            Select size
          </h3>
          <button
            onClick={() => setIsSizeGuideOpen(true)}
            className="inline-flex items-center gap-2 text-xs text-muted-foreground transition-colors hover:text-foreground"
          >
            <Ruler className="h-3.5 w-3.5" />
            Size guide
          </button>
        </div>
        <div className="mb-4 flex flex-wrap gap-2">
          <span className="panel-soft rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">
            {product.fit}
          </span>
          <span className="panel-soft rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">
            {product.availability}
            {product.unitsLeft ? ` · ${product.unitsLeft} left` : ""}
          </span>
        </div>
        <div className="flex flex-wrap gap-3">
          {product.sizes.map((size) => {
            const isSelected = selectedSize === size;

            return (
              <button
                key={size}
                onClick={() => {
                  setSelectedSize(size);
                  setError(null);
                }}
                className={`rounded-full px-5 py-3 text-sm font-semibold transition-all ${
                  isSelected
                    ? "bg-primary text-primary-foreground"
                    : "panel-soft border border-border text-foreground hover:border-foreground"
                }`}
              >
                {size}
              </button>
            );
          })}
        </div>
        {error && <p className="mt-3 text-sm text-red-600">{error}</p>}
      </div>

      <div>
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-sm font-semibold uppercase tracking-[0.22em] text-foreground">
            Quantity
          </h3>
          <p className="text-xs text-muted-foreground">{product.leadTime}</p>
        </div>
        <div className="panel-soft inline-flex items-center gap-4 rounded-full border border-border px-3 py-2">
          <button
            onClick={() => setQuantity((current) => Math.max(1, current - 1))}
            className="rounded-full p-2 text-foreground transition-colors hover:bg-white"
            aria-label="Decrease quantity"
          >
            <Minus className="h-4 w-4" />
          </button>
          <span className="min-w-6 text-center text-sm font-semibold">
            {quantity}
          </span>
          <button
            onClick={() => setQuantity((current) => Math.min(5, current + 1))}
            className="rounded-full p-2 text-foreground transition-colors hover:bg-white"
            aria-label="Increase quantity"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div>
        <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-foreground">
          Add notes
        </h3>
        <textarea
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="Example: Need this before April 5, or please suggest a matching stole."
          className="panel-strong min-h-[110px] w-full rounded-[1.4rem] border border-border p-4 text-sm leading-6 text-foreground outline-none transition-colors focus:border-foreground"
        />
      </div>

      <button
        onClick={handleOrder}
        className="inline-flex items-center justify-center gap-3 rounded-full bg-[#25D366] px-6 py-4 text-base font-semibold text-white shadow-[0_18px_45px_rgba(37,211,102,0.18)] transition-transform hover:-translate-y-0.5"
      >
        <MessageCircle className="h-5 w-5" />
        Place order on WhatsApp
      </button>

      <p className="text-sm leading-6 text-muted-foreground">
        {siteConfig.responsePromise}
      </p>

      {isSizeGuideOpen && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center bg-black/45 px-4">
          <div className="panel-card max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[2rem] border border-border/60 p-6 soft-shadow md:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.28em] text-muted-foreground">
                  Size guide
                </p>
                <h3 className="mt-2 font-display text-5xl leading-none text-foreground">
                  {sizeGuide.title}
                </h3>
                <p className="mt-4 max-w-2xl text-sm leading-7 text-muted-foreground">
                  {sizeGuide.description}
                </p>
              </div>
              <button
                onClick={() => setIsSizeGuideOpen(false)}
                className="rounded-full border border-border p-2 text-foreground transition-colors hover:border-foreground"
                aria-label="Close size guide"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-8 overflow-x-auto">
              <table className="min-w-full border-separate border-spacing-y-3">
                <thead>
                  <tr>
                    <th className="px-4 py-3 text-left text-xs uppercase tracking-[0.24em] text-muted-foreground">
                      Measurement
                    </th>
                    {sizeGuide.headers.map((header) => (
                      <th
                        key={header}
                        className="px-4 py-3 text-left text-xs uppercase tracking-[0.24em] text-muted-foreground"
                      >
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {sizeGuide.rows.map((row) => (
                    <tr key={row.label}>
                      <td className="panel-soft rounded-l-[1.2rem] px-4 py-4 text-sm font-semibold text-foreground">
                        {row.label}
                      </td>
                      {row.values.map((value, index) => (
                        <td
                          key={`${row.label}-${sizeGuide.headers[index]}`}
                          className={`panel-soft px-4 py-4 text-sm text-muted-foreground ${
                            index === row.values.length - 1
                              ? "rounded-r-[1.2rem]"
                              : ""
                          }`}
                        >
                          {value}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-6 grid gap-3">
              {sizeGuide.notes.map((note) => (
                <div
                  key={note}
                  className="panel-soft rounded-[1.4rem] border border-border/60 px-4 py-4 text-sm leading-6 text-muted-foreground"
                >
                  {note}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
