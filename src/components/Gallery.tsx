import { GALLERY_ITEMS } from "../lib/constants";
import Reveal from "./Reveal";

export default function Gallery() {
  return (
    <section id="gallery" className="bg-white py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow mb-4">Gallery</p>
            <h2 className="font-[family-name:var(--font-display)] text-4xl text-navy-deep md:text-5xl">
              Inside the Learning Environment
            </h2>
          </div>
        </Reveal>

        <div className="mt-14 columns-1 gap-5 sm:columns-2 lg:columns-3">
          {GALLERY_ITEMS.map((item, i) => (
            <Reveal key={item.src} delay={(i % 4) * 60}>
              <div
                className={`group relative mb-5 overflow-hidden rounded-xl break-inside-avoid ${
                  i % 3 === 0 ? "aspect-[3/4]" : "aspect-[4/5]"
                }`}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
