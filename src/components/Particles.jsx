import React, { useEffect, useRef } from 'react';

/**
 * Particles Component
 * Renders falling gold petals and sparkle particles drifting down over the viewport/hero.
 * Runs at 60fps, pauses automatically when off-screen via IntersectionObserver.
 * Also listens for the custom event 'trigger-flower-shower' to produce a lush blessing shower.
 */
export default function Particles({ isHeroOnly = true, containerRef = null }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    let animationFrameId;
    let isVisible = true;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const isMobile = window.innerWidth <= 640;
    const maxAmbientParticles = isMobile ? 18 : 34;

    class Particle {
      constructor(isBurst = false) {
        this.reset(isBurst);
      }

      reset(isBurst = false) {
        this.isPetal = Math.random() > 0.45;
        this.x = Math.random() * width;
        this.y = isBurst ? height * (0.4 + Math.random() * 0.4) : -20 - Math.random() * 50;

        if (this.isPetal) {
          this.size = Math.random() * 7 + 5;
          this.speedY = isBurst ? -(Math.random() * 7 + 3) : Math.random() * 1.3 + 0.6;
          this.speedX = Math.random() * 2 - 1;
          this.rotation = Math.random() * Math.PI * 2;
          this.rotSpeed = (Math.random() - 0.5) * 0.04;
          // Soft golden-yellow & delicate cream jasmine hues
          this.color = Math.random() > 0.4 ? '#FFE8A3' : '#F7DF94';
          this.opacity = Math.random() * 0.55 + 0.35;
        } else {
          // Sparkle
          this.size = Math.random() * 2.2 + 1;
          this.speedY = isBurst ? -(Math.random() * 6 + 2) : Math.random() * 0.9 + 0.4;
          this.speedX = Math.random() * 1.4 - 0.7;
          this.rotation = 0;
          this.rotSpeed = 0;
          this.color = '#FFF3D4';
          this.opacity = Math.random() * 0.6 + 0.3;
        }
      }

      update() {
        this.y += this.speedY;
        this.x += this.speedX + Math.sin(this.y * 0.02) * 0.5;
        this.rotation += this.rotSpeed;

        // If particle was launched upward in a burst, add gravity
        if (this.speedY < 0) {
          this.speedY += 0.15;
        }

        if (this.y > height + 30) {
          this.reset(false);
        }
      }

      draw() {
        ctx.save();
        ctx.globalAlpha = this.opacity;
        ctx.fillStyle = this.color;
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);

        if (this.isPetal) {
          ctx.beginPath();
          // Delicate oval flower petal curve
          ctx.ellipse(0, 0, this.size, this.size * 0.55, 0, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // Golden sparkle diamond
          ctx.beginPath();
          ctx.moveTo(0, -this.size * 1.5);
          ctx.lineTo(this.size, 0);
          ctx.lineTo(0, this.size * 1.5);
          ctx.lineTo(-this.size, 0);
          ctx.closePath();
          ctx.fill();
        }

        ctx.restore();
      }
    }

    const particles = [];
    for (let i = 0; i < maxAmbientParticles; i++) {
      const p = new Particle();
      p.y = Math.random() * height;
      particles.push(p);
    }

    const resize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', resize, { passive: true });

    // Handle Burst trigger
    const onTriggerBurst = () => {
      const burstCount = isMobile ? 35 : 65;
      for (let i = 0; i < burstCount; i++) {
        particles.push(new Particle(true));
      }
      setTimeout(() => {
        if (particles.length > maxAmbientParticles) {
          particles.splice(maxAmbientParticles);
        }
      }, 5000);
    };

    window.addEventListener('trigger-flower-shower', onTriggerBurst);

    // Pause animation when off-screen
    const targetElement = containerRef ? containerRef.current : canvas;
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    if (targetElement) observer.observe(targetElement);

    const loop = () => {
      if (isVisible) {
        ctx.clearRect(0, 0, width, height);
        for (let i = 0; i < particles.length; i++) {
          particles[i].update();
          particles[i].draw();
        }
      }
      animationFrameId = requestAnimationFrame(loop);
    };

    animationFrameId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('trigger-flower-shower', onTriggerBurst);
      if (targetElement) observer.unobserve(targetElement);
    };
  }, [containerRef]);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none fixed inset-0 z-20 ${
        isHeroOnly ? 'h-full' : 'h-full'
      }`}
      aria-hidden="true"
    />
  );
}
