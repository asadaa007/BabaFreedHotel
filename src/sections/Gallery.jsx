import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SectionHeading from "../components/ui/SectionHeading";
import LazyImage from "../components/ui/LazyImage";
import { GALLERY } from "../data";

const filters = ["All", "BBQ", "Karahi", "Breakfast", "Restaurant", "Family Dining"];

export default function Gallery() {
  const [active, setActive] = useState("All");
  const [lightbox, setLightbox] = useState(null);

  const items =
    active === "All"
      ? GALLERY
      : GALLERY.filter((g) => g.cat.toLowerCase().includes(active.toLowerCase()));

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowRight") setLightbox((i) => (i + 1) % items.length);
      if (e.key === "ArrowLeft") setLightbox((i) => (i - 1 + items.length) % items.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox, items.length]);

  return (
    <section id="gallery" className="section-pad bg-cream">
      <div className="container-x">
        <SectionHeading
          eyebrow="Gallery"
          title="A Feast for the Eyes"
          subtitle="Step inside Baba Fareed — from sizzling grills to happy gatherings."
        />

        {/* Filters */}
        <div className="mt-10 flex flex-wrap justify-center gap-2.5">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={`rounded-full px-5 py-2 font-heading text-sm font-semibold transition-all ${
                active === f
                  ? "bg-maroon text-white shadow-warm"
                  : "border border-maroon/15 text-maroon hover:bg-maroon/10"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Masonry */}
        <motion.div layout className="mt-10 masonry columns-2 md:columns-3">
          <AnimatePresence>
            {items.map((g, i) => (
              <motion.button
                layout
                key={g.img}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.35 }}
                onClick={() => setLightbox(i)}
                className="group relative block w-full overflow-hidden rounded-2xl shadow-card focus:outline-none"
              >
                <LazyImage
                  src={g.img}
                  alt={`${g.cat} at Baba Fareed Hotel`}
                  className={g.h === "tall" ? "aspect-[3/4]" : "aspect-[4/3]"}
                  imgClassName="group-hover:scale-110"
                />
                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100">
                  <span className="p-4 font-heading text-sm font-semibold text-white">
                    🔍 {g.cat}
                  </span>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && items[lightbox] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          >
            <button
              className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-2xl text-white hover:bg-white/20"
              onClick={() => setLightbox(null)}
              aria-label="Close"
            >
              ×
            </button>
            <button
              className="absolute left-3 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-2xl text-white hover:bg-white/20 sm:left-8"
              onClick={(e) => {
                e.stopPropagation();
                setLightbox((i) => (i - 1 + items.length) % items.length);
              }}
              aria-label="Previous"
            >
              ←
            </button>
            <motion.img
              key={lightbox}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              src={items[lightbox].img.replace("w=800", "w=1400")}
              alt={items[lightbox].cat}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] max-w-full rounded-2xl object-contain shadow-2xl"
            />
            <button
              className="absolute right-3 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-2xl text-white hover:bg-white/20 sm:right-8"
              onClick={(e) => {
                e.stopPropagation();
                setLightbox((i) => (i + 1) % items.length);
              }}
              aria-label="Next"
            >
              →
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
