import React, { useRef } from 'react';
import Hero from './components/Hero';
import Particles from './components/Particles';
import MusicToggle from './components/MusicToggle';
import EnvelopeLoader from './components/EnvelopeLoader';
import Countdown from './components/Countdown';
import WaxSealCard from './components/WaxSealCard';
import LoveStory from './components/LoveStory';
import TraditionSpotlight from './components/TraditionSpotlight';
import TheCelebrations from './components/TheCelebrations';
import VenueSection from './components/VenueSection';
import Footer from './components/Footer';
import weddingConfig from './config/weddingConfig';

/**
 * Main Application Component
 * Royal Wedding Invitation for Shivashika & Rahul
 * Grape Brown & Off-White luxury theme matching the reference design.
 */
export default function App() {
  const heroRef = useRef(null);

  return (
    <div className="relative min-h-screen bg-[#FAF7F2] text-[#26151B] selection:bg-[#3E1D27] selection:text-[#F7DF94]">
      {/* 1. Royal Wax Seal Envelope Intro Opening Animation */}
      {weddingConfig.features.showEnvelopeLoader && <EnvelopeLoader />}

      {/* 2. Floating Audio Status & Toggle Pill */}
      <MusicToggle />

      {/* 3. Floating Gold Petals & Sparkles Particles Canvas */}
      {weddingConfig.features.showFallingPetals && (
        <Particles isHeroOnly={false} containerRef={heroRef} />
      )}

      {/* SECTION 1: HERO (Temple Gopuram Arch, Couple Names, Arched Photo) */}
      <div ref={heroRef} className="relative w-full">
        <Hero />
      </div>

      {/* SECTION 2: LIVE COUNTDOWN ("Counting every heartbeat" in Grape Brown) */}
      <Countdown />

      {/* SECTION 3: WAX SEAL INVITATION KEEPSAKE ("A day written in the stars") */}
      <WaxSealCard />

      {/* SECTION 4: SACRED UNION ("Two paths, one forever") */}
      <LoveStory />

      {/* SECTION 5: TRADITIONS SPOTLIGHT ("Before forever begins" with uploaded photos) */}
      <TraditionSpotlight />

      {/* SECTION 6: WEDDING FESTIVITIES (Short & Sweet Itinerary) */}
      <TheCelebrations />

      {/* SECTION 7: VENUE & DIRECTIONS ("Celebration Venue" & Map) */}
      <VenueSection />

      {/* SECTION 8: GRAND FINALE FOOTER (Temple Arch, Couple Photo, Shower Blessings, Compliments) */}
      <Footer />
    </div>
  );
}
