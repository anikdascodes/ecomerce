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
  title: `Men | ${siteConfig.brandName}`,
  description:
    "Browse the menswear collection with catalog filters, stock states, and WhatsApp-first ordering.",
};

export default function MenCategoryPage() {
  const content = categoryPages.men;
  const menProducts = products.filter((product) => product.category === "Men");
  const salesLink = createWhatsAppLink(buildCollectionMessage(content.name));

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <section className="container mx-auto px-4 pb-16 pt-8 md:pb-24 md:pt-12">
          <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="panel-card flex flex-col justify-between rounded-[2.6rem] border border-border/60 p-8 soft-shadow md:p-10">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                  {content.kicker}
                </p>
                <h1 className="mt-4 font-display text-6xl leading-[0.9] text-foreground md:text-7xl">
                  {content.title}
                </h1>
                <p className="mt-5 max-w-xl text-lg leading-8 text-muted-foreground">
                  {content.description}
                </p>
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {content.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="panel-soft rounded-[1.6rem] border border-border/60 px-5 py-5"
                  >
                    <p className="font-display text-4xl leading-none text-foreground">
                      {stat.value}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>

              <a
                href={salesLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 self-start rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground"
              >
                <MessageCircle className="h-4 w-4 text-[#25D366]" />
                Ask for size and styling help
              </a>
            </div>

            <div className="relative min-h-[560px] overflow-hidden rounded-[2.6rem] soft-shadow">
              <StoreImage
                src={content.heroImage}
                alt={`${content.name} collection`}
                fallbackSrc="/placeholders/men-fashion.svg"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8 text-white md:p-10">
                <p className="text-xs uppercase tracking-[0.3em] text-white/70">
                  Menswear angle
                </p>
                <p className="mt-3 max-w-md text-base leading-7 text-white/80">
                  {content.storyCopy}
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 pb-16 md:pb-24">
          <div className="mb-8 max-w-3xl">
            <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
              Occasion-led entry points
            </p>
            <h2 className="mt-3 font-display text-5xl leading-none text-foreground">
              {content.storyHeading}
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {content.features.map((feature) => (
              <article
                key={feature.title}
                className="panel-card overflow-hidden rounded-[2rem] border border-border/60 soft-shadow"
              >
                <div className="relative min-h-[260px]">
                  <StoreImage
                    src={feature.image}
                    alt={feature.title}
                    fallbackSrc="/placeholders/men-fashion.svg"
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
        </section>

        <section className="section-band py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                  Men&apos;s products
                </p>
                <h2 className="mt-3 font-display text-5xl leading-none text-foreground">
                  Built to move shoppers from browse to chat.
                </h2>
              </div>
              <p className="max-w-xl text-sm leading-7 text-muted-foreground">
                The product grid below keeps the buy path simple: view details,
                confirm sizing, then convert the purchase through WhatsApp.
              </p>
            </div>

            <CollectionBrowser products={menProducts} />
          </div>
        </section>

        <section className="container mx-auto px-4 py-16 md:py-24">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <div className="relative min-h-[360px] overflow-hidden rounded-[2.4rem] soft-shadow">
              <StoreImage
                src={content.supportingImage}
                alt="Menswear styling"
                fallbackSrc="/placeholders/men-fashion.svg"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
            <div className="panel-card rounded-[2.4rem] border border-border/60 p-8 soft-shadow md:p-10">
              <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                Conversion support
              </p>
              <h2 className="mt-3 font-display text-5xl leading-none text-foreground">
                {content.assistanceHeading}
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-8 text-muted-foreground">
                {content.assistanceCopy}
              </p>
              <div className="mt-8 grid gap-4 md:grid-cols-2">
                {[
                  "Confirm stock and delivery timelines quickly",
                  "Ask how to style a single piece for a full look",
                  "Share measurements for better fit guidance",
                  "Reduce hesitation for high-intent buyers",
                ].map((item) => (
                  <div
                    key={item}
                    className="panel-soft rounded-[1.5rem] border border-border/60 px-5 py-4 text-sm leading-6 text-muted-foreground"
                  >
                    {item}
                  </div>
                ))}
              </div>
              <a
                href={salesLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 rounded-full border border-border bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground"
              >
                Open WhatsApp for Men&apos;s Collection
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
