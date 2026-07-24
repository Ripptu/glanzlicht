import React from "react";
import { Reveal } from "./Reveal";

export function ContactAndFooter() {
  return (
    <footer id="kontakt" className="bg-[#0c0b0a] pt-24 md:pt-40 pb-12 flex flex-col justify-between min-h-screen">
      
      <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full">
        
        {/* Contact CTA Section */}
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-20 justify-between items-start mb-24 md:mb-40">
          <Reveal className="max-w-3xl">
            <h2 className="text-[12vw] sm:text-6xl md:text-[5.5rem] font-medium text-white leading-[0.85] tracking-tighter mb-12">
              Bereit für<br />
              <span className="font-serif italic text-[#e6e4d9] block mt-4">kompromisslose <br className="hidden md:block" />Qualität?</span>
            </h2>
            
            <a 
              href="mailto:anfrage@glanzlicht-service.de"
              className="group relative inline-flex font-medium text-sm tracking-[0.2em] uppercase text-[#e6e4d9] overflow-hidden mt-8"
            >
              <span className="relative z-10 pb-1">Angebot anfragen</span>
              <span className="absolute bottom-0 left-0 w-full h-[1px] bg-[#e6e4d9] origin-left scale-x-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100" />
            </a>
          </Reveal>

          <div className="grid grid-cols-1 gap-16 pt-8 w-full lg:w-auto min-w-[300px]">
            <Reveal delay={0.2} className="flex flex-col gap-6 group">
              <h4 className="text-white text-xl font-serif italic tracking-wide">Standort</h4>
              <p className="text-white/50 font-light text-base leading-relaxed">
                Glanzlicht Objektservice GmbH<br />
                Königsallee 42<br />
                40212 Düsseldorf
              </p>
            </Reveal>
            
            <Reveal delay={0.3} className="flex flex-col gap-6 group">
              <h4 className="text-white text-xl font-serif italic tracking-wide">Kontakt</h4>
              <p className="text-white/50 font-light text-base leading-relaxed">
                +49 (0) 211 555 0123<br />
                <a href="mailto:anfrage@glanzlicht-service.de" className="hover:text-white transition-colors duration-300">
                  anfrage@glanzlicht-service.de
                </a>
              </p>
            </Reveal>
          </div>
        </div>
      </div>
      
      <div className="flex-1" />

      {/* Massive Footer Typography */}
      <Reveal blur="20px" delay={0.4} className="w-full flex justify-center items-end px-4 overflow-hidden mb-12">
        <h2 className="text-[18vw] font-serif italic text-white/5 leading-[0.75] tracking-tighter select-none w-full text-center hover:text-white/10 transition-colors duration-[2s]">
          GLANZLICHT
        </h2>
      </Reveal>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full">
        {/* Footer Bottom */}
        <Reveal delay={0.6}>
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 border-t border-white/10 pt-10">
            <div className="flex items-center">
              <img src="https://s1.directupload.eu/images/260723/2ht2wtwp.webp" alt="Glanzlicht Logo" className="h-8 w-auto object-contain opacity-50 hover:opacity-100 transition-opacity duration-300" />
            </div>

            <div className="flex gap-8 text-[10px] tracking-[0.2em] uppercase text-white/40">
              <a href="#" className="hover:text-[#e6e4d9] transition-colors">Impressum</a>
              <a href="#" className="hover:text-[#e6e4d9] transition-colors">Datenschutz</a>
              <a href="#" className="hover:text-[#e6e4d9] transition-colors">AGB</a>
            </div>

            <p className="text-[10px] text-white/40 font-light tracking-[0.2em] uppercase">
              © {new Date().getFullYear()} Glanzlicht GmbH
            </p>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
