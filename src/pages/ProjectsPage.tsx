import { motion } from 'framer-motion';
import { FolderGit2, Lock, Unlock } from 'lucide-react';

const PROJECT_TIERS = [
  {
    icon: <Lock size={18} color="#ffffff" />,
    badge: 'PRIVATE REPOSITORIES',
    title: 'Commissioned & Internal Systems',
    desc: 'Client-commissioned AI/ML pipelines, web platforms, and proprietary studio infrastructure maintained in private repositories.'
  },
  {
    icon: <Unlock size={18} color="#ffffff" />,
    badge: 'OPEN SOURCE',
    title: 'Public Community Releases',
    desc: 'Selected developer tools, Linux utilities, and security experiments published openly for community use and contributions.'
  }
];

export function ProjectsPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 220, damping: 24 }}
      style={{ paddingTop: '1rem' }}
    >
      <div style={{ marginBottom: '2.25rem' }}>
        <span className="glass-pill" style={{ marginBottom: '0.85rem' }}>
          PORTFOLIO &amp; REPOSITORIES
        </span>
        <h1 style={{ fontSize: 'clamp(2rem, 4.5vw, 3.2rem)', letterSpacing: '-0.035em', marginBottom: '0.6rem' }}>
          Projects
        </h1>
        <p style={{ color: 'var(--text-secondary)', maxWidth: 650, lineHeight: 1.65 }}>
          Crystal Studio Labs operates a hybrid model—combining private client &amp; internal
          repositories with open-source releases. New project listings will appear here soon.
        </p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '1.25rem',
          marginBottom: '1.5rem'
        }}
      >
        {PROJECT_TIERS.map((tier) => (
          <article
            key={tier.badge}
            className="liquid-card"
            style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span className="glass-pill">{tier.badge}</span>
              {tier.icon}
            </div>
            <h2 style={{ fontSize: '1.25rem', letterSpacing: '-0.02em' }}>{tier.title}</h2>
            <p style={{ fontSize: '0.93rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              {tier.desc}
            </p>
          </article>
        ))}
      </div>

      <div
        className="liquid-glass-elevated"
        style={{
          padding: '2.25rem',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.75rem'
        }}
      >
        <FolderGit2 size={24} color="#a855f7" />
        <h3 style={{ fontSize: '1.2rem' }}>Project Catalog Updating</h3>
        <p style={{ color: 'var(--text-secondary)', maxWidth: 520, fontSize: '0.93rem' }}>
          We are currently curating our upcoming AI/ML, cybersecurity, cloud, and Linux releases
          for this page.
        </p>
      </div>
    </motion.div>
  );
}
