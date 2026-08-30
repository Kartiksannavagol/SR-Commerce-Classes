# SR Commerce Classes — Website Demo

A premium, conversion-focused website concept built for **SR Commerce Classes** (Belagavi) by **Pyrolent Technologies**.
This is a sales demo, not the institute's official live website.

## Tech stack

- React 19 + TypeScript (Vite)
- Tailwind CSS v4
- Framer Motion (scroll reveals, hero entrance, testimonial carousel, mobile menu)
- lucide-react icons
- Self-hosted fonts via `@fontsource` (Source Serif 4 for headings, Work Sans for body/UI) — no external Google Fonts calls at build or runtime

## Getting started

```bash
npm install
npm run dev
```

Visit the local URL Vite prints (typically http://localhost:5173).

## Build

```bash
npm run build
npm run preview
```

## Environment variables

None required. All business data (phone, address, WhatsApp number/message, Maps query, social links) lives in `src/lib/constants.ts` — edit that one file to update details across the whole site.

## Deploying (Vercel / Netlify / any static host)

This is a static Vite build — `npm run build` outputs a `dist/` folder that can be deployed anywhere static hosting is supported:

```bash
npm install -g vercel
vercel
```

Or drag-and-drop the `dist/` folder into Netlify, or connect the repo in the Vercel/Netlify dashboard (build command `npm run build`, output directory `dist`). No environment variables needed.

## Project structure

```
src/
  App.tsx            – assembles all sections, skip-link for accessibility
  main.tsx            – app entry, wraps in MotionConfig(reducedMotion="user")
  index.css           – design tokens (navy/gold palette, fonts, ledger-rule motif)
  components/
    Navbar, Hero, TrustStrip, About, Courses, WhyUs, LearningProcess,
    Results, Testimonials, Faculty, Gallery, Enquiry, Contact, FinalCTA,
    Footer, StickyMobileBar, Reveal
  lib/
    constants.ts       – all business data, nav links, courses, gallery/hero images
index.html             – SEO meta tags, Open Graph, EducationalOrganization structured data
```

## Content & image notes for SR Commerce Classes

Per the brief, **no information was invented** — no fees, faculty names, results, rankings, awards, or statistics. Where real information wasn't available, the site uses clearly-labeled demo content:

- **Course categories** (Accountancy, Economics, Business Studies, etc.) are presented as demo categories — replace with the institute's actual course list.
- **Results section** cards are explicitly labeled "Demo content — replace with verified student achievements."
- **Testimonials** are explicitly labeled "Demo testimonial — replace with verified feedback," with no invented names or photos.
- **Faculty section** uses a generic, non-identifying layout and image, labeled "Faculty profile — replace with official information."
- **Contact map**: no verified Google Maps embed/Place ID was available, so a polished map-style placeholder card is used instead of a broken iframe — it links out to a Google Maps search for the listed address. Swap in a verified embed/Place ID when available.
- **Social links** (Instagram, Facebook, YouTube) point to placeholder URLs — replace with the institute's verified profiles in `src/lib/constants.ts`.
- **Gallery, hero, about, faculty, and process images** use real, freely-licensed stock photography (Pexels) chosen to reflect an authentic commerce-coaching environment. Replace with the institute's own photography when available for a fully custom feel.
- The **enquiry form** is front-end-only (validates input and shows a success state, but does not send data anywhere) — call this out to the client, and wire it to a real backend/CRM before launch.
