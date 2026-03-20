import type { Metadata } from "next";
import SupportPageTemplate from "@/components/SupportPageTemplate";
import { siteConfig, termsPage } from "@/data/site";

export const metadata: Metadata = {
  title: `Terms | ${siteConfig.brandName}`,
  description:
    "Terms of service template for a WhatsApp-commerce storefront covering products, orders, and site usage.",
};

export default function TermsPage() {
  return <SupportPageTemplate page={termsPage} />;
}
