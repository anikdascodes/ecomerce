import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { siteConfig } from "@/data/site";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: `${siteConfig.brandName} | WhatsApp Fashion Storefront`,
    template: `%s | ${siteConfig.brandName}`,
  },
  description:
    "A premium fashion ecommerce template with brand-led landing pages, distinct collections, and WhatsApp-first selling flows.",
  manifest: "/manifest.webmanifest",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${siteConfig.brandName} | WhatsApp Fashion Storefront`,
    description:
      "A premium fashion ecommerce template with brand-led landing pages, distinct collections, and WhatsApp-first selling flows.",
    url: siteConfig.siteUrl,
    siteName: siteConfig.brandName,
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.brandName} | WhatsApp Fashion Storefront`,
    description:
      "A premium fashion ecommerce template with brand-led landing pages, distinct collections, and WhatsApp-first selling flows.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${cormorant.variable} antialiased scroll-smooth`}
    >
      <body className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
        <div className="relative flex min-h-screen flex-col overflow-x-hidden">
          {children}
          <FloatingWhatsApp />
        </div>
      </body>
    </html>
  );
}
