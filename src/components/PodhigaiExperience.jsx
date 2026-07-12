import React from 'react';
import { motion } from 'framer-motion';
import { Waves, Heart, Leaf } from 'lucide-react';

export default function PodhigaiExperience() {
  return (
    <section className="relative min-h-[90vh] w-full flex items-center justify-center bg-charcoal overflow-hidden py-24 px-6 md:px-12 select-none">
      
      {/* Background Image & Forest Layer overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/hero_background.png" 
          alt="Podhigai Hills Biosphere" 
          className="w-full h-full object-cover scale-110 opacity-40 select-none earthy-filter filter grayscale contrast-125"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal via-forest/20 to-charcoal" />
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
        {[
          { id: 1, top: "20%", delay: 0, duration: 25, scale: 0.6 },
          { id: 2, top: "35%", delay: 4, duration: 18, scale: 0.8 },
          { id: 3, top: "15%", delay: 8, duration: 30, scale: 0.4 },
          { id: 4, top: "45%", delay: 12, duration: 22, scale: 0.7 }
        ].map((p) => (
          <motion.div
            key={p.id}
            initial={{ x: "-10%", y: p.top, opacity: 0 }}
            animate={{ 
              x: "110%", 
              y: ["15%", "30%", "15%"], 
              opacity: [0, 0.7, 0.7, 0] 
            }}
            transition={{ 
              duration: p.duration, 
              delay: p.delay, 
              repeat: Infinity, 
              ease: "linear" 
            }}
            className="absolute"
            style={{ transform: `scale(${p.scale})` }}
          >
            {/* Soft pollen particle circle */}
            <svg className="w-8 h-8 text-gold/30 animate-pulse fill-current" viewBox="0 0 24 24">
              <path d="M12 21c-2.4 0-4.6-.8-6.4-2.2l1.6-1.6C8.6 18.2 10.2 19 12 19c3.9 0 7-3.1 7-7 0-.5-.1-1-.2-1.4l1.8-1.8C20.9 9.8 21 10.9 21 12c0 5-4 9-9 9zm-7-9c0-1.8.7-3.4 1.8-4.6L5.2 5.8C3.8 7.6 3 9.7 3 12c0 3.4 1.9 6.3 4.7 7.8l1.6-1.6C7.1 17.1 5 14.8 5 12zm7-9c-2.3 0-4.4.9-6 2.4l1.6 1.6C8.8 6.1 10.3 5.3 12 5.3c3.9 0 7 3.1 7 7 0 1.7-.8 3.2-2 4.2l1.6 1.6c1.7-1.7 2.7-4 2.7-6.8 0-5-4-9-9-9z" />
            </svg>
          </motion.div>
        ))}
      </div>

      {/* Moving fog overlay layers */}
      <div className="absolute inset-0 pointer-events-none z-10 select-none opacity-25">
        <div className="absolute top-1/4 w-[200%] h-1/2 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.06)_0%,transparent_70%)] animate-fog" />
        <div className="absolute bottom-1/4 w-[200%] h-1/2 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.08)_0%,transparent_70%)] animate-fog-slow" />
      </div>

      {/* Main Content card */}
      <div className="relative z-20 max-w-4xl mx-auto text-center space-y-8">
        
        {/* Double-bordered container */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
          className="space-y-6 bg-charcoal/80 border border-gold/15 backdrop-blur-md p-8 md:p-16 rounded-sm shadow-2xl relative"
        >
          {/* Corner borders */}
          <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-gold/50" />
          <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-gold/50" />
          <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-gold/50" />
          <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-gold/50" />

          <span className="text-xs font-serif-cinzel text-gold tracking-[0.25em] uppercase block">
            Sanctuary of Biodiversity
          </span>
          <h2 className="text-3xl md:text-5xl font-serif-cinzel font-bold text-beige leading-tight">
            The Podhigai Hills Experience
          </h2>
          <div className="w-24 h-[1px] bg-gold/50 mx-auto" />
          
          <p className="text-base md:text-xl font-serif-lora text-beige/85 leading-relaxed max-w-3xl mx-auto font-light">
            The Podhigai Hills are among the oldest mountain ranges in the world and home to extraordinary biodiversity. These sacred, mist-veiled forests nurture countless medicinal plants, botanical orchids, and wild forest flowers, giving Wild Virgin honey its exceptional multi-layered aroma and healing molecular properties.
          </p>

          {/* Coordinates Details at the bottom */}
          <div className="flex flex-wrap justify-center gap-8 pt-6 text-beige/65 text-xs font-serif-cinzel tracking-wider border-t border-gold/10">
            <span className="flex items-center gap-2">
              <Waves className="w-3.5 h-3.5 text-gold" />
              Healing River Runoffs
            </span>
            <span className="flex items-center gap-2">
              <Heart className="w-3.5 h-3.5 text-gold" />
              Rare Avian Biosphere
            </span>
            <span className="flex items-center gap-2">
              <Leaf className="w-3.5 h-3.5 text-gold" />
              1800+ Medicinal Herbs
            </span>
          </div>
        </motion.div>
        
      </div>
    </section>
  );
}
