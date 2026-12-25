import { motion } from 'framer-motion';
import { Briefcase, FileText, FlaskConical, GitPullRequest, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { StudioCarousel } from '../components/StudioCarousel';

const DELIVERY_PROCESS = [
  {
    step: '01',
    title: 'Discovery & Scope',
    desc: 'We define clear deliverables, technical requirements, timeline, and a transparent fixed or milestone-based invoice.'
  },
  {
    step: '02',
    title: 'Architecture & Prototype',
    desc: 'Rapid system design, repository setup, and an early working prototype so you can validate direction fast.'
  },
  {
    step: '03',
    title: 'Engineering & QA',
    desc: 'Clean, tested implementation with regular progress updates, security checks, and performance verification.'
  },
  {
    step: '04',
    title: 'Deployment & Handoff',
    desc: 'Production deployment, full source-code ownership, documentation, and final invoice settlement.'
  }
];

export function HomePage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 220, damping: 24 }}
    >
      {/* Hero */}
      <section
        style={{
          textAlign: 'center',
          maxWidth: 900,
          minHeight: 'clamp(52vh, 66vh, 720px)',
          margin: '0 auto clamp(3rem, 7vw, 5.5rem)',
          padding: 'clamp(2rem, 5vw, 4rem) 0',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        <div className="glass-pill" style={{ marginBottom: '1.85rem', padding: '0.48rem 1.15rem' }}>
          <span
            style={{
              width: 7,
              height: 7,
              borderRadius: '50%',
              background: 'var(--accent-purple)',
              boxShadow: '0 0 10px var(--accent-purple)'
            }}
          />
          PRIVATE STUDIO · CONSULTING · OPEN-SOURCE COMMUNITY
        </div>

        <h1
          style={{
            fontSize: 'clamp(2.6rem, 6.4vw, 4.75rem)',
            fontWeight: 800,
            letterSpacing: '-0.04em',
            lineHeight: 1.06,
            marginBottom: '1.65rem'
          }}
        >
          AI/ML, Custom Engineering &amp;{' '}
          <span className="gradient-text">Open-Source Collective.</span>
        </h1>

        <p
          style={{
            fontSize: 'clamp(1.05rem, 1.9vw, 1.22rem)',
            color: 'var(--text-secondary)',
            maxWidth: 680,
            lineHeight: 1.72,
            marginBottom: '2.75rem'
          }}
        >
          Crystal Studio Labs is a student-founded AI/ML studio and growing developer collective—delivering
          commissioned software, building open-source experiments, and expanding into cybersecurity,
          cloud, DevOps, and Linux as new teammates join.
        </p>

        <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap', justifyContent: 'center' }}>
          <Link to="/connect" className="glass-btn glass-btn-primary">
            <FileText size={16} />
            Request Quote / Invoice
          </Link>
          <Link to="/experiments" className="glass-btn">
            <FlaskConical size={16} />
            Experiments Lab
          </Link>
        </div>
      </section>

      {/* Animated Liquid Glass Carousel */}
      <StudioCarousel />

      {/* How We Handle Client Projects */}
      <section className="responsive-section-gap">
        <div style={{ marginBottom: 'clamp(1.75rem, 4vw, 2.75rem)' }}>
          <span className="glass-pill" style={{ marginBottom: '0.95rem' }}>
            CLIENT DELIVERY &amp; INVOICING
          </span>
          <h2 style={{ fontSize: 'clamp(1.9rem, 3.6vw, 2.65rem)', letterSpacing: '-0.03em' }}>
            How We Handle Projects
          </h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: 640, marginTop: '0.75rem', lineHeight: 1.7, fontSize: '1.02rem' }}>
            Structured, transparent execution from initial brief to production handoff and formal invoicing.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
            gap: 'clamp(1rem, 2.5vw, 1.5rem)'
          }}
        >
          {DELIVERY_PROCESS.map((item) => (
            <article
              key={item.step}
              className="liquid-card responsive-card"
              style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem', minHeight: 200 }}
            >
              <span className="mono" style={{ fontSize: '0.78rem', color: 'var(--accent-blue)' }}>
                STEP {item.step}
              </span>
              <h3 style={{ fontSize: '1.12rem', letterSpacing: '-0.02em' }}>{item.title}</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.58 }}>
                {item.desc}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Studio Pillars */}
      <section
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
          gap: 'clamp(1.25rem, 2.5vw, 1.75rem)',
          marginBottom: '2rem'
        }}
      >
        {[
          {
            icon: <Briefcase size={19} color="#ffffff" />,
            title: 'Commissioned Engineering',
            body: 'End-to-end AI/ML systems, web platforms, and custom software delivered with formal scoping and invoicing.'
          },
          {
            icon: <GitPullRequest size={19} color="#ffffff" />,
            title: 'Open-Source Contributions',
            body: 'Private org at the core, with public repositories where external contributors can ship code.'
          },
          {
            icon: <Users size={19} color="#ffffff" />,
            title: 'Focused Studio Team',
            body: 'A compact engineering team (1–5 employees) shipping commissioned software and open-source tools.'
          }
        ].map((item) => (
          <article
            key={item.title}
            className="liquid-card responsive-card"
            style={{ display: 'flex', flexDirection: 'column', gap: '1.05rem', minHeight: 220 }}
          >
            <div
              style={{
                width: 42,
                height: 42,
                borderRadius: '14px',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'rgba(255, 255, 255, 0.08)',
                border: '1px solid rgba(255, 255, 255, 0.18)'
              }}
            >
              {item.icon}
            </div>
            <h3 style={{ fontSize: '1.15rem', letterSpacing: '-0.02em' }}>{item.title}</h3>
            <p style={{ fontSize: '0.93rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              {item.body}
            </p>
          </article>
        ))}
      </section>
    </motion.div>
  );
}
