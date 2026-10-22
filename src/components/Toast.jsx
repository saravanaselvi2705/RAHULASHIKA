import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * Toast Component
 * Floats gracefully at the bottom-center when guests shower blessings.
 * Styled in Grape Brown, Off-White & Gold.
 */
export default function Toast({ isOpen, onClose, title, message }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-md bg-[#FFFDF9] border border-[#C9A24B] shadow-[0_15px_40px_rgba(62,29,39,0.25)] rounded-2xl p-4 sm:p-5 text-center"
          role="status"
          aria-live="polite"
        >
          {/* Grape Brown Diya Icon */}
          <div className="w-8 h-8 mx-auto mb-2 rounded-full bg-[#3E1D27] text-[#F7DF94] flex items-center justify-center text-sm shadow-sm border border-[#C9A24B]">
            ✨
          </div>
          {title && (
            <h4 className="font-marcellus text-lg text-[#3E1D27] mb-1 font-semibold">
              {title}
            </h4>
          )}
          <p className="font-cormorant text-base sm:text-lg text-[#26151B] leading-snug">
            {message}
          </p>
          <button
            onClick={onClose}
            className="mt-3 font-cinzel text-[10px] tracking-widest text-[#83495A] hover:text-[#3E1D27] uppercase border-b border-[#83495A]/40"
          >
            DISMISS
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
