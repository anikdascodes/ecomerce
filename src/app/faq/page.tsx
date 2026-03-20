import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { faqGroups, siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: `FAQ | ${siteConfig.brandName}`,
  description:
    "Frequently asked questions for the WhatsApp-first storefront template, including ordering, shipping, and setup guidance.",
};

export default function FAQPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <section className="container mx-auto px-4 pb-16 pt-8 md:pb-24 md:pt-12">
          <div className="panel-card rounded-[2.6rem] border border-border/60 p-8 soft-shadow md:p-10">
            <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
              Frequently asked questions
            </p>
            <h1 className="mt-4 font-display text-6xl leading-[0.9] text-foreground md:text-7xl">
              A ready FAQ page makes the template feel complete before the first
              client edit.
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-muted-foreground">
              This page answers the questions buyers and merchants usually ask
              first: how the WhatsApp order flow works, how shipping and
              exchanges are handled, and where the template can be customized.
            </p>
          </div>
        </section>

        <section className="section-band py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="grid gap-6">
              {faqGroups.map((group) => (
                <article
                  key={group.title}
                  className="panel-card rounded-[2.3rem] border border-border/60 p-8 soft-shadow md:p-10"
                >
                  <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
                    <div>
                      <p className="text-xs uppercase tracking-[0.28em] text-muted-foreground">
                        FAQ section
                      </p>
                      <h2 className="mt-3 font-display text-5xl leading-none text-foreground">
                        {group.title}
                      </h2>
                      <p className="mt-5 text-sm leading-7 text-muted-foreground">
                        {group.description}
                      </p>
                    </div>
                    <div className="grid gap-4">
                      {group.items.map((item) => (
                        <div
                          key={item.question}
                          className="panel-soft rounded-[1.7rem] border border-border/60 p-6"
                        >
                          <h3 className="text-lg font-semibold text-foreground">
                            {item.question}
                          </h3>
                          <p className="mt-3 text-sm leading-7 text-muted-foreground">
                            {item.answer}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
