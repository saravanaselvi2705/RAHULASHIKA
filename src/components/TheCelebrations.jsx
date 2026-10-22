import React from 'react';
import { motion } from 'framer-motion';
import EventCard from './EventCard';
import weddingConfig from '../config/weddingConfig';

/**
 * TheCelebrations Component
 * Recreates the "Wedding Festivities" itinerary timeline from the reference image.
 */
export default function TheCelebrations() {
  const { celebrations } = weddingConfig;

  return (
    <section className="relative w-full py-16 sm:py-20 px-4 bg-[#FAF7F2] overflow-hidden">
      <div className="relative z-10 max-w-2xl mx-auto text-center">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-10 sm:mb-12"
        >
          <span className="font-script text-3xl sm:text-4xl text-[#83495A] block mb-1">
            Celebration of Moments
          </span>
          <h2 className="font-marcellus text-3xl sm:text-4xl text-[#3E1D27] mb-2 font-normal tracking-wide">
            {celebrations.heading}
          </h2>
          <p className="font-cormorant italic text-lg sm:text-xl text-[#6A3745]">
            {celebrations.subheading}
          </p>
          <div className="w-16 h-[1.5px] bg-gradient-to-r from-transparent via-[#C9A24B] to-transparent mx-auto mt-4" />
        </motion.div>

        {/* Stack of Clean Event Cards */}
        <div className="space-y-6">
          {celebrations.events.map((event, index) => (
            <EventCard key={event.id || index} event={event} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
