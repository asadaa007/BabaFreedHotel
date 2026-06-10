import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";

import Loader from "./components/Loader";
import ScrollProgress from "./components/ScrollProgress";
import Navbar from "./components/Navbar";
import FloatingButtons from "./components/FloatingButtons";

import Hero from "./sections/Hero";
import Stats from "./sections/Stats";
import Story from "./sections/Story";
import Dishes from "./sections/Dishes";
import WhyVisit from "./sections/WhyVisit";
import Breakfast from "./sections/Breakfast";
import BBQ from "./sections/BBQ";
import Reviews from "./sections/Reviews";
import Gallery from "./sections/Gallery";
import Branches from "./sections/Branches";
import Services from "./sections/Services";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <AnimatePresence>{loading && <Loader key="loader" />}</AnimatePresence>

      <ScrollProgress />
      <Navbar />
      <FloatingButtons />

      <main>
        <Hero />
        <Stats />
        <Story />
        <Dishes />
        <WhyVisit />
        <Breakfast />
        <BBQ />
        <Reviews />
        <Gallery />
        <Branches />
        <Services />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
