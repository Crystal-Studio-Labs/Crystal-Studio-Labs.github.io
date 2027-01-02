import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';

export interface HeroSlide {
  src: string;
  alt: string;
  caption: string;
}

const SLIDES: HeroSlide[] = [
  {
    src: '/hero-1.jpg',
    alt: 'Faceted monochrome obsidian crystal prism with specular rim lighting',
    caption: '01 · Precision & restraint',
  },
  {
    src: '/hero-2.jpg',
    alt: 'Layered frosted dark glass monolith planes receding in perspective',
    caption: '02 · Systems built to hold',
  },
  {
    src: '/hero-3.jpg',
    alt: 'Concentric optical glass rings around a luminous monochrome core',
    caption: '03 · Open-source engineering',
  },
];

const AUTO_INTERVAL_MS = 5800;

export function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(() => {
    setIndex((i) => (i + 1) % SLIDES.length);
  }, []);

  const prev = useCallback(() => {
    setIndex((i) => (i - 1 + SLIDES.length) % SLIDES.length);
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (paused || prefersReduced) return;
    const id = window.setInterval(next, AUTO_INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [paused, index, next]);

  return (
    <div
      className="hero-bg-carousel"
      aria-label="Hero background gallery"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {SLIDES.map((slide, i) => (
        <img
          key={slide.src}
          src={slide.src}
          alt={slide.alt}
          aria-hidden={i !== index}
          className={`hero-bg-slide${i === index ? ' active' : ''}`}
          loading={i === 0 ? 'eager' : 'lazy'}
          decoding="async"
        />
      ))}

      <div className="hero-bg-scrim" aria-hidden="true" />

      <div className="hero-bg-controls">
        <span className="hero-bg-caption mono">{SLIDES[index]?.caption}</span>

        <div className="hero-bg-controls-bar">
          <div className="hero-carousel-dots" role="tablist" aria-label="Choose background slide">
            {SLIDES.map((slide, i) => (
              <button
                key={slide.src}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Show slide ${i + 1}: ${slide.caption}`}
                className={`hero-dot${i === index ? ' hero-dot-active' : ''}`}
                onClick={() => setIndex(i)}
              />
            ))}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <button
              type="button"
              className="hero-icon-btn"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? 'Resume background slideshow' : 'Pause background slideshow'}
              aria-pressed={paused}
            >
              {paused ? <Play size={12} aria-hidden="true" /> : <Pause size={12} aria-hidden="true" />}
            </button>
            <button
              type="button"
              className="hero-icon-btn"
              onClick={prev}
              aria-label="Previous background slide"
            >
              <ChevronLeft size={14} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="hero-icon-btn"
              onClick={next}
              aria-label="Next background slide"
            >
              <ChevronRight size={14} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
