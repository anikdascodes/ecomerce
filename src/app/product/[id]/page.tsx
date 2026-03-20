import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, RotateCcw, Shirt, Truck } from "lucide-react";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import ProductForm from "@/components/ProductForm";
import ProductCard from "@/components/ProductCard";
import StoreImage from "@/components/StoreImage";
import { products } from "@/data/products";
import { siteConfig } from "@/data/site";
import { buildProductMessage, createWhatsAppLink } from "@/lib/whatsapp";

const categorySlugs = {
  Men: "men",
  Women: "women",
  Children: "children",
} as const;

export async function generateStaticParams() {
  return products.map((product) => ({
    id: product.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const product = products.find((entry) => entry.id === id);

  if (!product) {
    return {
      title: `Product | ${siteConfig.brandName}`,
    };
  }

  return {
    title: `${product.name} | ${siteConfig.brandName}`,
    description: product.description,
    openGraph: {
      title: product.name,
      description: product.description,
      images: [product.images[0]],
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = products.find((entry) => entry.id === id);

  if (!product) {
    notFound();
  }

  const productPath = `/product/${product.id}`;
  const categoryPath = `/category/${categorySlugs[product.category]}`;
  const fallbackSrc =
    product.category === "Men"
      ? "/placeholders/men-fashion.svg"
      : product.category === "Women"
        ? "/placeholders/women-fashion.svg"
        : "/placeholders/children-fashion.svg";
  const relatedProducts = products
    .filter(
      (entry) => entry.id !== product.id && entry.category === product.category,
    )
    .slice(0, 4);
  const availabilityStyles = {
    "In Stock": "bg-emerald-50 text-emerald-700 border-emerald-200",
    "Low Stock": "bg-amber-50 text-amber-700 border-amber-200",
    "Made to Order": "bg-sky-50 text-sky-700 border-sky-200",
  } as const;

  const shippingLink = createWhatsAppLink(
    buildProductMessage(product, {
      intent: "shipping",
      productPath,
    }),
  );
  const returnsLink = createWhatsAppLink(
    buildProductMessage(product, {
      intent: "returns",
      productPath,
    }),
  );
  const stylingLink = createWhatsAppLink(
    buildProductMessage(product, {
      intent: "styling",
      productPath,
    }),
  );

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <div className="container mx-auto px-4 pb-16 pt-8 md:pb-24 md:pt-10">
          <div className="mb-8 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
            <Link href="/" className="transition-colors hover:text-foreground">
              Home
            </Link>
            <span>/</span>
            <Link
              href={categoryPath}
              className="transition-colors hover:text-foreground"
            >
              {product.category}
            </Link>
            <span>/</span>
            <span className="text-foreground">{product.name}</span>
          </div>

          <Link
            href={categoryPath}
            className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to {product.category}
          </Link>

          <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="grid gap-4 md:grid-cols-[1fr_0.58fr]">
              <div className="relative min-h-[520px] overflow-hidden rounded-[2.4rem] border border-border/60 bg-surface soft-shadow">
                {product.badge && (
                  <span className="absolute left-5 top-5 z-10 rounded-full bg-[#231913] px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-white">
                    {product.badge}
                  </span>
                )}
                <StoreImage
                  src={product.images[0]}
                  alt={product.name}
                  fallbackSrc={fallbackSrc}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>

              <div className="grid gap-4">
                {product.images.slice(1).map((image, index) => (
                  <div
                    key={image}
                    className="relative min-h-[250px] overflow-hidden rounded-[2rem] border border-border/60 bg-surface soft-shadow"
                  >
                    <StoreImage
                      src={image}
                      alt={`${product.name} view ${index + 2}`}
                      fallbackSrc={fallbackSrc}
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  </div>
                ))}
                <div className="panel-soft rounded-[2rem] border border-border/60 p-6">
                  <p className="text-xs uppercase tracking-[0.28em] text-muted-foreground">
                    Seller note
                  </p>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">
                    WhatsApp is the checkout path here, so the page is designed
                    to collect the details the seller actually needs before
                    confirming stock and delivery.
                  </p>
                </div>
              </div>
            </div>

            <div className="panel-card rounded-[2.6rem] border border-border/60 p-8 soft-shadow md:p-10">
              <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                {product.category} / {product.subcategory}
              </p>
              <h1 className="mt-3 font-display text-6xl leading-[0.92] text-foreground">
                {product.name}
              </h1>

              <div className="mt-5 flex flex-wrap items-end gap-3">
                <p className="text-3xl font-semibold text-foreground">
                  Rs. {product.price.toLocaleString("en-IN")}
                </p>
                <span
                  className={`rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] ${availabilityStyles[product.availability]}`}
                >
                  {product.availability}
                  {product.unitsLeft ? ` · ${product.unitsLeft} left` : ""}
                </span>
                {product.originalPrice && (
                  <>
                    <p className="text-lg text-muted-foreground line-through">
                      Rs. {product.originalPrice.toLocaleString("en-IN")}
                    </p>
                    <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-red-600">
                      {Math.round(
                        ((product.originalPrice - product.price) /
                          product.originalPrice) *
                          100,
                      )}
                      % off
                    </span>
                  </>
                )}
              </div>

              <p className="mt-6 text-base leading-8 text-muted-foreground">
                {product.description}
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                {[product.fabric, product.fit, product.leadTime].map((item) => (
                  <span
                    key={item}
                    className="panel-soft rounded-full border border-border px-4 py-2 text-xs uppercase tracking-[0.18em] text-muted-foreground"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {product.highlights.map((highlight) => (
                  <div
                    key={highlight}
                    className="panel-soft rounded-[1.5rem] border border-border/60 px-4 py-4 text-sm leading-6 text-muted-foreground"
                  >
                    {highlight}
                  </div>
                ))}
              </div>

              <div className="mt-8 grid gap-4 md:grid-cols-2">
                <div className="panel-soft rounded-[1.7rem] border border-border/60 p-5">
                  <p className="text-xs uppercase tracking-[0.24em] text-muted-foreground">
                    Lead time
                  </p>
                  <p className="mt-3 text-sm leading-7 text-foreground">
                    {product.leadTime}
                  </p>
                </div>
                <div className="panel-soft rounded-[1.7rem] border border-border/60 p-5">
                  <p className="text-xs uppercase tracking-[0.24em] text-muted-foreground">
                    Care instructions
                  </p>
                  <div className="mt-3 grid gap-2">
                    {product.care.map((careNote) => (
                      <p
                        key={careNote}
                        className="text-sm leading-7 text-foreground"
                      >
                        {careNote}
                      </p>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 border-y border-border/70 py-6">
                <p className="text-xs uppercase tracking-[0.28em] text-muted-foreground">
                  Need help before ordering?
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <a
                    href={shippingLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-4 py-3 text-sm font-semibold text-foreground transition-colors hover:border-[#25D366] hover:text-[#25D366]"
                  >
                    <Truck className="h-4 w-4" />
                    Ask about shipping
                  </a>
                  <a
                    href={returnsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-4 py-3 text-sm font-semibold text-foreground transition-colors hover:border-[#25D366] hover:text-[#25D366]"
                  >
                    <RotateCcw className="h-4 w-4" />
                    Ask about returns
                  </a>
                  <a
                    href={stylingLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-4 py-3 text-sm font-semibold text-foreground transition-colors hover:border-[#25D366] hover:text-[#25D366]"
                  >
                    <Shirt className="h-4 w-4" />
                    Ask for styling help
                  </a>
                </div>
              </div>

              <ProductForm key={product.id} product={product} />

              <div className="mt-6 rounded-[1.8rem] border border-border/60 bg-[#231913] px-6 py-5 text-white">
                <p className="text-sm leading-7 text-white/80">
                  {siteConfig.responsePromise}
                </p>
                <p className="mt-2 text-sm font-semibold">
                  WhatsApp / Call: {siteConfig.phoneDisplay}
                </p>
              </div>
            </div>
          </div>

          <section className="panel-soft mt-20 rounded-[2.6rem] border border-border/60 p-8 soft-shadow md:p-10">
            <div className="grid gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                  Why this product page converts better
                </p>
                <h2 className="mt-3 font-display text-5xl leading-none text-foreground">
                  Product details now support the seller instead of stopping at
                  visual merchandising.
                </h2>
              </div>
              <div className="grid gap-4 md:grid-cols-3">
                {[
                  "Size and quantity are captured before chat begins",
                  "Quick action links handle shipping, returns, and styling objections",
                  "WhatsApp CTA stays connected to the actual product page",
                ].map((item) => (
                  <div
                    key={item}
                    className="panel-strong rounded-[1.6rem] border border-border/60 px-5 py-5 text-sm leading-6 text-muted-foreground"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </section>

          {relatedProducts.length > 0 && (
            <section className="mt-20">
              <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                    Related products
                  </p>
                  <h2 className="mt-3 font-display text-5xl leading-none text-foreground">
                    Continue browsing the {product.category} collection.
                  </h2>
                </div>
                <Link
                  href={categoryPath}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-foreground"
                >
                  View full collection
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 xl:grid-cols-4">
                {relatedProducts.map((relatedProduct, index) => (
                  <ProductCard
                    key={relatedProduct.id}
                    product={relatedProduct}
                    index={index}
                  />
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
