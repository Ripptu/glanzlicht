/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { StrictMode, useEffect } from "react";
import Lenis from "lenis";
import { Hero } from "./components/Hero";
import { Header } from "./components/Header";
import { Services } from "./components/Services";
import { Process } from "./components/Process";
import { Philosophy } from "./components/Philosophy";
import { Testimonials } from "./components/Testimonials";
import { Gallery } from "./components/Gallery";
import { CTASection } from "./components/CTASection";
import { ContactAndFooter } from "./components/ContactAndFooter";
import { GrainOverlay } from "./components/GrainOverlay";

export default function App() {
  useEffect(() => {
    // Only init Lenis on non-touch / desktop screens for the best experience
    // We check both width and touch capability to be safe.
    const isMobile = window.innerWidth < 1024 || 'ontouchstart' in window;
    let lenis: Lenis | null = null;
    
    if (!isMobile) {
      lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
      });

      function raf(time: number) {
        lenis?.raf(time);
        requestAnimationFrame(raf);
      }

      requestAnimationFrame(raf);
    }

    return () => {
      if (lenis) {
        lenis.destroy();
      }
    };
  }, []);

  return (
    <div className="bg-[#0c0b0a] min-h-screen selection:bg-[#e6e4d9] selection:text-[#0c0b0a] overflow-x-hidden">
      <GrainOverlay />
      <Header />
      
      {/* Content wrapper with z-index to hide the footer until scrolled on desktop */}
      <main className="relative z-10 bg-[#0c0b0a] md:mb-[100vh]">
        <Hero />
        <Process />
        <Philosophy />
        <Gallery />
        <Testimonials />
        <Services />
        <CTASection />
      </main>

      {/* Sticky reveal footer (desktop only, normal flow on mobile) */}
      <div className="relative md:fixed md:bottom-0 md:left-0 w-full md:h-screen z-0 bg-[#0c0b0a]">
        <ContactAndFooter />
      </div>
    </div>
  );
}
