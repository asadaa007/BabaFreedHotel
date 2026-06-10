import { motion } from "framer-motion";
import SectionHeading from "../components/ui/SectionHeading";
import { WHY_VISIT } from "../data";

export default function WhyVisit() {
  return (
    <section className="section-pad relative overflow-hidden bg-white">
      <div className="absolute right-0 top-0 h-80 w-80 translate-x-1/3 rounded-full bg-grill/5 blur-3xl" />
      <div className="container-x relative">
        <SectionHeading
          eyebrow="Why People Visit Us"
          title="More Than Just a Meal"
          subtitle="Convenience, value, and authentic taste — here's what makes Baba Fareed a daily ritual for so many."
        />

        <div className="mt-14 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
          {WHY_VISIT.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: (i % 4) * 0.08 }}
              whileHover={{ y: -6 }}
              className="group relative overflow-hidden rounded-2xl border border-black/5 bg-cream p-6 text-center shadow-sm transition-shadow hover:shadow-card"
            >
              <div className="absolute inset-x-0 -top-16 h-16 bg-gold-gradient opacity-0 blur-2xl transition-opacity group-hover:opacity-30" />
              <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-maroon/5 text-3xl transition-transform group-hover:scale-110 group-hover:bg-gold/15">
                {f.icon}
              </div>
              <h3 className="mt-4 font-heading text-base font-bold text-maroon">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/60">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
