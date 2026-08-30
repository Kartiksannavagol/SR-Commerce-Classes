import { Lightbulb, ListOrdered, MessageCircleQuestion, Target } from "lucide-react";
import { WHY_POINTS } from "../lib/constants";
import Reveal from "./Reveal";

const ICONS = [Lightbulb, ListOrdered, MessageCircleQuestion, Target];

export default function WhyUs() {
  return (
    <section id="why-us" className="bg-paper py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow mb-4">Why Us</p>
            <h2 className="font-[family-name:var(--font-display)] text-4xl text-navy-deep md:text-5xl">
              Why Students Choose the Right Guidance
            </h2>
          </div>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_POINTS.map((point, i) => {
            const Icon = ICONS[i];
            return (
              <Reveal key={point.title} delay={i * 70}>
                <div className="flex h-full flex-col gap-4 rounded-2xl border border-navy/10 bg-white p-7 shadow-[0_1px_0_0_rgba(11,26,48,0.04)] transition-shadow duration-300 hover:shadow-[0_20px_40px_-30px_rgba(11,26,48,0.3)]">
                  <Icon size={26} strokeWidth={1.5} className="text-gold-deep" />
                  <h3 className="font-[family-name:var(--font-display)] text-lg text-navy-deep">
                    {point.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-ink/65">{point.copy}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
