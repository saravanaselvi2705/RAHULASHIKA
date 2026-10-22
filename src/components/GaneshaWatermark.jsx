import React from 'react';

/**
 * Traditional Auspicious Lord Ganesha Line-Art SVG Watermark
 * Rendered behind the Invitation Card at low opacity (~6% to 8%)
 */
export default function GaneshaWatermark({ className = "w-72 h-72", opacity = 0.07 }) {
  return (
    <svg
      viewBox="0 0 200 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ opacity }}
      aria-hidden="true"
    >
      {/* Crown / Mukut */}
      <path
        d="M100 20 L108 38 L92 38 Z"
        stroke="#7A1F2B"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M85 38 C95 35 105 35 115 38"
        stroke="#C9A24B"
        strokeWidth="2"
      />

      {/* Forehead & Tilak */}
      <path
        d="M100 44 L100 68"
        stroke="#7A1F2B"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="100" cy="42" r="3" fill="#C9A24B" />
      <path
        d="M88 52 C96 55 104 55 112 52"
        stroke="#C9A24B"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M90 58 C96 61 104 61 110 58"
        stroke="#C9A24B"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Right Ear (Left on screen) & Tusk */}
      <path
        d="M78 55 C48 50 35 85 65 115 C75 125 82 128 85 130"
        stroke="#7A1F2B"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {/* Broken Tusk */}
      <path
        d="M72 125 L65 132"
        stroke="#C9A24B"
        strokeWidth="3.5"
        strokeLinecap="round"
      />

      {/* Auspicious Trunk (Sond) curving gracefully to the right with Modak */}
      <path
        d="M92 70 C94 100 88 135 98 165 C105 185 130 195 142 178 C150 165 136 150 125 156 C118 160 120 172 130 174"
        stroke="#7A1F2B"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Modak (Sacred Sweet) in hand / trunk tip */}
      <circle cx="130" cy="162" r="6" fill="#C9A24B" stroke="#7A1F2B" strokeWidth="1.5" />

      {/* Left Ear (Right on screen) */}
      <path
        d="M118 55 C152 48 165 85 138 120 C128 132 118 138 112 142"
        stroke="#7A1F2B"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* Auspicious Eye & Brow curve */}
      <path
        d="M80 72 C85 70 90 73 92 78"
        stroke="#7A1F2B"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="86" cy="78" r="2" fill="#7A1F2B" />

      <path
        d="M110 78 C112 73 117 70 122 72"
        stroke="#7A1F2B"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="116" cy="78" r="2" fill="#7A1F2B" />

      {/* Subtle Auspicious Lotus Base Petals */}
      <path
        d="M60 190 C80 180 120 180 140 190"
        stroke="#C9A24B"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M50 200 C75 190 125 190 150 200"
        stroke="#C9A24B"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}
