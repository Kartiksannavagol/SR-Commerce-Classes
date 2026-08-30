import { ArrowRight } from "lucide-react";
import { IMAGES } from "../lib/constants";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about" className="bg-white py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 md:grid-cols-2 md:gap-20 md:px-10">
        <Reveal>
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl shadow-[0_30px_70px_-40px_rgba(11,26,48,0.5)]">
            <img
              src={IMAGES.about}
              alt="Students engaged in a classroom learning session"
              className="h-full w-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 ring-1 ring-inset ring-navy/10" />
          </div>
        </Reveal>

        <Reveal delay={100}>
          <p className="eyebrow mb-5">About SR Commerce Classes</p>
          <h2 className="font-[family-name:var(--font-display)] text-4xl leading-[1.12] text-navy-deep md:text-5xl">
            Learning commerce
            <br />
            with <span className="italic text-gold-deep">clarity.</span>
          </h2>
          <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-ink/75 md:text-base">
            SR Commerce Classes is a commerce-focused coaching institute
            based in Belagavi. The institute aims to give students clear
            concepts, structured learning and consistent academic guidance —
            helping them build a strong foundation across commerce subjects
            and approach their studies with greater confidence.
          </p>

          <div className="mt-8 h-px w-16 bg-gradient-to-r from-gold to-transparent" />

          <a
            href="#courses"
            className="mt-8 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em] text-navy-deep transition-colors hover:text-gold-deep"
          >
            Learn More
            <ArrowRight size={16} strokeWidth={2} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
