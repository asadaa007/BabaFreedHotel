import { motion } from "framer-motion";
import { BUSINESS } from "../data";

export default function Loader() {
  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-maroon-gradient"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.6 } }}
    >
      <motion.div
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-center"
      >
        <div className="relative mb-6 text-6xl">
          <span className="animate-flicker inline-block">🔥</span>
        </div>
        <h1 className="heading-display text-center text-3xl text-cream sm:text-4xl">
          Baba Fareed
        </h1>
        <p className="mt-1 font-heading text-xs uppercase tracking-[0.4em] text-gold">
          Hotel &amp; BBQ
        </p>
        <div className="mt-8 h-1 w-48 overflow-hidden rounded-full bg-white/20">
          <motion.div
            className="h-full bg-gold-gradient"
            initial={{ x: "-100%" }}
            animate={{ x: "0%" }}
            transition={{ duration: 1.4, ease: "easeInOut" }}
          />
        </div>
        <p className="mt-4 font-body text-xs tracking-widest text-cream/60">
          Heating up the grill…
        </p>
      </motion.div>
    </motion.div>
  );
}
