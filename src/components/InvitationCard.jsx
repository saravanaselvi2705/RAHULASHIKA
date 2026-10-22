import React from 'react';
import { motion } from 'framer-motion';
import DiyaIcon from './DiyaIcon';
import GaneshaWatermark from './GaneshaWatermark';
import weddingConfig from '../config/weddingConfig';

/**
 * InvitationCard Component (Section 2)
 * Centered luxury ivory card with Lord Ganesha watermark, traditional auspicious blessings,
 * bride & groom parentage and heritage details, and bottom gold diya divider.
 */
export default function InvitationCard() {
  const { bride, groom, invitationCard } = weddingConfig;

  return (
    <section className="relative z-10 px-4 sm:px-6 py-16 sm:py-20 max-w-xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative bg-[#FFFDF9] rounded-2xl border border-[rgba(201,162,75,0.35)] shadow-[0_12px_40px_rgba(74,14,21,0.06)] px-6 sm:px-10 py-12 sm:py-16 text-center overflow-hidden"
      >
        {/* Subtle inner gold frame inset */}
        <div className="absolute inset-2 sm:inset-2.5 rounded-xl border border-[rgba(201,162,75,0.18)] pointer-events-none" />

        {/* Lord Ganesha Line-Art Watermark centered behind the card text */}
        {invitationCard.showGaneshaWatermark && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
            <GaneshaWatermark className="w-64 h-64 sm:w-80 sm:h-80 opacity-[0.06] select-none" />
          </div>
        )}

        {/* Card Content */}
        <div className="relative z-10 flex flex-col items-center">
          {/* Top Blessing */}
          <p className="font-cormorant italic font-medium text-[#7A1F2B] text-xl sm:text-2xl mb-3 tracking-wide">
            {invitationCard.blessingText}
          </p>

          {/* Bride Parents */}
          <h2 className="font-marcellus text-xl sm:text-2xl text-[#4A0E14] mb-1 font-normal tracking-[0.02em]">
            {bride.parents}
          </h2>

          {/* Bride Address */}
          <p className="font-cormorant text-sm sm:text-base text-[#614B36] mb-6 sm:mb-7">
            {bride.address}
          </p>

          {/* Invitation Lead Text */}
          <p className="font-cormorant text-lg sm:text-[1.25rem] text-[#2A1810] leading-relaxed max-w-md mx-auto mb-6">
            {invitationCard.leadText}
          </p>

          {/* Bride Name & Grandparents */}
          <div className="my-2">
            <h3 className="font-marcellus text-3xl sm:text-4xl text-[#4A0E14] tracking-wide mb-1 font-normal">
              {bride.fullName}
            </h3>
            {bride.grandparents && (
              <p className="font-cormorant italic text-xs sm:text-sm text-[#7A6650] max-w-sm mx-auto leading-snug">
                {bride.grandparents}
              </p>
            )}
          </div>

          {/* Gold Spaced Divider: • WITH • */}
          <div className="my-4 sm:my-5 flex items-center justify-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#7A1F2B]" />
            <span className="font-cinzel text-xs sm:text-[13px] tracking-[0.38em] text-[#C9A24B] uppercase font-semibold px-2">
              {invitationCard.withDividerText}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#7A1F2B]" />
          </div>

          {/* Groom Name, Parents & Grandparents */}
          <div className="mb-4">
            <h3 className="font-marcellus text-3xl sm:text-4xl text-[#4A0E14] tracking-wide mb-1 font-normal">
              {groom.fullName}
            </h3>
            <p className="font-cormorant italic text-base sm:text-lg text-[#5C4630] mb-1">
              {groom.parents}
            </p>
            {groom.grandparents && (
              <p className="font-cormorant italic text-xs sm:text-sm text-[#7A6650] max-w-sm mx-auto leading-snug mb-1">
                {groom.grandparents}
              </p>
            )}
            {groom.address && (
              <p className="font-cormorant text-xs sm:text-sm text-[#7A6650]">
                {groom.address}
              </p>
            )}
          </div>

          {/* Bottom Ornament: Diya flanked by two thin gold horizontal lines */}
          <div className="w-full flex items-center justify-center gap-3 mt-6 pt-2">
            <div className="h-[1px] w-16 sm:w-24 bg-gradient-to-r from-transparent via-[#C9A24B] to-[#C9A24B]/30" />
            <DiyaIcon className="w-6 h-6 text-[#C9A24B]" color="#C9A24B" flameColor="#F7DF94" />
            <div className="h-[1px] w-16 sm:w-24 bg-gradient-to-l from-transparent via-[#C9A24B] to-[#C9A24B]/30" />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
