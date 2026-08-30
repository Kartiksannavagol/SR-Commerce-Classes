import { Phone, Send } from "lucide-react";
import { BUSINESS } from "../lib/constants";

export default function StickyMobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex gap-px bg-navy/10 shadow-[0_-4px_20px_-8px_rgba(11,26,48,0.25)] lg:hidden">
      <a
        href={BUSINESS.phoneHref}
        className="flex flex-1 items-center justify-center gap-2 bg-navy-deep py-4 text-xs font-semibold uppercase tracking-[0.1em] text-white"
      >
        <Phone size={16} strokeWidth={2} />
        Call Now
      </a>
      <a
        href="#enquiry"
        className="flex flex-1 items-center justify-center gap-2 bg-gold py-4 text-xs font-semibold uppercase tracking-[0.1em] text-navy-deep"
      >
        <Send size={16} strokeWidth={2} />
        Enquire Now
      </a>
    </div>
  );
}
