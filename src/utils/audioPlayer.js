/**
 * Audio Player utility handling user-gesture initiated background music
 * with fallback synthesized ambient tanpura/chime harmonic sound.
 */

class BackgroundAudioController {
  constructor() {
    this.audio = null;
    this.isPlaying = false;
    this.hasInteracted = false;
    this.listeners = new Set();
    this.synthContext = null;
    this.synthNodes = [];
  }

  init(audioSrc) {
    if (this.audio) return;
    this.audio = new Audio(audioSrc);
    this.audio.loop = true;
    this.audio.preload = 'auto';

    // Handle audio events
    this.audio.addEventListener('play', () => {
      this.isPlaying = true;
      this.notify();
    });

    this.audio.addEventListener('pause', () => {
      this.isPlaying = false;
      this.notify();
    });

    this.audio.addEventListener('error', (err) => {
      console.warn('Audio element error or blocked, fallback available:', err);
    });
  }

  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  notify() {
    this.listeners.forEach((listener) =>
      listener({
        isPlaying: this.isPlaying,
        hasInteracted: this.hasInteracted,
      })
    );
  }

  async play() {
    this.hasInteracted = true;
    if (this.audio) {
      try {
        await this.audio.play();
        this.isPlaying = true;
        this.notify();
        return;
      } catch (err) {
        console.warn('HTML5 Audio playback rejected, starting synth fallback:', err);
      }
    }

    // Fallback: Web Audio Tanpura / Chimes
    this.startSynthFallback();
    this.isPlaying = true;
    this.notify();
  }

  pause() {
    if (this.audio && !this.audio.paused) {
      this.audio.pause();
    }
    if (this.synthContext && this.synthContext.state === 'running') {
      this.synthContext.suspend();
    }
    this.isPlaying = false;
    this.notify();
  }

  toggle() {
    if (this.isPlaying) {
      this.pause();
    } else {
      this.play();
    }
  }

  startSynthFallback() {
    if (this.synthContext) {
      if (this.synthContext.state === 'suspended') {
        this.synthContext.resume();
      }
      return;
    }

    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      this.synthContext = new AudioCtx();

      // Auspicious Carnatic Raag notes (Mohanam / Sa-Pa-Sa drone)
      const frequencies = [130.81, 196.00, 261.63, 392.00]; // C3, G3, C4, G4

      const masterGain = this.synthContext.createGain();
      masterGain.gain.setValueAtTime(0.08, this.synthContext.currentTime);
      masterGain.connect(this.synthContext.destination);

      frequencies.forEach((freq, idx) => {
        const osc = this.synthContext.createOscillator();
        const oscGain = this.synthContext.createGain();

        osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freq, this.synthContext.currentTime);

        // Gentle tremolo
        const lfo = this.synthContext.createOscillator();
        const lfoGain = this.synthContext.createGain();
        lfo.frequency.setValueAtTime(0.2 + idx * 0.1, this.synthContext.currentTime);
        lfoGain.gain.setValueAtTime(0.02, this.synthContext.currentTime);
        lfo.connect(oscGain.gain);
        lfo.start();

        oscGain.gain.setValueAtTime(0.25 / frequencies.length, this.synthContext.currentTime);
        osc.connect(oscGain);
        oscGain.connect(masterGain);
        osc.start();

        this.synthNodes.push(osc, lfo);
      });
    } catch (e) {
      console.warn('Web Audio synthesis not supported or blocked:', e);
    }
  }
}

export const audioController = new BackgroundAudioController();
export default audioController;
