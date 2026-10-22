import React from 'react';
import { motion } from 'framer-motion';
import weddingConfig from '../config/weddingConfig';

/**
 * Hero Component (Bespoke Grape Brown & Gold Royal Invitation)
 * Modern, high-end editorial wedding layout:
 * - Clean luxury header without temple gopuram or hanging brass lamps.
 * - Prominently features the Groom's and Bride's names (Rahul & Shivashika)
 *   directly paired with their royal couple portrait photo.
 * - Sized and styled so names, date, and couple photo are immediately visible
 *   upon opening the envelope without requiring scrolling.
 */
export default function Hero() {
  const { bride, groom, general, hero } = weddingConfig;

  return (
    <section className="relative w-full min-h-[92svh] sm:min-h-screen flex flex-col items-center justify-between overflow-hidden bg-[#FAF7F2] pt-6 sm:pt-10 pb-8 sm:pb-12 px-4">
      {/* Atmospheric Soft Off-White Silk Radial Glow */}
      <div className="absolute inset-0 bg-radial from-[#FFFDF9] via-[#FAF7F2] to-[#F5EFE6] pointer-events-none" />

      {/* Subtle Golden Vignette Border Inset with Curved Crown */}
      <div className="absolute inset-2 sm:inset-4 border border-[#C9A24B]/35 rounded-t-[48px] sm:rounded-t-[80px] rounded-b-2xl pointer-events-none z-10" />

      {/* Decorative Corner Filigree Accents */}
      <div className="absolute top-4 left-4 sm:top-6 sm:left-6 w-5 h-5 border-t-2 border-l-2 border-[#C9A24B]/70 rounded-tl pointer-events-none z-10" />
      <div className="absolute top-4 right-4 sm:top-6 sm:right-6 w-5 h-5 border-t-2 border-r-2 border-[#C9A24B]/70 rounded-tr pointer-events-none z-10" />

      {/* Central Content Container: Names & Photo immediately visible */}
      <div className="relative z-20 w-full max-w-xl mx-auto flex flex-col items-center text-center mt-2 sm:mt-4">
        {/* Top Royal Crest & Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="flex flex-col items-center mb-1 sm:mb-2"
        >
          {/* Delicate Gold Floral Motif */}
          <div className="flex items-center gap-2 mb-1">
            <span className="w-6 sm:w-10 h-[1px] bg-gradient-to-r from-transparent to-[#C9A24B]" />
            <span className="font-serif text-[#C9A24B] text-xs sm:text-sm tracking-widest">✦ ❦ ✦</span>
            <span className="w-6 sm:w-10 h-[1px] bg-gradient-to-l from-transparent to-[#C9A24B]" />
          </div>

          <span className="font-cinzel text-[10px] sm:text-[11.5px] uppercase tracking-[0.32em] text-[#83495A] font-semibold">
            {hero.eyebrow || 'A CELEBRATION OF LOVE'}
          </span>
          <span className="font-script text-xl sm:text-2xl text-[#C9A24B] mt-0.5 leading-none">
            Together with our families
          </span>
        </motion.div>

        {/* Groom & Bride Names in Regal Marcellus Typography */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="my-2 sm:my-3"
        >
          <h1 className="font-marcellus text-3xl sm:text-4xl md:text-5xl text-[#3E1D27] leading-[1.15] tracking-wide font-normal">
            <span>{groom.firstName}</span>
            <span className="inline-block font-script text-2xl sm:text-3xl md:text-4xl text-[#C9A24B] mx-2 align-middle">
              &amp;
            </span>
            <span>{bride.firstName}</span>
          </h1>
          <p className="font-cinzel text-[9.5px] sm:text-[11px] tracking-[0.28em] text-[#83495A]/90 uppercase mt-1 font-semibold">
            Groom &amp; Bride
          </p>
        </motion.div>

        {/* Date & Location Pill */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1 sm:py-1.5 rounded-full bg-[#3E1D27] text-[#FAF7F2] border border-[#C9A24B]/70 shadow-[0_4px_16px_rgba(62,29,39,0.2)] mb-4 sm:mb-5"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#F7DF94] animate-pulse" />
          <span className="font-cinzel text-[10px] sm:text-[11px] tracking-[0.22em] font-medium text-[#F7DF94]">
            {general.heroDateLine}
          </span>
        </motion.div>

        {/* Prominent Arched Gold Portal Frame for the Couple Photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-[260px] xs:w-[280px] sm:w-[320px] md:w-[340px] aspect-[3/4] mx-auto rounded-t-[130px] sm:rounded-t-[160px] rounded-b-2xl p-1.5 bg-gradient-to-b from-[#C9A24B] via-[#E2BA55] to-[#4A232E] shadow-[0_16px_40px_rgba(62,29,39,0.28)]"
        >
          {/* Inner concentric off-white silk matting */}
          <div className="w-full h-full rounded-t-[124px] sm:rounded-t-[154px] rounded-b-[12px] p-1 bg-[#FAF7F2] overflow-hidden">
            <div className="relative w-full h-full rounded-t-[120px] sm:rounded-t-[150px] rounded-b-[10px] overflow-hidden bg-[#3E1D27]">
              {/* Couple Image with Rahul & Shivashika */}
              <img
                src={hero.coupleImage}
                alt={`${groom.firstName} & ${bride.firstName}`}
                className="w-full h-full object-cover object-[center_18%] transform transition-transform duration-1000 hover:scale-105"
                loading="eager"
              />
              {/* Soft Gradient Vignette at bottom */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#230E16]/80 via-transparent to-transparent pointer-events-none" />

              {/* In-photo caption */}
              <div className="absolute bottom-2.5 sm:bottom-3 inset-x-0 text-center pointer-events-none">
                <span className="font-script text-xl sm:text-2xl text-[#F7DF94] drop-shadow-md">
                  Together Forever
                </span>
              </div>
            </div>
          </div>

          {/* Decorative Corner Flourishes on Bottom */}
          <div className="absolute -bottom-2 -left-2 w-6 h-6 border-b-2 border-l-2 border-[#C9A24B] rounded-bl-lg" />
          <div className="absolute -bottom-2 -right-2 w-6 h-6 border-b-2 border-r-2 border-[#C9A24B] rounded-br-lg" />
        </motion.div>
      </div>

      {/* Scroll indicator cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.8 }}
        className="relative z-20 flex flex-col items-center gap-1 mt-4 sm:mt-6 text-center pointer-events-none"
      >
        <span className="font-cinzel text-[8.5px] sm:text-[9.5px] tracking-[0.3em] text-[#83495A] uppercase">
          SCROLL TO EXPLORE
        </span>
        <div className="w-[1.5px] h-6 sm:h-7 bg-gradient-to-b from-[#C9A24B] to-transparent animate-pulse" />
      </motion.div>
    </section>
  );
}
