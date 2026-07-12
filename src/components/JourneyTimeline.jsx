import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Compass, Footprints, Flame, HeartHandshake, Filter, Archive } from 'lucide-react';

const steps = [
  {
    step: "01",
    title: "Searching Flowering Zones",
    subtitle: "மலர் வளங்கள் தேடல்",
    icon: Compass,
    description: "Tribal scouts identify areas dense with rich medicinal flora, mapping out seasonal blossom patterns."
  },
  {
    step: "02",
    title: "Journey Into Forests",
    subtitle: "மலைப் பயணம்",
    icon: Footprints,
    description: "Nomadic expeditions trek into deep untouched forest sectors, setting up temporary basecamps."
  },
  {
    step: "03",
    title: "Traditional Honey Hunting",
    subtitle: "கொம்புத் தேன் வேட்டை",
    icon: Flame,
    description: "Climbing towering cliff trees using hand-made wild rope ladders, chanting prayers of request to the hive."
  },
  {
    step: "04",
    title: "Harvesting with Respect",
    subtitle: "நன்றியறிதல் அறுவடை",
    icon: HeartHandshake,
    description: "Taking only a sustainable share. A portion of the honeycomb is always left untouched for the bees."
  },
  {
    step: "05",
    title: "Filtering Naturally",
    subtitle: "இயற்கை வடித்தல்",
    icon: Filter,
    description: "Gravity-filtering the raw combs through a rustic clean cloth mesh, preserving active pollen particles."
  },
  {
    step: "06",
    title: "Bottling Purity",
    subtitle: "தூய்மை புட்டியில்",
    icon: Archive,
    description: "Sealing the pure, unprocessed mountain nectar into glass jars, maintaining active nutrients."
  }
];

export default function JourneyTimeline() {
  const containerRef = useRef(null);
  
  // Track scroll inside the horizontal track
  const { scrollXProgress } = useScroll({ container: containerRef });
  
  // Transform backgrounds slowly for depth (parallax)
  const bgX1 = useTransform(scrollXProgress, [0, 1], ["0%", "-15%"]);
  const bgX2 = useTransform(scrollXProgress, [0, 1], ["0%", "-30%"]);

  return (
    <section className="py-24 bg-charcoal relative overflow-hidden select-none">
      
      {/* Parallax Mountains background (SVGs) */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <motion.div 
          style={{ x: bgX1 }}
          className="absolute bottom-0 left-0 w-[130%] h-1/2 opacity-20"
        >
          <svg className="w-full h-full text-forest/40" preserveAspectRatio="none" viewBox="0 0 1440 200">
            <path fill="currentColor" d="M0,120 L180,60 L360,150 L540,80 L720,160 L900,90 L1080,140 L1260,70 L1440,130 L1440,200 L0,200 Z" />
          </svg>
        </motion.div>
        
        <motion.div 
          style={{ x: bgX2 }}
          className="absolute bottom-0 left-0 w-[150%] h-1/3 opacity-30"
        >
          <svg className="w-full h-full text-[#1b3d22]" preserveAspectRatio="none" viewBox="0 0 1440 200">
            <path fill="currentColor" d="M0,150 L240,110 L480,170 L720,120 L960,165 L1200,105 L1440,145 L1440,200 L0,200 Z" />
          </svg>
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 space-y-12">
        {/* Section Title */}
        <div className="space-y-4 text-left">
          <span className="text-xs font-serif-cinzel text-gold tracking-widest uppercase">The Process</span>
          <h2 className="text-4xl md:text-5xl font-serif-cinzel font-bold text-beige">
            The Honey Collection Journey
          </h2>
          <p className="text-sm font-serif-lora text-beige/60 max-w-xl italic">
            "A horizontal walk through the ancient harvesting ritual."
          </p>
        </div>

        {/* Scrollable container with snap alignment */}
        <div 
          ref={containerRef}
          className="flex overflow-x-auto space-x-8 pb-12 pt-6 scrollbar-thin scrollbar-thumb-leaf scrollbar-track-charcoal snap-x snap-mandatory"
          style={{ scrollbarWidth: 'thin' }}
        >
          {steps.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div 
                key={idx}
                className="flex-shrink-0 w-80 md:w-96 bg-charcoal/80 border border-gold/10 hover:border-gold/40 p-8 rounded-sm snap-start relative space-y-6 select-none transition-all duration-300 hover:shadow-2xl hover:shadow-gold/5 group"
              >
                {/* Glow layer */}
                <div className="absolute inset-0 bg-gradient-to-br from-forest/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                {/* Step header */}
                <div className="flex justify-between items-center">
                  <span className="text-5xl font-serif-cinzel font-black opacity-10 group-hover:opacity-25 transition-opacity duration-300 text-gold">
                    {item.step}
                  </span>
                  <div className="p-3 bg-gold/5 border border-gold/20 rounded-sm text-gold group-hover:bg-gold group-hover:text-charcoal transition-all duration-300">
                    <Icon className="w-5 h-5" />
                  </div>
                </div>

                {/* Subheadings and title */}
                <div className="space-y-2 text-left">
                  <h3 className="text-xl font-serif-cinzel font-bold text-beige group-hover:text-gold transition-colors">
                    {item.title}
                  </h3>
                  <h4 className="text-xs font-serif-tamil text-gold/60 italic font-semibold">
                    {item.subtitle}
                  </h4>
                </div>

                {/* Description */}
                <p className="text-xs md:text-sm font-serif-lora text-beige/70 leading-relaxed text-left min-h-[72px]">
                  {item.description}
                </p>

                {/* Dotted separator line */}
                {idx < steps.length - 1 && (
                  <div className="hidden md:block absolute top-[4.5rem] -right-12 w-8 h-[1px] border-t border-dashed border-gold/30 pointer-events-none" />
                )}
              </div>
            );
          })}
        </div>

        {/* Scroll hints */}
        <div className="flex justify-end items-center space-x-2 text-xs font-serif-cinzel text-beige/40">
          <span>Swipe or Scroll Horizontally</span>
          <svg className="w-4 h-4 animate-pulse" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </div>
      </div>
    </section>
  );
}
