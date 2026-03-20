import type { Metadata } from "next";
import SupportPageTemplate from "@/components/SupportPageTemplate";
import { privacyPolicyPage, siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: `Privacy Policy | ${siteConfig.brandName}`,
  description:
    "Privacy policy template covering support inquiries, order handling, and customer data usage.",
};

export default function PrivacyPolicyPage() {
  return <SupportPageTemplate page={privacyPolicyPage} />;
}
