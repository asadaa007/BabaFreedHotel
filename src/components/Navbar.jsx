import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BUSINESS, NAV_LINKS } from "../data";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-cream/90 py-2 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.25)] backdrop-blur-lg"
          : "bg-transparent py-4"
      }`}
    >
      <nav className="container-x flex items-center justify-between">
        <a href="#home" className="flex items-center gap-2.5">
          <span
            className={`grid h-11 w-11 place-items-center rounded-xl text-xl shadow-gold transition-colors ${
              scrolled ? "bg-maroon" : "bg-maroon/90 backdrop-blur"
            }`}
          >
            🔥
          </span>
          <span className="leading-tight">
            <span
              className={`block font-display text-lg font-extrabold ${
                scrolled ? "text-maroon" : "text-white text-shadow-lg"
              }`}
            >
              Baba Fareed
            </span>
            <span
              className={`block font-heading text-[10px] uppercase tracking-[0.25em] ${
                scrolled ? "text-grill-dark" : "text-gold"
              }`}
            >
              Hotel &amp; BBQ
            </span>
          </span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className={`rounded-full px-3.5 py-2 font-heading text-sm font-medium transition-colors ${
                  scrolled
                    ? "text-ink/80 hover:bg-maroon/10 hover:text-maroon"
                    : "text-white/90 hover:bg-white/15"
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href={`tel:${BUSINESS.phoneRaw}`}
            className="hidden btn-primary !px-5 !py-2.5 sm:inline-flex"
          >
            📞 Call Now
          </a>

          <button
            aria-label="Toggle menu"
            onClick={() => setOpen((o) => !o)}
            className={`grid h-11 w-11 place-items-center rounded-xl lg:hidden ${
              scrolled ? "bg-maroon/10 text-maroon" : "bg-white/15 text-white"
            }`}
          >
            <div className="space-y-1.5">
              <span
                className={`block h-0.5 w-6 bg-current transition-transform ${
                  open ? "translate-y-2 rotate-45" : ""
                }`}
              />
              <span
                className={`block h-0.5 w-6 bg-current transition-opacity ${
                  open ? "opacity-0" : ""
                }`}
              />
              <span
                className={`block h-0.5 w-6 bg-current transition-transform ${
                  open ? "-translate-y-2 -rotate-45" : ""
                }`}
              />
            </div>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden bg-cream/95 backdrop-blur-lg lg:hidden"
          >
            <ul className="container-x flex flex-col gap-1 py-4">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-xl px-4 py-3 font-heading font-medium text-ink/85 hover:bg-maroon/10 hover:text-maroon"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <a
                href={`tel:${BUSINESS.phoneRaw}`}
                className="btn-primary mt-2"
                onClick={() => setOpen(false)}
              >
                📞 Call {BUSINESS.phone}
              </a>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
