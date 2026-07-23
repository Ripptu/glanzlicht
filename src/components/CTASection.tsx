import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Reveal } from './Reveal';

export function CTASection() {
  return (
    <section className="bg-[#e6e4d9] py-24 md:py-48 relative overflow-hidden">
      {/* Background shape */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[1000px] bg-[#d9d7cc] rounded-[100%] blur-[120px] opacity-50 pointer-events-none" />
      
      <div className="max-w-5xl mx-auto px-6 lg:px-12 relative z-10 text-center flex flex-col items-center">
        <Reveal blur="12px">
          <h2 className="text-[14vw] sm:text-[10vw] md:text-8xl lg:text-9xl font-medium text-[#0c0b0a] leading-[0.9] tracking-tighter mb-8">
            Zeit für <span className="font-serif italic text-black/60">wahre</span> <br />
            Reinheit.
          </h2>
        </Reveal>
        
        <Reveal delay={0.2}>
          <p className="text-[#0c0b0a]/70 text-lg md:text-2xl font-light mb-16 max-w-2xl leading-relaxed tracking-wide">
            Überlassen Sie die Pflege Ihrer Immobilie echten Profis. Wir sorgen für repräsentative Räume, die einen bleibenden Eindruck hinterlassen.
          </p>
        </Reveal>
        
        <Reveal delay={0.4}>
          <a 
            href="#kontakt"
            className="group relative inline-flex items-center gap-6 rounded-full bg-[#0c0b0a] text-white pl-10 pr-3 py-3 text-sm font-medium tracking-[0.1em] uppercase transition-all duration-500 hover:scale-[1.02]"
          >
            <span className="relative z-10">Kostenlose Beratung</span>
            <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center relative z-10 group-hover:bg-white transition-colors duration-500">
              <ArrowRight className="w-4 h-4 text-white group-hover:text-[#0c0b0a] group-hover:translate-x-1 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]" />
            </div>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
