# Baba Fareed Hotel & BBQ — Official Website

A premium, modern, fully responsive single-page website for **Baba Fareed Hotel & BBQ**, one of Faisalabad's most popular 24/7 desi food & BBQ restaurants.

Built with cinematic food photography, smooth Framer Motion animations, and a warm Pakistani dhaba-meets-modern-branding aesthetic.

## ✨ Features

- **Cinematic full-screen hero** with animated embers, floating rating badge & trust badges
- **Animated stat counters** (reviews, hours, branches, meals)
- **Our Story** with layered animated image cards
- **Signature Dishes** — interactive food cards with hover zoom, popular badges & quick-order buttons
- **Why People Visit Us** — animated icon feature grid
- **Breakfast Special** highlight section
- **BBQ & Karahi Experience** — dark cinematic section with animated smoke & flame effects
- **Dynamic Reviews carousel** with auto-advance, categories & rating summary
- **Masonry Gallery** with category filters, hover zoom & full keyboard-navigable lightbox
- **Interactive Branches** with a branch selector and live Google Maps embeds
- **Services** grid (dine-in, delivery, drive-through, catering & more)
- **Large Contact / Order CTA** section
- **Detailed footer** with navigation, branches, hours & socials
- **Advanced UX**: modern loading screen, scroll progress indicator, sticky navbar, sticky mobile call/WhatsApp bar, floating WhatsApp & back-to-top buttons, glassmorphism, smooth scroll, lazy-loaded images
- **SEO optimized** with meta tags, Open Graph, Twitter cards & Restaurant JSON-LD schema

## 🎨 Brand Palette

| Token        | Color     |
| ------------ | --------- |
| Deep Maroon  | `#7A1F1F` |
| Gold         | `#D4A017` |
| Grill Orange | `#FF6B00` |
| Cream BG     | `#FFF8F0` |
| Ink Text     | `#1E1E1E` |

## 🧱 Tech Stack

- **React 19** + **Vite**
- **Tailwind CSS v3** (custom theme)
- **Framer Motion** (animations)
- Google Fonts: Playfair Display (display), Poppins (headings), Inter (body)

## 🚀 Getting Started

```bash
npm install      # install dependencies
npm run dev      # start dev server
npm run build    # production build
npm run preview  # preview the production build
```

## 📁 Structure

```
src/
├── components/        # Navbar, Loader, ScrollProgress, FloatingButtons
│   └── ui/            # Reveal, Counter, LazyImage, SectionHeading
├── sections/          # All page sections (Hero, Stats, Story, ...)
├── data.js            # Central content (business info, dishes, reviews, branches)
├── App.jsx            # Page composition
└── index.css          # Tailwind layers, fonts & utilities
```

## 📍 Business Info

- **Phone:** +92 301 1020465
- **Main Branch:** Dijkot Road, Factory Area, Faisalabad
- **Branch 2:** Sadar Bazar, Ghulam Muhammad Abad, Faisalabad (Peshawari Tea Stall Building)
- **Hours:** Open 24 Hours · 7 Days a Week
- **Rating:** 4.2 ★ (2,000+ Reviews)

> **Note:** Food images are sourced from Unsplash as placeholders. Replace the URLs in `src/data.js` and the section files with real restaurant photography before going live.
