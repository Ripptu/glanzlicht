import React, { useEffect, useRef, useState } from "react";
import { Reveal } from "./Reveal";
import { motion, useScroll, useTransform } from "motion/react";

const principles = [
  "Höchste Diskretion bei allen Abläufen",
  "Ausschließlich geschultes Fachpersonal",
  "Umweltschonende Premium-Reinigungsmittel",
  "Fester Ansprechpartner für Ihr Objekt"
];

export function Philosophy() {
  const containerRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(window.innerWidth < 768 || 'ontouchstart' in window);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const imageY1 = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const imageY2 = useTransform(scrollYProgress, [0, 1], ["10%", "-10%"]);

  return (
    <section ref={containerRef} className="bg-[#f4f2eb] py-24 md:py-48 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        
        {/* Top visual area */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center mb-24 md:mb-40">
          <Reveal className="lg:col-span-5 flex flex-col gap-10 relative z-20">
            <h2 className="text-5xl md:text-7xl lg:text-8xl font-medium text-[#0c0b0a] leading-[0.85] tracking-tighter">
              Perfektion liegt <br/>
              <span className="font-serif italic text-black/40 block mt-4">im Detail.</span>
            </h2>
            <p className="text-[#0c0b0a]/70 text-lg md:text-xl font-light leading-relaxed max-w-[45ch]">
              Für uns ist Reinigung kein Standardprozess, sondern eine Kunst. Wir pflegen Werte, erhalten Ästhetik und schaffen Räume, in denen sich Erfolg entfalten kann.
            </p>
            
            <div className="flex items-center gap-12 pt-8">
              <div className="flex flex-col gap-2">
                <span className="text-5xl lg:text-6xl font-serif italic text-[#0c0b0a]">15+</span>
                <span className="text-[10px] text-[#0c0b0a]/50 uppercase tracking-[0.2em] font-medium">Jahre Expertise</span>
              </div>
              <div className="w-px h-16 bg-[#0c0b0a]/10" />
              <div className="flex flex-col gap-2">
                <span className="text-5xl lg:text-6xl font-serif italic text-[#0c0b0a]">100%</span>
                <span className="text-[10px] text-[#0c0b0a]/50 uppercase tracking-[0.2em] font-medium">Diskretion</span>
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-7 relative h-[600px] md:h-[850px] mt-12 lg:mt-0 w-full group">
            <motion.div style={isMobile ? {} : { y: imageY1 }} className="absolute right-0 top-0 w-[85%] h-[550px] md:h-[750px] overflow-hidden bg-[#e6e4d9]">
              <img 
                src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=2069&auto=format&fit=crop" 
                alt="Clean interior architecture"
                className="w-full h-full object-cover grayscale opacity-90 transition-transform duration-[2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
              />
            </motion.div>
            
            <motion.div style={isMobile ? {} : { y: imageY2 }} className="absolute left-0 bottom-12 w-[60%] md:w-[50%] h-[350px] md:h-[500px] z-20 bg-[#e6e4d9] overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop"
                alt="Detail cleaning"
                className="w-full h-full object-cover grayscale transition-transform duration-[2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
              />
            </motion.div>
          </div>
        </div>

        {/* Principles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 pt-16">
          {principles.map((text, idx) => (
            <Reveal key={idx} delay={idx * 0.1} className="flex flex-col gap-6 group">
              <span className="text-4xl font-serif italic text-[#0c0b0a]/20 group-hover:text-[#0c0b0a]/60 transition-colors duration-500 select-none">
                0{idx + 1}
              </span>
              <span className="text-[#0c0b0a] font-medium leading-relaxed max-w-[20ch] text-lg">{text}</span>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  );
}
