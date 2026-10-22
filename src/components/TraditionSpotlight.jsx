import React from 'react';
import { motion } from 'framer-motion';
import weddingConfig from '../config/weddingConfig';

/**
 * TraditionSpotlight Component
 * Recreates the traditional couple photo & banner section from the reference image ("Before forever begins").
 * Features the photos uploaded in the public folder:
 * - Proposal photo (/images/og-preview.jpeg)
 * - Bouquet photo (/images/garland.jpeg)
 * with rich Grape Brown banner below.
 */
export default function TraditionSpotlight() {
  const { spotlight, hero } = weddingConfig;

  return (
    <section className="relative w-full overflow-hidden">
      {/* Top Photo Section: Elegant Photo Duo */}
      <div className="relative w-full bg-[#FAF7F2] py-10 px-4">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          {/* Photo 1: Romantic Proposal */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative rounded-2xl p-2 bg-gradient-to-b from-[#C9A24B] to-[#4A232E] shadow-[0_16px_40px_rgba(62,29,39,0.18)]"
          >
            <div className="relative rounded-xl overflow-hidden aspect-[3/4] bg-[#3E1D27]">
              <img
                src={hero.proposalImage}
                alt="Proposal moment"
                className="w-full h-full object-cover object-center transform transition-transform duration-700 hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#230E16]/75 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-4 inset-x-0 text-center">
                <span className="font-script text-2xl sm:text-3xl text-[#F7DF94] drop-shadow-md">
                  The Sacred Promise
                </span>
                <p className="font-cinzel text-[10px] tracking-[0.2em] text-[#FAF7F2]/90 uppercase">
                  Where our journey began
                </p>
              </div>
            </div>
          </motion.div>

          {/* Photo 2: Traditional Bouquet & Attire Close-Up */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="relative rounded-2xl p-2 bg-gradient-to-b from-[#C9A24B] to-[#4A232E] shadow-[0_16px_40px_rgba(62,29,39,0.18)]"
          >
            <div className="relative rounded-xl overflow-hidden aspect-[3/4] bg-[#3E1D27]">
              <img
                src={hero.bouquetImage}
                alt="Wedding bouquet & bridal attire"
                className="w-full h-full object-cover object-center transform transition-transform duration-700 hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#230E16]/75 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-4 inset-x-0 text-center">
                <span className="font-script text-2xl sm:text-3xl text-[#F7DF94] drop-shadow-md">
                  A Token of Devotion
                </span>
                <p className="font-cinzel text-[10px] tracking-[0.2em] text-[#FAF7F2]/90 uppercase">
                  Blossoms & Gold
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Grape Brown Banner ("Before forever begins") */}
      <div className="w-full grape-gradient py-14 sm:py-16 px-4 text-center text-[#FAF7F2] border-t border-[#C9A24B]/30">
        <div className="max-w-xl mx-auto">
          {/* Script: Cherished in tradition */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-script text-3xl sm:text-4xl text-[#E2BA55] mb-1"
          >
            {spotlight.eyebrow}
          </motion.p>

          {/* Title: Before forever begins */}
          <motion.h3
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-marcellus text-2xl sm:text-3xl md:text-4xl text-[#FFFDF9] mb-4 font-normal tracking-wide"
          >
            {spotlight.title}
          </motion.h3>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="font-cormorant italic text-base sm:text-lg text-[#FAF7F2]/85 max-w-md mx-auto leading-relaxed"
          >
            "{spotlight.description}"
          </motion.p>
        </div>
      </div>
    </section>
  );
}
