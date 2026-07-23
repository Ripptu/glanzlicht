import React from "react";
import { Mail, Phone, MapPin, ArrowRight } from "lucide-react";
import { Reveal } from "./Reveal";

export function ContactAndFooter() {
  return (
    <footer id="kontakt" className="bg-[#0c0b0a] pt-24 md:pt-40 pb-12 border-t border-white/5 relative overflow-hidden">
      
      {/* Background glow */}
      <div className="absolute top-0 right-0 w-[80vw] h-[80vw] bg-[#e6e4d9]/5 rounded-full blur-[150px] -translate-y-1/2 translate-x-1/3 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        
        {/* Contact CTA Section */}
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-20 justify-between items-start mb-24 md:mb-40">
          <Reveal className="max-w-3xl">
            <span className="text-[#e6e4d9] text-xs font-medium tracking-[0.2em] uppercase block mb-8">
              Lassen Sie uns sprechen
            </span>
            <h2 className="text-[12vw] sm:text-6xl md:text-[5.5rem] font-medium text-white leading-[0.95] tracking-tight mb-12">
              Bereit für<br />
              <span className="font-serif italic text-[#e6e4d9] block mt-4">kompromisslose <br className="hidden md:block" />Qualität?</span>
            </h2>
            
            <a 
              href="mailto:anfrage@glanzlicht-service.de"
              className="group inline-flex items-center gap-4 rounded-full bg-[#e6e4d9] text-[#0c0b0a] px-10 py-5 text-sm font-medium tracking-[0.1em] uppercase transition-all duration-500 hover:bg-white hover:scale-[1.02]"
            >
              Angebot anfragen
              <div className="w-8 h-8 rounded-full bg-[#0c0b0a]/10 flex items-center justify-center group-hover:bg-[#0c0b0a] group-hover:text-white transition-all duration-500">
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]" />
              </div>
            </a>
          </Reveal>

          <div className="grid grid-cols-1 gap-16 pt-8 w-full lg:w-auto min-w-[300px]">
            <Reveal delay={0.2} className="flex flex-col gap-6 group">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center bg-[#161514] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:border-[#e6e4d9]/40 group-hover:scale-110">
                  <MapPin className="w-5 h-5 text-[#e6e4d9]" strokeWidth={1.5} />
                </div>
                <h4 className="text-white text-xl font-serif italic tracking-wide group-hover:text-[#e6e4d9] transition-colors duration-500">Standort</h4>
              </div>
              <p className="text-white/50 font-light text-base leading-loose pl-[88px]">
                Glanzlicht Objektservice GmbH<br />
                Königsallee 42<br />
                40212 Düsseldorf
              </p>
            </Reveal>
            
            <Reveal delay={0.3} className="flex flex-col gap-6 group">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center bg-[#161514] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:border-[#e6e4d9]/40 group-hover:scale-110">
                  <Phone className="w-5 h-5 text-[#e6e4d9]" strokeWidth={1.5} />
                </div>
                <h4 className="text-white text-xl font-serif italic tracking-wide group-hover:text-[#e6e4d9] transition-colors duration-500">Kontakt</h4>
              </div>
              <p className="text-white/50 font-light text-base leading-loose pl-[88px]">
                +49 (0) 211 555 0123<br />
                <a href="mailto:anfrage@glanzlicht-service.de" className="hover:text-white transition-colors duration-300">
                  anfrage@glanzlicht-service.de
                </a>
              </p>
            </Reveal>
          </div>
        </div>

      </div>
      
      {/* Massive Footer Typography */}
      <Reveal blur="20px" delay={0.4} className="w-full flex justify-center items-end px-4 overflow-hidden mb-12">
        <h2 className="text-[18vw] font-serif italic text-white/5 leading-[0.75] tracking-tighter select-none w-full text-center hover:text-white/10 transition-colors duration-[2s]">
          GLANZLICHT
        </h2>
      </Reveal>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        {/* Footer Bottom */}
        <Reveal delay={0.6}>
          <div className="border-t border-white/10 pt-10 flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center">
              <img src="https://s1.directupload.eu/images/260723/2ht2wtwp.webp" alt="Glanzlicht Logo" className="h-8 w-auto object-contain opacity-50 hover:opacity-100 transition-opacity duration-300" />
            </div>

            <div className="flex gap-8 text-xs tracking-[0.2em] uppercase text-white/40">
              <a href="#" className="hover:text-[#e6e4d9] transition-colors">Impressum</a>
              <a href="#" className="hover:text-[#e6e4d9] transition-colors">Datenschutz</a>
              <a href="#" className="hover:text-[#e6e4d9] transition-colors">AGB</a>
            </div>

            <p className="text-xs text-white/40 font-light tracking-wide">
              © {new Date().getFullYear()} Glanzlicht GmbH.
            </p>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
