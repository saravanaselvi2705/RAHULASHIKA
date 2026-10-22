import React from 'react';
import { motion } from 'framer-motion';
import weddingConfig from '../config/weddingConfig';

/**
 * VenueSection Component
 * Recreates the "Celebration Venue" and map card section from the reference image.
 */
export default function VenueSection() {
  const { venue } = weddingConfig;

  return (
    <section className="relative w-full py-16 sm:py-20 px-4 bg-[#FAF7F2] border-t border-[#C9A24B]/20 overflow-hidden">
      <div className="relative z-10 max-w-xl mx-auto text-center">
        {/* Location Pin Icon */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex justify-center mb-2"
        >
          <div className="w-10 h-10 rounded-full bg-[#3E1D27] text-[#F7DF94] flex items-center justify-center border border-[#C9A24B] shadow-md">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
          </div>
        </motion.div>

        {/* Script: Celebration Venue */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-script text-3xl sm:text-4xl text-[#83495A] mb-1"
        >
          {venue.eyebrow}
        </motion.p>

        {/* Venue Title */}
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="font-marcellus text-3xl sm:text-4xl text-[#3E1D27] mb-2 font-normal tracking-wide"
        >
          {venue.title}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="font-cormorant text-base sm:text-lg text-[#6A3745] max-w-md mx-auto mb-8"
        >
          {venue.address}
        </motion.p>

        {/* Stylized Map Preview Card (Matches reference image) */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="relative rounded-2xl overflow-hidden border-2 border-[#C9A24B]/40 shadow-[0_12px_35px_rgba(62,29,39,0.12)] bg-[#EFE6D7] mb-8"
        >
          {/* Map Preview Graphic */}
          <div className="relative w-full h-[220px] sm:h-[260px] bg-[#E8DAC6] flex items-center justify-center overflow-hidden">
            {/* Road network illustration SVG */}
            <svg className="absolute inset-0 w-full h-full opacity-40 text-[#FAF7F2]" fill="none" stroke="currentColor" strokeWidth="8">
              <path d="M-50 100 Q150 50 350 120 T700 80" />
              <path d="M120 -20 Q200 120 220 300" strokeWidth="12" />
              <path d="M420 -20 L400 300" strokeWidth="10" />
              <path d="M-20 220 L700 180" strokeWidth="6" />
              <circle cx="280" cy="140" r="40" strokeWidth="4" />
            </svg>

            {/* River contour */}
            <path d="M0 160 Q200 180 400 150 T800 170" fill="none" stroke="#D4AF37" strokeWidth="4" opacity="0.3" />

            {/* Pin Callout Box */}
            <div className="relative z-10 flex flex-col items-center animate-bounce">
              <div className="bg-[#FFFDF9] border border-[#C9A24B] px-3.5 py-1.5 rounded-full shadow-lg text-center mb-1">
                <span className="font-marcellus text-xs text-[#3E1D27] font-bold block">
                  {venue.title}
                </span>
                <span className="font-cinzel text-[8.5px] tracking-wider text-[#83495A] uppercase">
                  {venue.city}
                </span>
              </div>
              {/* Map pin */}
              <div className="w-8 h-8 rounded-full bg-[#83495A] border-2 border-[#FFFDF9] text-[#FFFDF9] flex items-center justify-center shadow-md">
                <span className="text-xs">📍</span>
              </div>
            </div>

            {/* Subtle Google Maps attribution watermark */}
            <div className="absolute bottom-2 right-3 font-sans text-[10px] text-[#6A3745]/70 bg-white/70 px-2 py-0.5 rounded">
              Google Maps
            </div>
          </div>
        </motion.div>

        {/* Action Buttons: Get Directions & View on Map */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3.5"
        >
          {/* Primary Action Button in Grape Brown */}
          <a
            href={venue.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-7 py-3 rounded-full bg-[#3E1D27] text-[#F7DF94] border border-[#C9A24B] font-cinzel text-xs font-bold tracking-[0.22em] uppercase shadow-md hover:bg-[#562B37] hover:scale-105 active:scale-95 transition-all duration-300 inline-flex items-center justify-center gap-2"
          >
            <span>🧭 GET DIRECTIONS</span>
          </a>

          {/* Secondary Action Button in Off-White */}
          <a
            href={venue.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-7 py-3 rounded-full bg-[#FFFDF9] text-[#3E1D27] border border-[#C9A24B] font-cinzel text-xs font-semibold tracking-[0.2em] uppercase shadow-sm hover:bg-[#EFE6D7] transition-all duration-300 inline-flex items-center justify-center gap-2"
          >
            <span>OPEN IN GOOGLE MAPS ↗</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
