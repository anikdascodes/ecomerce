import { MessageCircle } from "lucide-react";
import { createWhatsAppLink } from "@/lib/whatsapp";
import { siteConfig } from "@/data/site";

export default function FloatingWhatsApp() {
  return (
    <a
      href={createWhatsAppLink(siteConfig.primaryWhatsAppMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Start a WhatsApp conversation with ${siteConfig.brandName}`}
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-3 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-[0_22px_48px_rgba(37,211,102,0.24)] transition-transform hover:-translate-y-0.5"
    >
      <MessageCircle className="h-4 w-4" />
      WhatsApp
    </a>
  );
}
