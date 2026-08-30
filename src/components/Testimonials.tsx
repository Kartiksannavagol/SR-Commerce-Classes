import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { TESTIMONIALS } from "../lib/constants";
import Reveal from "./Reveal";

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % TESTIMONIALS.length);
    }, 6000);
    return () => clearInterval(id);
  }, []);

  const go = (dir: 1 | -1) => {
    setIndex((i) => (i + dir + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const current = TESTIMONIALS[index];

  return (
    <section id="testimonials" className="bg-paper py-24 md:py-32">
      <div className="mx-auto max-w-3xl px-6 text-center md:px-10">
        <Reveal>
          <p className="eyebrow mb-4">Testimonials</p>
          <h2 className="font-[family-name:var(--font-display)] text-4xl text-navy-deep md:text-5xl">
            What Students Say
          </h2>
        </Reveal>

        <Reveal delay={100}>
          <div className="relative mt-14 rounded-2xl border border-navy/10 bg-white p-10 shadow-[0_30px_70px_-40px_rgba(11,26,48,0.35)] md:p-14">
            <Quote size={32} strokeWidth={1.25} className="mx-auto mb-6 text-gold" />

            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
              >
                <p className="font-[family-name:var(--font-display)] text-xl italic leading-relaxed text-navy-deep md:text-2xl">
                  &ldquo;{current.quote}&rdquo;
                </p>
                <p className="mt-6 text-sm font-semibold uppercase tracking-[0.12em] text-ink/50">
                  {current.name}
                </p>
                <p className="mt-1 text-[11px] uppercase tracking-[0.1em] text-gold-deep">
                  Demo testimonial — replace with verified feedback
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="mt-8 flex items-center justify-center gap-6">
              <button
                type="button"
                aria-label="Previous testimonial"
                onClick={() => go(-1)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-navy/15 text-navy-deep transition-colors hover:border-gold hover:text-gold-deep"
              >
                <ChevronLeft size={18} strokeWidth={2} />
              </button>

              <div className="flex gap-2">
                {TESTIMONIALS.map((t, i) => (
                  <button
                    key={t.quote + i}
                    type="button"
                    aria-label={`Go to testimonial ${i + 1}`}
                    aria-current={i === index}
                    onClick={() => setIndex(i)}
                    className={`h-2 w-2 rounded-full transition-colors ${
                      i === index ? "bg-gold" : "bg-navy/15"
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                aria-label="Next testimonial"
                onClick={() => go(1)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-navy/15 text-navy-deep transition-colors hover:border-gold hover:text-gold-deep"
              >
                <ChevronRight size={18} strokeWidth={2} />
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
