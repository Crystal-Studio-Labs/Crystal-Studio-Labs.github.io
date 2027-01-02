import { useEffect, useRef, type ReactNode } from 'react';
import { animate, stagger } from 'animejs';

interface AnimeStaggerProps {
  children: ReactNode;
  className?: string;
  /** CSS selector matching child elements inside the container to stagger */
  targetSelector?: string;
  delay?: number;
  staggerMs?: number;
  duration?: number;
  translateY?: number;
}

/**
 * Lightweight React + anime.js v5 stagger entrance.
 * Animates compositor-only opacity & transform, respects prefers-reduced-motion,
 * and cleans up cleanly on unmount.
 */
export function AnimeStagger({
  children,
  className,
  targetSelector = '[data-anime]',
  delay = 40,
  staggerMs = 65,
  duration = 620,
  translateY = 18,
}: AnimeStaggerProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const targets = root.querySelectorAll<HTMLElement>(targetSelector);
    if (targets.length === 0) return;

    if (prefersReduced) {
      targets.forEach((el) => {
        el.style.opacity = '1';
        el.style.transform = 'none';
      });
      return;
    }

    const anim = animate(targets, {
      opacity: [0, 1],
      translateY: [translateY, 0],
      duration,
      delay: stagger(staggerMs, { start: delay }),
      ease: 'outExpo',
    });

    return () => {
      anim.pause();
    };
  }, [targetSelector, delay, staggerMs, duration, translateY]);

  return (
    <div ref={rootRef} className={className}>
      {children}
    </div>
  );
}
