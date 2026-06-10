import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BUSINESS } from "../data";

export default function FloatingButtons() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Desktop floating stack (WhatsApp + Back to top) */}
      <div className="fixed bottom-6 right-5 z-50 flex flex-col items-center gap-3">
        <AnimatePresence>
          {showTop && (
            <motion.button
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0 }}
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="Back to top"
              className="grid h-12 w-12 place-items-center rounded-full bg-maroon text-white shadow-warm transition-transform hover:-translate-y-1"
            >
              ↑
            </motion.button>
          )}
        </AnimatePresence>

        <motion.a
          href={`https://wa.me/${BUSINESS.whatsapp}?text=Hi%20Baba%20Fareed%20Hotel%20%26%20BBQ%2C%20I'd%20like%20to%20place%20an%20order.`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 1.5, type: "spring" }}
          className="group relative grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-2xl text-white shadow-[0_10px_30px_-6px_rgba(37,211,102,0.6)]"
        >
          <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-30" />
          <svg viewBox="0 0 32 32" className="relative h-7 w-7 fill-white">
            <path d="M16 3C9.4 3 4 8.4 4 15c0 2.1.6 4.1 1.6 5.9L4 29l8.3-2.2c1.7.9 3.6 1.4 5.7 1.4 6.6 0 12-5.4 12-12S22.6 3 16 3zm0 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-4.9 1.3 1.3-4.8-.2-.4c-1-1.6-1.5-3.4-1.5-5.3 0-5.5 4.5-9.9 10-9.9s10 4.4 10 9.9-4.5 9.8-10 9.8zm5.5-7.4c-.3-.2-1.8-.9-2.1-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1c-1.8-.9-3-1.6-4.2-3.6-.3-.5.3-.5.8-1.6.1-.2 0-.4 0-.5l-1-2.3c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-1 1-1.3 2.3-.9 3.7.5 1.7 1.6 3.1 1.8 3.4.2.3 3.1 4.8 7.5 6.5 2.8 1.1 3.4.9 4 .8.9-.1 1.8-.8 2.1-1.5.3-.7.3-1.4.2-1.5-.1-.2-.3-.3-.6-.4z" />
          </svg>
        </motion.a>
      </div>

      {/* Mobile sticky call bar */}
      <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 border-t border-white/10 sm:hidden">
        <a
          href={`tel:${BUSINESS.phoneRaw}`}
          className="flex items-center justify-center gap-2 bg-grill py-3.5 font-heading text-sm font-semibold text-white"
        >
          📞 Call Now
        </a>
        <a
          href={`https://wa.me/${BUSINESS.whatsapp}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 bg-maroon py-3.5 font-heading text-sm font-semibold text-white"
        >
          💬 Order on WhatsApp
        </a>
      </div>
    </>
  );
}
