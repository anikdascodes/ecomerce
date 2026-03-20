import type { Metadata } from "next";
import SupportPageTemplate from "@/components/SupportPageTemplate";
import { shippingReturnsPage, siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: `Shipping & Returns | ${siteConfig.brandName}`,
  description:
    "Review dispatch, delivery, exchange, and support policies for this WhatsApp-first storefront template.",
};

export default function ShippingReturnsPage() {
  return <SupportPageTemplate page={shippingReturnsPage} />;
}
