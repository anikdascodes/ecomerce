import type { Metadata } from "next";
import Link from "next/link";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import StoreImage from "@/components/StoreImage";
import { siteConfig, supportNavigation } from "@/data/site";
import { createWhatsAppLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: `About | ${siteConfig.brandName}`,
  description:
    "Brand story and merchant positioning for the WhatsApp-first fashion storefront template.",
};

export default function AboutPage() {
  const salesLink = createWhatsAppLink(siteConfig.primaryWhatsAppMessage);

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <section className="container mx-auto px-4 pb-16 pt-8 md:pb-24 md:pt-12">
          <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="panel-card rounded-[2.6rem] border border-border/60 p-8 soft-shadow md:p-10">
              <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                About the brand
              </p>
              <h1 className="mt-4 font-display text-6xl leading-[0.9] text-foreground md:text-7xl">
                Brand storytelling and seller access are part of the product
                experience.
              </h1>
              <p className="mt-6 text-lg leading-8 text-muted-foreground">
                {siteConfig.brandName} is positioned as a WhatsApp-first fashion
                storefront for boutiques that sell best through direct
                conversations, quick styling guidance, and human follow-up.
              </p>
              <p className="mt-5 text-base leading-8 text-muted-foreground">
                The template now gives the landing page, category pages, and
                product pages separate jobs: brand building, collection
                merchandising, and order conversion.
              </p>
              <div className="mt-8 grid gap-3 md:grid-cols-2">
                {supportNavigation.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="panel-soft rounded-[1.4rem] border border-border/60 px-4 py-4 text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
              <a
                href={salesLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-white"
              >
                <MessageCircle className="h-4 w-4" />
                Chat with the seller
              </a>
            </div>

            <div className="relative min-h-[560px] overflow-hidden rounded-[2.6rem] soft-shadow">
              <StoreImage
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1800"
                alt="ClothVerse showroom"
                fallbackSrc="/placeholders/storefront.svg"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1c140e]/75 via-[#1c140e]/10 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8 text-white md:p-10">
                <p className="text-xs uppercase tracking-[0.3em] text-white/70">
                  Store positioning
                </p>
                <p className="mt-3 max-w-xl text-base leading-8 text-white/80">
                  Built for brands that need a premium online presence without
                  building a full cart, payment, and account infrastructure on
                  day one.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="section-band py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {[
                {
                  icon: MapPin,
                  title: "Studio address",
                  value: siteConfig.address,
                },
                {
                  icon: Phone,
                  title: "Call or WhatsApp",
                  value: siteConfig.phoneDisplay,
                },
                {
                  icon: Mail,
                  title: "Email",
                  value: siteConfig.email,
                },
                {
                  icon: Clock,
                  title: "Working hours",
                  value: siteConfig.hours,
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="panel-card rounded-[2rem] border border-border/60 p-7 soft-shadow"
                >
                  <item.icon className="h-5 w-5 text-foreground" />
                  <p className="mt-5 text-xs uppercase tracking-[0.28em] text-muted-foreground">
                    {item.title}
                  </p>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
