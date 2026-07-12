import React from 'react';
import { ShieldCheck, Compass, Heart, Leaf } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-charcoal text-beige border-t border-gold/15 relative overflow-hidden py-16 px-6 md:px-12 lg:px-24 select-none">
      
      {/* Background ambient texture */}
      <div className="absolute inset-0 wood-texture opacity-5 pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative z-10 text-left">
        
        {/* Column 1: Info and Mottos */}
        <div className="space-y-4">
          <h4 className="text-lg font-serif-cinzel font-bold text-gold tracking-widest uppercase">
            WILD VIRGIN
          </h4>
          <p className="text-xs md:text-sm font-serif-lora text-beige/70 leading-relaxed font-light">
            An immersive storytelling registry honoring the honey harvesting legacy of the indigenous Kaani tribes. Safeguarding raw, unprocessed forest nectars from the peaks of the Podhigai Hills.
          </p>
          <div className="flex items-center space-x-2 text-[10px] font-serif-cinzel text-gold tracking-widest uppercase">
            <ShieldCheck size={12} />
            <span>100% SOURCED FROM THE WILD</span>
          </div>
        </div>

        {/* Column 2: Sacred Honeys with Tamil name labels */}
        <div className="space-y-4">
          <h4 className="text-sm font-serif-cinzel font-bold text-gold tracking-widest uppercase">
            Sacred Honeys
          </h4>
          <ul className="space-y-2 text-xs md:text-sm font-serif-lora text-beige/60">
            <li>
              <span className="block font-serif-tamil text-[10px] text-gold/60">சிறுதேன்</span>
              Stingless Honey Bee
            </li>
            <li>
              <span className="block font-serif-tamil text-[10px] text-gold/60">மலைத்தேன்</span>
              Giant Honey Bee
            </li>
            <li>
              <span className="block font-serif-tamil text-[10px] text-gold/60">கொம்புத்தேன்</span>
              Dwarf Honey Bee
            </li>
            <li>
              <span className="block font-serif-tamil text-[10px] text-gold/60">பொந்துத்தேன்</span>
              Cavity Nesting Honey Bee
            </li>
          </ul>
        </div>

        {/* Column 3: Preservation principles */}
        <div className="space-y-4">
          <h4 className="text-sm font-serif-cinzel font-bold text-gold tracking-widest uppercase">
            Preservation
          </h4>
          <ul className="space-y-2.5 text-xs md:text-sm font-serif-lora text-beige/65">
            <li className="flex items-center gap-2">
              <Compass size={14} className="text-gold" />
              Nomadic Heritage Protection
            </li>
            <li className="flex items-center gap-2">
              <Leaf size={14} className="text-gold" />
              Zero Carbon Foraging
            </li>
            <li className="flex items-center gap-2">
              <Heart size={14} className="text-gold" />
              Fair Share Hive Harvesting
            </li>
          </ul>
        </div>

        {/* Column 4: Contact details & Social badges */}
        <div className="space-y-4">
          <h4 className="text-sm font-serif-cinzel font-bold text-gold tracking-widest uppercase">
            Contact
          </h4>
          <div className="space-y-2 text-xs md:text-sm font-serif-lora text-beige/60">
            <p>Podhigai Hills, Western Ghats, Tamil Nadu, India.</p>
            <p>Email: forest@wildvirginhoney.org</p>
          </div>
          <div className="flex space-x-4 pt-2">
            {["Instagram", "Youtube", "ResearchGate"].map((social, idx) => (
              <a 
                key={idx}
                href="#" 
                className="text-[10px] font-serif-cinzel border border-gold/20 hover:border-gold/80 px-2.5 py-1 text-beige/70 hover:text-gold rounded-sm uppercase tracking-wider transition-all duration-300"
              >
                {social}
              </a>
            ))}
          </div>
        </div>

      </div>

      {/* Footer copyright bottom panel */}
      <div className="max-w-7xl mx-auto border-t border-gold/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-serif-lora text-beige/40">
        <p>© 2026 Wild Virgin Honey Registry. Indigenous Traditional Knowledge Preservation.</p>
        <div className="flex space-x-6 text-[10px] font-serif-cinzel tracking-wider uppercase">
          <a href="#" className="hover:text-gold">Siddha Registry</a>
          <a href="#" className="hover:text-gold">Forest Rights</a>
          <a href="#" className="hover:text-gold">Biodiversity Accord</a>
        </div>
      </div>

    </footer>
  );
}
