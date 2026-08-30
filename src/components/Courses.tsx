import { Calculator, TrendingUp, Briefcase, BookMarked, GraduationCap, ClipboardCheck, ArrowUpRight } from "lucide-react";
import { COURSES } from "../lib/constants";
import Reveal from "./Reveal";

const ICONS = [Calculator, TrendingUp, Briefcase, BookMarked, GraduationCap, ClipboardCheck];

export default function Courses() {
  return (
    <section id="courses" className="bg-navy py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow-inverse mb-4">What we teach</p>
            <h2 className="font-[family-name:var(--font-display)] text-4xl text-white md:text-5xl">
              Explore Our Courses
            </h2>
            <p className="mt-4 text-sm text-white/50">
              Demo course categories — to be replaced with the institute's
              actual course offerings.
            </p>
          </div>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {COURSES.map((course, i) => {
            const Icon = ICONS[i];
            return (
              <Reveal key={course.title} delay={i * 60}>
                <div className="group flex h-full flex-col gap-5 rounded-2xl bg-navy-panel p-8 shadow-[0_20px_50px_-30px_rgba(0,0,0,0.6)] transition-transform duration-300 hover:-translate-y-1.5">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gold/10 transition-colors duration-300 group-hover:bg-gold">
                    <Icon
                      size={22}
                      strokeWidth={1.5}
                      className="text-gold-light transition-colors duration-300 group-hover:text-navy-deep"
                    />
                  </div>
                  <h3 className="font-[family-name:var(--font-display)] text-xl text-white">
                    {course.title}
                  </h3>
                  <p className="flex-1 text-sm leading-relaxed text-white/60">
                    {course.copy}
                  </p>
                  <a
                    href="#enquiry"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-gold-light transition-colors group-hover:text-white"
                  >
                    View Details
                    <ArrowUpRight size={14} strokeWidth={2} />
                  </a>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
