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
      style={{ paddingTop: '1rem' }}
    >
      <div style={{ marginBottom: '2.25rem' }}>
        <span className="glass-pill glass-pill-purple" style={{ marginBottom: '0.85rem' }}>
          EXPERIMENTS LAB · QUEUED
        </span>
        <h1 style={{ fontSize: 'clamp(2rem, 4.5vw, 3.2rem)', letterSpacing: '-0.035em', marginBottom: '0.6rem' }}>
          Experiments Lab
        </h1>
        <p style={{ color: 'var(--text-secondary)', maxWidth: 640, lineHeight: 1.6 }}>
          Open-source experiments across Cybersecurity, AI/ML, Web &amp; DevOps, Cloud, and Linux
          utilities will be listed here as they are published.
        </p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '1.25rem'
        }}
      >
        {EXPERIMENT_SLOTS.map((item, idx) => (
          <motion.div
            key={item.slot}
            className="liquid-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.06 }}
            whileHover={{ y: -4 }}
            style={{
              padding: '1.75rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.9rem',
              minHeight: 210,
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
