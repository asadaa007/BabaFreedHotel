import { motion } from "framer-motion";
import SectionHeading from "../components/ui/SectionHeading";
import LazyImage from "../components/ui/LazyImage";
import { BUSINESS, DISHES } from "../data";

export default function Dishes() {
  return (
    <section id="dishes" className="section-pad relative bg-cream">
      <div className="container-x">
        <SectionHeading
          eyebrow="Our Signature Dishes"
          title="Freshly Cooked, Full of Flavor"
          subtitle="From rich karahis to smoky BBQ and hearty breakfasts — these are the dishes Faisalabad keeps coming back for."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {DISHES.map((d, i) => (
            <motion.article
              key={d.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
              whileHover={{ y: -8 }}
              className="group relative flex flex-col overflow-hidden rounded-3xl bg-white shadow-card ring-1 ring-black/5"
            >
              <div className="relative">
                <LazyImage
                  src={d.img}
                  alt={d.name}
                  className="aspect-[4/3] w-full"
                  imgClassName="group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60" />
                <span className="absolute left-4 top-4 rounded-full bg-grill px-3 py-1 font-heading text-[11px] font-bold uppercase tracking-wide text-white shadow-lg">
                  🔥 {d.badge}
                </span>
                <span className="absolute bottom-4 right-4 rounded-full bg-cream/95 px-3 py-1 font-display text-sm font-extrabold text-maroon shadow">
                  {d.price}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-xl font-bold text-maroon">{d.name}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/65">{d.desc}</p>
                <a
                  href={`https://wa.me/${BUSINESS.whatsapp}?text=I'd%20like%20to%20order%20${encodeURIComponent(
                    d.name
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center justify-center gap-2 rounded-full border-2 border-maroon/15 py-2.5 font-heading text-sm font-semibold text-maroon transition-colors group-hover:border-grill group-hover:bg-grill group-hover:text-white"
                >
                  Quick Order →
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href={`https://wa.me/${BUSINESS.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold"
          >
            🛵 Order the Full Menu
          </a>
        </div>
      </div>
    </section>
  );
}
