import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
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
  return (
    <section id="ansatz" className="bg-[#e6e4d9] py-24 md:py-48 relative border-t border-black/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="flex flex-col md:flex-row gap-12 md:gap-16 justify-between items-start mb-24 md:mb-32">
          <Reveal className="max-w-2xl">
            <span className="text-[#0c0b0a]/60 text-xs font-medium tracking-[0.2em] uppercase mb-6 block">
              Unser Ansatz
            </span>
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-medium text-[#0c0b0a] leading-[1.05] mb-8 tracking-tight">
              Systematische <br />
              <span className="font-serif italic text-black/60">Exzellenz.</span>
            </h2>
            <p className="text-[#0c0b0a]/70 text-lg md:text-xl font-light leading-relaxed max-w-xl">
              Zufall hat in der professionellen Gebäudereinigung keinen Platz. Wir setzen auf strukturierte Prozesse, transparente Kommunikation und unnachgiebige Qualitätskontrolle.
            </p>
          </Reveal>
          
          <Reveal delay={0.2} className="shrink-0 pt-8">
             <a 
               href="#kontakt"
               className="group inline-flex items-center gap-4 rounded-full border border-[#0c0b0a]/10 bg-transparent hover:bg-[#0c0b0a] px-8 py-4 text-xs font-medium tracking-[0.1em] uppercase text-[#0c0b0a] hover:text-white transition-all duration-500 hover:scale-[1.02]"
             >
               Gespräch vereinbaren
               <div className="w-8 h-8 rounded-full bg-[#0c0b0a]/5 group-hover:bg-white/20 flex items-center justify-center transition-colors duration-500">
                 <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]" />
               </div>
             </a>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 relative">
          {/* Connecting line for desktop */}
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="hidden md:block absolute top-12 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#0c0b0a]/10 to-transparent origin-left" 
          />

          {steps.map((step, idx) => (
            <Reveal key={idx} delay={0.2 + idx * 0.15} className="relative pt-8 md:pt-0 group">
              <div className="w-24 h-24 rounded-full bg-transparent border border-[#0c0b0a]/10 flex items-center justify-center mb-10 relative z-10 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:border-[#0c0b0a]/30 group-hover:bg-[#0c0b0a] group-hover:scale-110">
                <span className="text-3xl font-serif italic text-[#0c0b0a]/40 transition-colors duration-700 group-hover:text-white">{step.number}</span>
              </div>
              <h3 className="text-2xl font-medium text-[#0c0b0a] mb-6 tracking-wide transition-colors duration-500">{step.title}</h3>
              <p className="text-[#0c0b0a]/70 font-light leading-relaxed md:text-lg">{step.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
