import About from "./components/About";
import AuraBackground from "./components/AuraBackground";
import Contact from "./components/Contact";
import FeaturedProject from "./components/FeaturedProject";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Skills from "./components/Skills";
import { useEffect } from "react";

function App() {
  useEffect(() => {
    const scrollToHash = () => {
      const hash = window.location.hash;

      if (!hash || hash === "#home") {
        window.scrollTo({ top: 0 });
        return;
      }

      const target = document.querySelector(hash);

      if (!target) return;

      const navbarHeight = 72;
      const sectionLandingOffset = window.innerWidth < 768 ? 45 : 65;

      const targetPosition =
        target.getBoundingClientRect().top +
        window.scrollY -
        navbarHeight +
        sectionLandingOffset;

      window.scrollTo({
        top: targetPosition,
        behavior: "smooth",
      });
    };

    const timeoutId = window.setTimeout(scrollToHash, 120);

    return () => window.clearTimeout(timeoutId);
  }, []);

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-slate-950 text-white">
      <AuraBackground />
      <Navbar />
      <Hero />
      <FeaturedProject />
      <Skills />
      <About />
      <Contact />
      <Footer />
    </main>
  );
}

export default App;