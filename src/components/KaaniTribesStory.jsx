import React from 'react';
import { motion } from 'framer-motion';
import { Compass, Eye, Heart, Leaf, ShieldAlert } from 'lucide-react';

const topics = [
  {
    title: "Nomadic Legacy & History",
    description: "The Kaani tribes are descendants of ancient nomadic forest dwellers of the Western Ghats. For millennia, their migration paths, oral histories, and spiritual lineage have remained bound to the peaks of Podhigai.",
    icon: Compass
  },
  {
    title: "Symbiosis with the Canopy",
    description: "They do not look at the forest as a commodity or land to be conquered. To the Kaani, every ancient tree is a relative, and every animal species is a clan sibling. They live as guests in nature's sanctuary.",
    icon: Eye
  },
  {
    title: "Sustainably Sacred Harvests",
    description: "When harvesting honey, Kaani hunters use smoke generated only from local dried leaves to gently scatter the bees, rather than using fire. They take only the seasonal excess, leaving the core comb unharmed.",
    icon: Heart
  },
  {
    title: "Guardians of Biodiversity",
    description: "Acting as barefoot botanists, they map rare medicinal roots and protect critical seed pockets from exploitation. Their presence ensures the ecological preservation of the Western Ghats.",
    icon: Leaf
  }
];

export default function KaaniTribesStory() {
  return (
    <section id="kaani-tribes" className="py-24 px-6 md:px-12 lg:px-24 bg-charcoal relative overflow-hidden select-none">
      
      {/* Background decorations */}
      <div className="absolute inset-0 wood-texture opacity-10 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-forest/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 space-y-16">
        
        {/* Section Heading */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <span className="text-xs font-serif-cinzel text-gold tracking-widest uppercase block">
            Indigenous Custodians
          </span>
          <h2 className="text-4xl md:text-5xl font-serif-cinzel font-bold text-beige">
            The Kaani Tribes
          </h2>
          <div className="h-[1px] w-20 bg-gold/50 mx-auto my-3" />
          <p className="text-sm font-serif-lora text-beige/70 leading-relaxed italic">
            "They belong to the hills. The hills do not belong to them. A sacred pact of preservation."
          </p>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Tribal Creed Box (5 Columns) */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="lg:col-span-5 bg-gradient-to-b from-[#1F4D2B]/10 to-charcoal border border-[#3E6B3B]/30 p-8 md:p-12 rounded-sm space-y-6"
          >
            <span className="text-[10px] font-serif-cinzel text-gold tracking-[0.2em] uppercase block">
              Tribal Creed
            </span>
            <p className="text-xl md:text-2xl font-serif-garamond italic text-beige/90 leading-relaxed font-light text-left">
              "We take from the hive only what the bees give as gift. To take the whole comb is to steel the future of our children."
            </p>
            <div className="h-[1px] w-12 bg-gold/30" />
            <div className="space-y-2 text-xs font-serif-lora text-beige/60 text-left">
              <p>— Passed down by Kaani Tribal Elders</p>
              <p className="italic">Podhigai Hills, Western Ghats Region</p>
            </div>
          </motion.div>

          {/* Right Column: 4 cards list (7 Columns) */}
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-8">
            {topics.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: idx * 0.15 }}
                  className="bg-charcoal/50 border border-gold/10 hover:border-gold/30 p-6 rounded-sm space-y-4 group transition-colors duration-300 text-left"
                >
                  <div className="p-2 bg-gold/5 border border-gold/20 rounded-sm w-fit text-gold group-hover:bg-gold group-hover:text-charcoal transition-all duration-300">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-serif-cinzel font-bold text-beige group-hover:text-gold transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs md:text-sm font-serif-lora text-beige/70 leading-relaxed font-light">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>

        </div>

        {/* Ethics Sourcing Banner */}
        <div className="bg-[#1b2f20]/25 border border-forest/30 p-6 rounded-sm max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-left">
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-forest/20 text-[#8ec89a] border border-forest/30 rounded-full">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-serif-cinzel font-bold text-gold tracking-wide">
                SUPPORTING THE COMMUNITY
              </h4>
              <p className="text-xs font-serif-lora text-beige/70 mt-1 max-w-xl">
                Every purchase of Wild Virgin honey directly funds community welfare, health camps, and child education programs run by local forest committees.
              </p>
            </div>
          </div>
          <span className="text-[10px] font-serif-cinzel tracking-widest text-[#8ec89a] border border-[#8ec89a]/30 px-3 py-1 rounded-full uppercase flex-shrink-0">
            100% Ethical Sourcing
          </span>
        </div>

      </div>
    </section>
  );
}
