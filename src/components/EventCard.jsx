import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { generateIcsFile, getGoogleCalendarUrl } from '../utils/calendar';

/**
 * EventCard Component
 * Short, sweet, and royal celebration event card in Grape Brown & Off-White.
 * Features event title, date, time, venue, Google Maps link, and Add-to-Calendar action.
 */
export default function EventCard({ event, index }) {
  const [showCalendarMenu, setShowCalendarMenu] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className={`relative rounded-xl p-5 sm:p-7 text-left transition-all duration-300 hover:shadow-lg ${
        event.isHighlight
          ? 'bg-[#FFFDF9] border-2 border-[#C9A24B] shadow-[0_8px_30px_rgba(201,162,75,0.22)] ring-1 ring-[#C9A24B]/30'
          : 'bg-[#FFFDF9] border border-[#C9A24B]/35 shadow-[0_4px_18px_rgba(62,29,39,0.04)]'
      }`}
    >
      {/* Highlighted Ribbon for Wedding Ceremony */}
      {event.isHighlight && (
        <div className="absolute -top-3 right-6 bg-gradient-to-r from-[#C9A24B] to-[#87621B] text-[#FFFDF9] text-[9.5px] font-cinzel font-bold tracking-[0.24em] uppercase px-3 py-0.5 rounded-full shadow-sm">
          ★ AUSPICIOUS MUHURTHAM ★
        </div>
      )}

      {/* Inner double border rim */}
      <div className="absolute inset-1.5 sm:inset-2 rounded-lg border border-[#C9A24B]/15 pointer-events-none" />

      {/* Badge in Grape Brown */}
      <div className="flex items-center gap-2 mb-1.5">
        <span className="w-1.5 h-1.5 rounded-full bg-[#83495A]" />
        <span className="font-cinzel text-[11px] sm:text-xs tracking-[0.26em] font-bold text-[#83495A] uppercase">
          {event.badge}
        </span>
      </div>

      {/* Main Event Title */}
      <h3 className="font-marcellus text-2xl sm:text-3xl text-[#3E1D27] mb-1 font-normal tracking-wide">
        {event.title}
      </h3>

      {/* Short poetic note */}
      <p className="font-cormorant italic text-sm sm:text-base text-[#6A3745] mb-4">
        {event.description}
      </p>

      {/* Date, Time, Venue Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 py-3 border-y border-[#C9A24B]/20 mb-4 text-[#26151B]">
        {/* Date & Time */}
        <div className="flex items-start gap-2.5">
          <span className="text-[#C9A24B] text-base mt-0.5">🗓</span>
          <div>
            <div className="font-marcellus text-base sm:text-lg text-[#3E1D27] leading-snug">
              {event.date}
            </div>
            <div className="font-cormorant text-sm text-[#83495A] font-medium">
              {event.time}
            </div>
          </div>
        </div>

        {/* Venue & City */}
        <div className="flex items-start gap-2.5">
          <span className="text-[#C9A24B] text-base mt-0.5">📍</span>
          <div>
            <div className="font-marcellus text-base sm:text-lg text-[#3E1D27] leading-snug">
              {event.venueName}
            </div>
            <div className="font-cormorant text-sm text-[#83495A]">
              {event.venueAddress}
            </div>
          </div>
        </div>
      </div>

      {/* Actions: Map & Calendar */}
      <div className="flex items-center justify-between flex-wrap gap-3 pt-1">
        <a
          href={event.mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-cinzel text-xs tracking-[0.18em] font-semibold text-[#3E1D27] border-b border-[#C9A24B] pb-0.5 hover:text-[#83495A] hover:border-[#83495A] transition-colors"
        >
          <span>VIEW ON MAP ↗</span>
        </a>

        {/* Add to Calendar button */}
        {event.calendarEvent && (
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowCalendarMenu(!showCalendarMenu)}
              className="inline-flex items-center gap-1 font-cinzel text-xs tracking-[0.16em] text-[#83495A] hover:text-[#3E1D27] transition-colors border-b border-transparent hover:border-[#83495A] pb-0.5"
            >
              <span>+ ADD TO CALENDAR</span>
            </button>

            {showCalendarMenu && (
              <div
                className="absolute right-0 mt-2 w-48 rounded-lg bg-[#FAF7F2] border border-[#C9A24B] shadow-xl py-1.5 z-30 font-cinzel text-[11px] tracking-wider uppercase text-[#3E1D27]"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  onClick={() => {
                    generateIcsFile(event.calendarEvent);
                    setShowCalendarMenu(false);
                  }}
                  className="w-full text-left px-3 py-1.5 hover:bg-[#EFE6D7] transition-colors"
                >
                  📅 Apple / Outlook (.ics)
                </button>
                <a
                  href={getGoogleCalendarUrl(event.calendarEvent)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setShowCalendarMenu(false)}
                  className="block w-full text-left px-3 py-1.5 hover:bg-[#EFE6D7] transition-colors"
                >
                  🌐 Google Calendar
                </a>
              </div>
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
}
