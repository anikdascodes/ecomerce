import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle } from "lucide-react";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { contactHelpTopics, contactMethods, siteConfig } from "@/data/site";
import { createWhatsAppLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: `Contact | ${siteConfig.brandName}`,
  description:
    "Contact page for WhatsApp sales, email support, studio address, and customer assistance.",
};

const contactIcons = {
  "WhatsApp sales": MessageCircle,
  "Email support": Mail,
  "Studio address": MapPin,
  "Working hours": Clock,
} as const;

export default function ContactPage() {
  const salesLink = createWhatsAppLink(siteConfig.primaryWhatsAppMessage);

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <section className="container mx-auto px-4 pb-16 pt-8 md:pb-24 md:pt-12">
          <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="panel-card rounded-[2.6rem] border border-border/60 p-8 soft-shadow md:p-10">
              <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                Contact and support
              </p>
              <h1 className="mt-4 font-display text-6xl leading-[0.9] text-foreground md:text-7xl">
                Give buyers one clear place to ask, confirm, and resolve.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
                A complete storefront template needs a dedicated contact page,
                not just a footer phone number. This page gives merchants a
                clear support structure they can customize fast.
              </p>
              <a
                href={salesLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-white"
              >
                <MessageCircle className="h-4 w-4" />
                Start WhatsApp support
              </a>
            </div>

            <div className="rounded-[2.6rem] border border-border/60 bg-[#231913] p-8 text-white soft-shadow md:p-10">
              <p className="text-xs uppercase tracking-[0.3em] text-white/65">
                Response promise
              </p>
              <h2 className="mt-4 font-display text-5xl leading-none">
                {siteConfig.responsePromise}
              </h2>
              <p className="mt-5 text-base leading-8 text-white/78">
                Use this section to set expectations around business hours,
                escalation paths, and the merchant’s preferred support channel.
              </p>
              <div className="mt-8 grid gap-4">
                {contactHelpTopics.map((topic) => (
                  <div
                    key={topic.title}
                    className="rounded-[1.7rem] border border-white/12 bg-white/6 px-5 py-5"
                  >
                    <h3 className="text-base font-semibold text-white">
                      {topic.title}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-white/72">
                      {topic.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section-band py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {contactMethods.map((method) => {
                const Icon =
                  contactIcons[method.title as keyof typeof contactIcons];

                return (
                  <article
                    key={method.title}
                    className="panel-card rounded-[2rem] border border-border/60 p-7 soft-shadow"
                  >
                    <Icon className="h-5 w-5 text-foreground" />
                    <p className="mt-5 text-xs uppercase tracking-[0.28em] text-muted-foreground">
                      {method.title}
                    </p>
                    {method.href ? (
                      <a
                        href={method.href}
                        className="mt-3 block text-base font-semibold text-foreground"
                      >
                        {method.value}
                      </a>
                    ) : (
                      <p className="mt-3 text-base font-semibold text-foreground">
                        {method.value}
                      </p>
                    )}
                    <p className="mt-3 text-sm leading-7 text-muted-foreground">
                      {method.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
