import { motion } from "framer-motion";
import Reveal from "../components/ui/Reveal";

const features = [
  { icon: "🍳", title: "Live Karahi Cooking", desc: "Watch your karahi sizzle to life over an open flame." },
  { icon: "📜", title: "Traditional Recipes", desc: "Time-honored spice blends, never compromised." },
  { icon: "🥩", title: "Fresh Ingredients", desc: "Quality meat and produce, prepped daily." },
  { icon: "🔥", title: "Authentic Taste", desc: "Smoky, bold, and unmistakably desi." },
];

export default function BBQ() {
  return (
    <section id="bbq" className="relative overflow-hidden bg-black">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=1600&q=80"
          alt="BBQ grilling over charcoal flames"
          loading="lazy"
          className="h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-black/60" />
        <div className="absolute inset-0 bg-gradient-to-r from-maroon-dark/60 to-transparent" />
      </div>

      {/* Animated smoke plumes */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute bottom-0 h-40 w-40 rounded-full bg-white/5 blur-2xl"
            style={{ left: `${i * 13 + 4}%` }}
            animate={{ y: [-20, -260], opacity: [0, 0.5, 0], scale: [1, 1.8] }}
            transition={{ duration: 7 + (i % 4), repeat: Infinity, delay: i * 0.9, ease: "easeOut" }}
          />
        ))}
        {/* Flame glow at base */}
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-grill/40 to-transparent" />
      </div>

      <div className="container-x relative z-10 py-24 md:py-32">
        <div className="max-w-2xl">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-grill/40 px-4 py-1.5 font-heading text-xs font-semibold uppercase tracking-[0.18em] text-grill-light">
              <span className="animate-flicker">🔥</span> BBQ &amp; Karahi Experience
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="heading-display mt-5 text-4xl text-cream text-shadow-lg sm:text-5xl md:text-6xl">
              Cooked Fresh.{" "}
              <span className="bg-gold-gradient bg-clip-text text-transparent">
                Served Hot.
              </span>
            </h2>
          </Reveal>
          <Reveal delay={0.18}>
            <p className="mt-5 text-base leading-relaxed text-cream/70 sm:text-lg">
              At the heart of Baba Fareed is our open kitchen, where charcoal grills roar
              and karahis bubble around the clock. Every plate carries the smoky soul of
              authentic Pakistani BBQ.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass rounded-2xl p-6 transition-colors hover:bg-white/15"
            >
              <div className="text-3xl">{f.icon}</div>
              <h3 className="mt-3 font-heading text-base font-bold text-gold">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-cream/65">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
