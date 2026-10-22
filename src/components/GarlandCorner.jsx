import React from 'react';

/**
 * GarlandCorner Component
 * Renders an antique Kerala brass chain with hanging temple bells & jasmine garland
 * draping elegantly over the top-left corner of the hero frame.
 */
export default function GarlandCorner({ className = "w-28 sm:w-40 md:w-48" }) {
  return (
    <div className={`absolute top-0 left-0 pointer-events-none z-10 select-none ${className}`}>
      <svg
        viewBox="0 0 160 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto filter drop-shadow-[0_4px_12px_rgba(0,0,0,0.7)]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="brassGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFE8A3" />
            <stop offset="50%" stopColor="#C9A24B" />
            <stop offset="100%" stopColor="#8C6826" />
          </linearGradient>
          <linearGradient id="jasmineWhite" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="70%" stopColor="#FFF7E6" />
            <stop offset="100%" stopColor="#EAD8B5" />
          </linearGradient>
        </defs>

        {/* Top Brass Hook / Bracket */}
        <circle cx="20" cy="12" r="7" fill="url(#brassGold)" stroke="#8C6826" strokeWidth="1.5" />
        <path d="M20 19 L20 28" stroke="url(#brassGold)" strokeWidth="3" strokeLinecap="round" />

        {/* Outer Hanging Brass Chain Links looping gracefully */}
        <path
          d="M20 28 C 22 65, 45 110, 85 130 C 115 145, 140 120, 155 90"
          stroke="url(#brassGold)"
          strokeWidth="2.8"
          strokeDasharray="4 3"
          strokeLinecap="round"
        />

        {/* Delicate Jasmine Garland Swag draping in parallel */}
        <path
          d="M20 34 C 24 75, 48 118, 88 138 C 118 152, 142 128, 155 98"
          stroke="url(#jasmineWhite)"
          strokeWidth="6.5"
          strokeDasharray="5 7"
          strokeLinecap="round"
          className="opacity-95"
        />
        {/* Tiny jasmine flower bead highlights */}
        <circle cx="28" cy="50" r="3.2" fill="url(#jasmineWhite)" />
        <circle cx="38" cy="72" r="3.2" fill="url(#jasmineWhite)" />
        <circle cx="50" cy="94" r="3.2" fill="url(#jasmineWhite)" />
        <circle cx="66" cy="114" r="3.2" fill="url(#jasmineWhite)" />
        <circle cx="86" cy="132" r="3.5" fill="url(#jasmineWhite)" />
        <circle cx="106" cy="138" r="3.2" fill="url(#jasmineWhite)" />
        <circle cx="126" cy="130" r="3.2" fill="url(#jasmineWhite)" />
        <circle cx="142" cy="112" r="3.2" fill="url(#jasmineWhite)" />

        {/* Vertical Hanging Bell 1 (Leftmost) */}
        <path d="M22 65 L22 105" stroke="url(#brassGold)" strokeWidth="1.8" />
        <path d="M16 105 L28 105 L26 117 L18 117 Z" fill="url(#brassGold)" stroke="#8C6826" strokeWidth="1" />
        <circle cx="22" cy="120" r="2" fill="url(#brassGold)" />

        {/* Vertical Hanging Bell 2 (Mid-left) */}
        <path d="M42 95 L42 145" stroke="url(#brassGold)" strokeWidth="1.8" />
        <path d="M35 145 L49 145 L47 159 L37 159 Z" fill="url(#brassGold)" stroke="#8C6826" strokeWidth="1" />
        <circle cx="42" cy="162" r="2.2" fill="url(#brassGold)" />

        {/* Vertical Hanging Bell 3 (Center Swag Apex) */}
        <path d="M85 136 L85 185" stroke="url(#brassGold)" strokeWidth="2" />
        <path d="M76 185 L94 185 L92 201 L78 201 Z" fill="url(#brassGold)" stroke="#8C6826" strokeWidth="1.2" />
        <circle cx="85" cy="205" r="2.5" fill="url(#brassGold)" />

        {/* Vertical Hanging Bell 4 (Mid-right) */}
        <path d="M120 134 L120 170" stroke="url(#brassGold)" strokeWidth="1.8" />
        <path d="M113 170 L127 170 L125 183 L115 183 Z" fill="url(#brassGold)" stroke="#8C6826" strokeWidth="1" />
        <circle cx="120" cy="186" r="2" fill="url(#brassGold)" />
      </svg>
    </div>
  );
}
