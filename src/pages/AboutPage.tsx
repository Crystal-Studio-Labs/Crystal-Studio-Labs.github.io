import { motion } from 'framer-motion';
import { ArrowUpRight, Cloud, Cpu, Github, Linkedin, Shield, Terminal } from 'lucide-react';

export function AboutPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 220, damping: 24 }}
      style={{ paddingTop: '2.5rem' }}
    >
      <div style={{ marginBottom: '3.75rem' }}>
        <span className="glass-pill" style={{ marginBottom: '1.15rem' }}>
          ABOUT THE STUDIO &amp; FOUNDER
        </span>
        <h1 style={{ fontSize: 'clamp(2.3rem, 5vw, 3.6rem)', letterSpacing: '-0.035em', marginBottom: '0.9rem' }}>
          About Crystal Studio Labs
        </h1>
        <p style={{ color: 'var(--text-secondary)', maxWidth: 680, lineHeight: 1.72, fontSize: '1.04rem' }}>
          Crystal Studio Labs is a private engineering studio and open-source community founded by an
          AI/ML student. We take on commissioned software projects while building a collaborative
          collective across AI/ML, cybersecurity, cloud, DevOps, and Linux.
        </p>
      </div>

      {/* Founder Profile Card */}
      <div
        className="liquid-glass-elevated responsive-card"
        style={{
          marginBottom: 'clamp(2rem, 5vw, 3.5rem)',
          display: 'flex',
          alignItems: 'center',
          gap: 'clamp(1.25rem, 3.5vw, 2.25rem)',
          flexWrap: 'wrap'
        }}
      >
        <img
          src="https://github.com/SahooShuvranshu.png"
          alt="Shuvransu Sekhar Sahoo"
          width={88}
          height={88}
          style={{
            borderRadius: '50%',
            border: '2px solid rgba(255,255,255,0.28)',
            objectFit: 'cover'
          }}
        />
        <div style={{ flex: 1, minWidth: 240 }}>
          <span className="glass-pill glass-pill-purple" style={{ marginBottom: '0.55rem' }}>
            FOUNDER · AI/ML STUDENT &amp; SYSTEMS BUILDER
          </span>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '0.35rem' }}>Shuvransu Sekhar Sahoo</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '1rem' }}>
            Founder of Crystal Studio Labs—delivering commissioned AI/ML engineering and
            maintaining open-source tools across security, cloud, DevOps, and Linux.
          </p>
          <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
            <a
              href="https://github.com/SahooShuvranshu"
              target="_blank"
              rel="noopener noreferrer"
              className="glass-btn"
              style={{ padding: '0.55rem 1rem', fontSize: '0.84rem' }}
            >
              <Github size={15} />
              GitHub Profile
              <ArrowUpRight size={14} />
            </a>
            <a
              href="https://www.linkedin.com/in/shuvransu-sekhar-sahoo/"
              target="_blank"
              rel="noopener noreferrer"
              className="glass-btn"
              style={{ padding: '0.55rem 1rem', fontSize: '0.84rem' }}
            >
              <Linkedin size={15} />
              LinkedIn
              <ArrowUpRight size={14} />
            </a>
            <a
              href="https://sahooshuvranshu.is-a.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="glass-btn"
              style={{ padding: '0.55rem 1rem', fontSize: '0.84rem' }}
            >
              Portfolio
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </div>

      {/* Domain Pillars */}
      <div
        className="liquid-glass-elevated responsive-card"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))',
          gap: 'clamp(1.5rem, 3.5vw, 2.25rem)'
        }}
      >
        <div>
          <Cpu size={20} color="#ffffff" style={{ marginBottom: '0.65rem' }} />
          <h3 style={{ fontSize: '1.1rem', marginBottom: '0.4rem' }}>AI / ML Engineering</h3>
          <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
            Building practical AI/ML systems and delivering reliable software for commissioned engagements.
          </p>
        </div>
        <div>
          <Shield size={20} color="#ffffff" style={{ marginBottom: '0.65rem' }} />
          <h3 style={{ fontSize: '1.1rem', marginBottom: '0.4rem' }}>Cybersecurity &amp; Cloud</h3>
          <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
            Experimenting with security tooling, web DevOps pipelines, and cloud-native setups.
          </p>
        </div>
        <div>
          <Cloud size={20} color="#ffffff" style={{ marginBottom: '0.65rem' }} />
          <h3 style={{ fontSize: '1.1rem', marginBottom: '0.4rem' }}>Linux Utilities</h3>
          <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
            Shipping small, fast Linux utilities that people can use and contribute to on GitHub.
          </p>
        </div>
        <div>
          <Terminal size={20} color="#ffffff" style={{ marginBottom: '0.65rem' }} />
          <h3 style={{ fontSize: '1.1rem', marginBottom: '0.4rem' }}>1–5 Employees</h3>
          <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
            A focused, agile studio team collaborating on commissioned software and open-source builds.
          </p>
        </div>
      </div>
    </motion.div>
  );
}
