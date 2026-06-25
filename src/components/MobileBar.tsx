import { clinic } from "@/lib/clinic";
import { Phone, MessageCircle } from "lucide-react";

export default function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 flex gap-2 border-t border-pine/10 bg-bone/95 px-3 py-2.5 backdrop-blur md:hidden">
      <a
        href={`tel:${clinic.phoneRaw}`}
        className="flex flex-1 items-center justify-center gap-2 rounded-full border border-pine/20 py-2.5 text-sm font-semibold text-pine"
      >
        <Phone className="h-4 w-4" />
        Call
      </a>
      <a
        href={clinic.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-[1.4] items-center justify-center gap-2 rounded-full bg-pine py-2.5 text-sm font-semibold text-bone"
      >
        <MessageCircle className="h-4 w-4" />
        Book on WhatsApp
      </a>
    </div>
  );
}
