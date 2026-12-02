import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX, ChevronDown, RotateCcw, Calendar, MapPin } from 'lucide-react';
import confetti from 'canvas-confetti';
import audioController from '../utils/audioPlayer';
import weddingConfig from '../config/weddingConfig';
import GaneshaWatermark from './GaneshaWatermark';

/**
 * Synthesizes an acoustic unseal paper rustle & crystalline celestial harp chime
 */
function playUnsealAcousticSound() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    // 1. Soft paper rustle & wax unseal noise
    const bufferSize = ctx.sampleRate * 0.16;
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.28));
    }
    const whiteNoise = ctx.createBufferSource();
    whiteNoise.buffer = noiseBuffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(850, now);
    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.045, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
    whiteNoise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(ctx.destination);
    whiteNoise.start(now);

    // 2. Crystalline celestial harp arpeggio
    const notes = [523.25, 659.25, 783.99, 987.77, 1046.5, 1318.51];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const startTime = now + idx * 0.045;
      const duration = 0.9;

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, startTime);

      gain.gain.setValueAtTime(0.001, startTime);
      gain.gain.linearRampToValueAtTime(0.06 / (idx * 0.3 + 1), startTime + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(startTime);
      osc.stop(startTime + duration);
    });
  } catch (e) {
    console.warn('Audio synthesis not supported or blocked:', e);
  }
}

/**
 * Subtle Embossed Botanical & Damask Floral Texture Overlay
 * Gives the Bordeaux cardstock an authentic luxury letterpress / velvet-damask relief.
 */
function BordeauxDamaskOverlay({ idPrefix = 'bordeaux', opacity = 0.28 }) {
  const patternId = `${idPrefix}-damask-pattern`;
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none select-none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ opacity }}
    >
      <defs>
        <pattern
          id={patternId}
          width="96"
          height="96"
          patternUnits="userSpaceOnUse"
        >
          {/* Central subtle damask medallion */}
          <path
            d="M48 12 C56 22, 62 30, 54 42 C66 36, 76 42, 84 48 C76 54, 66 60, 54 54 C62 66, 56 74, 48 84 C40 74, 34 66, 42 54 C30 60, 20 54, 12 48 C20 42, 30 36, 42 42 C34 30, 40 22, 48 12 Z"
            fill="none"
            stroke="#1D0206"
            strokeWidth="1.2"
          />
          <path
            d="M48 13 C55 23, 61 31, 53 42 C65 37, 75 43, 83 48 C75 53, 65 59, 53 54 C61 65, 55 73, 48 83 C41 73, 35 65, 43 54 C31 59, 21 53, 13 48 C21 43, 31 37, 43 42 C35 31, 41 23, 48 13 Z"
            fill="none"
            stroke="rgba(255, 225, 225, 0.2)"
            strokeWidth="0.7"
          />
          {/* Botanical corner tendrils */}
          <circle cx="48" cy="48" r="5.5" stroke="#1D0206" strokeWidth="1" fill="none" />
          <circle cx="48" cy="48" r="2" fill="rgba(255, 225, 225, 0.16)" />
          <path
            d="M0 0 C12 6, 16 14, 12 24 M96 0 C84 6, 80 14, 84 24 M0 96 C12 90, 16 82, 12 72 M96 96 C84 90, 80 82, 84 72"
            stroke="#1D0206"
            strokeWidth="1"
            fill="none"
          />
          <path
            d="M18 18 Q28 10 30 22 Q20 28 18 18 Z M78 18 Q68 10 66 22 Q76 28 78 18 Z M18 78 Q28 86 30 74 Q20 68 18 78 Z M78 78 Q68 86 66 74 Q76 68 78 78 Z"
            stroke="rgba(255, 220, 220, 0.14)"
            strokeWidth="0.8"
            fill="none"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  );
}

/**
 * Rich Burgundy/Ruby Cameo Wax Seal with Organic Outer Edges
 * & Embossed Gold / Ivory Chrysanthemum Cameo Medallion
 */
function BordeauxCameoWaxSeal({ onClick }) {
  // 16 chrysanthemum petals around center
  const outerPetals = Array.from({ length: 16 }, (_, i) => i * 22.5);
  const innerPetals = Array.from({ length: 12 }, (_, i) => i * 30 + 15);

  return (
    <button
      type="button"
      onClick={onClick}
      className="relative group cursor-pointer focus:outline-none select-none"
      aria-label="Tap wax seal to open wedding invitation"
      style={{
        filter: 'drop-shadow(0 12px 22px rgba(10, 1, 3, 0.8))',
      }}
    >
      {/* Subtle ambient ruby-gold aura */}
      <div className="absolute inset-0 rounded-full bg-[#D4AF37]/25 blur-xl group-hover:scale-125 transition-transform duration-500 pointer-events-none" />

      <svg
        className="relative w-[82px] h-[82px] sm:w-[92px] sm:h-[92px] transition-transform duration-300 group-hover:scale-105 group-active:scale-95"
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Rich Burgundy/Ruby Melted Wax Radial Gradient */}
          <radialGradient id="rubyWaxBase" cx="35%" cy="30%" r="72%">
            <stop offset="0%" stopColor="#9C2235" />
            <stop offset="32%" stopColor="#721221" />
            <stop offset="68%" stopColor="#4A0A14" />
            <stop offset="100%" stopColor="#260308" />
          </radialGradient>

          {/* Inner Recessed Medallion Sheen */}
          <radialGradient id="cameoInnerSheen" cx="40%" cy="32%" r="65%">
            <stop offset="0%" stopColor="#891A2B" />
            <stop offset="55%" stopColor="#560B17" />
            <stop offset="100%" stopColor="#32040B" />
          </radialGradient>

          {/* Warm Gold / Ivory Cameo Motif Gradient */}
          <linearGradient id="cameoIvoryGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF9EE" />
            <stop offset="45%" stopColor="#F6E4BE" />
            <stop offset="100%" stopColor="#D4AF37" />
          </linearGradient>

          <filter id="cameoEmboss" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="1.4" stdDeviation="1" floodColor="rgba(18, 2, 5, 0.85)" />
            <feDropShadow dx="-0.4" dy="-0.5" stdDeviation="0.4" floodColor="rgba(255, 250, 235, 0.55)" />
          </filter>
        </defs>

        {/* Organic Melted Wax Edge Silhouette */}
        <path
          d="M60 4 C70 3, 79 8, 87 12 C96 16, 104 22, 109 31 C114 40, 117 50, 116 61 C115 71, 112 81, 106 89 C100 98, 91 106, 81 111 C71 116, 60 117, 49 115 C38 113, 28 110, 20 103 C12 96, 7 85, 5 74 C3 63, 4 52, 7 42 C10 31, 17 22, 26 15 C35 8, 48 5, 60 4 Z"
          fill="url(#rubyWaxBase)"
          stroke="rgba(255, 195, 205, 0.2)"
          strokeWidth="1"
        />

        {/* Raised Organic Wax Rim Highlight */}
        <path
          d="M23 26 C35 12, 56 8, 76 13 C92 17, 105 30, 108 48"
          stroke="rgba(255, 225, 225, 0.35)"
          strokeWidth="2.4"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M98 88 C86 104, 65 111, 44 108 C28 105, 16 93, 12 75"
          stroke="rgba(18, 1, 4, 0.65)"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
        />

        {/* Concentric Inner Raised Ring */}
        <circle
          cx="60"
          cy="60"
          r="39"
          fill="url(#cameoInnerSheen)"
          stroke="url(#cameoIvoryGold)"
          strokeWidth="1.5"
          strokeOpacity="0.72"
        />
        <circle
          cx="60"
          cy="60"
          r="35.5"
          fill="none"
          stroke="rgba(255, 245, 220, 0.3)"
          strokeWidth="0.8"
          strokeDasharray="2 2.5"
        />

        {/* Central Embossed Cameo Chrysanthemum Motif */}
        <g transform="translate(60, 60)" filter="url(#cameoEmboss)">
          {/* Outer Chrysanthemum Petals */}
          {outerPetals.map((angle, i) => (
            <path
              key={`outer-${i}`}
              d="M0 -6 C3.5 -15, 3 -25, 0 -29 C-3 -25, -3.5 -15, 0 -6 Z"
              fill="url(#cameoIvoryGold)"
              fillOpacity="0.92"
              transform={`rotate(${angle})`}
            />
          ))}

          {/* Inner Layered Chrysanthemum Petals */}
          {innerPetals.map((angle, i) => (
            <path
              key={`inner-${i}`}
              d="M0 -4 C2.8 -11, 2.5 -17, 0 -20 C-2.5 -17, -2.8 -11, 0 -4 Z"
              fill="#FFF8EC"
              fillOpacity="0.96"
              transform={`rotate(${angle})`}
            />
          ))}

          {/* Floral Center Stamen */}
          <circle cx="0" cy="0" r="6.2" fill="#D4AF37" stroke="#FFF9EE" strokeWidth="1.2" />
          <circle cx="0" cy="0" r="2.6" fill="#FFF9EE" />
        </g>
      </svg>
    </button>
  );
}

/**
 * Inner Royal Invitation Card that slides upward out of the Bordeaux pocket
 * Preserves divine blessing header, couple names, Munnar Feb 08 2027 date/venue,
 * and seamlessly enters the full wedding website (countdown, events, .ics, maps).
 */
function InnerInvitationCard({ onEnterSite }) {
  const { bride, groom, general, hero, celebrations } = weddingConfig;
  const mainEvent = celebrations?.events?.[0];

  return (
    <div className="relative w-full h-full rounded-2xl bg-[#FFFDF9] border-2 border-[#D4AF37]/80 shadow-[0_24px_65px_rgba(12,1,4,0.8)] overflow-hidden flex flex-col justify-between text-center select-none">
      {/* Delicate inner double gold frame */}
      <div className="absolute inset-2 sm:inset-2.5 rounded-xl border border-[#C9A24B]/35 pointer-events-none z-10" />

      {/* Subtle Ganesha Watermark */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
        <GaneshaWatermark className="w-48 h-48 sm:w-56 sm:h-56 opacity-[0.045]" />
      </div>

      {/* Top Bordeaux & Gold Header Strip + Cameo Photo */}
      <div className="relative z-10 pt-4 sm:pt-5 px-4 sm:px-6 flex flex-col items-center">
        {/* Sacred Blessing Header */}
        <p className="font-cormorant italic text-xs sm:text-sm text-[#7A1F2B] font-medium tracking-wide mb-2">
          With the divine grace of the Almighty
        </p>

        {/* Cameo Oval Portrait Frame */}
        <div className="relative w-24 h-28 sm:w-28 sm:h-32 rounded-full p-1 bg-gradient-to-b from-[#D4AF37] via-[#F7DF94] to-[#9B7423] shadow-[0_8px_20px_rgba(74,14,23,0.22)] mb-2.5 sm:mb-3">
          <div className="w-full h-full rounded-full overflow-hidden border border-[#FFFDF9] bg-[#3E1D27]">
            <img
              src={hero?.coupleImage || '/images/couple.jpeg'}
              alt={`${groom.firstName} & ${bride.firstName}`}
              className="w-full h-full object-cover object-[center_18%]"
            />
          </div>
        </div>

        {/* Eyebrow */}
        <span className="font-cinzel text-[8.5px] sm:text-[9.5px] tracking-[0.28em] text-[#83495A] uppercase font-semibold">
          ROYAL WEDDING INVITATION
        </span>

        {/* Couple Names */}
        <h2
          className="text-2xl sm:text-3xl text-[#3E1D27] mt-1 mb-0.5 leading-tight font-semibold"
          style={{ fontFamily: "'Playfair Display', 'Cinzel', serif" }}
        >
          {groom.firstName}{' '}
          <span className="italic font-normal text-[#C9A24B]">&amp;</span>{' '}
          {bride.firstName}
        </h2>

        {/* Ornament Divider */}
        <div className="flex items-center justify-center gap-2 my-1.5 sm:my-2 w-full">
          <span className="h-[1px] w-10 sm:w-14 bg-gradient-to-r from-transparent to-[#C9A24B]" />
          <span className="text-[#C9A24B] text-[10px]">✦ ❦ ✦</span>
          <span className="h-[1px] w-10 sm:w-14 bg-gradient-to-l from-transparent to-[#C9A24B]" />
        </div>
      </div>

      {/* Middle Event Details */}
      <div className="relative z-10 px-4 sm:px-6 flex flex-col items-center gap-1.5 text-[#26151B]">
        <div className="flex items-center gap-1.5 text-[11px] sm:text-xs font-cinzel tracking-[0.16em] text-[#4A0E17] font-semibold uppercase">
          <Calendar className="w-3.5 h-3.5 text-[#C9A24B]" />
          <span>{general.weddingDate}</span>
        </div>

        {mainEvent?.time && (
          <p className="font-cormorant italic text-xs sm:text-sm text-[#6A3745]">
            Muhurtham: {mainEvent.time}
          </p>
        )}

        <div className="flex items-center gap-1.5 text-[10.5px] sm:text-xs font-cinzel tracking-[0.14em] text-[#5A464C] uppercase mt-0.5">
          <MapPin className="w-3.5 h-3.5 text-[#C9A24B]" />
          <span>
            {mainEvent?.venueName || 'KDHP Club'}, {general.place}
          </span>
        </div>
      </div>

      {/* Bottom Primary Action Button */}
      <div className="relative z-10 pb-4 sm:pb-5 pt-2 px-4 sm:px-6 flex flex-col items-center">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onEnterSite();
          }}
          className="w-full max-w-[230px] py-2.5 px-5 rounded-full bg-gradient-to-r from-[#4A0E17] via-[#681624] to-[#4A0E17] text-[#F7DF94] border border-[#D4AF37]/80 font-cinzel text-[10px] sm:text-[11px] font-semibold tracking-[0.22em] uppercase shadow-[0_8px_20px_rgba(74,14,23,0.3)] hover:scale-[1.03] active:scale-[0.97] transition-transform flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <span>OPEN INVITATION</span>
          <ChevronDown className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}

/**
 * EnvelopeLoader Component — "Bordeaux Cameo" Luxury Interactive Envelope
 *
 * Interactive Opening Sequence:
 * 1. Initial Closed State:
 *    - Deep royal bordeaux (#4A0E17 to #2E050B) multi-flap 3D envelope with subtle embossed damask floral texture.
 *    - Burgundy/ruby circular cameo wax seal with organic edges & gold/ivory chrysanthemum motif.
 *    - Floating ivory name badge ("ROYAL WEDDING INVITATION", "Rahul & Shivashika", "08 · FEBRUARY · 2027 · MUNNAR", "TAP TO OPEN").
 * 2. Step 1 (Seal & Badge Dissolve):
 *    - Clicking "TAP TO OPEN", the badge, or the wax seal triggers `isOpen = true`.
 *    - Badge and wax seal scale down and fade out with a `canvas-confetti` gold leaf sparkle explosion.
 * 3. Step 2 (Flap Unfolds):
 *    - Top triangular flap rotates upward 180deg (`rotateX(180deg)`) anchored at top (`transformOrigin: 'top center'`).
 *    - Midway through the rotation (at 90deg), z-index switches cleanly behind the envelope pocket.
 * 4. Step 3 (Card Slide-Out):
 *    - Inner invitation card slides vertically upwards (`y: '-75%'`) out of the pocket, scales up to focus (`scale: 1.05`),
 *      and settles prominently in the center viewport.
 * 5. Replay & Enter Controls:
 *    - Elegant "Fold & Close Envelope" button lets guests fold and replay the opening animation anytime.
 *    - "OPEN INVITATION" / "Skip to details ↓" smoothly transitions to the full wedding website.
 */
export default function EnvelopeLoader({ onOpen }) {
  const [isOpen, setIsOpen] = useState(false);
  const [flapOpen, setFlapOpen] = useState(false);
  const [flapBehind, setFlapBehind] = useState(false);
  const [cardSlidOut, setCardSlidOut] = useState(false);
  const [cardSettled, setCardSettled] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);
  const [isFadingOut, setIsFadingOut] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);

  const timersRef = useRef([]);

  const groomName = weddingConfig.groom.firstName || 'Rahul';
  const brideName = weddingConfig.bride.firstName || 'Shivashika';

  const clearAllTimers = useCallback(() => {
    timersRef.current.forEach((t) => clearTimeout(t));
    timersRef.current = [];
  }, []);

  // Lock background page scroll while envelope overlay is visible
  useEffect(() => {
    if (!isDismissed) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isDismissed]);

  useEffect(() => {
    return () => clearAllTimers();
  }, [clearAllTimers]);

  const triggerGoldSparkleBurst = () => {
    try {
      const colors = ['#D4AF37', '#FFF2C6', '#F7DF94', '#8E1B2B', '#FAF7F2'];
      confetti({
        particleCount: 52,
        spread: 75,
        origin: { y: 0.48 },
        colors,
        ticks: 200,
        gravity: 0.9,
        scalar: 1.05,
      });

      const t = setTimeout(() => {
        confetti({
          particleCount: 24,
          angle: 60,
          spread: 55,
          origin: { x: 0.2, y: 0.6 },
          colors,
        });
        confetti({
          particleCount: 24,
          angle: 120,
          spread: 55,
          origin: { x: 0.8, y: 0.6 },
          colors,
        });
      }, 180);
      timersRef.current.push(t);
    } catch (e) {
      console.warn('Confetti error:', e);
    }
  };

  // Trigger opening sequence: Step 1 -> Step 2 -> Step 3
  const handleOpen = (e) => {
    if (e && e.stopPropagation) e.stopPropagation();
    if (isOpen) return;

    clearAllTimers();

    // Step 1: Dissolve seal & floating badge + gold sparkle explosion
    setIsOpen(true);
    triggerGoldSparkleBurst();

    if (soundEnabled) {
      playUnsealAcousticSound();
      try {
        audioController.play();
      } catch (err) {
        console.warn('Audio play error:', err);
      }
    }

    // Step 2: Unfold top triangular flap 180deg
    const tFlap = setTimeout(() => {
      setFlapOpen(true);
    }, 180);

    // Step 3: Card slides vertically upward out of pocket & settles centered
    const tCard = setTimeout(() => {
      setCardSlidOut(true);
    }, 680);

    const tSettle = setTimeout(() => {
      setCardSettled(true);
    }, 1180);

    timersRef.current.push(tFlap, tCard, tSettle);
  };

  // Replay sequence: "Fold & Close Envelope"
  const handleFoldAndClose = (e) => {
    if (e && e.stopPropagation) e.stopPropagation();
    clearAllTimers();

    // Reverse Step 3: Card slides back inside pocket
    setCardSettled(false);
    const tSlideIn = setTimeout(() => {
      setCardSlidOut(false);
    }, 120);

    // Reverse Step 2: Flap folds back down over pocket
    const tFlapClose = setTimeout(() => {
      setFlapOpen(false);
    }, 620);

    // Midway switch flap z-index back in front of pocket
    const tFlapFront = setTimeout(() => {
      setFlapBehind(false);
    }, 950);

    // Reverse Step 1: Restore wax seal & floating badge
    const tRestore = setTimeout(() => {
      setIsOpen(false);
    }, 1250);

    timersRef.current.push(tSlideIn, tFlapClose, tFlapFront, tRestore);
  };

  // Smooth transition into the full wedding invitation website
  const handleEnterWebsite = () => {
    clearAllTimers();
    setIsFadingOut(true);
    const tDismiss = setTimeout(() => {
      setIsDismissed(true);
      if (onOpen) onOpen();
    }, 650);
    timersRef.current.push(tDismiss);
  };

  if (isDismissed) return null;

  return (
    <AnimatePresence>
      <motion.div
        key="bordeaux-cameo-envelope-screen"
        initial={{ opacity: 1 }}
        animate={
          isFadingOut
            ? { opacity: 0, scale: 0.96, filter: 'blur(6px)' }
            : { opacity: 1, scale: 1, filter: 'blur(0px)' }
        }
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden select-none px-4 py-6"
        style={{
          background:
            'radial-gradient(ellipse at 50% 42%, #4A0E17 0%, #370810 50%, #2E050B 100%)',
        }}
      >
        {/* Subtle Backdrop Damask Texture */}
        <BordeauxDamaskOverlay idPrefix="backdrop" opacity={0.14} />

        {/* Ambient Warm Candlelight Radial Glow */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[360px] h-[360px] sm:w-[500px] sm:h-[500px] rounded-full bg-[#D4AF37]/10 blur-3xl" />
        </div>

        {/* Outer Gold Hairline Frame & Corner Brackets */}
        <div className="absolute inset-3 sm:inset-5 border border-[#D4AF37]/25 rounded-2xl sm:rounded-3xl pointer-events-none z-10" />
        <div className="absolute top-5 left-5 sm:top-7 sm:left-7 w-4 h-4 border-t border-l border-[#D4AF37]/60 pointer-events-none z-10" />
        <div className="absolute top-5 right-5 sm:top-7 sm:right-7 w-4 h-4 border-t border-r border-[#D4AF37]/60 pointer-events-none z-10" />
        <div className="absolute bottom-5 left-5 sm:bottom-7 sm:left-7 w-4 h-4 border-b border-l border-[#D4AF37]/60 pointer-events-none z-10" />
        <div className="absolute bottom-5 right-5 sm:bottom-7 sm:right-7 w-4 h-4 border-b border-r border-[#D4AF37]/60 pointer-events-none z-10" />

        {/* 3D PERSPECTIVE ENVELOPE STAGE */}
        <div
          className="relative w-full max-w-[344px] xs:max-w-[366px] sm:max-w-[400px] h-[460px] sm:h-[520px] z-20 flex items-center justify-center"
          style={{ perspective: '1200px' }}
        >
          {/* Envelope Assembly shifts gracefully downward as the card slides out so card settles centered */}
          <motion.div
            animate={
              cardSlidOut
                ? { y: '34%', scale: 0.94 }
                : { y: '0%', scale: 1 }
            }
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full h-full"
            style={{ perspective: '1200px' }}
          >
            {/* 1. ENVELOPE BACK BASE & SILK CAVITY LINING */}
            <div
              className="absolute inset-0 rounded-2xl border border-[#D4AF37]/35 overflow-hidden"
              style={{
                zIndex: 1,
                background: 'linear-gradient(160deg, #4A0E17 0%, #380810 55%, #2E050B 100%)',
                boxShadow:
                  '0 28px 60px rgba(8, 0, 2, 0.85), inset 0 1px 1px rgba(255, 225, 225, 0.15)',
              }}
            >
              <BordeauxDamaskOverlay idPrefix="env-back" opacity={0.28} />

              {/* Champagne / Ivory Silk Interior Lining */}
              <div
                className="absolute inset-2.5 sm:inset-3 rounded-xl shadow-inner overflow-hidden"
                style={{
                  background:
                    'radial-gradient(ellipse at 50% 35%, #FFFDF9 0%, #F7EFE2 55%, #EAD9C0 100%)',
                }}
              >
                <div
                  className="absolute inset-0 opacity-20 pointer-events-none"
                  style={{
                    backgroundImage:
                      'radial-gradient(circle at 50% 50%, #C9A24B 1px, transparent 1px)',
                    backgroundSize: '18px 18px',
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/20 pointer-events-none" />
              </div>
            </div>

            {/* 2. INNER INVITATION CARD (Translates upwards out of pocket & scales up to 1.05) */}
            <motion.div
              initial={{ y: '4%', scale: 0.94, opacity: 0.98 }}
              animate={
                cardSettled
                  ? { y: '-48%', scale: 1.05, opacity: 1 }
                  : cardSlidOut
                  ? { y: '-76%', scale: 1.01, opacity: 1 }
                  : { y: '4%', scale: 0.94, opacity: 0.98 }
              }
              transition={{
                duration: cardSettled ? 0.65 : 0.85,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{ zIndex: cardSettled ? 36 : 12 }}
              className="absolute inset-x-3 sm:inset-x-4 top-3 bottom-3"
            >
              <InnerInvitationCard onEnterSite={handleEnterWebsite} />
            </motion.div>

            {/* 3. MULTI-FLAP ENVELOPE POCKET (Side Angled Triangular Flaps & Bottom Pocket) */}
            <div
              className="absolute inset-0 pointer-events-none rounded-2xl overflow-hidden"
              style={{
                zIndex: 20,
                filter: 'drop-shadow(0 -6px 14px rgba(10, 1, 3, 0.55))',
              }}
            >
              <svg
                className="w-full h-full"
                viewBox="0 0 400 520"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                preserveAspectRatio="none"
              >
                <defs>
                  <linearGradient id="leftSideFlap" x1="0%" y1="0%" x2="100%" y2="50%">
                    <stop offset="0%" stopColor="#4A0E17" />
                    <stop offset="100%" stopColor="#2E050B" />
                  </linearGradient>
                  <linearGradient id="rightSideFlap" x1="100%" y1="0%" x2="0%" y2="50%">
                    <stop offset="0%" stopColor="#460C15" />
                    <stop offset="100%" stopColor="#2B040A" />
                  </linearGradient>
                  <linearGradient id="bottomPocketFlap" x1="50%" y1="0%" x2="50%" y2="100%">
                    <stop offset="0%" stopColor="#52101A" />
                    <stop offset="55%" stopColor="#3C0911" />
                    <stop offset="100%" stopColor="#270409" />
                  </linearGradient>
                  <filter id="flapShadow" x="-15%" y="-15%" width="130%" height="130%">
                    <feDropShadow dx="0" dy="-3" stdDeviation="4" floodColor="rgba(8, 0, 2, 0.7)" />
                  </filter>
                </defs>

                {/* Left Angled Triangular Flap */}
                <polygon
                  points="0,0 205,258 0,520"
                  fill="url(#leftSideFlap)"
                  filter="url(#flapShadow)"
                />
                {/* Inner bevel highlight on left flap edge */}
                <line
                  x1="0"
                  y1="0"
                  x2="205"
                  y2="258"
                  stroke="rgba(255, 225, 225, 0.14)"
                  strokeWidth="1.2"
                />

                {/* Right Angled Triangular Flap */}
                <polygon
                  points="400,0 195,258 400,520"
                  fill="url(#rightSideFlap)"
                  filter="url(#flapShadow)"
                />
                {/* Inner bevel highlight on right flap edge */}
                <line
                  x1="400"
                  y1="0"
                  x2="195"
                  y2="258"
                  stroke="rgba(255, 225, 225, 0.14)"
                  strokeWidth="1.2"
                />

                {/* Bottom Pocket Flap */}
                <polygon
                  points="0,520 200,228 400,520"
                  fill="url(#bottomPocketFlap)"
                  filter="url(#flapShadow)"
                />
                {/* Subtle gold seam bevel along bottom pocket V-folds */}
                <polyline
                  points="0,520 200,228 400,520"
                  stroke="#D4AF37"
                  strokeOpacity="0.45"
                  strokeWidth="1.2"
                  fill="none"
                />
                <polyline
                  points="2,520 200,231 398,520"
                  stroke="rgba(255, 240, 210, 0.16)"
                  strokeWidth="0.9"
                  fill="none"
                />
              </svg>

              {/* Embossed Damask Texture on Pocket Flaps */}
              <div className="absolute inset-x-0 bottom-0 h-[62%] overflow-hidden pointer-events-none">
                <BordeauxDamaskOverlay idPrefix="pocket-damask" opacity={0.24} />
              </div>
            </div>

            {/* 4. TOP FOLDING TRIANGULAR FLAP (3D Perspective rotateX: 180deg) */}
            <motion.div
              initial={{ rotateX: 0 }}
              animate={{ rotateX: flapOpen ? 180 : 0 }}
              transition={{
                duration: 0.85,
                ease: [0.22, 1, 0.36, 1],
              }}
              onUpdate={(latest) => {
                if (typeof latest.rotateX === 'number') {
                  if (latest.rotateX >= 90 && !flapBehind) {
                    setFlapBehind(true);
                  } else if (latest.rotateX < 90 && flapBehind && !flapOpen) {
                    setFlapBehind(false);
                  }
                }
              }}
              style={{
                transformOrigin: 'top center',
                transformStyle: 'preserve-3d',
                zIndex: flapBehind ? 5 : 30,
              }}
              className="absolute inset-x-0 top-0 h-[48%] pointer-events-none"
            >
              {/* FRONT FACE OF TOP FLAP (Visible when closed) */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                  clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                  background: 'linear-gradient(175deg, #54101B 0%, #420A13 55%, #2E050B 100%)',
                  boxShadow: '0 10px 26px rgba(10, 1, 3, 0.65)',
                }}
              >
                <BordeauxDamaskOverlay idPrefix="top-flap" opacity={0.3} />

                {/* Subtle Gold & Inner Bevel Trim along V-edges */}
                <svg
                  className="absolute inset-0 w-full h-full pointer-events-none"
                  viewBox="0 0 400 250"
                  fill="none"
                  preserveAspectRatio="none"
                >
                  <polyline
                    points="2,0 200,247 398,0"
                    stroke="#D4AF37"
                    strokeOpacity="0.55"
                    strokeWidth="1.5"
                    fill="none"
                  />
                  <polyline
                    points="8,0 200,240 392,0"
                    stroke="rgba(255, 240, 215, 0.16)"
                    strokeWidth="0.9"
                    fill="none"
                  />
                </svg>
              </div>

              {/* BACK FACE OF TOP FLAP (Visible once rotated 180deg upward) */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{
                  transform: 'rotateX(180deg)',
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                  clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                  background:
                    'radial-gradient(ellipse at 50% 35%, #FFFDF9 0%, #F5ECE0 58%, #E6D2B5 100%)',
                  boxShadow: 'inset 0 4px 14px rgba(46, 5, 11, 0.18)',
                }}
              >
                <div
                  className="absolute inset-0 opacity-20 pointer-events-none"
                  style={{
                    backgroundImage:
                      'radial-gradient(circle at 50% 50%, #C9A24B 1.1px, transparent 1.1px)',
                    backgroundSize: '18px 18px',
                  }}
                />
                <svg
                  className="absolute inset-0 w-full h-full pointer-events-none"
                  viewBox="0 0 400 250"
                  fill="none"
                  preserveAspectRatio="none"
                >
                  <polyline
                    points="4,0 200,245 396,0"
                    stroke="#C9A24B"
                    strokeOpacity="0.65"
                    strokeWidth="1.6"
                    fill="none"
                  />
                </svg>
              </div>
            </motion.div>

            {/* 5. BURGUNDY CAMEO WAX SEAL & FLOATING IVORY NAME BADGE */}
            <AnimatePresence>
              {!isOpen && (
                <motion.div
                  key="seal-and-badge-overlay"
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.72, filter: 'blur(4px)' }}
                  transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                  style={{ zIndex: 40 }}
                  className="absolute inset-x-0 top-[39%] flex flex-col items-center pointer-events-auto"
                >
                  {/* Burgundy Cameo Chrysanthemum Wax Seal sitting right over the flap apex */}
                  <div className="relative z-20 -mb-6 sm:-mb-7">
                    <BordeauxCameoWaxSeal onClick={handleOpen} />
                  </div>

                  {/* Floating Ivory / Off-White Name Badge overlapping below the seal */}
                  <div
                    onClick={handleOpen}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') handleOpen(e);
                    }}
                    className="relative z-10 w-[85%] max-w-[304px] bg-[#FAF7F2] rounded-xl border border-[#D4AF37] pt-8 pb-4 px-4 sm:px-5 text-center shadow-[0_16px_38px_rgba(12,1,4,0.65)] cursor-pointer group hover:shadow-[0_20px_44px_rgba(212,175,55,0.28)] transition-all duration-300"
                  >
                    {/* Subtle inner hairline gold border */}
                    <div className="absolute inset-1.5 rounded-lg border border-[#D4AF37]/35 pointer-events-none" />

                    {/* Subtitle */}
                    <p className="font-cinzel text-[9px] sm:text-[10px] tracking-[0.24em] text-[#7A1F2B] uppercase font-semibold mb-1.5">
                      ROYAL WEDDING INVITATION
                    </p>

                    {/* Couple Names with italic ampersand */}
                    <h1
                      className="text-2xl sm:text-[27px] text-[#3B0A12] leading-tight tracking-wide font-semibold"
                      style={{ fontFamily: "'Playfair Display', 'Cinzel', serif" }}
                    >
                      {groomName}{' '}
                      <span className="italic font-normal text-[#B68E37] px-0.5">&amp;</span>{' '}
                      {brideName}
                    </h1>

                    {/* Subtle Gold Hairline Divider */}
                    <div className="flex items-center justify-center gap-2 my-2">
                      <span className="w-8 h-[1px] bg-gradient-to-r from-transparent to-[#D4AF37]" />
                      <span className="text-[#C9A24B] text-[9px]">✦</span>
                      <span className="w-8 h-[1px] bg-gradient-to-l from-transparent to-[#D4AF37]" />
                    </div>

                    {/* Date & Venue */}
                    <p className="font-cinzel text-[9px] sm:text-[10px] tracking-[0.2em] text-[#5A3940] font-semibold uppercase mb-3">
                      08 · FEBRUARY · 2027 · MUNNAR
                    </p>

                    {/* Interactive Dark Bordeaux Capsule Pill: "TAP TO OPEN" */}
                    <div className="inline-flex items-center justify-center">
                      <motion.span
                        animate={{
                          boxShadow: [
                            '0 6px 16px rgba(46,5,11,0.45), 0 0 0px rgba(212,175,55,0)',
                            '0 6px 20px rgba(46,5,11,0.55), 0 0 14px rgba(212,175,55,0.45)',
                            '0 6px 16px rgba(46,5,11,0.45), 0 0 0px rgba(212,175,55,0)',
                          ],
                        }}
                        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                        className="relative inline-flex items-center gap-2 px-5 py-2 rounded-full bg-gradient-to-r from-[#4A0E17] via-[#621420] to-[#4A0E17] border border-[#D4AF37]/80 group-hover:scale-105 group-active:scale-95 transition-transform"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#F7DF94] animate-ping" />
                        <span className="font-cinzel text-[9.5px] sm:text-[10.5px] tracking-[0.26em] font-semibold uppercase text-[#F7DF94]">
                          TAP TO OPEN
                        </span>
                      </motion.span>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* FLOATING "FOLD & CLOSE ENVELOPE" REPLAY BUTTON (Appears when card has settled) */}
        <AnimatePresence>
          {cardSettled && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.4, delay: 0.15 }}
              className="relative z-40 mt-4 sm:mt-5"
            >
              <button
                type="button"
                onClick={handleFoldAndClose}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#2E050B]/90 hover:bg-[#4A0E17] text-[#F7DF94] border border-[#D4AF37]/55 shadow-[0_8px_20px_rgba(0,0,0,0.55)] backdrop-blur-md font-cinzel text-[10px] sm:text-[11px] tracking-[0.2em] uppercase transition-all hover:scale-105 active:scale-95 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Fold &amp; Close Envelope</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* BOTTOM CORNER CONTROLS: AUDIO MUTE & SKIP */}
        <div className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setSoundEnabled((prev) => {
                const next = !prev;
                if (!next && audioController.isPlaying) {
                  audioController.pause();
                }
                return next;
              });
            }}
            className="text-[#FAF7F2]/80 hover:text-[#F7DF94] text-xs px-2.5 py-1.5 rounded-full bg-[#2E050B]/80 border border-white/15 hover:border-[#D4AF37]/50 backdrop-blur-md transition-colors flex items-center gap-1.5 cursor-pointer"
            style={{ fontFamily: "'Cinzel', serif" }}
            title={soundEnabled ? 'Mute sound' : 'Enable sound'}
          >
            {soundEnabled ? (
              <>
                <Volume2 className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span className="text-[9.5px]">SOUND ON</span>
              </>
            ) : (
              <>
                <VolumeX className="w-3.5 h-3.5" />
                <span className="text-[9.5px]">MUTED</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleEnterWebsite();
            }}
            className="px-3.5 sm:px-4 py-1.5 rounded-full bg-white/10 hover:bg-white/15 text-[#FAF7F2] border border-white/20 hover:border-[#D4AF37]/55 backdrop-blur-md text-[10px] sm:text-[11px] tracking-[0.2em] uppercase transition-all duration-300 cursor-pointer"
            style={{ fontFamily: "'Cinzel', serif" }}
          >
            Skip to details ↓
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
