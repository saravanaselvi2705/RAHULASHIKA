import React, { useState, useEffect } from 'react';
import audioController from '../utils/audioPlayer';
import weddingConfig from '../config/weddingConfig';

/**
 * MusicToggle Component
 * Floating Grape Brown & Gold audio controller with equalizer animation.
 */
export default function MusicToggle() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    const touch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    setIsTouchDevice(touch);

    audioController.init(weddingConfig.audio.musicSrc);

    const unsubscribe = audioController.subscribe((state) => {
      setIsPlaying(state.isPlaying);
      setHasInteracted(state.hasInteracted);
    });

    const handleGlobalInteraction = (e) => {
      const target = e.target;
      if (
        target.closest('a') ||
        target.closest('button') ||
        target.closest('[role="button"]')
      ) {
        return;
      }

      if (!audioController.isPlaying) {
        audioController.play();
      }
    };

    window.addEventListener('click', handleGlobalInteraction, { passive: true });
    window.addEventListener('touchstart', handleGlobalInteraction, { passive: true });

    return () => {
      unsubscribe();
      window.removeEventListener('click', handleGlobalInteraction);
      window.removeEventListener('touchstart', handleGlobalInteraction);
    };
  }, []);

  const handleToggle = (e) => {
    e.stopPropagation();
    audioController.toggle();
  };

  const getButtonText = () => {
    if (isPlaying) {
      return weddingConfig.audio.playingText || '♫ MUSIC ON';
    }
    if (hasInteracted) {
      return isTouchDevice
        ? weddingConfig.audio.pausedMobilePrompt || '♫ RESUME'
        : weddingConfig.audio.pausedDesktopPrompt || '♫ RESUME';
    }
    return isTouchDevice
      ? weddingConfig.audio.mobilePrompt || '♫ PLAY MUSIC'
      : weddingConfig.audio.desktopPrompt || '♫ PLAY MUSIC';
  };

  return (
    <button
      onClick={handleToggle}
      className="fixed bottom-5 right-5 sm:top-6 sm:bottom-auto sm:right-6 z-50 flex items-center gap-2 px-4 py-2 rounded-full bg-[#3E1D27]/95 backdrop-blur-md border border-[#C9A24B] shadow-[0_6px_20px_rgba(35,14,22,0.4)] text-[#F7DF94] font-cinzel text-[10.5px] sm:text-[11.5px] font-semibold tracking-widest uppercase transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer select-none"
      aria-label={isPlaying ? 'Mute background wedding music' : 'Play background wedding music'}
    >
      {/* Animated Equalizer Waves */}
      {isPlaying ? (
        <span className="flex items-end gap-[2.5px] h-3.5 w-3.5" aria-hidden="true">
          <span className="w-[2.5px] bg-[#F7DF94] h-full animate-[pulse_0.7s_ease-in-out_infinite]" />
          <span className="w-[2.5px] bg-[#E2BA55] h-3/5 animate-[pulse_0.5s_ease-in-out_infinite_0.15s]" />
          <span className="w-[2.5px] bg-[#F7DF94] h-4/5 animate-[pulse_0.6s_ease-in-out_infinite_0.3s]" />
        </span>
      ) : (
        <span className="text-[#F7DF94] text-xs">♫</span>
      )}
      <span>{getButtonText()}</span>
    </button>
  );
}
