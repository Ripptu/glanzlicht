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
    <section id="referenzen" className="bg-[#f4f2eb] py-24 md:py-48 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-24 lg:gap-32 relative">
          {testimonials.map((item, idx) => (
            <Reveal key={idx} delay={idx * 0.2} className="flex flex-col group pt-12 md:pt-0">
              <div className="text-[120px] font-serif italic text-black/10 leading-[0.5] mb-8 group-hover:text-black/20 transition-colors duration-500">"</div>
              <p className="text-2xl md:text-3xl lg:text-4xl font-serif italic text-[#0c0b0a]/90 leading-tight mb-12 max-w-[30ch]">
                {item.quote}
              </p>
              <div className="flex flex-col gap-2 mt-auto">
                <span className="text-[#0c0b0a] font-medium tracking-wide uppercase text-sm">{item.author}</span>
                <span className="text-[#0c0b0a]/50 text-xs font-medium tracking-[0.2em] uppercase">{item.role}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
