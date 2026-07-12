import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Compass, Mail, Phone, MapPin } from 'lucide-react';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    honeyInterest: 'செறுதேன் / Stingless Bee Honey',
    message: ''
  });
  
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <section id="contact-us" className="py-24 px-6 md:px-12 lg:px-24 bg-charcoal/95 relative overflow-hidden select-none">
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        
        {/* Left Side: Contact Form (6 Columns) */}
        <motion.div 
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="lg:col-span-6 space-y-8 text-left"
        >
          <div className="space-y-3">
            <span className="text-xs font-serif-cinzel text-gold tracking-widest uppercase block">
              Allocation Requests
            </span>
            <h2 className="text-4xl md:text-5xl font-serif-cinzel font-bold text-beige leading-tight">
              Inquire for Seasonal Batches
            </h2>
            <p className="text-sm font-serif-lora text-beige/65 leading-relaxed">
              Because our harvest is strictly tied to wild seasonal blooms and ethical capacities, our honey is available only in limited batches. Secure your share from the upcoming harvest.
            </p>
          </div>

          {isSubmitted ? (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-[#1b2f20]/25 border border-forest/40 p-8 rounded-sm space-y-4 text-center"
            >
              <h3 className="text-xl font-serif-cinzel text-gold font-bold">
                Inquiry Registered
              </h3>
              <p className="text-sm font-serif-lora text-beige/80">
                Thank you. We have recorded your interest for the upcoming seasonal honey allocation. Our forest coordinator will reach out when the bees complete their cycle.
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Name */}
                <div className="space-y-2">
                  <label className="text-[10px] font-serif-cinzel tracking-wider text-beige/60 uppercase">
                    Name
                  </label>
                  <input 
                    type="text" 
                    required 
                    className="w-full bg-charcoal border border-gold/25 focus:border-gold px-4 py-3 rounded-sm text-sm text-beige font-serif-lora focus:outline-none transition-all duration-300"
                    placeholder="E.g. Dr. Ramesh Kumar"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label className="text-[10px] font-serif-cinzel tracking-wider text-beige/60 uppercase">
                    Email Address
                  </label>
                  <input 
                    type="email" 
                    required 
                    className="w-full bg-charcoal border border-gold/25 focus:border-gold px-4 py-3 rounded-sm text-sm text-beige font-serif-lora focus:outline-none transition-all duration-300"
                    placeholder="email@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>

              </div>

              {/* Honey Category Interest */}
              <div className="space-y-2">
                <label className="text-[10px] font-serif-cinzel tracking-wider text-beige/60 uppercase">
                  Variety of Interest
                </label>
                <select 
                  className="w-full bg-charcoal border border-gold/25 focus:border-gold px-4 py-3 rounded-sm text-sm text-beige font-serif-cinzel focus:outline-none transition-all duration-300"
                  value={formData.honeyInterest}
                  onChange={(e) => setFormData({ ...formData, honeyInterest: e.target.value })}
                >
                  <option>செறுதேன் / Stingless Bee Honey</option>
                  <option>பெருந்தேன் / Giant Cliff Honey</option>
                  <option>கொய்த்தேன் / Dwarf Shrub Honey</option>
                  <option>தொடுதித்தேன் / Cavity Nesting Honey</option>
                </select>
              </div>

              {/* Message */}
              <div className="space-y-2">
                <label className="text-[10px] font-serif-cinzel tracking-wider text-beige/60 uppercase">
                  Inquiry Note
                </label>
                <textarea 
                  rows={4}
                  className="w-full bg-charcoal border border-gold/25 focus:border-gold px-4 py-3 rounded-sm text-sm text-beige font-serif-lora focus:outline-none transition-all duration-300"
                  placeholder="Enter details on medical applications or personal consumption quantities..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                />
              </div>

              {/* Submit Button */}
              <button 
                type="submit" 
                className="w-full px-6 py-4 bg-gold/10 hover:bg-gold border border-gold text-gold hover:text-charcoal font-serif-cinzel tracking-widest uppercase text-xs transition-all duration-500 rounded-sm cursor-pointer shadow-lg hover:shadow-gold/10"
              >
                Submit Allocation Request
              </button>
            </form>
          )}
        </motion.div>

        {/* Right Side: Map & Location details (6 Columns) */}
        <motion.div 
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="lg:col-span-6 relative flex flex-col items-center justify-center space-y-8"
        >
          {/* Double-bordered map framework */}
          <div className="relative p-2 border border-gold/20 bg-charcoal rounded-sm w-full max-w-md shadow-2xl overflow-hidden aspect-square flex flex-col justify-between">
            {/* Spinning Compass inside map */}
            <div className="absolute top-4 right-4 text-gold/20 animate-spin" style={{ animationDuration: '60s' }}>
              <Compass size={40} />
            </div>

            {/* Topographical grid lines */}
            <div className="absolute inset-0 opacity-15 pointer-events-none select-none">
              <svg className="w-full h-full text-gold" viewBox="0 0 400 400" fill="none" stroke="currentColor">
                <path strokeWidth={.5} d="M10,200 Q100,50 200,200 T390,200" />
                <path strokeWidth={.5} d="M20,180 Q100,70 200,180 T380,180" />
                <path strokeWidth={.5} d="M30,160 Q100,90 200,160 T370,160" />
                <path strokeWidth={.5} d="M50,140 Q100,110 200,140 T350,140" />
                <circle cx={200} cy={160} r={40} strokeWidth={.5} strokeDasharray="3 3" />
                <circle cx={200} cy={160} r={80} strokeWidth={.5} strokeDasharray="4 4" />
              </svg>
            </div>

            {/* Map headers and coordinates */}
            <div className="relative z-10 flex flex-col justify-between h-full p-6 text-left">
              <div className="space-y-2">
                <span className="text-[10px] font-serif-cinzel text-gold tracking-widest uppercase">
                  Harvest Zone Map
                </span>
                <h3 className="text-xl font-serif-cinzel font-bold text-beige">
                  Podhigai Hills
                </h3>
                <p className="text-[10px] font-serif-lora italic text-beige/50">
                  Coordinates: 8.61° N, 77.26° E
                </p>
              </div>

              {/* Location Pin inside map */}
              <div className="flex justify-center my-6">
                <div className="relative flex items-center justify-center">
                  <div className="absolute w-8 h-8 bg-gold/20 rounded-full animate-ping" />
                  <div className="absolute w-4 h-4 bg-gold rounded-full border border-charcoal shadow-xl" />
                  <span className="ml-8 bg-charcoal/90 border border-gold/30 px-3 py-1.5 rounded-sm text-[10px] font-serif-cinzel tracking-wider text-gold shadow-lg uppercase whitespace-nowrap">
                    Kaani Settlement
                  </span>
                </div>
              </div>

              {/* Map details footer info */}
              <div className="space-y-4 border-t border-gold/15 pt-4 text-xs font-serif-lora text-beige/70">
                <div className="flex items-start space-x-3">
                  <MapPin size={16} className="text-gold flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-beige font-serif-cinzel block text-[10px] tracking-wider">
                      LOCATION
                    </span>
                    Podhigai Hills, Western Ghats Reserve, Tamil Nadu, India.
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Mail size={16} className="text-gold flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-beige font-serif-cinzel block text-[10px] tracking-wider">
                      EMAIL
                    </span>
                    forest@wildvirginhoney.org
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Phone size={16} className="text-gold flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-beige font-serif-cinzel block text-[10px] tracking-wider">
                      TRIBAL DESK
                    </span>
                    +91 462 250 8219 (Seasonal updates only)
                  </div>
                </div>
              </div>

            </div>
          </div>
        </motion.div>
        
      </div>
    </section>
  );
}
