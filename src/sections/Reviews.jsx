import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SectionHeading from "../components/ui/SectionHeading";
import { BUSINESS, REVIEWS } from "../data";

const categories = [
  "Great Taste",
  "Affordable Prices",
  "Open 24 Hours",
  "Popular Breakfast Spot",
  "Late Night Dining",
];

export default function Reviews() {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);

  const go = useCallback(
    (d) => {
      setDir(d);
      setIndex((i) => (i + d + REVIEWS.length) % REVIEWS.length);
    },
    []
  );

  useEffect(() => {
    const t = setInterval(() => go(1), 5000);
    return () => clearInterval(t);
  }, [go]);

  const r = REVIEWS[index];

  return (
    <section id="reviews" className="section-pad relative overflow-hidden bg-maroon-gradient">
      <div className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />
      <div className="absolute -right-20 bottom-10 h-72 w-72 rounded-full bg-grill/10 blur-3xl" />

      <div className="container-x relative">
        <SectionHeading
          eyebrow="Customer Reviews"
          title="Loved by Thousands in Faisalabad"
          subtitle="Don't just take our word for it — here's what our guests have to say."
          light
        />

        {/* Rating summary */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-8">
          <div className="text-center">
            <div className="font-display text-6xl font-extrabold text-gold">
              {BUSINESS.rating}
            </div>
            <div className="text-2xl text-gold">★★★★☆</div>
            <p className="mt-1 font-heading text-sm text-cream/70">
              {BUSINESS.reviews} Reviews
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((c) => (
              <span
                key={c}
                className="rounded-full border border-gold/30 bg-white/5 px-3.5 py-1.5 font-heading text-xs font-medium text-cream/80"
              >
                {c}
              </span>
            ))}
          </div>
        </div>

        {/* Carousel */}
        <div className="relative mx-auto mt-12 max-w-3xl">
          <div className="relative min-h-[280px] sm:min-h-[240px]">
            <AnimatePresence mode="wait" custom={dir}>
              <motion.div
                key={index}
                custom={dir}
                initial={{ opacity: 0, x: dir * 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: dir * -60 }}
                transition={{ duration: 0.4 }}
                className="glass rounded-3xl p-8 text-center sm:p-10"
              >
                <div className="mx-auto -mt-16 mb-4 grid h-16 w-16 place-items-center rounded-full bg-gold-gradient font-display text-xl font-extrabold text-maroon-dark shadow-warm">
                  {r.avatar}
                </div>
                <div className="text-xl text-gold">★★★★★</div>
                <p className="mt-4 text-lg leading-relaxed text-cream/90">"{r.text}"</p>
                <div className="mt-5">
                  <div className="font-heading font-bold text-cream">{r.name}</div>
                  <span className="mt-1 inline-block rounded-full bg-grill/20 px-3 py-1 font-heading text-xs font-medium text-grill-light">
                    {r.tag}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="mt-6 flex items-center justify-center gap-4">
            <button
              onClick={() => go(-1)}
              aria-label="Previous review"
              className="grid h-11 w-11 place-items-center rounded-full border border-white/20 text-cream transition-colors hover:bg-white/10"
            >
              ←
            </button>
            <div className="flex gap-2">
              {REVIEWS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setDir(i > index ? 1 : -1);
                    setIndex(i);
                  }}
                  aria-label={`Go to review ${i + 1}`}
                  className={`h-2.5 rounded-full transition-all ${
                    i === index ? "w-7 bg-gold" : "w-2.5 bg-white/30 hover:bg-white/50"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={() => go(1)}
              aria-label="Next review"
              className="grid h-11 w-11 place-items-center rounded-full border border-white/20 text-cream transition-colors hover:bg-white/10"
            >
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
