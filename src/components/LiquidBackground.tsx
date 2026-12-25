import { useEffect, useRef } from 'react';

export function LiquidBackground() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = glowRef.current;
    if (!el) return;

    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (isTouch) return;

    let rafId = 0;
    let lastX = 0;
    let lastY = 0;
    let active = false;

    const paint = () => {
      rafId = 0;
      if (!active) return;
      el.style.transform = `translate3d(${lastX - 240}px, ${lastY - 240}px, 0)`;
      el.style.opacity = '1';
    };

    const onMove = (e: PointerEvent) => {
      lastX = e.clientX;
      lastY = e.clientY;
      active = true;
      if (!rafId) {
        rafId = window.requestAnimationFrame(paint);
      }
    };

    const onLeave = () => {
      active = false;
      el.style.opacity = '0';
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        contain: 'strict',
        background: 'radial-gradient(circle at 50% 0%, #0d0e14 0%, #030407 72%)'
      }}
    >
      {/* Interactive Mouse-Following Optical Glow (zero blur filter for smooth 60fps) */}
      <div
        ref={glowRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: 480,
          height: 480,
          borderRadius: '50%',
          opacity: 0,
          transition: 'opacity 0.3s ease',
          willChange: 'transform',
          background:
            'radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, rgba(168, 85, 247, 0.055) 32%, transparent 68%)'
        }}
      />

      {/* Subtle Silver-White Liquid Orb (pure radial falloff, no expensive blur filter) */}
      <div
        className="liquid-orb-a"
        style={{
          position: 'absolute',
          top: '-18%',
          left: '-12%',
          width: '62vw',
          height: '62vw',
          maxWidth: 820,
          maxHeight: 820,
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(255, 255, 255, 0.085) 0%, rgba(255, 255, 255, 0.03) 38%, transparent 68%)'
        }}
      />

      {/* Rare Subtle Blue/Purple Accent Orb */}
      <div
        className="liquid-orb-b"
        style={{
          position: 'absolute',
          top: '18%',
          right: '-14%',
          width: '56vw',
          height: '56vw',
          maxWidth: 720,
          maxHeight: 720,
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(139, 92, 246, 0.11) 0%, rgba(59, 130, 246, 0.055) 38%, transparent 68%)'
        }}
      />

      <div className="liquid-grid-overlay" />
    </div>
  );
}
