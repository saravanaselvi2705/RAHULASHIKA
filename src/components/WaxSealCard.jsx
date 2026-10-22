import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import GaneshaWatermark from './GaneshaWatermark';
import DiyaIcon from './DiyaIcon';
import weddingConfig from '../config/weddingConfig';

/**
 * WaxSealCard Component
 * Recreates the "A day written in the stars" golden wax-seal card from the reference image.
 * Tapping the card flips or reveals the formal auspicious invitation card with
 * Lord Ganesha watermark, parental blessings, and bride & groom lineage.
 */
export default function WaxSealCard() {
  const [isRevealed, setIsRevealed] = useState(false);
  const { bride, groom, waxSealCard } = weddingConfig;

  return (
    <section className="relative w-full py-16 sm:py-20 px-4 bg-[#FAF7F2] overflow-hidden">
      <div className="relative z-10 max-w-xl mx-auto text-center">
        {/* Top Motif */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex justify-center mb-2"
        >
          <div className="w-8 h-8 rounded-full bg-[#EFE6D7] border border-[#C9A24B]/40 flex items-center justify-center text-[#C9A24B]">
            ✦
          </div>
        </motion.div>

        {/* Script: Save the date */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-script text-3xl sm:text-4xl text-[#83495A] mb-1"
        >
          {waxSealCard.badge}
        </motion.p>

        {/* Title: A day written in the stars */}
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="font-marcellus text-3xl sm:text-4xl text-[#3E1D27] mb-2 font-normal tracking-wide"
        >
          {waxSealCard.title}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="font-cinzel text-xs sm:text-[12px] tracking-[0.24em] text-[#83495A] uppercase mb-8"
        >
          {isRevealed ? 'Tap to close invitation' : waxSealCard.subtitle}
        </motion.p>

        {/* Interactive Wax Sealed Card / Envelope */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="relative max-w-md mx-auto"
        >
          <AnimatePresence mode="wait">
            {!isRevealed ? (
              /* Front Sealed Envelope State (Matches Golden Envelope in Reference Image) */
              <motion.div
                key="sealed"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                onClick={() => setIsRevealed(true)}
                className="relative cursor-pointer group bg-gradient-to-br from-[#E8CA85] via-[#DDB663] to-[#B88E37] rounded-2xl p-6 sm:p-8 text-center shadow-[0_15px_35px_rgba(62,29,39,0.15)] border border-[#FFEAA7]/60 transition-transform duration-300 hover:scale-[1.02]"
              >
                {/* Inner Card Border Rim */}
                <div className="absolute inset-2 sm:inset-3 rounded-xl border border-[#FAF7F2]/40 pointer-events-none" />

                {/* Shimmer overlay */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-white/0 via-white/20 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

                {/* Golden Envelope Lines */}
                <div className="py-8 flex flex-col items-center justify-center">
                  {/* Wax Seal Badge in center */}
                  <div className="w-16 h-16 sm:w-18 sm:h-18 rounded-full wax-seal-badge border-2 border-[#FFEAA7] flex items-center justify-center text-[#F7DF94] shadow-[0_8px_20px_rgba(62,29,39,0.35)] group-hover:scale-110 transition-transform duration-300 mb-4">
                    <span className="font-cinzel text-sm sm:text-base font-bold tracking-wider">
                      S & R
                    </span>
                  </div>

                  <span className="font-cinzel text-xs sm:text-sm tracking-[0.24em] font-bold text-[#230E16] uppercase drop-shadow-sm">
                    CLICK TO VIEW INVITATION
                  </span>
                  <span className="font-cormorant italic text-sm text-[#3E1D27]/80 mt-1">
                    With parental blessings & ceremonies
                  </span>
                </div>
              </motion.div>
            ) : (
              /* Opened / Unveiled Auspicious Formal Card */
              <motion.div
                key="opened"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="relative bg-[#FFFDF9] rounded-2xl border border-[#C9A24B]/50 p-6 sm:p-10 shadow-[0_16px_45px_rgba(62,29,39,0.1)] text-center overflow-hidden"
              >
                {/* Double Inset Gold Border */}
                <div className="absolute inset-2 sm:inset-3 rounded-xl border border-[#C9A24B]/25 pointer-events-none" />

                {/* Lord Ganesha Line Art Watermark */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
                  <GaneshaWatermark className="w-64 h-64 sm:w-72 sm:h-72 opacity-[0.06]" />
                </div>

                <div className="relative z-10">
                  {/* Blessing Line */}
                  <p className="font-script text-2xl sm:text-3xl text-[#83495A] mb-2">
                    {waxSealCard.blessingText}
                  </p>

                  {/* Bride's Parents & Address */}
                  <h3 className="font-marcellus text-lg sm:text-xl text-[#3E1D27] font-semibold">
                    {bride.parents}
                  </h3>
                  <p className="font-cormorant text-xs sm:text-sm text-[#6A3745] mb-4">
                    {bride.address}
                  </p>

                  {/* Cordial Invitation */}
                  <p className="font-cormorant text-base sm:text-lg text-[#26151B] leading-relaxed max-w-sm mx-auto mb-4">
                    {waxSealCard.leadText}
                  </p>

                  {/* Bride Name */}
                  <h4 className="font-marcellus text-2xl sm:text-3xl text-[#3E1D27] tracking-wide">
                    {bride.fullName}
                  </h4>
                  {bride.grandparents && (
                    <p className="font-cormorant italic text-xs text-[#83495A] mb-3">
                      {bride.grandparents}
                    </p>
                  )}

                  {/* Divider: • WITH • */}
                  <div className="my-3 flex items-center justify-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#83495A]" />
                    <span className="font-cinzel text-xs tracking-[0.3em] text-[#C9A24B] uppercase font-bold">
                      {waxSealCard.withDividerText}
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#83495A]" />
                  </div>

                  {/* Groom Name */}
                  <h4 className="font-marcellus text-2xl sm:text-3xl text-[#3E1D27] tracking-wide">
                    {groom.fullName}
                  </h4>
                  <p className="font-cormorant text-sm sm:text-base text-[#562B37] mt-0.5">
                    Son of {groom.parents}
                  </p>
                  {groom.grandparents && (
                    <p className="font-cormorant italic text-xs text-[#83495A] mb-2">
                      {groom.grandparents}
                    </p>
                  )}

                  {/* Bottom ornament */}
                  <div className="flex items-center justify-center gap-3 mt-6 pt-2 border-t border-[#C9A24B]/20">
                    <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-[#C9A24B]" />
                    <DiyaIcon className="w-5 h-5 text-[#C9A24B]" color="#C9A24B" flameColor="#FFEAA7" />
                    <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-[#C9A24B]" />
                  </div>

                  {/* Close / Collapse button */}
                  <button
                    type="button"
                    onClick={() => setIsRevealed(false)}
                    className="mt-5 font-cinzel text-[11px] tracking-[0.2em] uppercase text-[#83495A] hover:text-[#3E1D27] transition-colors underline underline-offset-4"
                  >
                    Close Invitation ✕
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
