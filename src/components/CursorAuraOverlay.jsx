import { useEffect, useRef, useState } from 'react';
import { useTheme } from '../context/ThemeContext';

const DARK_SPARK_COLORS = ['#E2C779', '#FFF4D2'];
const LIGHT_SPARK_COLORS = ['#9A6700', '#B47B00'];

export default function CursorAuraOverlay() {
  const { theme } = useTheme();
  const isLight = theme === 'light';
  const [enabled, setEnabled] = useState(false);
  const auraRef = useRef(null);
  const canvasRef = useRef(null);
  const isLightRef = useRef(isLight);

  useEffect(() => {
    isLightRef.current = isLight;
  }, [isLight]);

  useEffect(() => {
    const finePointerMq = window.matchMedia('(pointer: fine)');
    const reducedMotionMq = window.matchMedia('(prefers-reduced-motion: reduce)');

    const evaluate = () => {
      setEnabled(finePointerMq.matches && !reducedMotionMq.matches);
    };

    evaluate();
    finePointerMq.addEventListener('change', evaluate);
    reducedMotionMq.addEventListener('change', evaluate);

    return () => {
      finePointerMq.removeEventListener('change', evaluate);
      reducedMotionMq.removeEventListener('change', evaluate);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const canvas = canvasRef.current;
    const auraEl = auraRef.current;
    if (!canvas || !auraEl) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const particles = [];
    let targetX = width / 2;
    let targetY = height / 2;
    let auraX = targetX;
    let auraY = targetY;
    let hasMoved = false;
    let lastEmitTime = 0;
    let lastEmitX = 0;
    let lastEmitY = 0;
    let rafId = null;
    let lastFrameTime = performance.now();

    const tick = (now) => {
      const dt = Math.min(now - lastFrameTime, 48);
      lastFrameTime = now;

      // Smooth-lagging ambient PCB grid spotlight
      const lerp = 1 - Math.pow(0.84, dt / 16.67);
      auraX += (targetX - auraX) * lerp;
      auraY += (targetY - auraY) * lerp;

      if (hasMoved) {
        auraEl.style.transform = `translate3d(${auraX.toFixed(1)}px, ${auraY.toFixed(1)}px, 0)`;
      }

      // Render and age micro-sparks
      ctx.clearRect(0, 0, width, height);
      for (let i = particles.length - 1; i >= 0; i -= 1) {
        const p = particles[i];
        p.age += dt;
        if (p.age >= p.maxLife) {
          particles.splice(i, 1);
          continue;
        }
        const progress = p.age / p.maxLife;
        const factor = dt / 16.67;
        p.x += p.vx * factor;
        p.y += p.vy * factor;

        const alpha = p.baseAlpha * (1 - progress) * (1 - progress);
        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      const settled =
        Math.abs(targetX - auraX) < 0.35 && Math.abs(targetY - auraY) < 0.35;

      if (particles.length > 0 || !settled) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    const ensureLoop = () => {
      if (rafId === null) {
        lastFrameTime = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handlePointerMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;

      if (!hasMoved) {
        hasMoved = true;
        auraX = targetX;
        auraY = targetY;
        auraEl.style.opacity = '1';
      }

      // Pause micro-spark emission directly over Hero portrait or open modals
      const overBlockedZone =
        e.target instanceof Element &&
        Boolean(
          e.target.closest('[data-hero-portrait="true"], [role="dialog"]')
        );

      const now = performance.now();
      const dist = Math.hypot(e.clientX - lastEmitX, e.clientY - lastEmitY);

      if (!overBlockedZone && now - lastEmitTime >= 24 && dist >= 5) {
        lastEmitTime = now;
        lastEmitX = e.clientX;
        lastEmitY = e.clientY;

        const count = dist > 26 ? 2 : 1;
        for (let i = 0; i < count; i += 1) {
          if (particles.length >= 36) particles.shift();
          particles.push({
            x: e.clientX + (Math.random() - 0.5) * 10,
            y: e.clientY + (Math.random() - 0.5) * 10,
            vx: (Math.random() - 0.5) * 0.42,
            vy: -0.22 - Math.random() * 0.42,
            radius: 0.75 + Math.random() * 0.5, // 1.5px - 2.5px diameter
            color: (isLightRef.current
              ? LIGHT_SPARK_COLORS
              : DARK_SPARK_COLORS)[Math.floor(Math.random() * 2)],
            baseAlpha: isLightRef.current
              ? 0.28 + Math.random() * 0.16
              : 0.42 + Math.random() * 0.22,
            age: 0,
            maxLife: 500 + Math.random() * 100,
          });
        }
      }

      ensureLoop();
    };

    const handleMouseLeave = () => {
      auraEl.style.opacity = '0';
    };

    const handleMouseEnter = () => {
      if (hasMoved) auraEl.style.opacity = '1';
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden select-none"
    >
      {/* Smooth-lagging radial champagne-gold ambient PCB grid spotlight */}
      <div
        ref={auraRef}
        className="pointer-events-none fixed left-0 top-0 -ml-[280px] -mt-[280px] h-[560px] w-[560px] rounded-full opacity-0 transition-opacity duration-300"
        style={{
          background: isLight
            ? 'radial-gradient(circle, rgba(154, 103, 0, 0.065) 0%, rgba(154, 103, 0, 0.02) 44%, transparent 72%)'
            : 'radial-gradient(circle, rgba(201, 168, 76, 0.065) 0%, rgba(201, 168, 76, 0.022) 44%, transparent 72%)',
        }}
      />

      {/* Lightweight 60fps micro-glitter / signal spark canvas */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none fixed inset-0 h-full w-full"
      />
    </div>
  );
}
