import { motion } from "framer-motion";
import Reveal from "../components/ui/Reveal";
import { BRANCHES, BUSINESS } from "../data";

export default function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden bg-grill">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=1600&q=80"
          alt="BBQ platter close up"
          loading="lazy"
          className="h-full w-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-maroon-dark/95 to-grill-dark/90" />
      </div>

      <div className="container-x relative z-10 py-20 text-center md:py-28">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 px-4 py-1.5 font-heading text-xs font-semibold uppercase tracking-[0.18em] text-gold">
            🕒 We're Open 24 Hours For You
          </span>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="heading-display mx-auto mt-6 max-w-3xl text-4xl text-cream text-shadow-lg sm:text-5xl md:text-6xl">
            Craving Authentic Desi Food?
          </h2>
        </Reveal>
        <Reveal delay={0.18}>
          <p className="mx-auto mt-5 max-w-xl text-base text-cream/80 sm:text-lg">
            Pick up the phone, place an order, or visit one of our two branches. Hot, fresh,
            and ready whenever you are.
          </p>
        </Reveal>

        <Reveal delay={0.26}>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <a
              href={`https://wa.me/${BUSINESS.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold"
            >
              🛵 Order Now
            </a>
            <a href={`tel:${BUSINESS.phoneRaw}`} className="btn bg-white text-maroon hover:-translate-y-0.5">
              📞 Call Now
            </a>
            <a href={BRANCHES[0].maps} target="_blank" rel="noopener noreferrer" className="btn-outline">
              🧭 Get Directions
            </a>
            <a href="#branches" className="btn-outline">
              📍 Visit a Branch
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.34}>
          <a
            href={`tel:${BUSINESS.phoneRaw}`}
            className="mt-10 inline-flex items-center gap-3 rounded-2xl bg-white/10 px-6 py-4 backdrop-blur-md transition-colors hover:bg-white/15"
          >
            <span className="grid h-12 w-12 place-items-center rounded-full bg-gold-gradient text-xl">
              📞
            </span>
            <span className="text-left">
              <span className="block font-heading text-xs uppercase tracking-wider text-cream/70">
                Call us anytime
              </span>
              <span className="block font-display text-2xl font-extrabold text-cream">
                {BUSINESS.phone}
              </span>
            </span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
