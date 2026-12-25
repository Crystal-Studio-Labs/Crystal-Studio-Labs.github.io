import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Cpu, Cloud, Shield, Terminal } from 'lucide-react';

const SLIDES = [
  {
    tag: '01 · AI & MACHINE LEARNING',
    title: 'Applied AI Systems & Model Pipelines',
    desc: 'Practical machine learning workflows, inference tooling, and intelligent automation engineered for real-world deployment.',
    icon: <Cpu size={22} color="#60a5fa" />,
    metrics: ['Model Integration', 'Fast Inference', 'Production Ready']
  },
  {
    tag: '02 · CYBERSECURITY & CLOUD',
    title: 'Hardened Infrastructure & DevOps',
    desc: 'Security-first web architectures, automated CI/CD pipelines, and resilient cloud deployments.',
    icon: <Shield size={22} color="#a855f7" />,
    metrics: ['Security Audits', 'Cloud Native', 'CI/CD Automation']
  },
  {
    tag: '03 · LINUX UTILITIES',
    title: 'Lightweight System & CLI Tooling',
    desc: 'Zero-bloat POSIX utilities and developer tools crafted for daily Linux workflows and open-source collaboration.',
    icon: <Terminal size={22} color="#ffffff" />,
    metrics: ['Low Overhead', 'POSIX Compatible', 'Open Source']
  },
  {
    tag: '04 · ENTERPRISE PARTNERSHIPS',
    title: 'Commissioned Engineering & Growth',
    desc: 'Structured scoping, transparent milestone invoicing, and collaborative delivery for organizations and teams.',
    icon: <Cloud size={22} color="#60a5fa" />,
    metrics: ['Formal Invoicing', 'Milestone Delivery', 'Full Ownership']
  }
];

export function StudioCarousel() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % SLIDES.length);
    }, 5200);
    return () => clearInterval(timer);
  }, []);

  const slide = SLIDES[index];

  return (
    <div className="liquid-glass-elevated responsive-section-gap" style={{ overflow: 'hidden' }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '1.1rem 1.85rem',
          borderBottom: '1px solid var(--glass-border)',
          background: 'rgba(255,255,255,0.02)'
        }}
      >
        <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
          CORE PRACTICES
        </span>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <button
            type="button"
            aria-label="Previous slide"
            onClick={() => setIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length)}
            className="glass-pill"
            style={{ cursor: 'pointer', padding: '0.32rem 0.5rem' }}
          >
            <ChevronLeft size={14} />
          </button>
          <button
            type="button"
            aria-label="Next slide"
            onClick={() => setIndex((prev) => (prev + 1) % SLIDES.length)}
            className="glass-pill"
            style={{ cursor: 'pointer', padding: '0.32rem 0.5rem' }}
          >
            <ChevronRight size={14} />
          </button>
        </div>
      </div>

      <div className="responsive-card">
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.tag}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ type: 'spring', stiffness: 260, damping: 26 }}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
              gap: 'clamp(1.5rem, 4vw, 2.75rem)',
              alignItems: 'center'
            }}
          >
            <div>
              <span className="glass-pill glass-pill-purple" style={{ marginBottom: '0.85rem' }}>
                {slide.tag}
              </span>
              <h2 style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', letterSpacing: '-0.03em', marginBottom: '0.65rem' }}>
                {slide.title}
              </h2>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.65 }}>{slide.desc}</p>
            </div>

            <div
              className="liquid-glass"
              style={{
                padding: '1.5rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.85rem',
                background: 'rgba(255,255,255,0.03)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                {slide.icon}
                <span className="mono" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  DELIVERABLES
                </span>
              </div>
              {slide.metrics.map((m) => (
                <div
                  key={m}
                  style={{
                    padding: '0.55rem 0.85rem',
                    borderRadius: '12px',
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    fontSize: '0.88rem',
                    fontWeight: 500
                  }}
                >
                  {m}
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        <div style={{ display: 'flex', gap: '0.55rem', marginTop: '2.25rem', justifyContent: 'center' }}>
          {SLIDES.map((s, i) => (
            <button
              key={s.tag}
              type="button"
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => setIndex(i)}
              style={{
                width: index === i ? 24 : 8,
                height: 8,
                borderRadius: '9999px',
                border: 'none',
                background: index === i ? '#ffffff' : 'rgba(255,255,255,0.22)',
                cursor: 'pointer',
                transition: 'width 0.25s ease, background 0.25s ease'
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
