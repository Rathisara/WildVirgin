import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Flame, TreePine, Filter } from 'lucide-react';

const cardsData = [
  {
    title: "100% PURE",
    icon: ShieldCheck,
    details: ["No additives", "No sugar mixing"],
    description: "Never diluted, never blended. We preserve the exact nectar profile of wild forest flowers.",
    color: "border-gold/30 hover:border-gold/80",
    accentColor: "#c58b2c",
  },
  {
    title: "RAW",
    icon: Flame,
    details: ["No heating", "No pasteurization"],
    description: "Harvested cold and left unheated to protect active enzymes, native pollens, and medicinal benefits.",
    color: "border-leaf/30 hover:border-leaf/85",
    accentColor: "#3e6b3b",
  },
  {
    title: "NATURAL",
    icon: TreePine,
    details: ["Direct from forests"],
    description: "Collected from deep forest biomes in the Western Ghats, far from chemical pollution and pesticides.",
    color: "border-bamboo/30 hover:border-bamboo/85",
    accentColor: "#5e8c31",
  },
  {
    title: "UNPROCESSED",
    icon: Filter,
    details: ["Bottled as harvested"],
    description: "Passed only through a coarse physical mesh filter to remove hive debris. Everything else remains.",
    color: "border-fire/30 hover:border-fire/85",
    accentColor: "#d47a22",
  }
];

export default function AuthenticityCards() {
  return (
    <section className="py-24 px-6 md:px-12 bg-charcoal/95 relative overflow-hidden select-none">
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-forest/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 space-y-16">
        
        {/* Section Heading */}
        <div className="text-center space-y-4">
          <span className="text-xs font-serif-cinzel text-gold tracking-widest uppercase">
            Pillars of Purity
          </span>
          <h2 className="text-4xl md:text-5xl font-serif-cinzel font-bold text-beige">
            Honest to the Hive
          </h2>
          <p className="text-sm font-serif-lora text-beige/60 max-w-xl mx-auto italic">
            "We do not make honey. We only safeguard what the forest has created."
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {cardsData.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.8, delay: idx * 0.15 }}
                className={`group relative bg-charcoal border ${card.color} p-8 rounded-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] flex flex-col justify-between min-h-[320px]`}
              >
                {/* Corner highlight lines */}
                <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-gold/40 group-hover:border-gold opacity-50 group-hover:opacity-100 transition-colors" />
                <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-gold/40 group-hover:border-gold opacity-50 group-hover:opacity-100 transition-colors" />
                <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-gold/40 group-hover:border-gold opacity-50 group-hover:opacity-100 transition-colors" />
                <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-gold/40 group-hover:border-gold opacity-50 group-hover:opacity-100 transition-colors" />

                <div className="space-y-6">
                  {/* Top line with Icon */}
                  <div className="flex justify-between items-center">
                    <h3 className="text-xl font-bold font-serif-cinzel text-beige group-hover:text-gold transition-colors">
                      {card.title}
                    </h3>
                    <div className="text-gold opacity-60 group-hover:opacity-100 transition-opacity duration-300">
                      <Icon className="w-6 h-6" />
                    </div>
                  </div>

                  {/* Badges list */}
                  <div className="flex flex-wrap gap-2">
                    {card.details.map((badge, bIdx) => (
                      <span 
                        key={bIdx}
                        className="px-2.5 py-0.5 border border-gold/15 bg-gold/5 rounded-full text-[10px] font-serif-cinzel tracking-wider text-gold"
                      >
                        {badge}
                      </span>
                    ))}
                  </div>

                  {/* Description */}
                  <p className="text-xs md:text-sm font-serif-lora text-beige/70 leading-relaxed text-left">
                    {card.description}
                  </p>
                </div>

                {/* Bottom line marker */}
                <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-gold/30 to-transparent mt-6 group-hover:via-gold/70 transition-all duration-500" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
