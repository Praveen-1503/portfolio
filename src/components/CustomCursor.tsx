import { useEffect, useRef, useState } from 'react';

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], [role="tab"], [role="slider"], input, textarea, select, [data-cursor="interactive"]';

/**
 * Refined desktop-only custom cursor:
 * - Outer 0x0 anchor containers receive ONLY translate3d(x, y, 0) so CSS transitions
 *   never conflict with pointer coordinates or split the dot and ring on click.
 * - Inner dot & ring stay concentric around the anchor center.
 * - On click, the ring snaps cleanly onto the dot and emits a subtle fading ripple.
 */
export function CustomCursor() {
  const dotAnchorRef = useRef<HTMLDivElement>(null);
  const ringAnchorRef = useRef<HTMLDivElement>(null);
  const glowAnchorRef = useRef<HTMLDivElement>(null);
  const rippleLayerRef = useRef<HTMLDivElement>(null);

  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const sync = () => {
      setEnabled(finePointer.matches && !reducedMotion.matches);
    };
    sync();

    finePointer.addEventListener('change', sync);
    reducedMotion.addEventListener('change', sync);
    return () => {
      finePointer.removeEventListener('change', sync);
      reducedMotion.removeEventListener('change', sync);
    };
  }, []);

  useEffect(() => {
    if (!enabled) {
      document.body.classList.remove('has-custom-cursor');
      return;
    }

    document.body.classList.add('has-custom-cursor');

    let targetX = -100;
    let targetY = -100;
    let ringX = -100;
    let ringY = -100;
    let glowX = -200;
    let glowY = -200;
    let initialized = false;
    let rafId = 0;

    const applyTransforms = () => {
      if (dotAnchorRef.current) {
        dotAnchorRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
      }
      if (ringAnchorRef.current) {
        ringAnchorRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      if (glowAnchorRef.current) {
        glowAnchorRef.current.style.transform = `translate3d(${glowX}px, ${glowY}px, 0)`;
      }
    };

    const spawnRipple = (x: number, y: number) => {
      const container = rippleLayerRef.current;
      if (!container) return;

      const el = document.createElement('span');
      el.className = 'cursor-ripple';
      el.style.left = `${x}px`;
      el.style.top = `${y}px`;
      container.appendChild(el);

      window.setTimeout(() => {
        el.remove();
      }, 520);
    };

    const handleMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;

      if (!initialized) {
        ringX = targetX;
        ringY = targetY;
        glowX = targetX;
        glowY = targetY;
        initialized = true;
      }

      setVisible(true);
      const el = document.elementFromPoint(e.clientX, e.clientY);
      setHovering(Boolean(el?.closest(INTERACTIVE_SELECTOR)));
    };

    const handleDown = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      // Snap ring immediately onto the exact dot coordinate so they never split on click
      ringX = targetX;
      ringY = targetY;
      applyTransforms();
      setVisible(true);
      setPressed(true);
      spawnRipple(targetX, targetY);
    };

    const handleUp = () => setPressed(false);
    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);

    const animate = () => {
      // Responsive lerp keeps ring close during fast movement
      ringX += (targetX - ringX) * 0.28;
      ringY += (targetY - ringY) * 0.28;
      glowX += (targetX - glowX) * 0.1;
      glowY += (targetY - glowY) * 0.1;

      applyTransforms();
      rafId = window.requestAnimationFrame(animate);
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    window.addEventListener('pointerdown', handleDown, { passive: true });
    window.addEventListener('pointerup', handleUp, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);
    rafId = window.requestAnimationFrame(animate);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerdown', handleDown);
      window.removeEventListener('pointerup', handleUp);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
      window.cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  const ringSize = pressed ? 24 : hovering ? 46 : 30;

  return (
    <div
      aria-hidden="true"
      className="no-print pointer-events-none fixed inset-0 z-[100] overflow-hidden"
    >
      {/* Click ripple container */}
      <div ref={rippleLayerRef} className="fixed inset-0 overflow-hidden" />

      {/* Whisper-quiet ambient spotlight */}
      <div ref={glowAnchorRef} className="fixed top-0 left-0 will-change-transform">
        <div
          className={`h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full transition-opacity duration-500 ${
            visible ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            background:
              'radial-gradient(circle, rgba(212, 238, 196, 0.055) 0%, rgba(212, 238, 196, 0.015) 38%, transparent 70%)',
          }}
        />
      </div>

      {/* Concentric lagging hairline ring (never mixes translate3d with CSS transitions) */}
      <div ref={ringAnchorRef} className="fixed top-0 left-0 will-change-transform">
        <div
          style={{ width: `${ringSize}px`, height: `${ringSize}px` }}
          className={`-translate-x-1/2 -translate-y-1/2 rounded-full border transition-[width,height,border-color,background-color,opacity] duration-150 ease-out ${
            visible ? 'opacity-100' : 'opacity-0'
          } ${
            pressed
              ? 'border-[#d4eec4]/80 bg-[#d4eec4]/10'
              : hovering
                ? 'border-[#d4eec4]/55 bg-[#d4eec4]/[0.06]'
                : 'border-white/25 bg-transparent'
          }`}
        />
      </div>

      {/* Exact pointer dot with mix-blend-difference so it stays visible on black & white */}
      <div ref={dotAnchorRef} className="fixed top-0 left-0 will-change-transform">
        <div
          className={`h-[5px] w-[5px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#f4f4f2] mix-blend-difference transition-opacity duration-150 ${
            visible ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </div>
    </div>
  );
}
