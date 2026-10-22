import React from 'react';

/**
 * Traditional Kerala Brass Oil Lamp (Diya / Nilavilakku) SVG Icon
 */
export default function DiyaIcon({ className = "w-9 h-9", color = "#C9A24B", flameColor = "#FFE8A3" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 100 100"
      fill="none"
      stroke={color}
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* Sacred Flame */}
      <path
        d="M50 8 C 50 8 40 20 40 28 C 40 34 44 38 50 38 C 56 38 60 34 60 28 C 60 20 50 8 50 8 Z"
        fill={flameColor}
        stroke={color}
        strokeWidth="1.5"
        className="filter drop-shadow-[0_0_8px_rgba(255,215,0,0.7)]"
      />
      {/* Upper Bowl Curve */}
      <path d="M30 46 C 30 46 50 56 70 46" strokeWidth="2.2" />
      {/* Main Oil Dish / Thattu */}
      <path
        d="M22 62 C 22 54 78 54 78 62 C 78 70 65 74 50 74 C 35 74 22 70 22 62 Z"
        fill="rgba(201, 162, 75, 0.12)"
      />
      {/* Central Pillar Stem */}
      <path d="M50 74 L 50 88" strokeWidth="2.8" />
      {/* Broad Base */}
      <path d="M34 92 C 34 92 50 84 66 92" strokeWidth="2.8" />
    </svg>
  );
}
