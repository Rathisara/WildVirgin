import React, { useEffect } from 'react';
import Lenis from 'lenis';
import { motion, useScroll, useSpring } from 'framer-motion';

// Components
import AudioToggle from './components/AudioToggle';
import ParallaxHero from './components/ParallaxHero';
import StorySection from './components/StorySection';
import AuthenticityCards from './components/AuthenticityCards';
import JourneyTimeline from './components/JourneyTimeline';
import SacredHoneys from './components/SacredHoneys';
import PodhigaiExperience from './components/PodhigaiExperience';
import KaaniTribesStory from './components/KaaniTribesStory';
import DifferenceCards from './components/DifferenceCards';
import MasonryGallery from './components/MasonryGallery';
import Testimonials from './components/Testimonials';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import TribalSeparator from './components/TribalSeparator';

export default function App() {
  
  // Initialize Lenis smooth scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // smooth acceleration
      infinite: false,
      syncTouch: true
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Sync with GSAP ScrollTrigger if any ScrollTriggers exist
    lenis.on('scroll', () => {
      import('gsap/ScrollTrigger').then(({ ScrollTrigger }) => {
        ScrollTrigger.update();
      });
    });

    return () => {
      lenis.destroy();
    };
  }, []);

  // Track global scroll progress for the top indicator
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="min-h-screen bg-[#0B0B0B] text-beige relative selection:bg-gold selection:text-charcoal bg-noise">
      
      {/* Scroll Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-leaf via-gold to-fire origin-left z-50" 
        style={{ scaleX }}
      />
      
      {/* Floating Sound Toggle */}
      <AudioToggle />

      {/* Main Orchestrated Layout */}
      <main className="w-full">
        {/* Landing Page Hero */}
        <ParallaxHero />

        {/* Section 1: Our Story */}
        <StorySection />

        {/* Separator */}
        <TribalSeparator />

        {/* Section 2: Authenticity Cards (Pillars of Purity) */}
        <AuthenticityCards />

        {/* Separator */}
        <TribalSeparator />

        {/* Section 3: Honey Collection Journey (Horizontal Scroll) */}
        <JourneyTimeline />

        {/* Separator */}
        <TribalSeparator />

        {/* Section 4: Explore the Four Sacred Honeys */}
        <SacredHoneys />

        {/* Separator */}
        <TribalSeparator />

        {/* Section 5: Podhigai Hills Experience */}
        <PodhigaiExperience />

        {/* Separator */}
        <TribalSeparator />

        {/* Section 6: Kaani Tribes Story */}
        <KaaniTribesStory />

        {/* Separator */}
        <TribalSeparator />

        {/* Section 7: Why Our Honey is Different */}
        <DifferenceCards />

        {/* Separator */}
        <TribalSeparator />

        {/* Section 8: Masonry Gallery (Illustrated Notebooks) */}
        <MasonryGallery />

        {/* Separator */}
        <TribalSeparator />

        {/* Section 9: Testimonials (Voices of Purity) */}
        <Testimonials />

        {/* Separator */}
        <TribalSeparator />

        {/* Section 10: Contact Section */}
        <ContactSection />
      </main>

      {/* Site Footer */}
      <Footer />
    </div>
  );
}
