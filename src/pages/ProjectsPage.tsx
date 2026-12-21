import { motion } from 'framer-motion';
import { ArrowUpRight, FolderGit2, Lock, Unlock } from 'lucide-react';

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

const PROJECTS: Array<{
  title: string;
  badges: string[];
  desc: string;
  tech: string[];
  liveUrl?: string;
  githubUrl?: string;
}> = [
  {
    title: 'InkMD',
    badges: ['OPEN SOURCE', 'WEB • DESKTOP • MOBILE'],
    desc: 'A local-first Markdown editor featuring CodeMirror 6, KaTeX math, lazy Mermaid diagrams, offline-ready PWA support, and optional two-way Google Drive sync across Web and Flutter (Desktop & Mobile).',
    tech: ['React 19', 'TypeScript', 'Vite 6', 'CodeMirror 6', 'Tailwind CSS', 'Flutter'],
    liveUrl: 'https://ink-md.vercel.app',
    githubUrl: 'https://github.com/Crystal-Studio-Labs/InkMD'
  },
  {
    title: 'GitCraft',
    badges: ['OPEN SOURCE', 'WEB • SVG STUDIO'],
    desc: 'A GitHub profile and README studio for crafting animated SVG cards, live repository metrics, and custom developer showcases.',
    tech: ['Next.js 14', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'NextAuth', 'Gemini AI'],
    githubUrl: 'https://github.com/Crystal-Studio-Labs/GitCraft'
  },
  {
    title: 'UniRoll',
    badges: ['OPEN SOURCE', 'OFFLINE PWA • WEB'],
    desc: 'A zero-build, offline-ready Universal Attendance Register PWA with custom college branding, flexible roll ranges, history logs, and local PDF/PNG export.',
    tech: ['Vanilla JS', 'HTML5', 'CSS3', 'Offline PWA', 'jsPDF', 'html2canvas'],
    liveUrl: 'https://uniroll.vercel.app',
    githubUrl: 'https://github.com/Crystal-Studio-Labs/UniRoll'
  },
  {
    title: 'KrishiSetu AI',
    badges: ['OPEN SOURCE', 'AI/ML • OFFLINE PWA'],
    desc: 'An offline-first AI crop pathologist diagnosing 28 crop diseases on-device with quantized MobileNetV3, OPFS weight storage, and multilingual voice UX (Odia, Hindi, English).',
    tech: ['React 18', 'Vite', 'TensorFlow.js', 'Keras 3', 'OPFS', 'Web Speech API'],
    liveUrl: 'https://krishi-setu-ai-seven.vercel.app',
    githubUrl: 'https://github.com/SahooShuvranshu/KrishiSetu-AI'
  },
  {
    title: 'Crystal Heimdall',
    badges: ['MONITORING', 'STATUS & ALERTS'],
    desc: 'Real-time service uptime monitoring, synthetic HTTP/TCP/SSL probes, latency heatmaps, incident timelines, W3C Web Push alerts, and dynamic SVG status badges.',
    tech: ['TypeScript', 'React', 'Express', 'Turso (LibSQL)', 'SSE', 'Web Push'],
    liveUrl: 'https://crystal-heimdall.vercel.app'
  },
  {
    title: 'Campus Relay',
    badges: ['OPEN SOURCE', 'FULL-STACK • PWA'],
    desc: 'A resilient campus operations platform with 8-role RBAC, offline IndexedDB outbox sync, HMAC QR digital gate passes, and notice/grievance dispatch.',
    tech: ['Python 3.12', 'FastAPI', 'PostgreSQL', 'React 18', 'TypeScript', 'PWA'],
    githubUrl: 'https://github.com/Crystal-Studio-Labs/Campus-Relay'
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

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginBottom: '1.5rem' }}>
        {PROJECTS.map((project) => (
          <article
            key={project.title}
            className="liquid-glass-elevated"
            style={{
              padding: '1.9rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
                {project.badges.map((badge) => (
                  <span key={badge} className="glass-pill">{badge}</span>
                ))}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-pill"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', color: '#ffffff', textDecoration: 'none' }}
                  >
                    Live App <ArrowUpRight size={14} />
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-pill"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', color: '#ffffff', textDecoration: 'none' }}
                  >
                    GitHub <ArrowUpRight size={14} />
                  </a>
                )}
              </div>
            </div>

            <div>
              <h2 style={{ fontSize: '1.5rem', letterSpacing: '-0.025em', marginBottom: '0.45rem' }}>
                {project.title}
              </h2>
              <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.65, maxWidth: 720 }}>
                {project.desc}
              </p>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {project.tech.map((tech) => (
                <span key={tech} className="glass-pill" style={{ fontSize: '0.75rem', opacity: 0.9 }}>
                  {tech}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>

      <div
        className="liquid-card"
        style={{
          padding: '1.75rem',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.6rem'
        }}
      >
        <FolderGit2 size={22} color="#a855f7" />
        <h3 style={{ fontSize: '1.1rem' }}>More Releases Incoming</h3>
        <p style={{ color: 'var(--text-secondary)', maxWidth: 520, fontSize: '0.9rem' }}>
          Additional AI/ML, cybersecurity, cloud, and Linux utilities are being curated for this catalog.
        </p>
      </div>
    </motion.div>
  );
}
