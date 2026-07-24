import React from 'react';
import { Reveal } from './Reveal';

export function CTASection() {
  return (
    <section className="bg-[#e6e4d9] py-24 md:py-48 relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-6 lg:px-12 relative z-10 text-center flex flex-col items-center">
        <Reveal blur="12px">
          <h2 className="text-[14vw] sm:text-[10vw] md:text-8xl lg:text-9xl font-medium text-[#0c0b0a] leading-[0.85] tracking-tighter mb-8">
            Zeit für <span className="font-serif italic text-black/40">wahre</span> <br />
            Reinheit.
          </h2>
        </Reveal>
        
        <Reveal delay={0.2}>
          <p className="text-[#0c0b0a]/70 text-lg md:text-2xl font-light mb-16 max-w-[45ch] leading-relaxed mx-auto">
            Überlassen Sie die Pflege Ihrer Immobilie echten Profis. Wir sorgen für repräsentative Räume, die einen bleibenden Eindruck hinterlassen.
          </p>
        </Reveal>
        
        <Reveal delay={0.4}>
          <a 
            href="#kontakt"
            className="group relative inline-flex font-medium text-sm tracking-[0.2em] uppercase text-[#0c0b0a] overflow-hidden"
          >
            <span className="relative z-10 pb-1">Kostenlose Beratung</span>
            <span className="absolute bottom-0 left-0 w-full h-[1px] bg-[#0c0b0a] origin-left scale-x-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
