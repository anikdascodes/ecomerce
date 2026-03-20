import { MessageCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  type ContentPageData,
  siteConfig,
} from "@/data/site";
import { createWhatsAppLink } from "@/lib/whatsapp";

interface SupportPageTemplateProps {
  page: ContentPageData;
}

export default function SupportPageTemplate({
  page,
}: SupportPageTemplateProps) {
  const salesLink = createWhatsAppLink(siteConfig.primaryWhatsAppMessage);

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <section className="container mx-auto px-4 pb-16 pt-8 md:pb-24 md:pt-12">
          <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="panel-card rounded-[2.6rem] border border-border/60 p-8 soft-shadow md:p-10">
              <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                {page.eyebrow}
              </p>
              <h1 className="mt-4 font-display text-6xl leading-[0.9] text-foreground md:text-7xl">
                {page.title}
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
                {page.description}
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {page.highlights.map((highlight) => (
                  <div
                    key={highlight.label}
                    className="panel-soft rounded-[1.6rem] border border-border/60 px-5 py-5"
                  >
                    <p className="font-display text-4xl leading-none text-foreground">
                      {highlight.value}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      {highlight.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[2.6rem] border border-border/60 bg-[#231913] p-8 text-white soft-shadow md:p-10">
              <p className="text-xs uppercase tracking-[0.3em] text-white/65">
                Template note
              </p>
              <h2 className="mt-4 font-display text-5xl leading-none">
                {page.sideTitle}
              </h2>
              <p className="mt-5 text-base leading-8 text-white/78">
                {page.sideDescription}
              </p>
              <div className="mt-8 grid gap-4">
                {page.sideCards.map((card) => (
                  <div
                    key={card.title}
                    className="rounded-[1.7rem] border border-white/12 bg-white/6 px-5 py-5"
                  >
                    <h3 className="text-base font-semibold text-white">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-white/72">
                      {card.description}
                    </p>
                  </div>
                ))}
              </div>
              <a
                href={salesLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-white"
              >
                <MessageCircle className="h-4 w-4" />
                Ask the seller directly
              </a>
            </div>
          </div>
        </section>

        <section className="section-band py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="grid gap-6">
              {page.sections.map((section) => (
                <article
                  key={section.title}
                  className="panel-card rounded-[2.2rem] border border-border/60 p-8 soft-shadow md:p-10"
                >
                  <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
                    <div>
                      <p className="text-xs uppercase tracking-[0.28em] text-muted-foreground">
                        {page.eyebrow}
                      </p>
                      <h2 className="mt-3 font-display text-5xl leading-none text-foreground">
                        {section.title}
                      </h2>
                    </div>
                    <div className="space-y-4">
                      {section.paragraphs.map((paragraph) => (
                        <p
                          key={paragraph}
                          className="text-sm leading-7 text-muted-foreground"
                        >
                          {paragraph}
                        </p>
                      ))}
                      {section.bullets && (
                        <div className="grid gap-3 pt-2">
                          {section.bullets.map((bullet) => (
                            <div
                              key={bullet}
                              className="panel-soft rounded-[1.5rem] border border-border/60 px-5 py-4 text-sm leading-6 text-muted-foreground"
                            >
                              {bullet}
                            </div>
                          ))}
                        </div>
                      )}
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
