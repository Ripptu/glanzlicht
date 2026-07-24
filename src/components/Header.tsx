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
        hidden: { y: "-150%", opacity: 0 },
      }}
      initial="visible"
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "fixed z-50 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]",
        scrolled 
          ? "top-6 left-1/2 -translate-x-1/2 w-[90%] md:w-auto md:max-w-fit bg-[#0c0b0a]/90 backdrop-blur-xl border border-white/10 rounded-full py-3 px-6 md:px-10" 
          : "top-0 left-0 w-full bg-transparent py-8 px-6 lg:px-12"
      )}
    >
      <div className={cn("mx-auto flex items-center justify-between", scrolled ? "gap-12" : "max-w-7xl")}>
        <a href="#" className="flex items-center hover:opacity-80 transition-opacity shrink-0">
          <img src="https://s1.directupload.eu/images/260723/2ht2wtwp.webp" alt="Glanzlicht Logo" className={cn("w-auto object-contain transition-all duration-700", scrolled ? "h-6 md:h-8" : "h-16 md:h-20")} />
        </a>
        
        <div className={cn("hidden md:flex items-center font-medium tracking-[0.25em] uppercase text-white/50", scrolled ? "gap-6 text-[10px]" : "gap-10 text-[11px]")}>
          <a href="#leistungen" className="hover:text-white transition-colors duration-300">Leistungen</a>
          <a href="#ansatz" className="hover:text-white transition-colors duration-300">Ansatz</a>
          <a href="#referenzen" className="hover:text-white transition-colors duration-300">Referenzen</a>
        </div>

        <a 
          href="#kontakt"
          className={cn(
            "group relative inline-flex font-medium tracking-[0.2em] uppercase text-white overflow-hidden shrink-0",
            scrolled ? "text-[10px]" : "text-[11px]"
          )}
        >
          <span className="relative z-10 pb-1">Kontakt</span>
          <span className="absolute bottom-0 left-0 w-full h-[1px] bg-white origin-left scale-x-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100" />
        </a>
      </div>
    </motion.header>
  );
}
