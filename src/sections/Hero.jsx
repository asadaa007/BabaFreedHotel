import { motion } from "framer-motion";
import { BUSINESS } from "../data";

const badges = [
  { icon: "🕒", text: "Open 24 Hours" },
  { icon: "⭐", text: "2,000+ Reviews" },
  { icon: "💰", text: "Affordable Pricing" },
  { icon: "📍", text: "Two Locations" },
];

const fade = {
  hidden: { opacity: 0, y: 30 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.4 + i * 0.12, duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] },
  }),
};

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-[100svh] items-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <motion.img
          initial={{ scale: 1.15 }}
          animate={{ scale: 1 }}
          transition={{ duration: 8, ease: "easeOut" }}
          src="https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=1600&q=80"
          alt="Sizzling Pakistani karahi cooking over flames"
          className="h-full w-full object-cover"
        />
        {/* Cinematic overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-maroon-dark/95 via-maroon-dark/70 to-black/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-maroon-dark via-transparent to-maroon-dark/40" />
      </div>

      {/* Ember particles */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {[...Array(14)].map((_, i) => (
          <motion.span
            key={i}
            className="absolute h-1.5 w-1.5 rounded-full bg-grill"
            style={{ left: `${(i * 7 + 5) % 100}%`, bottom: "-10px" }}
            animate={{ y: [-0, -700], opacity: [0, 1, 0], x: [0, (i % 2 ? 40 : -40)] }}
            transition={{
              duration: 6 + (i % 5),
              repeat: Infinity,
              delay: i * 0.6,
              ease: "easeOut",
            }}
          />
        ))}
      </div>

      <div className="container-x relative z-10 pt-28 pb-24 sm:pb-16">
        <div className="max-w-3xl">
          <motion.span
            custom={0}
            variants={fade}
            initial="hidden"
            animate="show"
            className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-white/5 px-4 py-2 font-heading text-xs font-semibold uppercase tracking-[0.2em] text-gold backdrop-blur"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-grill" />
            Authentic Pakistani Taste · Faisalabad
          </motion.span>

          <motion.h1
            custom={1}
            variants={fade}
            initial="hidden"
            animate="show"
            className="heading-display mt-6 text-4xl text-cream text-shadow-lg sm:text-5xl md:text-6xl lg:text-7xl"
          >
            Faisalabad's Favorite{" "}
            <span className="bg-gold-gradient bg-clip-text text-transparent">
              24-Hour Desi Food
            </span>{" "}
            Destination
          </motion.h1>

          <motion.p
            custom={2}
            variants={fade}
            initial="hidden"
            animate="show"
            className="mt-6 max-w-xl text-base leading-relaxed text-cream/80 sm:text-lg"
          >
            Serving authentic Pakistani flavors, sizzling BBQ, traditional breakfasts,
            and fresh karahi around the clock.
          </motion.p>

          {/* Trust badges */}
          <motion.ul
            custom={3}
            variants={fade}
            initial="hidden"
            animate="show"
            className="mt-7 flex flex-wrap gap-x-5 gap-y-3"
          >
            {badges.map((b) => (
              <li
                key={b.text}
                className="flex items-center gap-2 font-heading text-sm font-medium text-cream/90"
              >
                <span className="text-base">{b.icon}</span>
                {b.text}
              </li>
            ))}
          </motion.ul>

          {/* CTAs */}
          <motion.div
            custom={4}
            variants={fade}
            initial="hidden"
            animate="show"
            className="mt-9 flex flex-wrap gap-3"
          >
            <a href="#dishes" className="btn-gold">
              🍽️ View Menu
            </a>
            <a
              href={`https://wa.me/${BUSINESS.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              🛵 Order Now
            </a>
            <a href={`tel:${BUSINESS.phoneRaw}`} className="btn-outline">
              📞 Call Restaurant
            </a>
          </motion.div>
        </div>
      </div>

      {/* Floating rating badge */}
      <motion.div
        initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ delay: 1.1, type: "spring", stiffness: 120 }}
        className="absolute right-5 top-28 z-10 hidden md:block lg:right-12"
      >
        <div className="animate-float glass rounded-2xl px-5 py-4 text-center shadow-warm">
          <div className="font-display text-4xl font-extrabold text-gold">
            {BUSINESS.rating}
          </div>
          <div className="text-lg leading-none text-gold">★★★★☆</div>
          <div className="mt-1 font-heading text-xs uppercase tracking-wider text-cream/80">
            {BUSINESS.reviews} Reviews
          </div>
        </div>
      </motion.div>

      {/* Scroll cue */}
      <motion.a
        href="#stats"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="absolute bottom-24 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-cream/60 sm:bottom-8 sm:flex"
      >
        <span className="font-heading text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <span className="flex h-9 w-5 justify-center rounded-full border-2 border-cream/40 p-1">
          <motion.span
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="h-1.5 w-1.5 rounded-full bg-gold"
          />
        </span>
      </motion.a>
    </section>
  );
}
