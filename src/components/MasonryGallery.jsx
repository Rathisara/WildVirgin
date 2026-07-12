import React from 'react';
import { motion } from 'framer-motion';

const galleryItems = [
  {
    src: "/hero_background.png",
    category: "Forests & Mountains",
    title: "Misty Podhigai Hills",
    span: "lg:col-span-8 lg:row-span-2"
  },
  {
    src: "/honey_hunters.png",
    category: "Tribal Life",
    title: "The Ascent Ritual",
    span: "lg:col-span-4 lg:row-span-2"
  },
  {
    src: "/stingless_bee.png",
    category: "Bees & Flowers",
    title: "Stingless Honey Bee Profile",
    span: "lg:col-span-4 lg:row-span-1"
  },
  {
    src: "/giant_bee.png",
    category: "Bees & Cliffs",
    title: "Cliff Hives of Apis Dorsata",
    span: "lg:col-span-4 lg:row-span-1"
  },
  {
    src: "/cavity_bee.png",
    category: "Forest Cavities",
    title: "Cavity Nesting Chambers",
    span: "lg:col-span-4 lg:row-span-1"
  },
  {
    src: "/dwarf_bee.png",
    category: "Shrub Canopies",
    title: "Dwarf Bee Comb Architecture",
    span: "lg:col-span-12 lg:row-span-1"
  }
];

export default function MasonryGallery() {
  return (
    <section className="py-24 px-6 md:px-12 lg:px-24 bg-[#080808] relative overflow-hidden select-none">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Section Heading */}
        <div className="text-center space-y-4 max-w-xl mx-auto">
          <span className="text-xs font-serif-cinzel text-gold tracking-widest uppercase">
            Visual Documentation
          </span>
          <h2 className="text-4xl md:text-5xl font-serif-cinzel font-bold text-beige">
            Forest & Tribal Gallery
          </h2>
          <p className="text-sm font-serif-lora text-beige/60 italic">
            "A visual testament to the wilderness, honeycombs, and tribal traditions."
          </p>
        </div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 auto-rows-[250px]">
          {galleryItems.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: idx * 0.1 }}
              className={`${item.span} relative group overflow-hidden border border-gold/15 bg-charcoal rounded-sm shadow-xl`}
            >
              {/* Image with earthy tint filter */}
              <img
                src={item.src}
                alt={item.title}
                className="w-full h-full object-cover earthy-filter transition-transform duration-700 group-hover:scale-105"
              />

              {/* Dark overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-300 pointer-events-none" />

              {/* Category & Title overlays */}
              <div className="absolute bottom-0 left-0 right-0 p-6 flex flex-col justify-end text-left translate-y-3 group-hover:translate-y-0 transition-transform duration-300">
                <span className="text-[10px] font-serif-cinzel text-gold tracking-widest uppercase mb-1">
                  {item.category}
                </span>
                <h3 className="text-lg font-serif-cinzel font-bold text-beige leading-tight">
                  {item.title}
                </h3>
              </div>

              {/* Corner brackets */}
              <div className="absolute top-2 left-2 w-3 h-3 border-t border-l border-gold/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute top-2 right-2 w-3 h-3 border-t border-r border-gold/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-2 left-2 w-3 h-3 border-b border-l border-gold/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-2 right-2 w-3 h-3 border-b border-r border-gold/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
