import Counter from "../components/ui/Counter";
import Reveal from "../components/ui/Reveal";
import { STATS } from "../data";

export default function Stats() {
  return (
    <section id="stats" className="relative z-20 -mt-12 sm:-mt-16">
      <div className="container-x">
        <div className="overflow-hidden rounded-3xl bg-maroon-gradient shadow-warm">
          <div className="grid grid-cols-2 divide-white/10 lg:grid-cols-4 lg:divide-x">
            {STATS.map((s, i) => (
              <Reveal
                key={s.label}
                dir="scale"
                delay={i * 0.1}
                className="relative px-6 py-8 text-center sm:py-10"
              >
                <div className="font-display text-4xl font-extrabold text-gold sm:text-5xl">
                  <Counter value={s.value} suffix={s.suffix} />
                </div>
                <div className="mx-auto mt-2 h-0.5 w-10 rounded-full bg-grill" />
                <p className="mt-3 font-heading text-xs font-medium uppercase tracking-wider text-cream/80 sm:text-sm">
                  {s.label}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
