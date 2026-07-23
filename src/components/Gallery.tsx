import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Reveal } from "./Reveal";

const images = [
  "https://images.unsplash.com/photo-1542361345-89e58247f2d5?q=80&w=2070&auto=format&fit=crop", 
  "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000&auto=format&fit=crop", 
  "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop", 
  "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop", 
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=2069&auto=format&fit=crop"
];

export function Gallery() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Create extremely smooth parallax offsets for 3 columns
  const y1 = useTransform(scrollYProgress, [0, 1], ["10%", "-20%"]);
  const y2 = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);
  const y3 = useTransform(scrollYProgress, [0, 1], ["15%", "-15%"]);

  return (
    <section ref={containerRef} className="py-24 md:py-48 bg-[#e6e4d9] overflow-hidden border-t border-black/5 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 mb-20 md:mb-32 relative z-10">
        <Reveal>
          <span className="text-[#0c0b0a]/60 text-xs font-medium tracking-[0.2em] uppercase mb-8 block">
            Visuelle Referenzen
          </span>
          <h2 className="text-5xl sm:text-6xl md:text-[6rem] lg:text-[7rem] font-medium text-[#0c0b0a] leading-[0.95] tracking-tight">
            Einblicke in <br />
            <span className="font-serif italic text-black/60">unsere Arbeit.</span>
          </h2>
        </Reveal>
      </div>
      
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 h-[1200px] overflow-hidden">
          
          {/* Column 1 */}
          <motion.div style={{ y: y1 }} className="flex flex-col gap-8 md:gap-12">
            {images.slice(0, 2).map((src, i) => (
              <div key={`col1-${i}`} className="relative aspect-[3/4] w-full overflow-hidden rounded-sm bg-black/5 group">
                <img src={src} alt="Referenz" className="w-full h-full object-cover transition-transform duration-[2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110 opacity-80 grayscale group-hover:grayscale-0 group-hover:opacity-100" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#e6e4d9]/80 via-transparent to-transparent opacity-80" />
              </div>
            ))}
          </motion.div>

          {/* Column 2 */}
          <motion.div style={{ y: y2 }} className="flex flex-col gap-8 md:gap-12 mt-12 md:-mt-32">
            {images.slice(2, 4).map((src, i) => (
              <div key={`col2-${i}`} className="relative aspect-[4/5] w-full overflow-hidden rounded-sm bg-black/5 group">
                <img src={src} alt="Referenz" className="w-full h-full object-cover transition-transform duration-[2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110 opacity-80 grayscale group-hover:grayscale-0 group-hover:opacity-100" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#e6e4d9]/80 via-transparent to-transparent opacity-80" />
              </div>
            ))}
          </motion.div>

          {/* Column 3 */}
          <motion.div style={{ y: y3 }} className="flex flex-col gap-8 md:gap-12 hidden md:flex mt-32">
            {images.slice(4, 6).map((src, i) => (
              <div key={`col3-${i}`} className="relative aspect-[3/4] w-full overflow-hidden rounded-sm bg-black/5 group">
                <img src={src} alt="Referenz" className="w-full h-full object-cover transition-transform duration-[2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110 opacity-80 grayscale group-hover:grayscale-0 group-hover:opacity-100" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#e6e4d9]/80 via-transparent to-transparent opacity-80" />
              </div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
