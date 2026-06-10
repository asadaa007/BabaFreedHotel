import { BRANCHES, BUSINESS, NAV_LINKS } from "../data";

const socials = [
  { label: "Facebook", icon: "f", href: "#" },
  { label: "Instagram", icon: "◎", href: "#" },
  { label: "WhatsApp", icon: "✆", href: `https://wa.me/${BUSINESS.whatsapp}` },
  { label: "TikTok", icon: "♪", href: "#" },
];

export default function Footer() {
  return (
    <footer className="bg-maroon-dark pb-24 pt-16 text-cream/80 sm:pb-16">
      <div className="container-x">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <a href="#home" className="flex items-center gap-2.5">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-gold-gradient text-xl">
                🔥
              </span>
              <span className="leading-tight">
                <span className="block font-display text-lg font-extrabold text-cream">
                  Baba Fareed
                </span>
                <span className="block font-heading text-[10px] uppercase tracking-[0.25em] text-gold">
                  Hotel &amp; BBQ
                </span>
              </span>
            </a>
            <p className="mt-4 text-sm leading-relaxed text-cream/60">
              Faisalabad's favorite 24-hour destination for authentic desi food, sizzling
              BBQ, and traditional breakfasts at affordable prices.
            </p>
            <div className="mt-5 flex gap-2.5">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-cream transition-colors hover:bg-gold hover:text-maroon-dark"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-heading text-sm font-bold uppercase tracking-wider text-gold">
              Quick Links
            </h4>
            <ul className="mt-4 grid grid-cols-2 gap-2 text-sm">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="transition-colors hover:text-gold">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Branches */}
          <div>
            <h4 className="font-heading text-sm font-bold uppercase tracking-wider text-gold">
              Our Branches
            </h4>
            <ul className="mt-4 space-y-4 text-sm">
              {BRANCHES.map((b) => (
                <li key={b.name}>
                  <span className="block font-semibold text-cream">{b.name}</span>
                  <span className="block text-cream/60">{b.address}</span>
                  <a
                    href={b.maps}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-block text-xs text-gold hover:underline"
                  >
                    Get Directions →
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & hours */}
          <div>
            <h4 className="font-heading text-sm font-bold uppercase tracking-wider text-gold">
              Get in Touch
            </h4>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={`tel:${BUSINESS.phoneRaw}`}
                  className="flex items-center gap-2 transition-colors hover:text-gold"
                >
                  📞 {BUSINESS.phone}
                </a>
              </li>
              <li className="flex items-center gap-2">🕒 Open 24 Hours, 7 Days a Week</li>
              <li className="flex items-center gap-2">💰 {BUSINESS.priceRange}</li>
              <li className="flex items-center gap-2">
                ⭐ {BUSINESS.rating} ({BUSINESS.reviews} Reviews)
              </li>
            </ul>
            <a
              href={`https://wa.me/${BUSINESS.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold mt-5 !px-5 !py-2.5 text-xs"
            >
              💬 Order on WhatsApp
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-center text-xs text-cream/50 sm:flex-row sm:text-left">
          <p>
            © {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.
          </p>
          <p>Made with 🔥 in Faisalabad, Pakistan.</p>
        </div>
      </div>
    </footer>
  );
}
