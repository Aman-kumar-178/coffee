import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Menu from "@/components/sections/Menu";
import Gallery from "@/components/sections/Gallery";
import Reviews from "@/components/sections/Reviews";
import CTA from "@/components/sections/CTA";

export default function Home() {
  return (
    <main>
      {/* Navbar */}
      <Navbar />

      {/* Sections */}
      <Hero />
      <About />
      <Menu />
      <Gallery />
      <Reviews />
      <CTA />

      {/* Footer */}
      <Footer />
    </main>
  );
}