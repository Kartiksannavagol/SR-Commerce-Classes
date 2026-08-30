import { IMAGES, LEARNING_PROCESS } from "../lib/constants";
import Reveal from "./Reveal";

export default function LearningProcess() {
  return (
    <section className="relative overflow-hidden bg-navy-deep py-28 md:py-36">
      <div className="absolute inset-0">
        <img
          src={IMAGES.learningProcess}
          alt="Students discussing and studying together at a table"
          className="h-full w-full object-cover opacity-20"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-deep via-navy-deep/95 to-navy-deep" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 md:px-10">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow-inverse mb-4">The Learning Journey</p>
            <h2 className="font-[family-name:var(--font-display)] text-4xl text-white md:text-5xl">
              A Better Way to Learn Commerce
            </h2>
          </div>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-2xl bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {LEARNING_PROCESS.map((step, i) => (
            <Reveal key={step.number} delay={i * 90}>
              <div className="flex h-full flex-col gap-4 bg-navy-panel/60 p-8 backdrop-blur-sm">
                <span className="font-[family-name:var(--font-display)] text-3xl text-gold-light">
                  {step.number}
                </span>
                <h3 className="font-[family-name:var(--font-display)] text-xl text-white">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-white/60">{step.copy}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
