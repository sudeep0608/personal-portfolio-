import { useEffect } from "react";
import Lenis from "lenis";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import LogoLoop from "./components/ui/LogoLoop";
import Education from "./components/Education";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  const logos = [
    <span className="text-2xl font-bold">JavaScript</span>,
    <span className="text-2xl font-bold">React</span>,
    <span className="text-2xl font-bold">HTML5</span>,
    <span className="text-2xl font-bold">CSS3</span>,
    <span className="text-2xl font-bold">Tailwind</span>,
    <span className="text-2xl font-bold">Bootstrap</span>,
    <span className="text-2xl font-bold">GitHub</span>,
    <span className="text-2xl font-bold">Ubuntu</span>,
  ];

  // Lenis smooth scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
    });

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="min-h-screen selection:bg-primary/30 selection:text-primary">
      <div className="bg-glow" />
      <Navbar />
      <main>
        <div className="relative min-h-screen flex flex-col justify-between overflow-hidden">
          <Hero />
          <div className="absolute bottom-10 w-full z-10">
            <LogoLoop logos={logos} duration={25} pausable={true} />
          </div>
        </div>
        <About />
        <Education />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
