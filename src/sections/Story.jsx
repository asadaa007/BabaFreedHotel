import { motion } from "framer-motion";
import Reveal from "../components/ui/Reveal";
import LazyImage from "../components/ui/LazyImage";

const highlights = [
  "Breakfast to Late-Night Dining",
  "Fresh Daily Cooking",
  "A True Community Favorite",
  "Traditional Family Recipes",
  "Affordable, Generous Meals",
];

export default function Story() {
  return (
    <section id="story" className="section-pad relative overflow-hidden">
      <div className="absolute -left-24 top-20 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />
      <div className="container-x relative grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Images */}
        <div className="relative">
          <Reveal dir="right">
            <LazyImage
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=900&q=80"
              alt="Baba Fareed Hotel restaurant ambience"
              className="aspect-[4/5] w-full rounded-3xl shadow-warm"
            />
          </Reveal>

          <motion.div
            initial={{ opacity: 0, y: 30, x: -20 }}
            whileInView={{ opacity: 1, y: 0, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.25, duration: 0.6 }}
            className="absolute -bottom-8 -right-4 w-44 sm:-right-8 sm:w-52"
          >
            <LazyImage
              src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=500&q=80"
              alt="Fresh BBQ on the grill"
              className="aspect-square w-full rounded-2xl border-4 border-cream shadow-card"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.7 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, type: "spring" }}
            className="absolute -left-3 top-8 rounded-2xl bg-grill px-5 py-3 text-white shadow-warm sm:-left-6"
          >
            <div className="font-display text-2xl font-extrabold leading-none">24/7</div>
            <div className="font-heading text-[10px] uppercase tracking-wider">
              Always Open
            </div>
          </motion.div>
        </div>

        {/* Text */}
        <div>
          <Reveal>
            <span className="eyebrow">Our Story</span>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="heading-display mt-4 text-3xl text-maroon sm:text-4xl md:text-5xl">
              A Faisalabad Favorite That Never Sleeps
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-5 text-base leading-relaxed text-ink/70 sm:text-lg">
              Baba Fareed Hotel &amp; BBQ has grown into one of Faisalabad's most trusted
              local restaurants — known for serving quality desi food at honest, affordable
              prices, all day and all night. From the first paratha of the morning to the
              last karahi after midnight, our kitchen never stops.
            </p>
          </Reveal>
          <Reveal delay={0.22}>
            <p className="mt-4 text-base leading-relaxed text-ink/70">
              Every dish is cooked fresh using traditional recipes passed down through the
              years, the same authentic dhaba flavors that keep families, students, and
              night owls coming back again and again.
            </p>
          </Reveal>

          <ul className="mt-7 grid gap-3 sm:grid-cols-2">
            {highlights.map((h, i) => (
              <Reveal as="li" key={h} delay={0.1 + i * 0.07} className="flex items-center gap-3">
                <span className="grid h-7 w-7 flex-shrink-0 place-items-center rounded-full bg-gold/20 text-sm text-grill-dark">
                  ✓
                </span>
                <span className="font-heading text-sm font-medium text-ink/85">{h}</span>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={0.3}>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#dishes" className="btn-ghost-maroon">
                Explore Our Menu
              </a>
              <a href="#branches" className="btn-primary">
                Visit a Branch
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
