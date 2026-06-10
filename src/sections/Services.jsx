import { motion } from "framer-motion";
import SectionHeading from "../components/ui/SectionHeading";
import { SERVICES } from "../data";

export default function Services() {
  return (
    <section className="section-pad bg-cream">
      <div className="container-x">
        <SectionHeading
          eyebrow="Our Services"
          title="However You Like to Eat"
          subtitle="Dine in, take away, or get it delivered — we make great food convenient."
        />

        <div className="mt-12 grid grid-cols-3 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-9">
          {SERVICES.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: (i % 9) * 0.05 }}
              whileHover={{ y: -5 }}
              className="group flex flex-col items-center gap-3 rounded-2xl border border-black/5 bg-white p-4 text-center shadow-sm transition-shadow hover:shadow-card"
            >
              <span className="grid h-12 w-12 place-items-center rounded-full bg-gold/10 text-2xl transition-transform group-hover:scale-110 group-hover:bg-grill/15">
                {s.icon}
              </span>
              <span className="font-heading text-xs font-semibold leading-tight text-maroon">
                {s.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
