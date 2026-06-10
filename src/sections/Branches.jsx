import { useState } from "react";
import { motion } from "framer-motion";
import SectionHeading from "../components/ui/SectionHeading";
import { BRANCHES, BUSINESS } from "../data";

export default function Branches() {
  const [active, setActive] = useState(0);
  const branch = BRANCHES[active];

  return (
    <section id="branches" className="section-pad bg-white">
      <div className="container-x">
        <SectionHeading
          eyebrow="Our Branches"
          title="Two Convenient Locations"
          subtitle="Find us across Faisalabad — both open 24 hours to serve you fresh, anytime."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {/* Branch selector cards */}
          <div className="space-y-5">
            {BRANCHES.map((b, i) => (
              <motion.button
                key={b.name}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                onClick={() => setActive(i)}
                className={`block w-full rounded-3xl border-2 p-6 text-left transition-all ${
                  active === i
                    ? "border-grill bg-cream shadow-warm"
                    : "border-black/5 bg-cream/50 hover:border-maroon/20"
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="grid h-9 w-9 place-items-center rounded-xl bg-maroon text-base text-white">
                        📍
                      </span>
                      <h3 className="font-display text-xl font-bold text-maroon">
                        {b.name}
                      </h3>
                    </div>
                    <p className="mt-3 text-sm font-medium text-ink/75">{b.address}</p>
                    <p className="mt-1 text-xs italic text-grill-dark">{b.note}</p>
                  </div>
                  <span
                    className={`mt-1 flex-shrink-0 rounded-full px-2.5 py-1 font-heading text-[10px] font-bold uppercase ${
                      active === i ? "bg-grill text-white" : "bg-maroon/10 text-maroon"
                    }`}
                  >
                    24/7
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {b.features.map((f) => (
                    <span
                      key={f}
                      className="rounded-full bg-gold/15 px-3 py-1 font-heading text-xs font-medium text-grill-dark"
                    >
                      {f}
                    </span>
                  ))}
                </div>

                <a
                  href={b.maps}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="mt-5 inline-flex items-center gap-2 font-heading text-sm font-semibold text-grill hover:text-grill-dark"
                >
                  🧭 Get Directions →
                </a>
              </motion.button>
            ))}
          </div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="overflow-hidden rounded-3xl shadow-warm ring-1 ring-black/5"
          >
            <iframe
              key={branch.embed}
              title={`Map of ${branch.name}`}
              src={branch.embed}
              className="h-full min-h-[400px] w-full"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
