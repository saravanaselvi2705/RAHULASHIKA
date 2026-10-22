import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import weddingConfig from '../config/weddingConfig';

/**
 * Countdown Component
 * Styled in rich Grape Brown (#3E1D27 / #2B121A) with gold and off-white accents,
 * matching "Counting every heartbeat" from the reference image.
 */
export default function Countdown() {
  const { countdown, general } = weddingConfig;
  const targetDate = new Date(general.targetCountdownDate).getTime();

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isTodayOrPast: false,
  });

  useEffect(() => {
    const calculateTime = () => {
      const now = Date.now();
      const difference = targetDate - now;

      if (difference <= 0) {
        setTimeLeft({
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
          isTodayOrPast: true,
        });
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((difference / (1000 * 60)) % 60);
      const seconds = Math.floor((difference / 1000) % 60);

      setTimeLeft({
        days,
        hours,
        minutes,
        seconds,
        isTodayOrPast: false,
      });
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  const tileUnits = [
    { label: 'DAYS', value: String(timeLeft.days).padStart(2, '0') },
    { label: 'HOURS', value: String(timeLeft.hours).padStart(2, '0') },
    { label: 'MINS', value: String(timeLeft.minutes).padStart(2, '0') },
    { label: 'SECS', value: String(timeLeft.seconds).padStart(2, '0') },
  ];

  return (
    <section className="relative w-full grape-gradient py-16 sm:py-20 px-4 text-center text-[#FAF7F2] overflow-hidden border-y border-[#C9A24B]/30">
      {/* Subtle mandala / star-fleck background texture */}
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 50% 50%, #F7DF94 1px, transparent 1px)`,
          backgroundSize: '24px 24px',
        }}
      />

      <div className="relative z-10 max-w-xl mx-auto">
        {/* Eyebrow */}
        <motion.span
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-cinzel text-xs sm:text-[13px] tracking-[0.32em] uppercase text-[#F7DF94] font-semibold block mb-1"
        >
          {countdown.eyebrow}
        </motion.span>

        {/* Section Title */}
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-marcellus text-3xl sm:text-4xl text-[#FFFDF9] mb-2 font-normal tracking-wide"
        >
          {countdown.title}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="font-script text-xl sm:text-2xl text-[#E2BA55] mb-8 font-normal"
        >
          {countdown.subtitle}
        </motion.p>

        {timeLeft.isTodayOrPast ? (
          <div className="bg-[#FFFDF9]/10 backdrop-blur-md border border-[#C9A24B] rounded-2xl p-6 sm:p-8 max-w-md mx-auto">
            <h3 className="font-marcellus text-2xl sm:text-3xl text-[#F7DF94] mb-2">
              {countdown.completedMessage}
            </h3>
            <p className="font-cormorant text-lg text-[#FAF7F2]/90">
              {weddingConfig.general.weddingDate} · {weddingConfig.general.place}
            </p>
          </div>
        ) : (
          /* 4 Off-White & Gold Countdown Tiles in a Row */
          <div className="grid grid-cols-4 gap-2.5 sm:gap-4 max-w-md mx-auto">
            {tileUnits.map((tile, idx) => (
              <motion.div
                key={tile.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.15 + idx * 0.1 }}
                className="relative bg-[#FAF7F2] rounded-xl py-4 sm:py-5 px-1 sm:px-2 border border-[#C9A24B] shadow-[0_6px_20px_rgba(0,0,0,0.25)] flex flex-col items-center justify-center transition-all duration-300 hover:scale-105"
              >
                {/* Inner thin gold rim */}
                <div className="absolute inset-1 rounded-lg border border-[#C9A24B]/30 pointer-events-none" />

                <div className="h-8 sm:h-11 flex items-center justify-center overflow-hidden">
                  <AnimatePresence mode="popLayout">
                    <motion.span
                      key={tile.value}
                      initial={{ opacity: 0.4, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0.4, y: 10 }}
                      transition={{ duration: 0.25 }}
                      className="font-marcellus text-2xl sm:text-4xl text-[#3E1D27] leading-none font-semibold"
                    >
                      {tile.value}
                    </motion.span>
                  </AnimatePresence>
                </div>
                <span className="font-cinzel text-[9px] sm:text-[10px] tracking-[0.24em] text-[#83495A] font-bold uppercase mt-1">
                  {tile.label}
                </span>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
