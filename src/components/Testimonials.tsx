import React from 'react';
import { Reveal } from './Reveal';

const testimonials = [
  {
    quote: "Glanzlicht hat unsere Erwartungen übertroffen. Die Detailversessenheit und absolute Diskretion des Teams machen sie zum idealen Partner für unsere Kanzleiräume.",
    author: "Dr. Matthias Weber",
    role: "Managing Partner, Weber & Kollegen"
  },
  {
    quote: "Seit wir mit Glanzlicht zusammenarbeiten, erhalten wir regelmäßig Komplimente von unseren Gästen für die makellose Sauberkeit. Ein Service der Extraklasse.",
    author: "Sophie Lauren",
    role: "Direktion, Boutique Hotel Aurelia"
  }
];

export function Testimonials() {
  return (
    <section id="referenzen" className="bg-[#f4f2eb] py-24 md:py-48 relative border-t border-black/5 overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-white/40 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <Reveal>
          <span className="text-[#0c0b0a]/60 text-xs font-medium tracking-[0.2em] uppercase mb-16 md:mb-24 block text-center">
            Stimmen unserer Kunden
          </span>
        </Reveal>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 relative">
          {/* Vertical divider for desktop */}
          <div className="hidden md:block absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[1px] bg-gradient-to-b from-transparent via-black/10 to-transparent" />

          {testimonials.map((item, idx) => (
            <Reveal key={idx} delay={idx * 0.2} className="flex flex-col items-center text-center px-4 group">
              <div className="text-6xl md:text-7xl font-serif text-black/10 leading-none mb-6 group-hover:text-black/20 transition-colors duration-500">"</div>
              <p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-serif italic text-[#0c0b0a]/90 leading-snug mb-10 max-w-lg">
                {item.quote}
              </p>
              <div className="flex flex-col gap-2 mt-auto">
                <span className="text-[#0c0b0a] font-medium tracking-wide uppercase text-sm">{item.author}</span>
                <span className="text-[#0c0b0a]/50 text-xs font-medium tracking-widest uppercase">{item.role}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
