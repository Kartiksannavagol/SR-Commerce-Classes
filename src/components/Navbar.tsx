import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { NAV_LINKS, BUSINESS } from "../lib/constants";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-navy-deep/95 backdrop-blur-md shadow-[0_1px_0_0_rgba(193,154,62,0.25)]"
          : "bg-navy-deep/40 backdrop-blur-sm"
      }`}
    >
      <nav
        aria-label="Primary"
        className={`mx-auto flex max-w-7xl items-center justify-between px-6 transition-all duration-500 md:px-10 ${
          scrolled ? "py-3" : "py-5"
        }`}
      >
        <a href="#home" className="font-[family-name:var(--font-display)] text-white">
          <span className={`transition-all duration-500 ${scrolled ? "text-lg" : "text-xl"}`}>
            SR <span className="text-gold-light">Commerce</span> Classes
          </span>
        </a>

        <ul className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-[13px] font-medium uppercase tracking-[0.12em] text-white/75 transition-colors hover:text-gold-light"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={BUSINESS.phoneHref}
            className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-[13px] font-semibold uppercase tracking-[0.1em] text-white transition-colors hover:border-gold-light hover:text-gold-light"
          >
            <Phone size={15} strokeWidth={2} />
            Call Now
          </a>
          <a
            href="#enquiry"
            className="rounded-full bg-gold px-5 py-2.5 text-[13px] font-semibold uppercase tracking-[0.1em] text-navy-deep transition-colors hover:bg-gold-light"
          >
            Enquire Now
          </a>
        </div>

        <button
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="p-2 text-white lg:hidden"
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? <X size={26} strokeWidth={1.5} /> : <Menu size={26} strokeWidth={1.5} />}
        </button>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 top-0 z-40 flex flex-col bg-navy-deep lg:hidden"
          >
            <div className="flex items-center justify-between px-6 py-5">
              <span className="font-[family-name:var(--font-display)] text-lg text-white">
                SR <span className="text-gold-light">Commerce</span> Classes
              </span>
              <button
                type="button"
                aria-label="Close menu"
                className="p-2 text-white"
                onClick={() => setMenuOpen(false)}
              >
                <X size={26} strokeWidth={1.5} />
              </button>
            </div>

            <ul className="mt-6 flex flex-1 flex-col items-center justify-center gap-6 overflow-y-auto">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="font-[family-name:var(--font-display)] text-2xl text-white transition-colors hover:text-gold-light"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="flex flex-col gap-3 px-8 pb-10">
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 py-3.5 text-sm font-semibold uppercase tracking-[0.12em] text-white"
              >
                <Phone size={16} strokeWidth={2} />
                Call Now
              </a>
              <a
                href="#enquiry"
                onClick={() => setMenuOpen(false)}
                className="block w-full rounded-full bg-gold py-3.5 text-center text-sm font-semibold uppercase tracking-[0.12em] text-navy-deep"
              >
                Enquire Now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
