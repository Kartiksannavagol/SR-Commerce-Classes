import { ArrowRight, Phone } from "lucide-react";
import { BUSINESS, IMAGES } from "../lib/constants";
import Reveal from "./Reveal";

export default function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-navy-deep py-28 md:py-36">
      <div className="absolute inset-0">
        <img
          src={IMAGES.finalCta}
          alt="Students in a lecture hall taking notes"
          className="h-full w-full object-cover opacity-25"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-deep/90 via-navy-deep/95 to-navy-deep" />
      </div>

      <div className="relative mx-auto max-w-4xl px-6 text-center md:px-10">
        <Reveal>
          <p className="eyebrow-inverse mb-5">Take the Next Step</p>
          <h2 className="font-[family-name:var(--font-display)] text-4xl leading-[1.1] text-white sm:text-5xl md:text-6xl">
            Your commerce journey
            <br />
            <span className="italic text-gold-light">starts here.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-md text-[15px] leading-relaxed text-white/70">
            Take the next step toward stronger concepts and better
            preparation.
          </p>

          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href="#enquiry"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-8 py-4 text-sm font-semibold uppercase tracking-[0.14em] text-navy-deep transition-transform hover:scale-[1.02] hover:bg-gold-light"
            >
              Enquire Now
              <ArrowRight size={16} strokeWidth={2} />
            </a>
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-8 py-4 text-sm font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:border-gold-light hover:text-gold-light"
            >
              <Phone size={16} strokeWidth={2} />
              Call Us
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
