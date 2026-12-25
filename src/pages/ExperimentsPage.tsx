import { motion } from 'framer-motion';

const EXPERIMENT_SLOTS = [
  {
    slot: 'AI / ML',
    status: 'Queued',
    title: 'Applied AI Experiments',
    desc: 'Open-source ML tools and applied model workflows—listing soon.'
  },
  {
    slot: 'CYBERSECURITY',
    status: 'Queued',
    title: 'Security & Audit Tooling',
    desc: 'Defensive security utilities and hardened infrastructure experiments—listing soon.'
  },
  {
    slot: 'WEB & DEVOPS',
    status: 'Queued',
    title: 'Web & Cloud Automation',
    desc: 'CI/CD workflows, cloud-native templates, and deployment tools—listing soon.'
  },
  {
    slot: 'LINUX',
    status: 'Queued',
    title: 'Linux Utilities',
    desc: 'Lightweight Linux system tools and CLI experiments—listing soon.'
  }
];

export function ExperimentsPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 220, damping: 24 }}
      style={{ paddingTop: '2.5rem' }}
    >
      <div style={{ marginBottom: '3.75rem' }}>
        <span className="glass-pill glass-pill-purple" style={{ marginBottom: '1.15rem' }}>
          EXPERIMENTS LAB · QUEUED
        </span>
        <h1 style={{ fontSize: 'clamp(2.3rem, 5vw, 3.6rem)', letterSpacing: '-0.035em', marginBottom: '0.9rem' }}>
          Experiments Lab
        </h1>
        <p style={{ color: 'var(--text-secondary)', maxWidth: 660, lineHeight: 1.72, fontSize: '1.04rem' }}>
          Open-source experiments across Cybersecurity, AI/ML, Web &amp; DevOps, Cloud, and Linux
          utilities will be listed here as they are published.
        </p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
          gap: 'clamp(1.25rem, 2.5vw, 1.75rem)'
        }}
      >
        {EXPERIMENT_SLOTS.map((item, idx) => (
          <motion.div
            key={item.slot}
            className="liquid-card responsive-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.06 }}
            whileHover={{ y: -4 }}
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '1.2rem',
              minHeight: 240,
              justifyContent: 'space-between'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="glass-pill">{item.slot}</span>
              <span className="glass-pill glass-pill-purple">{item.status}</span>
            </div>
            <div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.4rem' }}>{item.title}</h3>
              <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                {item.desc}
              </p>
            </div>
            <div
              className="mono"
              style={{
                fontSize: '0.75rem',
                color: 'var(--text-muted)',
                paddingTop: '0.75rem',
                borderTop: '1px solid var(--glass-border)'
              }}
            >
              OPEN SOURCE // CONTRIBUTIONS WELCOME
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
