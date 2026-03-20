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
  title: `Children | ${siteConfig.brandName}`,
  description:
    "Browse the children's collection with practical festivewear merchandising, stock states, and WhatsApp-first ordering.",
};

export default function ChildrenCategoryPage() {
  const content = categoryPages.children;
  const childrenProducts = products.filter(
    (product) => product.category === "Children",
  );
  const salesLink = createWhatsAppLink(buildCollectionMessage(content.name));

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <section className="container mx-auto px-4 pb-16 pt-8 md:pb-24 md:pt-12">
          <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="relative min-h-[560px] overflow-hidden rounded-[2.7rem] soft-shadow">
              <StoreImage
                src={content.heroImage}
                alt={`${content.name} collection`}
                fallbackSrc="/placeholders/children-fashion.svg"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#16110c]/75 via-[#16110c]/10 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8 text-white md:p-10">
                <p className="text-xs uppercase tracking-[0.3em] text-white/75">
                  {content.kicker}
                </p>
                <h1 className="mt-4 font-display text-6xl leading-[0.9] md:text-7xl">
                  {content.title}
                </h1>
                <p className="mt-5 max-w-2xl text-lg leading-8 text-white/80">
                  {content.description}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-6">
              <div className="panel-card rounded-[2.3rem] border border-border/60 p-8 soft-shadow md:p-10">
                <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                  Why parents buy
                </p>
                <h2 className="mt-3 font-display text-5xl leading-none text-foreground">
                  {content.storyHeading}
                </h2>
                <p className="mt-5 text-base leading-8 text-muted-foreground">
                  {content.storyCopy}
                </p>
                <div className="mt-8 grid gap-4 sm:grid-cols-3">
                  {content.stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="panel-soft rounded-[1.5rem] border border-border/60 px-4 py-4"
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
              </div>

              <a
                href={salesLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-4 text-sm font-semibold text-white"
              >
                <MessageCircle className="h-4 w-4" />
                Ask about age sizing on WhatsApp
              </a>
            </div>
          </div>
        </section>

        <section className="section-band py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="mb-10 max-w-3xl">
              <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                Parent-friendly reassurance
              </p>
              <h2 className="mt-3 font-display text-5xl leading-none text-foreground">
                Comfort, movement, and easy ordering matter more than pure
                editorial mood here.
              </h2>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {content.features.map((feature) => (
                <article
                  key={feature.title}
                  className="panel-card overflow-hidden rounded-[2rem] border border-border/60 soft-shadow"
                >
                  <div className="relative min-h-[250px]">
                    <StoreImage
                      src={feature.image}
                      alt={feature.title}
                      fallbackSrc="/placeholders/children-fashion.svg"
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

        <section className="container mx-auto px-4 py-16 md:py-24">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                Children&apos;s products
              </p>
              <h2 className="mt-3 font-display text-5xl leading-none text-foreground">
                Simple shopping for parents under time pressure.
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-7 text-muted-foreground">
              These cards now support a much clearer buy path with quick
              WhatsApp follow-up for size checks, event urgency, and stock
              confirmation.
            </p>
          </div>

          <CollectionBrowser products={childrenProducts} />
        </section>

        <section className="container mx-auto px-4 pb-16 md:pb-24">
          <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
            <div className="relative min-h-[360px] overflow-hidden rounded-[2.4rem] soft-shadow">
              <StoreImage
                src={content.supportingImage}
                alt="Children's festive dressing"
                fallbackSrc="/placeholders/children-fashion.svg"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>

            <div className="panel-card rounded-[2.4rem] border border-border/60 p-8 soft-shadow md:p-10">
              <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                Fast support
              </p>
              <h2 className="mt-3 font-display text-5xl leading-none text-foreground">
                {content.assistanceHeading}
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-8 text-muted-foreground">
                {content.assistanceCopy}
              </p>
              <div className="mt-8 grid gap-4 md:grid-cols-2">
                {[
                  "Help parents choose the safest size faster",
                  "Confirm urgency for weddings, school events, and gifting",
                  "Reduce back-and-forth by capturing notes early",
                  "Make the collection feel practical as well as pretty",
                ].map((item) => (
                  <div
                    key={item}
                    className="panel-soft rounded-[1.6rem] border border-border/60 px-5 py-4 text-sm leading-6 text-muted-foreground"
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
                Open WhatsApp for Kids&apos; Collection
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
