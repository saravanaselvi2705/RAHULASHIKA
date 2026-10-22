import React from 'react';
import { motion } from 'framer-motion';
import DiyaIcon from './DiyaIcon';
import BlessingsButton from './BlessingsButton';
import TempleGopuramArch from './TempleGopuramArch';
import weddingConfig from '../config/weddingConfig';

/**
 * Footer Component
 * Grand Finale in rich Grape Brown (#3E1D27 / #230E16) with gold details,
 * temple archway, couple portrait, shower blessings button, compliments, and phone contact.
 */
export default function Footer() {
  const { footer, bride, groom, general, hero } = weddingConfig;

  return (
    <footer className="relative w-full grape-gradient text-[#FAF7F2] pt-16 sm:pt-20 pb-14 px-4 text-center overflow-hidden border-t-2 border-[#C9A24B]">
      {/* Temple Gopuram Arch Motif */}
      <TempleGopuramArch className="opacity-40 -mt-10 mb-2" />

      {/* Subtle Star Matrix */}
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 50% 50%, #F7DF94 1px, transparent 1px)`,
          backgroundSize: '24px 24px',
        }}
      />

      <div className="relative z-10 max-w-xl mx-auto flex flex-col items-center">
        {/* Couple Portrait in Arched Gold Frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative w-44 sm:w-52 aspect-[3/4] rounded-t-full rounded-b-xl p-1 bg-gradient-to-b from-[#C9A24B] to-[#FAF7F2]/40 shadow-[0_12px_30px_rgba(0,0,0,0.5)] mb-6 overflow-hidden"
        >
          <img
            src={hero.coupleImage}
            alt={`${bride.firstName} & ${groom.firstName}`}
            className="w-full h-full object-cover object-[center_20%] rounded-t-full rounded-b-lg"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#230E16]/80 via-transparent to-transparent pointer-events-none" />
        </motion.div>

        {/* Couple Names in Gold */}
        <h2 className="font-marcellus text-3xl sm:text-4xl text-[#F7DF94] tracking-wide mb-1">
          {bride.firstName.toUpperCase()} & {groom.firstName.toUpperCase()}
        </h2>

        {/* Date and Time Line */}
        <p className="font-cinzel text-xs sm:text-sm tracking-[0.24em] text-[#E2BA55] mb-6 uppercase">
          {general.weddingDate} · {general.place}
        </p>

        {/* Shower Blessings Button */}
        <BlessingsButton />

        {/* Glowing Diya Icon */}
        <div className="my-5">
          <DiyaIcon
            className="w-8 h-8 text-[#F7DF94] filter drop-shadow-[0_0_12px_rgba(247,223,148,0.8)]"
            color="#F7DF94"
            flameColor="#FFEAA7"
          />
        </div>

        {/* Eyebrow in gold letter-spaced caps */}
        <p className="font-cinzel text-xs uppercase tracking-[0.3em] text-[#C9A24B] font-semibold mb-2">
          {footer.eyebrow}
        </p>

        {/* Compliments */}
        <h3 className="font-marcellus text-xl sm:text-2xl text-[#FFFDF9] font-normal mb-3">
          {footer.complimentsFrom}
        </h3>

        {/* Tap-to-call phone link */}
        {footer.phoneNumber && (
          <p className="font-cinzel text-xs sm:text-sm tracking-[0.2em] mb-6">
            <a
              href={`tel:${footer.phoneTel || footer.phoneNumber.replace(/[^0-9+]/g, '')}`}
              className="text-[#F7DF94] hover:text-[#FFFDF9] underline underline-offset-4 decoration-[#C9A24B] transition-colors"
            >
              {footer.phoneNumber}
            </a>
          </p>
        )}

        {/* Auspicious Blessing Quote */}
        <p className="font-cormorant italic text-sm sm:text-base text-[#FAF7F2]/80 max-w-md mx-auto pt-4 border-t border-[#C9A24B]/20">
          "{footer.quote}"
        </p>

        {/* Subtle footer credit */}
        <div className="mt-8 font-cinzel text-[10px] tracking-[0.24em] text-[#FAF7F2]/40 uppercase">
          With Love & Auspicious Blessings
        </div>
      </div>
    </footer>
  );
}
