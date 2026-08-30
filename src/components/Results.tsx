import { Award, TrendingUp, Star, ArrowRight } from "lucide-react";
import Reveal from "./Reveal";
import { RESULT_CARDS } from "../lib/constants";

const ICONS = [Award, TrendingUp, Star];

export default function Results() {
  return (
    <section id="results" className="bg-white py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow mb-4">Results</p>
            <h2 className="font-[family-name:var(--font-display)] text-4xl text-navy-deep md:text-5xl">
              Student Success Matters
            </h2>
          </div>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {RESULT_CARDS.map((card, i) => {
            const Icon = ICONS[i];
            return (
              <Reveal key={card.label} delay={i * 80}>
                <div className="ledger-lines flex h-full flex-col items-center gap-4 rounded-2xl border border-navy/10 bg-paper p-10 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-navy/5">
                    <Icon size={24} strokeWidth={1.5} className="text-gold-deep" />
                  </div>
                  <h3 className="font-[family-name:var(--font-display)] text-xl text-navy-deep">
                    {card.label}
                  </h3>
                  <p className="text-xs uppercase tracking-[0.1em] text-ink/40">
                    Demo content — replace with verified<br className="hidden sm:block" />
                    student achievements
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={200}>
          <div className="mt-12 text-center">
            <a
              href="#testimonials"
              className="inline-flex items-center gap-2 rounded-full border border-navy-deep px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.12em] text-navy-deep transition-colors hover:bg-navy-deep hover:text-white"
            >
              View Success Stories
              <ArrowRight size={16} strokeWidth={2} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
