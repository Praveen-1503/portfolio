import { useEffect, useRef } from 'react';

interface Flake {
  x: number;
  y: number;
  r: number;
  speedY: number;
  speedX: number;
  swayAmp: number;
  swayFreq: number;
  swayPhase: number;
  alpha: number;
  soft: boolean;
}

/**
 * Subtle, LeetCode-style minimal ambient snowfall rendered on a single DPR-aware canvas.
 * Varied speck sizes (0.6–2.2px), soft depth opacities, gentle diagonal drift & sway.
 * Respects prefers-reduced-motion and automatically hides in print mode.
 */
export function SnowCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reducedMotion.matches) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let flakes: Flake[] = [];
    let tick = 0;

    const createFlake = (randomY: boolean): Flake => {
      const depth = Math.random(); // 0 = far/tiny, 1 = close/brighter
      const r = 0.55 + depth * depth * 1.65;
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -6 - Math.random() * 24,
        r,
        speedY: 0.2 + depth * 0.62,
        speedX: 0.04 + (Math.random() - 0.35) * 0.16,
        swayAmp: 0.15 + depth * 0.35,
        swayFreq: 0.004 + Math.random() * 0.008,
        swayPhase: Math.random() * Math.PI * 2,
        alpha: 0.13 + depth * 0.44,
        soft: depth > 0.78,
      };
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = Math.min(165, Math.max(48, Math.floor((width * height) / 9600)));
      if (flakes.length === 0) {
        flakes = Array.from({ length: targetCount }, () => createFlake(true));
      } else if (flakes.length < targetCount) {
        while (flakes.length < targetCount) flakes.push(createFlake(true));
      } else if (flakes.length > targetCount) {
        flakes.length = targetCount;
      }
    };

    const render = () => {
      tick += 1;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < flakes.length; i += 1) {
        const f = flakes[i];
        f.y += f.speedY;
        f.x += f.speedX + Math.sin(tick * f.swayFreq + f.swayPhase) * f.swayAmp;

        if (f.y > height + 8) {
          f.y = -6;
          f.x = Math.random() * width;
        }
        if (f.x > width + 8) f.x = -6;
        if (f.x < -8) f.x = width + 6;

        if (f.soft) {
          const g = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r * 2.1);
          g.addColorStop(0, `rgba(244, 246, 242, ${f.alpha})`);
          g.addColorStop(0.5, `rgba(220, 226, 220, ${f.alpha * 0.35})`);
          g.addColorStop(1, 'rgba(220, 226, 220, 0)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r * 2.1, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = `rgba(236, 238, 234, ${f.alpha})`;
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      rafId = window.requestAnimationFrame(render);
    };

    resize();
    render();
    window.addEventListener('resize', resize, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="no-print pointer-events-none fixed inset-0 z-[1]"
    />
  );
}
