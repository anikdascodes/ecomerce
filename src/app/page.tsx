import Link from "next/link";
import {
  ArrowRight,
  Check,
  MessageCircle,
  PhoneCall,
  Sparkles,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import StoreImage from "@/components/StoreImage";
import { featuredProductIds, products } from "@/data/products";
import {
  homeCollections,
  homeSellingPoints,
  orderingSteps,
  testimonials,
} from "@/data/store";
import { siteConfig } from "@/data/site";
import { createWhatsAppLink } from "@/lib/whatsapp";

const featuredProducts = featuredProductIds
  .map((id) => products.find((product) => product.id === id))
  .filter((product): product is (typeof products)[number] => Boolean(product));

export default function Home() {
  const salesLink = createWhatsAppLink(siteConfig.primaryWhatsAppMessage);

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <section className="container mx-auto px-4 pb-16 pt-8 md:pb-24 md:pt-14">
          <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-8">
              <div className="panel-card inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-xs uppercase tracking-[0.28em] text-muted-foreground">
                <Sparkles className="h-3.5 w-3.5 text-accent" />
                {siteConfig.homepageKicker}
              </div>
              <div className="space-y-5">
                <h1 className="max-w-4xl font-display text-6xl leading-[0.92] text-foreground md:text-7xl lg:text-8xl">
                  {siteConfig.homepageTitle}
                </h1>
                <p className="max-w-2xl text-lg leading-8 text-muted-foreground md:text-xl">
                  {siteConfig.homepageDescription}
                </p>
              </div>

              <div className="flex flex-col gap-4 sm:flex-row">
                <Link
                  href="/category/women"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-4 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
                >
                  Explore Collections
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={salesLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-white px-7 py-4 text-sm font-semibold text-foreground transition-transform hover:-translate-y-0.5"
                >
                  <MessageCircle className="h-4 w-4 text-[#25D366]" />
                  Start WhatsApp Selling Flow
                </a>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                {[
                  "Editorial landing page for branding first",
                  "Distinct Men, Women, and Children shopping journeys",
                  "Product pages built to close orders on WhatsApp",
                ].map((item) => (
                  <div
                    key={item}
                    className="panel-card rounded-[1.8rem] border border-border/60 px-5 py-5 soft-shadow"
                  >
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 rounded-full bg-primary/8 p-2">
                        <Check className="h-4 w-4 text-foreground" />
                      </span>
                      <p className="text-sm leading-6 text-muted-foreground">
                        {item}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-[0.8fr_1fr]">
              <div className="flex flex-col gap-4 md:pt-16">
                <div className="relative min-h-[220px] overflow-hidden rounded-[2.2rem]">
                  <StoreImage
                    src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1200"
                    alt="ClothVerse boutique display"
                    fallbackSrc="/placeholders/storefront.svg"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </div>
                <div className="panel-card rounded-[2rem] border border-border/60 p-6 soft-shadow">
                  <p className="text-xs uppercase tracking-[0.28em] text-muted-foreground">
                    Conversion note
                  </p>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">
                    Instead of forcing a cart, the template captures buyer
                    intent with direct WhatsApp messaging, faster replies, and
                    lower checkout friction for boutique brands.
                  </p>
                </div>
              </div>

              <div className="relative min-h-[520px] overflow-hidden rounded-[2.6rem] soft-shadow">
                <StoreImage
                  src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=1500"
                  alt="Editorial womenswear styling"
                  fallbackSrc="/placeholders/women-fashion.svg"
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1e1208]/75 via-[#1e1208]/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-7 text-white">
                  <p className="text-xs uppercase tracking-[0.3em] text-white/70">
                    Built for boutique fashion
                  </p>
                  <h2 className="mt-3 font-display text-5xl leading-none">
                    Premium presentation without a heavy checkout stack.
                  </h2>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 py-16 md:py-24">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                Shop by collection
              </p>
              <h2 className="mt-3 font-display text-5xl leading-none">
                Each collection now carries its own sales story.
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-7 text-muted-foreground">
              The category pages are no longer clones. Each one is tuned for the
              buyer behavior of that segment and routes shoppers deeper into
              products with better context.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {homeCollections.map((collection) => (
              <Link
                key={collection.slug}
                href={`/category/${collection.slug}`}
                className="group relative min-h-[430px] overflow-hidden rounded-[2.2rem] soft-shadow"
              >
                <StoreImage
                  src={collection.image}
                  alt={collection.title}
                  fallbackSrc={
                    collection.slug === "men"
                      ? "/placeholders/men-fashion.svg"
                      : collection.slug === "women"
                        ? "/placeholders/women-fashion.svg"
                        : "/placeholders/children-fashion.svg"
                  }
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-7 text-white">
                  <h3 className="font-display text-5xl leading-none">
                    {collection.title}
                  </h3>
                  <p className="mt-3 max-w-sm text-sm leading-6 text-white/80">
                    {collection.description}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold">
                    Enter collection
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="section-band py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="grid gap-6 lg:grid-cols-3">
              {homeSellingPoints.map((point) => (
                <div
                  key={point.title}
                  className="panel-card rounded-[2rem] border border-border/60 p-8 soft-shadow"
                >
                  <p className="text-xs uppercase tracking-[0.28em] text-muted-foreground">
                    Sell better
                  </p>
                  <h3 className="mt-4 font-display text-4xl leading-none text-foreground">
                    {point.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-muted-foreground">
                    {point.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 py-16 md:py-24">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                Featured edit
              </p>
              <h2 className="mt-3 font-display text-5xl leading-none">
                A lighter homepage grid keeps the focus on brand while still
                surfacing hero products.
              </h2>
            </div>
            <a
              href={salesLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-foreground"
            >
              <PhoneCall className="h-4 w-4" />
              Ask for the current bestseller list
            </a>
          </div>

          <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 xl:grid-cols-4">
            {featuredProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        </section>

        <section className="container mx-auto px-4 pb-16 md:pb-24">
          <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="panel-card rounded-[2.4rem] border border-border/60 p-8 soft-shadow md:p-10">
              <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                How the sale closes
              </p>
              <div className="mt-8 grid gap-6">
                {orderingSteps.map((step) => (
                  <div
                    key={step.step}
                    className="grid gap-3 border-b border-border/70 pb-6 last:border-b-0 last:pb-0 md:grid-cols-[90px_1fr]"
                  >
                    <span className="font-display text-4xl leading-none text-accent">
                      {step.step}
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold text-foreground">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-sm leading-7 text-muted-foreground">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-6">
              {testimonials.map((testimonial) => (
                <div
                  key={testimonial.author}
                  className="rounded-[2.2rem] border border-border/60 bg-[#231913] p-8 text-white soft-shadow"
                >
                  <p className="font-display text-4xl leading-tight">
                    &ldquo;{testimonial.quote}&rdquo;
                  </p>
                  <p className="mt-6 text-sm font-semibold">
                    {testimonial.author}
                  </p>
                  <p className="text-sm text-white/70">{testimonial.role}</p>
                </div>
              ))}
              <div className="panel-card rounded-[2.2rem] border border-border/60 p-8">
                <p className="text-sm leading-7 text-muted-foreground">
                  {siteConfig.responsePromise}
                </p>
                <a
                  href={salesLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 rounded-full border border-border bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground"
                >
                  <MessageCircle className="h-4 w-4" />
                  Open WhatsApp Consultation
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
