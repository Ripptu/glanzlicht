import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Reveal } from './Reveal';

const steps = [
  {
    number: "01",
    title: "Audit & Konzept",
    description: "Wir analysieren Ihre Räumlichkeiten im Detail und entwickeln ein maßgeschneidertes, effizientes Reinigungskonzept, das sich nahtlos in Ihre Betriebsabläufe integriert."
  },
  {
    number: "02",
    title: "Implementierung",
    description: "Unser geschultes Fachpersonal setzt das Konzept mit höchster Präzision um. Wir verwenden modernste Geräte und umweltschonende Premium-Reinigungsmittel."
  },
  {
    number: "03",
    title: "Qualitätssicherung",
    description: "Durch regelmäßige Kontrollen und einen festen Ansprechpartner garantieren wir eine gleichbleibend makellose Qualität – dauerhaft und zuverlässig."
  }
];

export function Process() {
  const containerRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(window.innerWidth < 768 || 'ontouchstart' in window);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "start 20%"]
  });

  const clipPath = useTransform(scrollYProgress, [0, 1], ["inset(100% 0% 0% 0%)", "inset(0% 0% 0% 0%)"]);

  return (
    <section id="ansatz" ref={containerRef} className="bg-[#e6e4d9] py-24 md:py-48 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="flex flex-col md:flex-row gap-12 md:gap-16 justify-between items-start mb-24 md:mb-32">
          <div className="max-w-2xl">
            <motion.h2 
              style={isMobile ? {} : { clipPath }} 
              className="text-[11vw] sm:text-6xl md:text-7xl lg:text-8xl font-medium text-[#0c0b0a] leading-[0.85] mb-8 tracking-tighter"
            >
              Systematische <br />
              <span className="font-serif italic text-black/40">Exzellenz.</span>
            </motion.h2>
            <Reveal>
              <p className="text-[#0c0b0a]/70 text-lg md:text-xl font-light leading-relaxed max-w-[45ch]">
                Zufall hat in der professionellen Gebäudereinigung keinen Platz. Wir setzen auf strukturierte Prozesse, transparente Kommunikation und unnachgiebige Qualitätskontrolle.
              </p>
            </Reveal>
          </div>
          
          <Reveal delay={0.2} className="shrink-0 pt-8">
             <a 
               href="#kontakt"
               className="group relative inline-flex font-medium text-sm tracking-[0.2em] uppercase text-[#0c0b0a] overflow-hidden"
             >
               <span className="relative z-10 pb-1">Gespräch vereinbaren</span>
               <span className="absolute bottom-0 left-0 w-full h-[1px] bg-[#0c0b0a] origin-left scale-x-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100" />
             </a>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-12 relative">
          {steps.map((step, idx) => (
            <Reveal key={idx} delay={0.2 + idx * 0.15} className="flex flex-col relative pt-8 md:pt-0 group">
              <span className="text-7xl md:text-[7rem] font-serif italic text-[#0c0b0a]/10 leading-none mb-8 group-hover:text-[#0c0b0a]/30 transition-colors duration-700 select-none">{step.number}</span>
              <h3 className="text-2xl md:text-3xl font-medium text-[#0c0b0a] mb-6 tracking-tight">{step.title}</h3>
              <p className="text-[#0c0b0a]/70 font-light leading-relaxed md:text-lg max-w-[45ch]">{step.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
