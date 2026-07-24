import React, { useEffect, useRef, useState } from "react";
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
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(window.innerWidth < 768 || 'ontouchstart' in window);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // extremely smooth parallax offsets for 3 columns
  const y1 = useTransform(scrollYProgress, [0, 1], ["10%", "-20%"]);
  const y2 = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);
  const y3 = useTransform(scrollYProgress, [0, 1], ["15%", "-15%"]);
  
  // asymmetric mask based on scroll
  const clip1 = useTransform(scrollYProgress, [0.2, 0.8], ["inset(20% 0% 20% 0%)", "inset(0% 0% 0% 0%)"]);
  const clip2 = useTransform(scrollYProgress, [0.3, 0.9], ["inset(10% 10% 30% 10%)", "inset(0% 0% 0% 0%)"]);
  const clip3 = useTransform(scrollYProgress, [0.1, 0.7], ["inset(30% 5% 10% 5%)", "inset(0% 0% 0% 0%)"]);

  return (
    <section ref={containerRef} className="py-24 md:py-48 bg-[#e6e4d9] overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 mb-20 md:mb-32 relative z-10">
        <Reveal>
          <h2 className="text-[11vw] sm:text-6xl md:text-[6rem] lg:text-[8rem] font-medium text-[#0c0b0a] leading-[0.85] tracking-tighter">
            Einblicke in <br />
            <span className="font-serif italic text-black/40">unsere Arbeit.</span>
          </h2>
        </Reveal>
      </div>
      
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 md:h-[1200px] overflow-hidden">
          
          {/* Column 1 */}
          <motion.div style={isMobile ? {} : { y: y1 }} className="flex flex-col gap-8 md:gap-12">
            {images.slice(0, 2).map((src, i) => (
              <motion.div style={isMobile ? {} : { clipPath: clip1 }} key={`col1-${i}`} className="relative aspect-[3/4] w-full overflow-hidden bg-black/5 group">
                <img src={src} loading="lazy" decoding="async" alt="Referenz" className="w-full h-full object-cover transition-transform duration-[2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 opacity-90 grayscale" />
              </motion.div>
            ))}
          </motion.div>

          {/* Column 2 */}
          <motion.div style={isMobile ? {} : { y: y2 }} className="flex flex-col gap-8 md:gap-12 md:mt-12 md:-mt-32">
            {images.slice(2, 4).map((src, i) => (
              <motion.div style={isMobile ? {} : { clipPath: clip2 }} key={`col2-${i}`} className="relative aspect-[4/5] w-full overflow-hidden bg-black/5 group">
                <img src={src} loading="lazy" decoding="async" alt="Referenz" className="w-full h-full object-cover transition-transform duration-[2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 opacity-90 grayscale" />
              </motion.div>
            ))}
          </motion.div>

          {/* Column 3 */}
          <motion.div style={isMobile ? {} : { y: y3 }} className="flex flex-col gap-8 md:gap-12 hidden md:flex md:mt-32">
            {images.slice(4, 6).map((src, i) => (
              <motion.div style={isMobile ? {} : { clipPath: clip3 }} key={`col3-${i}`} className="relative aspect-[3/4] w-full overflow-hidden bg-black/5 group">
                <img src={src} loading="lazy" decoding="async" alt="Referenz" className="w-full h-full object-cover transition-transform duration-[2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 opacity-90 grayscale" />
              </motion.div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
