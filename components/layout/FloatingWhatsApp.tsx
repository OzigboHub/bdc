import { buildWhatsAppUrl } from "@/lib/contactLinks";
import { WhatsAppIcon } from "@/components/ui/Icons";

export function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsAppUrl(
        "Hello BDC, I would like to speak with your 24/7 care desk.",
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with BDC on WhatsApp (24/7)"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 rounded-full bg-whatsapp px-4 py-3.5 text-sm font-semibold text-white shadow-lg shadow-navy-900/20 transition-transform hover:scale-105 hover:bg-whatsapp-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-900"
    >
      <WhatsAppIcon className="h-5 w-5 shrink-0" />
      <span className="hidden sm:inline">WhatsApp 24/7</span>
    </a>
  );
}
