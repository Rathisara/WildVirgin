import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: "Dr. S. Arunachalam",
    role: "Siddha Medicine Practitioner, Tenkasi",
    text: "செறுதேன் (Stingless bee honey) from the Kaani tribes is of exceptional therapeutic grade. I prescribe it for childhood immunity, eye treatments, and respiratory recovery. The purity is unmatched compared to commercial alternatives.",
    rating: 5
  },
  {
    name: "Elena Rostova",
    role: "Forest Biologist & Naturalist",
    text: "Each variety has a distinct sensory signature. The cliff honey (Apis dorsata) carries a robust, slightly smoky oak flavor, while the dwarf honey is lighter and highly floral. Truly a raw documentary in a bottle.",
    rating: 5
  },
  {
    name: "Venkatesh Prasad",
    role: "Conscious Consumer, Chennai",
    text: "Knowing that the harvesting is ethical and that my purchase supports the Kaani children is satisfying. The honey crystalizes naturally, proving it is 100% raw and unaltered. Highly recommended!",
    rating: 5
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 px-6 md:px-12 bg-charcoal relative overflow-hidden select-none">
      {/* Background ambient light */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 space-y-16">
        
        {/* Section Heading */}
        <div className="text-center space-y-4 max-w-xl mx-auto">
          <span className="text-xs font-serif-cinzel text-gold tracking-widest uppercase">
            Words of Reverence
          </span>
          <h2 className="text-4xl md:text-5xl font-serif-cinzel font-bold text-beige">
            Voices of Purity
          </h2>
          <p className="text-sm font-serif-lora text-beige/60 italic">
            "What healers, naturalists, and gatherers say about our honey."
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: idx * 0.15 }}
              className="relative bg-gradient-to-b from-[#4A2C16]/40 to-[#6B4B2A]/20 border border-gold/25 p-8 rounded-sm shadow-2xl flex flex-col justify-between space-y-6 group hover:border-gold/50 transition-colors duration-300 text-left"
            >
              {/* Dot grid overlay */}
              <div 
                className="absolute inset-0 opacity-10 pointer-events-none" 
                style={{
                  backgroundImage: "radial-gradient(circle, #fff 10%, transparent 11%)",
                  backgroundSize: "8px 8px"
                }}
              />

              {/* Stars */}
              <div className="flex space-x-1 text-gold">
                {Array.from({ length: item.rating }).map((_, sIdx) => (
                  <Star key={sIdx} size={14} fill="currentColor" stroke="none" />
                ))}
              </div>

              {/* Review Text */}
              <p className="text-sm font-serif-lora italic text-beige/95 leading-relaxed relative z-10">
                "{item.text}"
              </p>

              {/* Reviewer Details */}
              <div className="pt-4 border-t border-gold/10 space-y-1">
                <h4 className="font-serif-cinzel font-bold text-beige text-sm group-hover:text-gold transition-colors">
                  {item.name}
                </h4>
                <p className="text-[10px] font-serif-lora text-beige/50">
                  {item.role}
                </p>
              </div>

              {/* Corner brackets */}
              <div className="absolute top-2 left-2 w-3.5 h-3.5 border-t border-l border-gold/45" />
              <div className="absolute bottom-2 right-2 w-3.5 h-3.5 border-b border-r border-gold/45" />

            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
