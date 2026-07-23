import React, { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { BackgroundVideo } from "./BackgroundVideo";
import { BlurIn } from "./BlurIn";
import { SplitText } from "./SplitText";
import { motion, useScroll, useTransform } from "motion/react";

export function Hero() {
  const containerRef = useRef(null);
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
        initial={{ clipPath: "inset(15% 10% 15% 10% round 32px)", filter: "grayscale(100%)", scale: 1.05 }}
        animate={{ clipPath: "inset(0% 0% 0% 0% round 0px)", filter: "grayscale(40%)", scale: 1 }}
        transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        style={{ y: videoY, opacity }}
        className="absolute inset-0 z-0 mix-blend-luminosity"
      >
        <BackgroundVideo className="w-full h-full object-cover origin-center" />
      </motion.div>

      {/* Fade Gradients */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0c0b0a] via-[#0c0b0a]/60 to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0c0b0a]/80 to-transparent z-10 pointer-events-none w-1/2" />
      
      {/* Content Container */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-6 lg:px-12 flex flex-col justify-end h-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-12 border-b border-white/10 pb-12">
          
          <div className="flex flex-col gap-6 max-w-3xl">
            <BlurIn duration={1.2} delay={0.6}>
              <span className="text-[#e6e4d9] text-xs font-medium tracking-[0.3em] uppercase">
                Premium Objektservice
              </span>
            </BlurIn>
            
            <h1 className="text-[12vw] sm:text-6xl md:text-[7rem] lg:text-[8rem] font-medium leading-[0.9] text-white tracking-tighter">
              <span className="block overflow-y-clip overflow-x-visible pb-2 pr-8">
                <SplitText text="Makellose" delay={0.8} />
              </span>
              <span className="block font-serif italic text-[#e6e4d9] pr-8 overflow-y-clip overflow-x-visible pb-4">
                <SplitText text="Sauberkeit." delay={1.0} />
              </span>
            </h1>
          </div>

          <BlurIn duration={1.2} delay={1.2} className="flex flex-col gap-8 md:min-w-[300px]">
             <p className="text-white/50 text-lg md:text-xl font-light leading-relaxed tracking-wide">
               Wir vereinen höchste Präzision mit verlässlichem Service. Diskret und kompromisslos.
             </p>
             <a 
               href="#kontakt"
               className="group relative inline-flex items-center justify-between gap-6 rounded-full bg-[#e6e4d9] text-[#0c0b0a] pl-8 pr-2 py-2 text-sm font-medium tracking-[0.1em] uppercase transition-all duration-500 hover:bg-white w-fit overflow-hidden hover:scale-[1.02]"
             >
               <span className="relative z-10">Angebot anfragen</span>
               <div className="w-12 h-12 rounded-full bg-[#0c0b0a]/10 flex items-center justify-center relative z-10 group-hover:bg-[#0c0b0a] transition-colors duration-500">
                 <ArrowRight className="w-4 h-4 text-[#0c0b0a] group-hover:text-white group-hover:translate-x-1 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]" />
               </div>
               <div className="absolute inset-0 bg-white scale-x-0 origin-left transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100" />
             </a>
          </BlurIn>
        </div>

        {/* Bottom Bar Info */}
        <BlurIn duration={1.2} delay={1.4}>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center pt-8 gap-4 text-white/40 text-[10px] tracking-[0.2em] uppercase font-medium">
            <p>Düsseldorf & Umgebung</p>
            <div className="flex flex-wrap items-center gap-4 md:gap-8">
              <span className="hover:text-white transition-colors cursor-default">Unterhaltsreinigung</span>
              <span className="hidden md:inline text-white/20">•</span>
              <span className="hover:text-white transition-colors cursor-default">Glasreinigung</span>
              <span className="hidden md:inline text-white/20">•</span>
              <span className="hover:text-white transition-colors cursor-default">Facility Services</span>
            </div>
          </div>
        </BlurIn>

      </div>
    </section>
  );
}
