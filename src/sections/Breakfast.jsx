import { motion } from "framer-motion";
import Reveal from "../components/ui/Reveal";
import LazyImage from "../components/ui/LazyImage";
import { BREAKFAST } from "../data";

export default function Breakfast() {
  return (
    <section
      id="breakfast"
      className="section-pad relative overflow-hidden bg-gradient-to-br from-[#FFF1DE] to-cream"
    >
      <div className="absolute -right-20 -top-10 h-64 w-64 rounded-full bg-gold/15 blur-3xl" />
      <div className="container-x relative grid items-center gap-12 lg:grid-cols-2">
        <div>
          <Reveal>
            <span className="eyebrow">☀️ Breakfast Special</span>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="heading-display mt-4 text-3xl text-maroon sm:text-4xl md:text-5xl">
              Start Your Day the Traditional Way
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-5 text-base leading-relaxed text-ink/70 sm:text-lg">
              Wake up to the comforting aroma of fresh paratha sizzling on the tawa, hearty
              daal chana, rich haleem, and steaming doodh patti chai. Our traditional
              Pakistani breakfast is the perfect way to fuel your morning, served fresh
              from the early hours.
            </p>
          </Reveal>

          <div className="mt-7 flex flex-wrap gap-2.5">
            {["Daal Chana", "Fresh Paratha", "Haleem", "Doodh Patti Tea", "Halwa Puri"].map(
              (t, i) => (
                <Reveal as="span" key={t} delay={0.1 + i * 0.06}>
                  <span className="rounded-full border border-grill/25 bg-white/70 px-4 py-2 font-heading text-sm font-medium text-maroon">
                    {t}
                  </span>
                </Reveal>
              )
            )}
          </div>

          <Reveal delay={0.3}>
            <a href="#dishes" className="btn-primary mt-8">
              See Breakfast Menu
            </a>
          </Reveal>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {BREAKFAST.map((b, i) => (
            <motion.div
              key={b.name}
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`group relative ${i % 2 === 1 ? "mt-6" : ""}`}
            >
              <LazyImage
                src={b.img}
                alt={b.name}
                className="aspect-square w-full rounded-2xl shadow-card"
                imgClassName="group-hover:scale-110"
              />
              <div className="absolute inset-x-0 bottom-0 rounded-b-2xl bg-gradient-to-t from-black/70 to-transparent p-3">
                <span className="font-heading text-sm font-semibold text-white">
                  {b.name}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
