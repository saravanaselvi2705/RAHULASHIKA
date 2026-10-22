import React from 'react';

/**
 * TempleGopuramArch Component
 * Authentic South Indian Temple Gopuram Archway with hanging floral garlands & brass hanging lamps.
 * Recreates the iconic temple entrance from the reference design.
 */
export default function TempleGopuramArch({ className = '' }) {
  return (
    <div className={`relative w-full overflow-hidden pointer-events-none ${className}`}>
      {/* SVG Temple Gopuram Outline & Ornamental Carvings */}
      <svg
        className="w-full max-w-2xl mx-auto h-auto text-[#C9A24B]/70"
        viewBox="0 0 800 240"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="goldGopuramGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#8A6726" stopOpacity="0.2" />
            <stop offset="30%" stopColor="#C9A24B" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#F7DF94" stopOpacity="1" />
            <stop offset="70%" stopColor="#C9A24B" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#8A6726" stopOpacity="0.2" />
          </linearGradient>

          <filter id="glowGold" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Center Gopuram Pinnacle (3 Kalashams) */}
        <g stroke="url(#goldGopuramGrad)" strokeWidth="1.5" fill="none">
          {/* Main Center Kalasham */}
          <path d="M400 12 L400 28 M397 28 Q400 34 403 28 Z M395 34 L405 34 M396 34 Q400 44 404 34 Z M392 44 L408 44" />
          {/* Left Kalasham */}
          <path d="M380 20 L380 32 M378 32 Q380 36 382 32 Z M376 36 L384 36 M377 36 Q380 44 383 36 Z M374 44 L386 44" />
          {/* Right Kalasham */}
          <path d="M420 20 L420 32 M418 32 Q420 36 422 32 Z M416 36 L424 36 M417 36 Q420 44 423 36 Z M414 44 L426 44" />

          {/* Gopuram Top Tier Roof Line */}
          <path d="M350 48 L450 48 M340 56 L460 56 M330 66 L470 66" />

          {/* Tier Carvings */}
          <path d="M370 48 L370 56 M385 48 L385 56 M400 48 L400 56 M415 48 L415 56 M430 48 L430 56" />
          <path d="M360 56 L360 66 M380 56 L380 66 M400 56 L400 66 M420 56 L420 66 M440 56 L440 66" />

          {/* Lower Gopuram Tiers with Pillars */}
          <path d="M320 78 L480 78 M310 92 L490 92 M290 110 L510 110" />
          {/* Pillars in central sanctum */}
          <path d="M350 78 L350 110 M380 78 L380 110 M420 78 L420 110 M450 78 L450 110" />

          {/* Grand Curved Arch Span */}
          <path
            d="M80 220 C180 140 280 115 400 115 C520 115 620 140 720 220"
            strokeWidth="2"
            stroke="url(#goldGopuramGrad)"
          />
          <path
            d="M95 224 C190 148 285 125 400 125 C515 125 610 148 705 224"
            strokeWidth="1"
            stroke="url(#goldGopuramGrad)"
            strokeDasharray="4 4"
          />

          {/* Floral Lotus / Peaked center medallion */}
          <circle cx="400" cy="115" r="7" fill="#C9A24B" />
          <path d="M400 100 C395 108 395 115 400 122 C405 115 405 108 400 100 Z" fill="#F7DF94" />
        </g>
      </svg>

      {/* Hanging Brass Oil Lamps (Diyas / Thooku Vilakku) on Left & Right */}
      {/* Left Hanging Brass Lamp */}
      <div className="absolute top-2 left-6 sm:left-12 md:left-20 flex flex-col items-center animate-[pulse_4s_ease-in-out_infinite]">
        {/* Brass Link Chain */}
        <div className="w-[1.5px] h-20 sm:h-28 bg-gradient-to-b from-[#C9A24B] via-[#E2BA55] to-[#87621B]" />
        {/* Brass Lamp Bell & Bowl */}
        <div className="relative -mt-1 w-6 h-7 text-[#C9A24B]">
          <svg viewBox="0 0 24 28" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 0 L12 4 M9 4 L15 4 M10 4 Q12 8 14 4 M12 8 L12 14 M6 14 Q12 12 18 14 Q21 17 21 21 L3 21 Q3 17 6 14 Z" fill="#C9A24B" stroke="#F7DF94" strokeWidth="0.8" />
            {/* Lamp base tiers */}
            <rect x="5" y="21" width="14" height="2" fill="#87621B" />
            <path d="M8 23 L16 23 L18 27 L6 27 Z" fill="#C9A24B" />
            {/* Hanging droplets */}
            <circle cx="4" cy="22" r="1.5" fill="#FFEAA7" />
            <circle cx="12" cy="27" r="1.5" fill="#FFEAA7" />
            <circle cx="20" cy="22" r="1.5" fill="#FFEAA7" />
          </svg>
          {/* Glowing Flame */}
          <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 w-2.5 h-3.5 bg-gradient-to-t from-[#FFEAA7] via-[#FFB703] to-transparent rounded-full blur-[0.6px] animate-[ping_2.5s_cubic-bezier(0,0,0.2,1)_infinite]" />
        </div>
      </div>

      {/* Right Hanging Brass Lamp */}
      <div className="absolute top-2 right-6 sm:right-12 md:right-20 flex flex-col items-center animate-[pulse_4s_ease-in-out_infinite_1.2s]">
        {/* Brass Link Chain */}
        <div className="w-[1.5px] h-20 sm:h-28 bg-gradient-to-b from-[#C9A24B] via-[#E2BA55] to-[#87621B]" />
        {/* Brass Lamp Bell & Bowl */}
        <div className="relative -mt-1 w-6 h-7 text-[#C9A24B]">
          <svg viewBox="0 0 24 28" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 0 L12 4 M9 4 L15 4 M10 4 Q12 8 14 4 M12 8 L12 14 M6 14 Q12 12 18 14 Q21 17 21 21 L3 21 Q3 17 6 14 Z" fill="#C9A24B" stroke="#F7DF94" strokeWidth="0.8" />
            <rect x="5" y="21" width="14" height="2" fill="#87621B" />
            <path d="M8 23 L16 23 L18 27 L6 27 Z" fill="#C9A24B" />
            <circle cx="4" cy="22" r="1.5" fill="#FFEAA7" />
            <circle cx="12" cy="27" r="1.5" fill="#FFEAA7" />
            <circle cx="20" cy="22" r="1.5" fill="#FFEAA7" />
          </svg>
          <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 w-2.5 h-3.5 bg-gradient-to-t from-[#FFEAA7] via-[#FFB703] to-transparent rounded-full blur-[0.6px] animate-[ping_2.5s_cubic-bezier(0,0,0.2,1)_infinite]" />
        </div>
      </div>
    </div>
  );
}
