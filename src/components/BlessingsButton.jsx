import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import Toast from './Toast';
import weddingConfig from '../config/weddingConfig';

/**
 * BlessingsButton Component
 * Grape Brown & Gold royal button with interactive blessings counter.
 * Triggers dual gold and rose petal confetti showers and toast alert.
 */
export default function BlessingsButton() {
  const [toastOpen, setToastOpen] = useState(false);
  const [blessingCount, setBlessingCount] = useState(weddingConfig.blessings.initialCount || 1248);
  const { blessings } = weddingConfig;

  const handleShowerBlessings = (e) => {
    e.stopPropagation();

    // Increment count
    setBlessingCount((prev) => prev + 1);

    // Trigger flower shower event on particles canvas
    window.dispatchEvent(new CustomEvent('trigger-flower-shower'));

    // Trigger canvas-confetti with royal Grape Brown, Gold & Off-White hues
    try {
      const colors = ['#C9A24B', '#F7DF94', '#FFEAA7', '#562B37', '#83495A', '#FAF7F2'];
      confetti({
        particleCount: 50,
        spread: 75,
        origin: { y: 0.65 },
        colors: colors,
        disableForReducedMotion: true,
      });

      // Side cannons for dynamic wedding shower
      setTimeout(() => {
        confetti({
          particleCount: 35,
          angle: 60,
          spread: 60,
          origin: { x: 0 },
          colors: colors,
        });
        confetti({
          particleCount: 35,
          angle: 120,
          spread: 60,
          origin: { x: 1 },
          colors: colors,
        });
      }, 200);
    } catch (err) {
      console.warn('Confetti error:', err);
    }

    // Show celebration toast
    setToastOpen(true);
    setTimeout(() => {
      setToastOpen(false);
    }, 4500);
  };

  return (
    <>
      <div className="text-center my-8 relative z-20">
        <button
          type="button"
          onClick={handleShowerBlessings}
          className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-gradient-to-r from-[#4A232E] via-[#331520] to-[#4A232E] text-[#F7DF94] border border-[#C9A24B] shadow-[0_8px_25px_rgba(62,29,39,0.35)] font-cinzel text-xs sm:text-[13px] tracking-[0.24em] font-bold uppercase transition-all duration-300 hover:scale-105 active:scale-95 hover:shadow-[0_10px_30px_rgba(201,162,75,0.45)] cursor-pointer"
        >
          <span>{blessings.buttonText}</span>
        </button>

        {/* Live counter */}
        <p className="font-cormorant italic text-sm text-[#FAF7F2]/80 mt-2.5">
          Over <span className="font-semibold text-[#F7DF94]">{blessingCount.toLocaleString()}</span> heartfelt blessings showered
        </p>
      </div>

      <Toast
        isOpen={toastOpen}
        onClose={() => setToastOpen(false)}
        title={blessings.toastTitle}
        message={blessings.toastMessage}
      />
    </>
  );
}
