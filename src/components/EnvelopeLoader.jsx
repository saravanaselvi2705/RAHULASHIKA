import React, { useState } from 'react';
import audioController from '../utils/audioPlayer';
import weddingConfig from '../config/weddingConfig';

/**
 * EnvelopeLoader Component
 * Bespoke Royal Grape Brown & Gold Envelope Entrance.
 * Once tapped, it transitions immediately straight to the revealed Hero desktop
 * without any in-between brochure pages or delay.
 */
export default function EnvelopeLoader({ onOpen }) {
  const [isOpening, setIsOpening] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  const handleOpen = () => {
    if (isOpening) return;
    setIsOpening(true);

    // Play wedding background music on user gesture
    try {
      audioController.play();
    } catch (e) {
      console.log('Audio autoplay prevented or toggled:', e);
    }

    // Smooth luxury dissolve straight to revealed Hero desktop
    setTimeout(() => {
      setIsDismissed(true);
      if (onOpen) onOpen();
    }, 700);
  };

  if (isDismissed) return null;

  const brideName = weddingConfig.bride.firstName || 'Shivashika';
  const groomName = weddingConfig.groom.firstName || 'Rahul';

  return (
    <div
      id="entrance"
      onClick={handleOpen}
      className={`fixed inset-0 z-[100] grid place-items-center bg-[#18060F] overflow-hidden select-none cursor-pointer transition-all ease-out ${
        isOpening
          ? 'opacity-0 scale-105 pointer-events-none'
          : 'opacity-100 scale-100'
      }`}
      style={{
        transitionDuration: '700ms',
        background: 'radial-gradient(ellipse at 50% 45%, #34121F 0%, #1A0710 65%, #0B0206 100%)',
      }}
    >
      {/* Subtle Ambient Golden Shimmer Background Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-40">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full bg-[#C9A24B]/10 blur-3xl animate-pulse" />
        <div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-[#83495A]/15 blur-3xl animate-pulse"
          style={{ animationDelay: '2s' }}
        />
      </div>

      {/* Outer Golden Hairline Border Vignette */}
      <div className="absolute inset-3 sm:inset-5 border border-[#C9A24B]/25 rounded-2xl pointer-events-none z-10" />
      <div className="absolute top-5 left-5 sm:top-7 sm:left-7 w-4 h-4 border-t border-l border-[#C9A24B]/60 pointer-events-none z-10" />
      <div className="absolute top-5 right-5 sm:top-7 sm:right-7 w-4 h-4 border-t border-r border-[#C9A24B]/60 pointer-events-none z-10" />
      <div className="absolute bottom-5 left-5 sm:bottom-7 sm:left-7 w-4 h-4 border-b border-l border-[#C9A24B]/60 pointer-events-none z-10" />
      <div className="absolute bottom-5 right-5 sm:bottom-7 sm:right-7 w-4 h-4 border-b border-r border-[#C9A24B]/60 pointer-events-none z-10" />

      {/* Central Envelope Poster in Royal Grape Brown Velvet */}
      <img
        src="/images/envelope-grape-botanical.webp"
        alt="Bespoke Grape Brown botanical envelope with sculpted ivory and gold wax seal"
        className="absolute h-full w-[min(100%,560px)] object-cover shadow-[0_0_100px_rgba(10,2,6,0.85)] select-none pointer-events-none"
        fetchPriority="high"
      />

      {/* Interactive Open Invitation Overlay Plaque Button */}
      <div className="relative z-20 w-[min(100%,560px)] h-full flex items-center justify-center flex-col pointer-events-none">
        <div
          className={`absolute bottom-[max(9%,48px)] px-6 sm:px-9 py-3.5 sm:py-4 bg-[#FAF7F2] border-2 border-[#C9A24B] rounded-xl shadow-[0_12px_40px_rgba(15,3,8,0.65),0_0_24px_rgba(201,162,75,0.3)] text-center transition-all duration-300 pointer-events-auto ${
            isOpening
              ? 'scale-95 opacity-50'
              : 'hover:scale-105 hover:shadow-[0_16px_50px_rgba(15,3,8,0.8),0_0_32px_rgba(201,162,75,0.45)]'
          } max-w-[88%] sm:max-w-none`}
        >
          {/* Top Ornamental Gold Accent */}
          <div className="flex items-center justify-center gap-2 mb-1">
            <span className="w-5 sm:w-7 h-[1px] bg-gradient-to-r from-transparent to-[#C9A24B]" />
            <span className="font-serif text-[#C9A24B] text-[10px] sm:text-xs tracking-widest">✦ ❦ ✦</span>
            <span className="w-5 sm:w-7 h-[1px] bg-gradient-to-l from-transparent to-[#C9A24B]" />
          </div>

          {/* Sub-heading */}
          <span className="block font-cinzel text-[9.5px] sm:text-[10.5px] tracking-[0.24em] font-semibold uppercase text-[#83495A]">
            ROYAL WEDDING INVITATION
          </span>

          {/* Couple Names: Groom & Bride */}
          <h2 className="font-marcellus text-lg sm:text-2xl text-[#3E1D27] tracking-wider my-0.5 font-normal">
            {groomName} <span className="font-script text-[#C9A24B] text-xl sm:text-2xl">&amp;</span> {brideName}
          </h2>

          {/* Date line */}
          <p className="font-cinzel text-[9px] sm:text-[10px] tracking-[0.2em] text-[#9A7034] uppercase font-medium">
            08 · FEBRUARY · 2027 • MUNNAR
          </p>

          {/* Interactive Call-To-Action Pill */}
          <div className="mt-2.5 inline-flex items-center gap-2 px-3.5 sm:px-4 py-1 rounded-full bg-[#3E1D27] border border-[#C9A24B]/70 shadow-sm text-[#F7DF94]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F7DF94] animate-ping" />
            <span className="font-cinzel text-[9px] sm:text-[10px] tracking-[0.2em] font-semibold uppercase">
              TAP TO OPEN
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
