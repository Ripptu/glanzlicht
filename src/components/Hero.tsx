import React, { useEffect, useRef, useState } from "react";
import { BackgroundVideo } from "./BackgroundVideo";
import { BlurIn } from "./BlurIn";
import { SplitText } from "./SplitText";
import { motion, useScroll, useTransform } from "motion/react";

export function Hero() {
  const containerRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(window.innerWidth < 768 || 'ontouchstart' in window);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const videoY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [0.4, 0]);

  return (
    <section ref={containerRef} className="h-screen w-full relative bg-[#0c0b0a] flex flex-col justify-end overflow-hidden pb-12 pt-24">
      {/* Dynamic Video Mask Reveal with Parallax */}
      <motion.div 
        initial={isMobile ? { filter: "grayscale(40%)", opacity: 0.4 } : { clipPath: "inset(15% 10% 15% 10% round 32px)", filter: "grayscale(100%)", scale: 1.05 }}
        animate={isMobile ? { filter: "grayscale(40%)", opacity: 0.4 } : { clipPath: "inset(0% 0% 0% 0% round 0px)", filter: "grayscale(40%)", scale: 1 }}
        transition={isMobile ? { duration: 0 } : { duration: 1.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        style={isMobile ? {} : { y: videoY, opacity }}
        className="absolute inset-0 z-0 mix-blend-luminosity bg-[#0c0b0a]"
      >
        <BackgroundVideo className="w-full h-full object-cover origin-center opacity-40 md:opacity-100" />
      </motion.div>

      {/* Fade Gradients */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0c0b0a] via-[#0c0b0a]/60 to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0c0b0a]/80 to-transparent z-10 pointer-events-none w-1/2" />
      
      {/* Content Container */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-6 lg:px-12 flex flex-col justify-end h-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-12 pb-12">
          
          <div className="flex flex-col gap-6 max-w-3xl">
            <h1 className="text-[14vw] sm:text-6xl md:text-[7rem] lg:text-[8rem] font-medium leading-[0.85] text-white tracking-tighter">
              <span className="block overflow-y-clip overflow-x-visible pb-2 pr-8">
                <SplitText text="Makellose" delay={0.8} />
              </span>
              <span className="block font-serif italic text-[#e6e4d9] pr-8 overflow-y-clip overflow-x-visible pb-4">
                <SplitText text="Sauberkeit." delay={1.0} />
              </span>
            </h1>
          </div>

          <BlurIn duration={1.2} delay={1.2} className="flex flex-col gap-8 md:min-w-[300px]">
             <p className="text-white/50 text-base md:text-lg font-light leading-relaxed tracking-wide max-w-[45ch]">
               Wir vereinen höchste Präzision mit verlässlichem Service. Diskret und kompromisslos.
             </p>
             <a 
               href="#kontakt"
               className="group relative inline-flex font-medium text-sm tracking-[0.2em] uppercase text-white overflow-hidden w-fit"
             >
               <span className="relative z-10 pb-1">Angebot anfragen</span>
               <span className="absolute bottom-0 left-0 w-full h-[1px] bg-white origin-left scale-x-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100" />
             </a>
          </BlurIn>
        </div>
      </div>
    </section>
  );
}
