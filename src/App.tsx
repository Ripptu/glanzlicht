/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { StrictMode } from "react";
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
  return (
    <main className="bg-[#0c0b0a] min-h-screen selection:bg-[#e6e4d9] selection:text-[#0c0b0a]">
      <GrainOverlay />
      <Header />
      <Hero />
      <Process />
      <Philosophy />
      <Gallery />
      <Testimonials />
      <Services />
      <CTASection />
      <ContactAndFooter />
    </main>
  );
}
