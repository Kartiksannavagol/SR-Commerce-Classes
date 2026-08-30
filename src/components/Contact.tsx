import { Phone, Navigation, MessageCircle, MapPin, Compass } from "lucide-react";
import { BUSINESS, WHATSAPP_HREF, MAPS_HREF } from "../lib/constants";
import Reveal from "./Reveal";

export default function Contact() {
  return (
    <section id="contact" className="bg-paper py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-6 md:grid-cols-2 md:gap-20 md:px-10">
        <Reveal>
          <p className="eyebrow mb-5">Contact</p>
          <h2 className="font-[family-name:var(--font-display)] text-4xl leading-[1.1] text-navy-deep md:text-5xl">
            Visit SR
            <br />
            <span className="italic text-gold-deep">Commerce Classes.</span>
          </h2>

          <div className="mt-9 flex gap-4">
            <MapPin size={20} strokeWidth={1.5} className="mt-1 shrink-0 text-gold-deep" />
            <div className="text-[15px] leading-relaxed text-ink/75">
              <p className="mb-1 font-semibold text-navy-deep">{BUSINESS.name}</p>
              {BUSINESS.addressLines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </div>

          <div className="mt-5 flex gap-4">
            <Phone size={20} strokeWidth={1.5} className="mt-1 shrink-0 text-gold-deep" />
            <a href={BUSINESS.phoneHref} className="text-[15px] text-ink/75 hover:text-gold-deep">
              {BUSINESS.phoneDisplay}
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex items-center gap-2 rounded-full bg-navy-deep px-6 py-3.5 text-sm font-semibold uppercase tracking-[0.1em] text-white transition-colors hover:bg-gold hover:text-navy-deep"
            >
              <Phone size={16} strokeWidth={2} />
              Call Now
            </a>
            <a
              href={MAPS_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-navy-deep px-6 py-3.5 text-sm font-semibold uppercase tracking-[0.1em] text-navy-deep transition-colors hover:bg-navy-deep hover:text-white"
            >
              <Navigation size={16} strokeWidth={2} />
              Get Directions
            </a>
            <a
              href={WHATSAPP_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-navy-deep px-6 py-3.5 text-sm font-semibold uppercase tracking-[0.1em] text-navy-deep transition-colors hover:bg-navy-deep hover:text-white"
            >
              <MessageCircle size={16} strokeWidth={2} />
              WhatsApp
            </a>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <a
            href={MAPS_HREF}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open SR Commerce Classes location in Google Maps"
            className="group relative flex h-80 flex-col items-center justify-center overflow-hidden rounded-2xl border border-navy/10 bg-white md:h-full md:min-h-[420px]"
          >
            <div
              aria-hidden
              className="absolute inset-0 opacity-[0.06]"
              style={{
                backgroundImage:
                  "linear-gradient(var(--navy) 1px, transparent 1px), linear-gradient(90deg, var(--navy) 1px, transparent 1px)",
                backgroundSize: "36px 36px",
              }}
            />
            <div className="relative flex flex-col items-center gap-3 px-8 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-navy/5 transition-colors group-hover:bg-gold/15">
                <Compass size={28} strokeWidth={1.5} className="text-gold-deep" />
              </div>
              <p className="font-[family-name:var(--font-display)] text-lg text-navy-deep">
                Nehru Nagar, Belagavi
              </p>
              <p className="max-w-xs text-sm text-ink/60">
                Tap to open SR Commerce Classes&apos; location in Google Maps.
              </p>
              <span className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-gold-deep">
                Get Directions
                <Navigation size={13} strokeWidth={2} />
              </span>
            </div>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
