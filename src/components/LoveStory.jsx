import React from 'react';
import { motion } from 'framer-motion';
import DiyaIcon from './DiyaIcon';
import weddingConfig from '../config/weddingConfig';

/**
 * LoveStory Component
 * Recreates the "A celebration of love / Two paths, one forever" section from the reference image.
 */
export default function LoveStory() {
  const { loveStory } = weddingConfig;

  return (
    <section className="relative w-full py-16 sm:py-20 px-4 bg-[#FAF7F2] text-center border-t border-[#C9A24B]/20 overflow-hidden">
      <div className="relative z-10 max-w-xl mx-auto">
        {/* Diya Icon */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex justify-center mb-3"
        >
          <DiyaIcon
            className="w-7 h-7 text-[#C9A24B] filter drop-shadow-[0_0_8px_rgba(201,162,75,0.5)]"
            color="#C9A24B"
            flameColor="#FFEAA7"
          />
        </motion.div>

        {/* Script: A celebration of love */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-script text-3xl sm:text-4xl text-[#83495A] mb-1"
        >
          {loveStory.eyebrow}
        </motion.p>

        {/* Title: Two paths, one forever */}
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="font-marcellus text-3xl sm:text-4xl text-[#3E1D27] mb-6 font-normal tracking-wide"
        >
          {loveStory.title}
        </motion.h2>

        {/* Poetic Prose */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="font-cormorant italic text-lg sm:text-xl text-[#562B37] leading-relaxed max-w-lg mx-auto mb-6"
        >
          "{loveStory.quote}"
        </motion.p>

        {/* Calligraphy Signatures */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="pt-2"
        >
          <span className="font-script text-3xl sm:text-4xl text-[#C9A24B] block tracking-wide">
            {loveStory.signatures}
          </span>
        </motion.div>
      </div>
    </section>
  );
}
