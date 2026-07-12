import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Compass, ShieldAlert, Heart } from 'lucide-react';

const honeys = [
  {
    tamilName: "செறுதேன் / சிறுதேன்",
    englishName: "Stingless Honey Bee",
    scientificName: "Tetragonula iridipennis",
    image: "/stingless_bee.png",
    themeColor: "from-[#1F4D2B] via-[#1b3f24] to-[#C58B2C]/20",
    badgeColor: "bg-forest/20 text-[#8ec89a] border-forest/30",
    accentText: "text-[#8ec89a]",
    description: "The smallest bee species, stingless, building compact hives inside narrow tree cavities and bamboo trunks. It gathers nectar from microscopic medicinal blooms.",
    story: "Often referred to as the \"Mother of Medicines\" by the Kaani elders. Because of the tiny size of the bees, harvesting this honey requires surgical precision and patience. Hives yield only a few hundred grams a year, making it a sacred commodity.",
    medical: "Exceptional antibacterial and healing attributes. Historically utilized in Siddha medicine for eye drops, wound healing, and treating chronic respiratory ailments. Rich in organic enzymes.",
    keyStat: "Extremely rare, highly medicinal, dark amber profile"
  },
  {
    tamilName: "பெருந்தேன் / மலைத்தேன்",
    englishName: "Giant Honey Bee",
    scientificName: "Apis dorsata",
    image: "/giant_bee.png",
    themeColor: "from-[#6B4B2A] via-[#52391e] to-[#E8A339]/20",
    badgeColor: "bg-earthbrown/20 text-gold border-earthbrown/30",
    accentText: "text-gold",
    description: "The largest of the wild bees, constructing massive single-comb hives suspended high on vertical mountain cliffs and giant forest canopies.",
    story: "Harvested under the cover of night. Skilled tribal hunters climb hanging hand-made bamboo ropes up rock faces over 100 feet high. Smudging wild leaves to calm the bees, they harvest only the honeycomb surplus in a high-stakes, ancestral ritual.",
    medical: "Loaded with dense mountain pollen and floral properties. Elevates immune responses, aids digestive processes, and acts as a powerful cardiotonic. Widely appreciated as a supreme natural energy tonic.",
    keyStat: "Harvested from steep rock cliffs, highly energetic, robust aroma"
  },
  {
    tamilName: "கொய்த்தேன் / கொம்புத்தேன்",
    englishName: "Dwarf Honey Bee",
    scientificName: "Apis florea",
    image: "/dwarf_bee.png",
    themeColor: "from-[#3E6B3B] via-[#32562f] to-[#5E8C31]/20",
    badgeColor: "bg-leaf/20 text-[#a0cb9c] border-leaf/30",
    accentText: "text-[#a0cb9c]",
    description: "A gentle, open-nesting species that builds small, single-comb hives wrapped around slender shrub branches and low-hanging forest twigs.",
    story: "Collected in the morning mist from bushy hillsides. The Kaani tribes follow the sweet fragrance of nesting zones in low shrubs. Because of their nesting style, this honey contains a high density of pollen from lower-canopy medicinal herbs.",
    medical: "Exceedingly rich in wild pollen enzymes. Possesses strong anti-inflammatory properties, acts as a soothing throat elixir, and supports intestinal flora. Extremely clean, light floral finish.",
    keyStat: "Shrub-level nesting, light gold hue, delicate sweet finish"
  },
  {
    tamilName: "தொடுதித்தேன் / பொந்துத்தேன்",
    englishName: "Cavity Nesting Honey Bee",
    scientificName: "Apis cerana indica",
    image: "/cavity_bee.png",
    themeColor: "from-[#4A2C16] via-[#36200f] to-[#D47A22]/20",
    badgeColor: "bg-darkbrown/20 text-[#e0b08a] border-darkbrown/30",
    accentText: "text-[#e0b08a]",
    description: "The Indian hive bee, nesting in darker, multi-layered combs inside hollowed tree trunks, logs, and narrow cave openings in the forest floor.",
    story: "Sourced from old-growth tree cavities. The Kaani hunters locate hollow trees by observing bee flight patterns. They use smoking clay pots to guide the bees away, gently carving the opening to access the layers of sweet treasure.",
    medical: "Renowned for its balanced, complex multi-floral pollen profile. Highly effective in treating digestive disorders, boosting metabolism, and traditionally used as a binder for Siddha herbal preparations.",
    keyStat: "Cavity nesting, complex multi-floral taste, mineral-rich"
  }
];

export default function SacredHoneys() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeHoney = honeys[activeIndex];

  return (
    <section id="sacred-honeys" className="py-24 px-6 md:px-12 lg:px-24 bg-[#080808] relative overflow-hidden select-none">
      {/* Ambient radial glow background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(197,139,44,0.03)_0%,transparent_60%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 space-y-16">
        
        {/* Section Title */}
        <div className="text-center space-y-4">
          <span className="text-xs font-serif-cinzel text-gold tracking-widest uppercase">The Treasures</span>
          <h2 className="text-4xl md:text-5xl font-serif-cinzel font-bold text-beige">Four Sacred Forest Honeys</h2>
          <p className="text-sm font-serif-lora text-beige/60 max-w-xl mx-auto italic">
            "Rare, medicinal, and gathered directly from the wild biomes of the Western Ghats."
          </p>
        </div>

        {/* Tab Buttons Selectors */}
        <div className="flex flex-wrap justify-center gap-4 border-b border-gold/15 pb-6">
          {honeys.map((honey, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIndex(idx)}
              className={`px-4 py-2 border rounded-sm font-serif-cinzel text-xs tracking-wider transition-all duration-300 ${
                activeIndex === idx
                  ? 'border-gold bg-gold/10 text-gold shadow-lg shadow-gold/5'
                  : 'border-beige/10 hover:border-beige/40 text-beige/60 hover:text-beige'
              }`}
            >
              <span className="block font-serif-tamil text-center text-[10px] mb-1 opacity-70">
                {honey.tamilName.split(' / ')[0]}
              </span>
              {honey.englishName}
            </button>
          ))}
        </div>

        {/* Immersive Detail Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6 }}
            className={`grid grid-cols-1 lg:grid-cols-12 gap-12 bg-gradient-to-br ${activeHoney.themeColor} border border-gold/15 p-8 md:p-12 rounded-sm relative`}
          >
            {/* Left Side: Handcrafted-style frame containing the illustration */}
            <div className="lg:col-span-5 relative flex justify-center items-center">
              <div className="relative p-2 border border-gold/30 bg-charcoal rounded-sm shadow-2xl overflow-hidden w-full max-w-sm group">
                <div className="absolute top-1 left-1 w-3 h-3 border-t border-l border-gold/50" />
                <div className="absolute top-1 right-1 w-3 h-3 border-t border-r border-gold/50" />
                <div className="absolute bottom-1 left-1 w-3 h-3 border-b border-l border-gold/50" />
                <div className="absolute bottom-1 right-1 w-3 h-3 border-b border-r border-gold/50" />

                <div className="overflow-hidden bg-[#0A0A0A] flex justify-center items-center aspect-square">
                  <img
                    src={activeHoney.image}
                    alt={activeHoney.englishName}
                    className="w-full h-full object-cover scale-100 earthy-filter transition-transform duration-500 hover:scale-105"
                  />
                </div>
              </div>
            </div>

            {/* Right Side: Copywriting */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-8 text-left">
              <div className="space-y-4">
                <div className="space-y-2">
                  <span className={`inline-block border px-3 py-1 text-[10px] font-serif-cinzel tracking-widest uppercase rounded-full ${activeHoney.badgeColor}`}>
                    {activeHoney.keyStat}
                  </span>
                  <h3 className="text-2xl md:text-3xl font-serif-tamil font-bold text-beige leading-snug">
                    {activeHoney.tamilName}
                  </h3>
                  <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4">
                    <span className="text-xl font-serif-cinzel font-semibold text-gold">
                      {activeHoney.englishName}
                    </span>
                    <span className="text-xs font-serif-lora italic text-beige/50 self-start sm:self-center">
                      ({activeHoney.scientificName})
                    </span>
                  </div>
                </div>

                <p className="text-sm font-serif-lora text-beige/80 leading-relaxed">
                  {activeHoney.description}
                </p>

                {/* Grid details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-gold/10">
                  <div className="space-y-2">
                    <h4 className={`text-xs font-serif-cinzel tracking-wider uppercase font-semibold flex items-center gap-2 ${activeHoney.accentText}`}>
                      <Compass className="w-3.5 h-3.5" />
                      Tribal Harvest & Lore
                    </h4>
                    <p className="text-xs font-serif-lora text-beige/70 leading-relaxed">
                      {activeHoney.story}
                    </p>
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-xs font-serif-cinzel tracking-wider uppercase font-semibold text-[#D47A22] flex items-center gap-2">
                      <Heart className="w-3.5 h-3.5" />
                      Medicinal Value
                    </h4>
                    <p className="text-xs font-serif-lora text-beige/70 leading-relaxed">
                      {activeHoney.medical}
                    </p>
                  </div>
                </div>
              </div>

              {/* Warning note */}
              <div className="bg-charcoal/40 border border-gold/10 p-4 rounded-sm flex items-center space-x-3 text-xs font-serif-lora text-beige/60">
                <ShieldAlert className="w-[18px] h-[18px] text-gold flex-shrink-0" />
                <span>
                  Our honey is wild-sourced and completely unprocessed. Crystallization is a natural hallmark of raw forest honey and does not compromise its premium therapeutic quality.
                </span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
}
