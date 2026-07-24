import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Reveal } from "./Reveal";

const services = [
  {
    title: "Unterhaltsreinigung",
    description: "Kontinuierliche und diskrete Pflege Ihrer Geschäftsräume. Wir sorgen für ein stets repräsentatives Arbeitsumfeld, das Vertrauen schafft.",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200&auto=format&fit=crop"
  },
  {
    title: "Glas- & Fassaden",
    description: "Streifenfreie Klarheit für Ihre Architektur. Wir reinigen Fenster, Glasfronten und Fassaden schonend und werterhaltend.",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop"
  },
  {
    title: "Objektservice",
    description: "Umfassendes Facility Management aus einer Hand. Hausmeisterdienste, Grünanlagenpflege und technischer Support für Ihre Immobilie.",
    image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?q=80&w=1200&auto=format&fit=crop"
  },
  {
    title: "Bauendreinigung",
    description: "Präzise Beseitigung von Handwerkerschmutz. Wir bereiten Ihr Objekt termingerecht für die schlüsselfertige Übergabe vor.",
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1200&auto=format&fit=crop"
  }
];

export function Services() {
  const containerRef = useRef(null);

  return (
    <section id="leistungen" className="bg-[#0c0b0a] py-24 md:py-48 relative" ref={containerRef}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        <div className="flex flex-col justify-between mb-32 md:mb-64">
          <Reveal className="max-w-3xl">
            <h2 className="text-[11vw] sm:text-6xl md:text-7xl lg:text-8xl font-medium text-white leading-[0.85] tracking-tighter">
              Gepflegte Räume.<br />
              <span className="font-serif italic text-[#e6e4d9] block mt-4">Spürbare Klasse.</span>
            </h2>
          </Reveal>
        </div>

        <div className="flex flex-col gap-32 md:gap-48 relative">
          {services.map((service, idx) => {
            return (
              <div key={idx} className="flex flex-col md:flex-row items-start gap-12 lg:gap-24 relative group">
                
                {/* Marginalia Number */}
                <div className="absolute -top-12 md:top-0 -left-6 md:-left-24 lg:-left-32 text-white/20 font-serif italic text-2xl select-none group-hover:text-white transition-colors duration-500">
                  0{idx + 1}
                </div>

                <div className="w-full md:w-1/2 overflow-hidden bg-black/20">
                  <img 
                    src={service.image} 
                    alt={service.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full aspect-[4/3] object-cover grayscale opacity-90 transition-transform duration-[2s] group-hover:scale-105 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  />
                </div>

                <div className="flex flex-col w-full md:w-1/2 pt-8">
                  <h3 className="text-4xl md:text-5xl lg:text-6xl font-serif italic text-white mb-8 tracking-tight group-hover:text-[#e6e4d9] transition-colors duration-500">
                    {service.title}
                  </h3>
                  <p className="text-white/50 font-light text-lg md:text-xl leading-relaxed max-w-[45ch]">
                    {service.description}
                  </p>
                  
                  <a 
                    href="#kontakt"
                    className="group/btn relative inline-flex font-medium text-sm tracking-[0.2em] uppercase text-[#e6e4d9] overflow-hidden mt-12 w-fit"
                  >
                    <span className="relative z-10 pb-1">Mehr erfahren</span>
                    <span className="absolute bottom-0 left-0 w-full h-[1px] bg-[#e6e4d9] origin-left scale-x-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/btn:scale-x-100" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
