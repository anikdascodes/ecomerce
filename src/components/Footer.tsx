import Link from "next/link";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import { createWhatsAppLink } from "@/lib/whatsapp";
import { homeCollections } from "@/data/store";
import { legalNavigation, siteConfig, supportNavigation } from "@/data/site";

export default function Footer() {
  const salesLink = createWhatsAppLink(siteConfig.primaryWhatsAppMessage);

  return (
    <footer className="section-band mt-20 border-t border-border">
      <div className="container mx-auto px-4 py-14 md:py-18">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr_0.8fr_1fr]">
          <div className="space-y-5">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                {siteConfig.homepageKicker}
              </p>
              <h2 className="mt-3 font-display text-4xl leading-none text-foreground">
                {siteConfig.brandName}
              </h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-muted-foreground">
              Built as a sellable WhatsApp commerce template for fashion brands
              that need clear storytelling, premium presentation, and a fast
              path to order confirmation.
            </p>
            <a
              href={salesLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-semibold text-white"
            >
              <MessageCircle className="h-4 w-4" />
              Start Sales Chat
            </a>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-foreground">
              Collections
            </h3>
            <div className="mt-5 flex flex-col gap-3 text-sm text-muted-foreground">
              {homeCollections.map((collection) => (
                <Link
                  key={collection.slug}
                  href={`/category/${collection.slug}`}
                  className="transition-colors hover:text-foreground"
                >
                  {collection.title}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-foreground">
              Support
            </h3>
            <div className="mt-5 flex flex-col gap-3 text-sm text-muted-foreground">
              <Link
                href="/about"
                className="transition-colors hover:text-foreground"
              >
                About the brand
              </Link>
              {supportNavigation.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="transition-colors hover:text-foreground"
                >
                  {link.label}
                </Link>
              ))}
              <a
                href={`mailto:${siteConfig.supportEmail}`}
                className="transition-colors hover:text-foreground"
              >
                Email support
              </a>
            </div>
          </div>

          <div className="panel-card space-y-4 rounded-[2rem] border border-border/60 p-6">
            <div className="flex items-start gap-3">
              <Phone className="mt-0.5 h-4 w-4 text-foreground" />
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-muted-foreground">
                  Call or WhatsApp
                </p>
                <p className="mt-1 text-sm text-foreground">
                  {siteConfig.phoneDisplay}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 text-foreground" />
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-muted-foreground">
                  Studio address
                </p>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">
                  {siteConfig.address}
                </p>
              </div>
            </div>
            <p className="text-sm leading-6 text-muted-foreground">
              {siteConfig.hours}
            </p>
          </div>
        </div>

        <div className="mt-12 border-t border-border/70 pt-6 text-xs text-muted-foreground">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <p>
              &copy; {new Date().getFullYear()} {siteConfig.brandName}.{" "}
              {siteConfig.copyrightLabel}
            </p>
            <div className="flex flex-wrap gap-4">
              {legalNavigation.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="transition-colors hover:text-foreground"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
