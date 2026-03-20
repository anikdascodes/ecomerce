import type { Metadata } from "next";
import { ArrowRight, MessageCircle } from "lucide-react";
import CollectionBrowser from "@/components/CollectionBrowser";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import StoreImage from "@/components/StoreImage";
import { products } from "@/data/products";
import { categoryPages } from "@/data/store";
import { siteConfig } from "@/data/site";
import { buildCollectionMessage, createWhatsAppLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: `Women | ${siteConfig.brandName}`,
  description:
    "Browse the womenswear collection with premium product storytelling, stock states, and WhatsApp-first ordering.",
};

export default function WomenCategoryPage() {
  const content = categoryPages.women;
  const womenProducts = products.filter(
    (product) => product.category === "Women",
  );
  const salesLink = createWhatsAppLink(buildCollectionMessage(content.name));

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <section className="relative overflow-hidden pb-14 pt-8 md:pb-20 md:pt-12">
          <div className="container mx-auto px-4">
            <div className="relative min-h-[620px] overflow-hidden rounded-[2.8rem] soft-shadow">
              <StoreImage
                src={content.heroImage}
                alt={`${content.name} collection`}
                fallbackSrc="/placeholders/women-fashion.svg"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#1f140e]/85 via-[#1f140e]/35 to-transparent" />
              <div className="relative z-10 flex min-h-[620px] flex-col justify-between p-8 text-white md:p-12">
                <div className="max-w-2xl">
                  <p className="text-xs uppercase tracking-[0.3em] text-white/70">
                    {content.kicker}
                  </p>
                  <h1 className="mt-4 font-display text-6xl leading-[0.9] md:text-7xl">
                    {content.title}
                  </h1>
                  <p className="mt-5 text-lg leading-8 text-white/80">
                    {content.description}
                  </p>
                </div>

                <div className="grid gap-4 lg:grid-cols-[1fr_auto] lg:items-end">
                  <div className="grid gap-4 md:grid-cols-3">
                    {content.stats.map((stat) => (
                      <div
                        key={stat.label}
                        className="rounded-[1.7rem] border border-white/20 bg-white/10 px-5 py-5 backdrop-blur-sm"
                      >
                        <p className="font-display text-4xl leading-none">
                          {stat.value}
                        </p>
                        <p className="mt-2 text-sm leading-6 text-white/75">
                          {stat.label}
                        </p>
                      </div>
                    ))}
                  </div>
                  <a
                    href={salesLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-foreground"
                  >
                    <MessageCircle className="h-4 w-4 text-[#25D366]" />
                    Start women&apos;s styling chat
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 pb-16 md:pb-24">
          <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="panel-card rounded-[2.4rem] border border-border/60 p-8 soft-shadow md:p-10">
              <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                Merchandising logic
              </p>
              <h2 className="mt-3 font-display text-5xl leading-none text-foreground">
                {content.storyHeading}
              </h2>
              <p className="mt-5 text-base leading-8 text-muted-foreground">
                {content.storyCopy}
              </p>
              <div className="mt-8 grid gap-4">
                {[
                  "Premium products get more context before the CTA",
                  "Occasion shoppers are prompted to ask questions earlier",
                  "Luxury cues help the catalog support stronger pricing",
                ].map((item) => (
                  <div
                    key={item}
                    className="panel-soft rounded-[1.5rem] border border-border/60 px-5 py-4 text-sm leading-6 text-muted-foreground"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <article className="panel-card overflow-hidden rounded-[2.2rem] border border-border/60 soft-shadow md:col-span-2">
                <div className="grid md:grid-cols-[0.95fr_1.05fr]">
                  <div className="relative min-h-[280px]">
                    <StoreImage
                      src={content.supportingImage}
                      alt="Premium saree showcase"
                      fallbackSrc="/placeholders/women-fashion.svg"
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-8">
                    <p className="text-xs uppercase tracking-[0.28em] text-muted-foreground">
                      Consultation-led selling
                    </p>
                    <h3 className="mt-3 font-display text-4xl leading-none text-foreground">
                      The page encourages higher-consideration buyers to ask
                      before they exit.
                    </h3>
                    <p className="mt-4 text-sm leading-7 text-muted-foreground">
                      Instead of treating the page like a commodity catalog, the
                      layout supports richer WhatsApp conversations around
                      drape, styling, gifting, and timing.
                    </p>
                  </div>
                </div>
              </article>

              {content.features.map((feature) => (
                <article
                  key={feature.title}
                  className="panel-card overflow-hidden rounded-[2rem] border border-border/60 soft-shadow"
                >
                  <div className="relative min-h-[240px]">
                    <StoreImage
                      src={feature.image}
                      alt={feature.title}
                      fallbackSrc="/placeholders/women-fashion.svg"
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-4xl leading-none text-foreground">
                      {feature.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-band py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                  Women&apos;s catalog
                </p>
                <h2 className="mt-3 font-display text-5xl leading-none text-foreground">
                  Premium products with more room for emotion and context.
                </h2>
              </div>
              <p className="max-w-xl text-sm leading-7 text-muted-foreground">
                This grid now supports higher-value fashion purchases by linking
                directly into detailed product pages and immediate WhatsApp
                assistance.
              </p>
            </div>

            <CollectionBrowser products={womenProducts} />
          </div>
        </section>

        <section className="container mx-auto px-4 py-16 md:py-24">
          <div className="panel-card rounded-[2.6rem] border border-border/60 p-8 soft-shadow md:p-10">
            <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                  Direct seller support
                </p>
                <h2 className="mt-3 font-display text-5xl leading-none text-foreground">
                  {content.assistanceHeading}
                </h2>
                <p className="mt-5 max-w-2xl text-base leading-8 text-muted-foreground">
                  {content.assistanceCopy}
                </p>
                <a
                  href={salesLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground"
                >
                  Talk to the seller on WhatsApp
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                {[
                  "Ask for blouse, drape, or event styling help",
                  "Confirm premium order timelines before payment",
                  "Shorten the gap between browse and purchase",
                  "Make high-ticket products feel more trustworthy",
                ].map((item) => (
                  <div
                    key={item}
                    className="panel-soft rounded-[1.6rem] border border-border/60 px-5 py-5 text-sm leading-6 text-muted-foreground"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
