import React, { useState } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/src/lib/utils';

export function Header() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
    setScrolled(latest > 50);
  });

  return (
    <motion.header
      variants={{
        visible: { y: 0, opacity: 1 },
        hidden: { y: "-100%", opacity: 0 },
      }}
      initial="visible"
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-700 px-6 lg:px-12",
        scrolled ? "bg-[#0c0b0a]/80 backdrop-blur-2xl border-b border-white/5 py-4" : "bg-transparent py-8"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <a href="#" className="flex items-center hover:opacity-80 transition-opacity">
          <img src="https://s1.directupload.eu/images/260723/2ht2wtwp.webp" alt="Glanzlicht Logo" className="h-14 md:h-16 w-auto object-contain" />
        </a>
        
        <div className="hidden md:flex items-center gap-10 text-[11px] font-medium tracking-[0.25em] uppercase text-white/50">
          <a href="#leistungen" className="hover:text-white transition-colors duration-300">Leistungen</a>
          <a href="#ansatz" className="hover:text-white transition-colors duration-300">Ansatz</a>
          <a href="#referenzen" className="hover:text-white transition-colors duration-300">Referenzen</a>
        </div>

        <a 
          href="#kontakt"
          className="group inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] hover:bg-white px-6 py-3 text-[11px] font-medium tracking-[0.2em] uppercase text-white hover:text-black transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-105"
        >
          Kontakt
          <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform duration-300" />
        </a>
      </div>
    </motion.header>
  );
}
