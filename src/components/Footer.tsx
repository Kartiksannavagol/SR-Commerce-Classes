import { Instagram, Facebook, Youtube } from "lucide-react";
import { BUSINESS, NAV_LINKS, MAPS_HREF } from "../lib/constants";

export default function Footer() {
  return (
    <footer className="bg-navy-deep pb-8 pt-16 text-white/65">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-3">
          <div>
            <p className="font-[family-name:var(--font-display)] text-xl text-white">
              SR <span className="text-gold-light">Commerce</span> Classes
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/45">
              Commerce-focused academic coaching in Belagavi.
            </p>
            <div className="mt-5 flex gap-3">
              <a
                href={BUSINESS.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="SR Commerce Classes on Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 transition-colors hover:border-gold-light hover:text-gold-light"
              >
                <Instagram size={16} strokeWidth={1.5} />
              </a>
              <a
                href={BUSINESS.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="SR Commerce Classes on Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 transition-colors hover:border-gold-light hover:text-gold-light"
              >
                <Facebook size={16} strokeWidth={1.5} />
              </a>
              <a
                href={BUSINESS.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="SR Commerce Classes on YouTube"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 transition-colors hover:border-gold-light hover:text-gold-light"
              >
                <Youtube size={16} strokeWidth={1.5} />
              </a>
            </div>
          </div>

          <div>
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.16em] text-white/35">
              Explore
            </p>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="hover:text-gold-light">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.16em] text-white/35">
              Contact
            </p>
            <ul className="flex flex-col gap-2.5 text-sm">
              <li>
                <a href={BUSINESS.phoneHref} className="hover:text-gold-light">
                  {BUSINESS.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={MAPS_HREF}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gold-light"
                >
                  Nehru Nagar, Belagavi
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="ledger-rule my-10" />

        <div className="flex flex-col items-center justify-between gap-3 text-xs text-white/35 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} SR Commerce Classes. All rights reserved.</p>
          <p>Website concept by Pyrolent Technologies</p>
        </div>
      </div>
    </footer>
  );
}
