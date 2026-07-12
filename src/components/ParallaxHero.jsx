import React from 'react';
import { motion } from 'framer-motion';

export default function ParallaxHero() {
  const onExploreStory = () => {
    const el = document.getElementById('our-story');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const onExploreHoneys = () => {
    const el = document.getElementById('sacred-honeys');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-charcoal flex flex-col justify-between select-none">
      
      {/* Background Image with earthy filter and overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/hero_background.png" 
          alt="Sacred Forests of Podhigai Hills" 
          className="w-full h-full object-cover scale-105 select-none earthy-filter opacity-85"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/40 to-transparent" />
      </div>

      {/* Floating Pollen Particles */}
      <div className="absolute inset-0 z-10 pointer-events-none opacity-40">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute bg-gold rounded-full animate-float-slow"
            style={{
              width: `${Math.random() * 4 + 2}px`,
              height: `${Math.random() * 4 + 2}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDuration: `${Math.random() * 8 + 6}s`,
              animationDelay: `${Math.random() * 5}s`,
              opacity: Math.random() * 0.5 + 0.3
            }}
          />
        ))}
      </div>

      {/* Hero Content Panel */}
      <div className="relative z-20 flex-grow flex flex-col justify-center items-center text-center px-4 pt-16 max-w-4xl mx-auto space-y-6">
        
        {/* Brand Motto */}
        <motion.p 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-gold tracking-[0.25em] font-serif-cinzel text-xs md:text-sm font-semibold uppercase"
        >
          100% Pure • Raw • Natural • Unprocessed
        </motion.p>

        {/* Brand Name */}
        <motion.h1 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.4 }}
          className="text-5xl md:text-8xl lg:text-9xl font-bold tracking-wider text-beige drop-shadow-2xl font-serif-cinzel"
        >
          WILD VIRGIN
        </motion.h1>

        {/* Tagline */}
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.9 }}
          transition={{ duration: 1.2, delay: 0.8 }}
          className="text-gold/90 font-serif-garamond italic text-xl md:text-2xl max-w-2xl font-light"
        >
          From The Sacred Forests of the Kaani Tribes
        </motion.p>

        {/* Subtext Quote */}
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.7 }}
          transition={{ duration: 1.2, delay: 1.0 }}
          className="text-beige/70 text-sm md:text-base font-serif-lora max-w-xl leading-relaxed"
        >
          "Every drop of honey carries the fragrance of ancient forests, mountain flowers and the wisdom of indigenous traditions."
        </motion.p>

        {/* Call to Action Buttons */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="flex flex-wrap gap-4 justify-center pt-4"
        >
          <button 
            onClick={onExploreHoneys}
            className="px-6 py-3 bg-gold/10 hover:bg-gold border border-gold text-gold hover:text-charcoal font-serif-cinzel tracking-widest uppercase text-xs transition-all duration-500 rounded-sm cursor-pointer shadow-lg"
          >
            Explore Our Honeys
          </button>
          <button 
            onClick={onExploreStory}
            className="px-6 py-3 border border-beige/10 hover:border-beige/40 text-beige hover:text-white font-serif-cinzel tracking-widest uppercase text-xs transition-all duration-500 rounded-sm cursor-pointer"
          >
            Discover Our Story
          </button>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex flex-col items-center space-y-2 opacity-60">
        <span className="text-[10px] font-serif-cinzel tracking-[0.2em] text-beige/50 uppercase">Scroll to Enter</span>
        <div className="w-[1px] h-8 bg-gradient-to-b from-gold to-transparent animate-pulse" />
      </div>
    </div>
  );
}
