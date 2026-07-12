import React from 'react';
import { motion } from 'framer-motion';

export default function StorySection() {
  return (
    <section id="our-story" className="relative py-24 px-6 md:px-12 lg:px-24 bg-charcoal overflow-hidden select-none">
      
      {/* Background ambient glows */}
      <div className="absolute inset-0 wood-texture pointer-events-none opacity-10" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-forest/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
        
        {/* Left Column: Story text */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2 }}
          className="space-y-8 text-left"
        >
          <div className="space-y-2">
            <span className="text-xs font-serif-cinzel text-gold tracking-widest uppercase block">Our Heritage</span>
            <h2 className="text-4xl md:text-5xl font-serif-cinzel font-bold text-beige leading-tight">
              The Keepers of the Forest
            </h2>
          </div>
          <div className="h-[2px] w-20 bg-gold/60" />
          <div className="space-y-6 text-beige/85 font-serif-lora text-base md:text-lg leading-relaxed font-light">
            <p>
              Deep within the mist-covered Podhigai Hills, where clouds embrace ancient trees and rivers whisper through untouched valleys, the Kaani tribes have lived in harmony with nature for centuries.
            </p>
            <p>
              For generations, these indigenous communities have mastered the sacred art of honey hunting. With courage and deep reverence, they journey into rugged mountains, scale towering forest giants, and enter dense thickets to gather nature's purest gift.
            </p>
            <p>
              Honey collection is not merely a livelihood; it is a spiritual ritual passed down from the ancestors. Every hive is approached with respect. Only a portion is collected, leaving enough for the bees to thrive and continue the cycle of nature.
            </p>
            <p className="font-semibold text-gold/90 font-serif-garamond italic text-lg md:text-xl">
              Wild Virgin brings this ancient tradition to the world in its purest form — untouched, unprocessed, and exactly as nature intended.
            </p>
          </div>
        </motion.div>

        {/* Right Column: Handcrafted-style frame containing the illustration */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2 }}
          className="relative flex justify-center"
        >
          <div className="relative p-3 border border-gold/30 bg-charcoal/50 rounded-sm shadow-2xl overflow-hidden max-w-lg w-full group">
            {/* Double Border Corner Accents */}
            <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-gold/60" />
            <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-gold/60" />
            <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-gold/60" />
            <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-gold/60" />
            
            <div className="overflow-hidden">
              <img 
                src="/honey_hunters.png" 
                alt="Kaani Tribal Honey Hunters" 
                className="w-full h-auto object-cover earthy-filter rounded-sm transform transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="mt-4 text-center">
              <p className="text-xs font-serif-cinzel text-gold/80 tracking-widest uppercase">
                Artistic Depiction of Kaani Honey Hunters
              </p>
              <p className="text-[10px] font-serif-lora italic text-beige/50 mt-1">
                Scaling cliff structures in Podhigai Hills
              </p>
            </div>
          </div>
          <div className="absolute -bottom-8 -right-8 w-64 h-32 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.05)_0%,transparent_70%)] pointer-events-none mix-blend-screen" />
        </motion.div>
      </div>
    </section>
  );
}
