import { motion } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";
import { IMAGES } from "../lib/constants";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-end overflow-hidden bg-navy-deep pt-28"
    >
      <div className="absolute inset-0">
        <motion.img
          src={IMAGES.hero}
          alt="Desk with commerce study material, notebooks and books"
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
          className="h-full w-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/70 to-navy-deep/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-deep/85 via-navy-deep/40 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-20 md:px-10 md:pb-28">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="eyebrow-inverse mb-6"
        >
          Commerce Coaching &middot; Belagavi
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.28 }}
          className="max-w-4xl font-[family-name:var(--font-display)] text-4xl font-semibold leading-[1.1] text-white sm:text-5xl md:text-6xl lg:text-[4.2rem]"
        >
          Build your future
          <br />
          with <span className="italic text-gold-light">commerce.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.42 }}
          className="mt-4 max-w-lg text-sm font-medium uppercase tracking-[0.18em] text-gold-light/90 md:text-base"
        >
          Learn. Understand. Perform. Succeed.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.52 }}
          className="mt-5 max-w-md text-base leading-relaxed text-white/75"
        >
          Focused commerce education designed to help students build strong
          academic foundations and move confidently toward their goals.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.64 }}
          className="mt-10 flex flex-col gap-4 sm:flex-row"
        >
          <a
            href="#enquiry"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-8 py-4 text-sm font-semibold uppercase tracking-[0.14em] text-navy-deep transition-transform duration-300 hover:scale-[1.02] hover:bg-gold-light"
          >
            Enquire Now
            <ArrowRight size={16} strokeWidth={2} />
          </a>
          <a
            href="#courses"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-8 py-4 text-sm font-semibold uppercase tracking-[0.14em] text-white transition-colors duration-300 hover:border-gold-light hover:text-gold-light"
          >
            Explore Courses
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="mt-8 inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-white/55"
        >
          <MapPin size={14} strokeWidth={1.75} />
          Commerce-focused coaching in Belagavi
        </motion.div>
      </div>
    </section>
  );
}
