import React, { useState } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'motion/react';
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
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "fixed top-0 left-0 w-full z-50 transition-colors duration-500",
        scrolled 
          ? "bg-[#0c0b0a]/80 backdrop-blur-xl border-b border-white/5 py-4 px-6 lg:px-12" 
          : "bg-transparent py-6 md:py-8 px-6 lg:px-12"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <a href="#" className="flex items-center hover:opacity-80 transition-opacity shrink-0">
          <img src="https://s1.directupload.eu/images/260723/2ht2wtwp.webp" alt="Glanzlicht Logo" className="h-10 md:h-12 w-auto object-contain transition-all duration-500" />
        </a>
        
        <div className="hidden md:flex items-center gap-10 font-medium tracking-[0.25em] uppercase text-white/50 text-[11px]">
          <a href="#leistungen" className="hover:text-white transition-colors duration-300">Leistungen</a>
          <a href="#ansatz" className="hover:text-white transition-colors duration-300">Ansatz</a>
          <a href="#referenzen" className="hover:text-white transition-colors duration-300">Referenzen</a>
        </div>

        <a 
          href="#kontakt"
          className="group relative inline-flex font-medium tracking-[0.2em] uppercase text-white overflow-hidden shrink-0 text-[10px] md:text-[11px]"
        >
          <span className="relative z-10 pb-1">Kontakt</span>
          <span className="absolute bottom-0 left-0 w-full h-[1px] bg-white origin-left scale-x-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100" />
        </a>
      </div>
    </motion.header>
  );
}

