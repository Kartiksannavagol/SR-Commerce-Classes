import { BookOpenCheck, MessageSquareText, Target, HeartHandshake } from "lucide-react";
import { IMAGES } from "../lib/constants";
import Reveal from "./Reveal";

const POINTS = [
  { icon: BookOpenCheck, title: "Subject Guidance", copy: "Structured guidance across core commerce subjects." },
  { icon: MessageSquareText, title: "Concept Clarification", copy: "Helping students understand concepts, not just memorize them." },
  { icon: Target, title: "Exam Preparation", copy: "Preparation approaches aligned with academic goals." },
  { icon: HeartHandshake, title: "Academic Support", copy: "Ongoing support throughout the learning journey." },
];

export default function Faculty() {
  return (
    <section className="bg-navy py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 md:grid-cols-2 md:gap-20 md:px-10">
        <Reveal>
          <p className="eyebrow-inverse mb-5">Guidance</p>
          <h2 className="font-[family-name:var(--font-display)] text-4xl leading-[1.12] text-white md:text-5xl">
            Guidance that makes
            <br />
            a <span className="italic text-gold-light">difference.</span>
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {POINTS.map((point) => {
              const Icon = point.icon;
              return (
                <div key={point.title} className="flex gap-4">
                  <Icon size={22} strokeWidth={1.5} className="mt-1 shrink-0 text-gold-light" />
                  <div>
                    <h3 className="text-[15px] font-semibold text-white">{point.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-white/60">{point.copy}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl">
            <img
              src={IMAGES.faculty}
              alt="Teacher explaining a concept at the whiteboard"
              className="h-full w-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/60 via-transparent to-transparent" />
            <span className="absolute bottom-4 left-4 rounded-full bg-navy-deep/80 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.1em] text-white/80 backdrop-blur-sm">
              Faculty profile — replace with official information
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
