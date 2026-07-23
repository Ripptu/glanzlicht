import React, { useRef } from "react";
import { Sparkles, Droplets, Building2, HardHat, ArrowRight } from "lucide-react";
import { cn } from "@/src/lib/utils";
import { motion, useScroll, useTransform } from "motion/react";
import { Reveal } from "./Reveal";

const services = [
  {
    icon: <Sparkles className="w-5 h-5 text-[#14110d]" strokeWidth={1.5} />,
    title: "Unterhaltsreinigung",
    description: "Kontinuierliche und diskrete Pflege Ihrer Geschäftsräume. Wir sorgen für ein stets repräsentatives Arbeitsumfeld, das Vertrauen schafft.",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200&auto=format&fit=crop"
  },
  {
    icon: <Droplets className="w-5 h-5 text-[#14110d]" strokeWidth={1.5} />,
    title: "Glas- & Fassaden",
    description: "Streifenfreie Klarheit für Ihre Architektur. Wir reinigen Fenster, Glasfronten und Fassaden schonend und werterhaltend.",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop"
  },
  {
    icon: <Building2 className="w-5 h-5 text-[#14110d]" strokeWidth={1.5} />,
    title: "Objektservice",
    description: "Umfassendes Facility Management aus einer Hand. Hausmeisterdienste, Grünanlagenpflege und technischer Support für Ihre Immobilie.",
    image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?q=80&w=1200&auto=format&fit=crop"
  },
  {
    icon: <HardHat className="w-5 h-5 text-[#14110d]" strokeWidth={1.5} />,
    title: "Bauendreinigung",
    description: "Präzise Beseitigung von Handwerkerschmutz. Wir bereiten Ihr Objekt termingerecht für die schlüsselfertige Übergabe vor.",
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1200&auto=format&fit=crop"
  }
];

export function Services() {
  const containerRef = useRef(null);

  return (
    <section id="leistungen" className="bg-[#0c0b0a] py-24 md:py-48 relative border-t border-white/5" ref={containerRef}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 md:mb-40 gap-12 md:gap-16">
          <Reveal className="max-w-3xl">
            <h2 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-medium text-white leading-[0.95] tracking-tight">
              Gepflegte Räume.<br />
              <span className="font-serif italic text-[#e6e4d9] block mt-4">Spürbare Klasse.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.2} className="w-full md:w-auto">
            <p className="text-white/50 font-light max-w-sm text-lg md:text-xl leading-relaxed pb-2">
              Maßgeschneiderte Reinigungskonzepte für Immobilien mit Anspruch. Wir verbinden traditionelles Handwerk mit modernster Technik.
            </p>
          </Reveal>
        </div>

        <div className="flex flex-col relative pb-32">
          {services.map((service, idx) => {
            return (
              <div 
                key={idx}
                className="sticky top-[15vh] w-full"
                style={{
                  top: `calc(15vh + ${idx * 40}px)`,
                  zIndex: idx,
                  marginBottom: idx !== services.length - 1 ? '40vh' : '0'
                }}
              >
                <div className="relative overflow-hidden bg-[#161514] rounded-t-[2rem] border border-white/10 shadow-[0_-20px_40px_rgba(0,0,0,0.5)] h-[65vh] md:h-[70vh] flex flex-col justify-between p-6 sm:p-8 md:p-16 group transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.01] origin-bottom">
                  
                  {/* Background Image */}
                  <div className="absolute inset-0 z-0 overflow-hidden">
                    <img 
                      src={service.image} 
                      alt={service.title}
                      className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110 opacity-20 grayscale group-hover:opacity-50 group-hover:grayscale-[50%] ease-[cubic-bezier(0.16,1,0.3,1)]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0c0b0a] via-[#0c0b0a]/80 to-[#0c0b0a]/40" />
                  </div>

                  {/* Top Header */}
                  <div className="relative z-10 flex justify-between items-start">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-white/40 font-medium group-hover:text-white/80 transition-colors duration-500">
                      0{idx + 1} // Service
                    </span>
                    <div className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center backdrop-blur-md bg-white/5 transition-all duration-500 group-hover:border-[#e6e4d9]/50 group-hover:bg-[#e6e4d9]/10 group-hover:scale-110">
                       {React.cloneElement(service.icon, { className: "w-6 h-6 text-[#e6e4d9]" })}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-8">
                    <div className="flex flex-col max-w-2xl">
                      <h3 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-serif italic text-white mb-4 md:mb-6 group-hover:text-[#e6e4d9] transition-colors duration-500 tracking-tight">
                        {service.title}
                      </h3>
                      <p className="text-white/60 font-light text-base md:text-xl leading-relaxed group-hover:text-white/90 transition-colors duration-500">
                        {service.description}
                      </p>
                    </div>
                    
                    <div className="w-16 h-16 rounded-full border border-[#e6e4d9]/20 flex items-center justify-center group-hover:bg-[#e6e4d9] group-hover:text-[#0c0b0a] transition-all duration-500 overflow-hidden group-hover:border-transparent shrink-0 group-hover:scale-110 cursor-pointer">
                      <ArrowRight className="w-6 h-6 opacity-0 -translate-x-6 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]" />
                    </div>
                  </div>
                  
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
