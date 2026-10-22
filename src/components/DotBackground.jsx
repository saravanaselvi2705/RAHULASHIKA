import React, { useEffect, useRef } from 'react';

/**
 * Interactive Dot Background Component
 * Renders a subtle gold dot matrix that softly interacts with touch and mouse movements,
 * providing the authentic luxury parchment feel from the reference design.
 */
export default function DotBackground() {
  const canvasRef = useRef(null);
  const glowRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    let animationFrameId;
    let dots = [];
    let width = 0;
    let height = 0;

    const isMobile = window.innerWidth <= 640;
    const config = {
      dotRadius: 1.2,
      dotSpacing: isMobile ? 24 : 18,
      cursorRadius: isMobile ? 180 : 260,
      bulgeStrength: isMobile ? 35 : 45,
      gradientFrom: 'rgba(201, 162, 75, 0.18)', // subtle antique gold
      gradientTo: 'rgba(122, 31, 43, 0.12)',   // subtle soft burgundy
    };

    let mouse = { x: -9999, y: -9999, prevX: -9999, prevY: -9999, speed: 0 };
    let engagement = 0;
    let glowOpacity = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;

      const rect = parent.getBoundingClientRect();
      width = rect.width;
      height = rect.height;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const step = config.dotRadius + config.dotSpacing;
      const cols = Math.floor(width / step);
      const rows = Math.floor(height / step);
      const padX = (width % step) / 2;
      const padY = (height % step) / 2;

      dots = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const ax = padX + c * step + step / 2;
          const ay = padY + r * step + step / 2;
          dots.push({ ax, ay, sx: ax, sy: ay });
        }
      }
    };

    const updateCoords = (clientX, clientY) => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      if (clientY >= rect.top && clientY <= rect.bottom) {
        mouse.x = clientX - rect.left;
        mouse.y = clientY - rect.top;
      } else {
        mouse.x = -9999;
        mouse.y = -9999;
      }
    };

    const onMouseMove = (e) => updateCoords(e.clientX, e.clientY);
    const onTouchMove = (e) => {
      if (e.touches[0]) updateCoords(e.touches[0].clientX, e.touches[0].clientY);
    };
    const onTouchStart = (e) => {
      if (e.touches[0]) updateCoords(e.touches[0].clientX, e.touches[0].clientY);
    };
    const onTouchEnd = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });

    resize();

    const speedInterval = setInterval(() => {
      const dx = mouse.prevX - mouse.x;
      const dy = mouse.prevY - mouse.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      mouse.speed += (dist - mouse.speed) * 0.5;
      if (mouse.speed < 0.001) mouse.speed = 0;
      mouse.prevX = mouse.x;
      mouse.prevY = mouse.y;
    }, 25);

    const render = () => {
      const targetEngagement = Math.min(mouse.speed / 6, 1);
      engagement += (targetEngagement - engagement) * 0.06;
      if (engagement < 0.001) engagement = 0;

      glowOpacity += (engagement - glowOpacity) * 0.08;

      if (glowRef.current) {
        glowRef.current.setAttribute('cx', mouse.x);
        glowRef.current.setAttribute('cy', mouse.y);
        glowRef.current.style.opacity = glowOpacity;
      }

      ctx.clearRect(0, 0, width, height);

      const grad = ctx.createLinearGradient(0, 0, width, height);
      grad.addColorStop(0, config.gradientFrom);
      grad.addColorStop(1, config.gradientTo);
      ctx.fillStyle = grad;

      const crSq = config.cursorRadius * config.cursorRadius;
      const rad = config.dotRadius;

      ctx.beginPath();
      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        const dx = mouse.x - d.ax;
        const dy = mouse.y - d.ay;
        const distSq = dx * dx + dy * dy;

        if (distSq < crSq && engagement > 0.01) {
          const dist = Math.sqrt(distSq);
          const t = 1 - dist / config.cursorRadius;
          const push = t * t * config.bulgeStrength * engagement;
          const angle = Math.atan2(dy, dx);
          d.sx += (d.ax - Math.cos(angle) * push - d.sx) * 0.15;
          d.sy += (d.ay - Math.sin(angle) * push - d.sy) * 0.15;
        } else {
          d.sx += (d.ax - d.sx) * 0.1;
          d.sy += (d.ay - d.sy) * 0.1;
        }

        ctx.moveTo(d.sx + rad, d.sy);
        ctx.arc(d.sx, d.sy, rad, 0, Math.PI * 2);
      }
      ctx.fill();

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      clearInterval(speedInterval);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchend', onTouchEnd);
    };
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />
      <svg className="absolute inset-0 w-full h-full pointer-events-none">
        <defs>
          <radialGradient id="dot-glow-radial">
            <stop offset="0%" stopColor="rgba(201, 162, 75, 0.14)" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
        </defs>
        <circle
          ref={glowRef}
          cx="-9999"
          cy="-9999"
          r="140"
          fill="url(#dot-glow-radial)"
          style={{ opacity: 0, willChange: 'opacity' }}
        />
      </svg>
    </div>
  );
}
