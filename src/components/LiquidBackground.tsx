import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

export function LiquidBackground() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = glowRef.current;
    if (!el) return;

    const onMove = (e: PointerEvent) => {
      el.style.transform = `translate3d(${e.clientX - 240}px, ${e.clientY - 240}px, 0)`;
      el.style.opacity = '1';
    };

    const onLeave = () => {
      el.style.opacity = '0';
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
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
        background: 'radial-gradient(circle at 50% 0%, #0d0e14 0%, #030407 72%)'
      }}
    >
      {/* Interactive Mouse-Following Optical Glow */}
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
          transition: 'opacity 0.35s ease',
          willChange: 'transform',
          background:
            'radial-gradient(circle, rgba(255, 255, 255, 0.14) 0%, rgba(168, 85, 247, 0.08) 40%, transparent 70%)',
          filter: 'blur(36px)'
        }}
      />

      {/* Subtle Silver-White Liquid Orb */}
      <motion.div
        animate={{
          x: [0, 45, -25, 0],
          y: [0, 30, -20, 0],
          scale: [1, 1.08, 0.96, 1]
        }}
        transition={{
          duration: 24,
          repeat: Infinity,
          ease: 'easeInOut'
        }}
        style={{
          position: 'absolute',
          top: '-20%',
          left: '-10%',
          width: '58vw',
          height: '58vw',
          maxWidth: 740,
          maxHeight: 740,
          borderRadius: '50%',
          filter: 'blur(130px)',
          background:
            'radial-gradient(circle, rgba(255, 255, 255, 0.12) 0%, rgba(255, 255, 255, 0.04) 55%, transparent 75%)'
        }}
      />

      {/* Rare Subtle Blue/Purple Accent Orb */}
      <motion.div
        animate={{
          x: [0, -40, 25, 0],
          y: [0, -25, 35, 0],
          scale: [1, 0.95, 1.06, 1]
        }}
        transition={{
          duration: 28,
          repeat: Infinity,
          ease: 'easeInOut'
        }}
        style={{
          position: 'absolute',
          top: '20%',
          right: '-14%',
          width: '52vw',
          height: '52vw',
          maxWidth: 640,
          maxHeight: 640,
          borderRadius: '50%',
          filter: 'blur(130px)',
          background:
            'radial-gradient(circle, rgba(139, 92, 246, 0.14) 0%, rgba(59, 130, 246, 0.08) 55%, transparent 75%)'
        }}
      />

      <div className="liquid-grid-overlay" />
    </div>
  );
}
