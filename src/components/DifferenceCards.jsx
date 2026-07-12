import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const diffs = [
  {
    title: "Harvested from Pristine Forests",
    description: "Sourced strictly from the deep core biomes of the Western Ghats, far removed from agricultural pollutants and human settlements."
  },
  {
    title: "Tribal Sourced",
    description: "Handcrafted exclusively by the indigenous Kaani tribes, relying on centuries of inherited forest wisdom."
  },
  {
    title: "Ethical Collection Practices",
    description: "Gathered sustainably using smudging smoke instead of fire, keeping hives functional and bee populations healthy."
  },
  {
    title: "Rich Medicinal Properties",
    description: "Since bees feed on over a thousand species of therapeutic herbs, the honey is naturally rich in healing properties."
  },
  {
    title: "No Artificial Processing",
    description: "Never micro-filtered, heated, pasteurized, or blended with sugars. Bottled in its true, raw state."
  },
  {
    title: "Limited Seasonal Harvest",
    description: "Harvested in small batches depending on natural flowering cycles, honoring forest rhythms."
  }
];

export default function DifferenceCards() {
  return (
    <section className="py-24 px-6 md:px-12 bg-charcoal/95 relative overflow-hidden select-none">
      <div className="max-w-7xl mx-auto relative z-10 space-y-16">
        
        {/* Section Heading */}
        <div className="text-center space-y-4 max-w-xl mx-auto">
          <span className="text-xs font-serif-cinzel text-gold tracking-widest uppercase">
            The Difference
          </span>
          <h2 className="text-4xl md:text-5xl font-serif-cinzel font-bold text-beige">
            Why Our Honey is Different
          </h2>
          <p className="text-sm font-serif-lora text-beige/60 italic">
            "An uncompromising path from forest canopy to your home."
          </p>
        </div>

        {/* Grid List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {diffs.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="bg-charcoal border border-gold/10 hover:border-gold/30 p-8 rounded-sm flex items-start space-x-4 transition-all duration-300 hover:shadow-xl group text-left"
            >
              {/* Check Circle Badge */}
              <div className="p-1 bg-[#1F4D2B]/20 text-[#8ec89a] border border-[#3E6B3B]/40 rounded-full flex-shrink-0 mt-1 group-hover:bg-[#1F4D2B] group-hover:text-charcoal transition-all duration-300">
                <Check className="w-4 h-4" />
              </div>

              {/* Title & Desc */}
              <div className="space-y-2">
                <h3 className="text-lg font-serif-cinzel font-bold text-beige group-hover:text-gold transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs md:text-sm font-serif-lora text-beige/70 leading-relaxed font-light">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
