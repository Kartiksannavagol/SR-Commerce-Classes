import { BookOpen, UserCheck, ListChecks, LifeBuoy } from "lucide-react";
import { TRUST_STRIP } from "../lib/constants";
import Reveal from "./Reveal";

const ICONS = [BookOpen, UserCheck, ListChecks, LifeBuoy];

export default function TrustStrip() {
  return (
    <section className="relative -mt-1 bg-white py-14 md:py-16">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl bg-navy/10 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST_STRIP.map((item, i) => {
            const Icon = ICONS[i];
            return (
              <Reveal key={item.title} delay={i * 70}>
                <div className="flex h-full flex-col gap-3 bg-white p-7 shadow-[0_1px_0_0_rgba(11,26,48,0.04)]">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-navy/5">
                    <Icon size={20} strokeWidth={1.5} className="text-gold-deep" />
                  </div>
                  <h3 className="font-[family-name:var(--font-display)] text-lg text-navy-deep">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-ink/65">{item.copy}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
