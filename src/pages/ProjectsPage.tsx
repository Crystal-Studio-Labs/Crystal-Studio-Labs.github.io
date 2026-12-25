import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, FolderGit2, Lock, Unlock } from 'lucide-react';

type Maturity = 'Released' | 'Active Dev' | 'Lab R&D';
type Category = 'Web & Apps' | 'AI / ML' | 'Monitoring';
type FilterOption = 'All' | Maturity | Category;

interface ProjectItem {
  title: string;
  maturity: Maturity;
  category: Category;
  platform: string;
  desc: string;
  tech: string[];
  liveUrl?: string;
  githubUrl?: string;
}

const PROJECT_TIERS = [
  {
    icon: <Lock size={18} color="#ffffff" />,
    badge: 'PRIVATE REPOSITORIES',
    title: 'Commissioned & Internal Systems',
    desc: 'Commissioned AI/ML pipelines, web platforms, and proprietary studio infrastructure maintained in private repositories.'
  },
  {
    icon: <Unlock size={18} color="#ffffff" />,
    badge: 'OPEN SOURCE',
    title: 'Public Community Releases',
    desc: 'Developer tools, cross-platform apps, and applied experiments published openly for community use and contributions.'
  }
];

const PROJECTS: ProjectItem[] = [
  {
    title: 'InkMD',
    maturity: 'Active Dev',
    category: 'Web & Apps',
    platform: 'WEB • DESKTOP • MOBILE',
    desc: 'A local-first Markdown editor featuring CodeMirror 6, KaTeX math, lazy Mermaid diagrams, offline-ready PWA support, and optional two-way Google Drive sync across Web and Flutter.',
    tech: ['React 19', 'TypeScript', 'Vite 6', 'CodeMirror 6', 'Tailwind CSS', 'Flutter'],
    liveUrl: 'https://ink-md.vercel.app',
    githubUrl: 'https://github.com/Crystal-Studio-Labs/InkMD'
  },
  {
    title: 'UniRoll',
    maturity: 'Released',
    category: 'Web & Apps',
    platform: 'OFFLINE PWA • WEB',
    desc: 'A zero-build, offline-ready Universal Attendance Register PWA with custom college branding, flexible roll ranges, history logs, and local PDF/PNG export.',
    tech: ['Vanilla JS', 'HTML5', 'CSS3', 'Offline PWA', 'jsPDF', 'html2canvas'],
    liveUrl: 'https://uniroll.vercel.app',
    githubUrl: 'https://github.com/Crystal-Studio-Labs/UniRoll'
  },
  {
    title: 'Crystal Heimdall',
    maturity: 'Active Dev',
    category: 'Monitoring',
    platform: 'STATUS & ALERTS',
    desc: 'Real-time service uptime monitoring, synthetic HTTP/TCP/SSL probes, latency heatmaps, incident timelines, W3C Web Push alerts, and dynamic SVG status badges.',
    tech: ['TypeScript', 'React', 'Express', 'Turso (LibSQL)', 'SSE', 'Web Push'],
    liveUrl: 'https://crystal-heimdall.vercel.app'
  },
  {
    title: 'KrishiSetu AI',
    maturity: 'Lab R&D',
    category: 'AI / ML',
    platform: 'AI/ML • OFFLINE PWA',
    desc: 'An offline-first AI crop pathologist diagnosing 28 crop diseases on-device with quantized MobileNetV3, OPFS weight storage, and multilingual voice UX (Odia, Hindi, English).',
    tech: ['React 18', 'Vite', 'TensorFlow.js', 'Keras 3', 'OPFS', 'Web Speech API'],
    liveUrl: 'https://krishi-setu-ai-seven.vercel.app',
    githubUrl: 'https://github.com/SahooShuvranshu/KrishiSetu-AI'
  },
  {
    title: 'Campus Relay',
    maturity: 'Lab R&D',
    category: 'AI / ML',
    platform: 'FULL-STACK • PWA',
    desc: 'A resilient campus operations platform with 8-role RBAC, offline IndexedDB outbox sync, HMAC QR digital gate passes, and notice/grievance dispatch.',
    tech: ['Python 3.12', 'FastAPI', 'PostgreSQL', 'React 18', 'TypeScript', 'PWA'],
    githubUrl: 'https://github.com/Crystal-Studio-Labs/Campus-Relay'
  },
  {
    title: 'GitCraft',
    maturity: 'Lab R&D',
    category: 'Web & Apps',
    platform: 'WEB • SVG STUDIO',
    desc: 'A GitHub profile and README studio for crafting animated SVG cards, live repository metrics, and custom developer showcases.',
    tech: ['Next.js 14', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'NextAuth', 'Gemini AI'],
    githubUrl: 'https://github.com/Crystal-Studio-Labs/GitCraft'
  }
];

const FILTERS: FilterOption[] = [
  'All',
  'Released',
  'Active Dev',
  'Lab R&D',
  'Web & Apps',
  'AI / ML',
  'Monitoring'
];

function getMaturityClass(maturity: Maturity) {
  if (maturity === 'Released') return 'glass-pill glass-pill-released';
  if (maturity === 'Active Dev') return 'glass-pill glass-pill-active';
  return 'glass-pill glass-pill-purple';
}

export function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All');

  const filteredProjects = PROJECTS.filter((project) => {
    if (activeFilter === 'All') return true;
    return project.maturity === activeFilter || project.category === activeFilter;
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 220, damping: 24 }}
      style={{ paddingTop: 'clamp(1rem, 3vw, 2.5rem)' }}
    >
      <div style={{ marginBottom: 'clamp(2.25rem, 5vw, 3.75rem)' }}>
        <span className="glass-pill" style={{ marginBottom: '1.15rem' }}>
          PORTFOLIO &amp; REPOSITORIES
        </span>
        <h1 style={{ fontSize: 'clamp(2.15rem, 5vw, 3.6rem)', letterSpacing: '-0.035em', marginBottom: '0.9rem' }}>
          Projects
        </h1>
        <p style={{ color: 'var(--text-secondary)', maxWidth: 680, lineHeight: 1.72, fontSize: 'clamp(0.96rem, 1.8vw, 1.04rem)' }}>
          Crystal Studio Labs operates a hybrid model—combining private commissioned &amp; internal
          repositories with open-source releases. Every listing reflects its real maturity status.
        </p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
          gap: 'clamp(1.25rem, 2.5vw, 1.75rem)',
          marginBottom: 'clamp(2.5rem, 5vw, 4rem)'
        }}
      >
        {PROJECT_TIERS.map((tier) => (
          <article
            key={tier.badge}
            className="liquid-card responsive-card"
            style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem', minHeight: 200 }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem' }}>
              <span className="glass-pill">{tier.badge}</span>
              {tier.icon}
            </div>
            <h2 style={{ fontSize: '1.25rem', letterSpacing: '-0.02em' }}>{tier.title}</h2>
            <p style={{ fontSize: '0.93rem', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
              {tier.desc}
            </p>
          </article>
        ))}
      </div>

      {/* Filter Bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1rem',
          marginBottom: '1.75rem'
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
          {FILTERS.map((filter) => {
            const isSelected = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className="glass-pill"
                style={{
                  cursor: 'pointer',
                  background: isSelected ? '#ffffff' : 'rgba(255,255,255,0.06)',
                  color: isSelected ? '#030407' : 'rgba(255,255,255,0.84)',
                  borderColor: isSelected ? '#ffffff' : 'rgba(255,255,255,0.16)',
                  transition: 'all 0.2s ease'
                }}
              >
                {filter}
              </button>
            );
          })}
        </div>

        <span className="mono" style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
          SHOWING {filteredProjects.length} OF {PROJECTS.length}
        </span>
      </div>

      {/* Responsive Project Cards Grid */}
      <div className="projects-grid">
        {filteredProjects.map((project, idx) => (
          <motion.article
            key={project.title}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, delay: idx * 0.03 }}
            className="liquid-glass-elevated responsive-card"
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '1.35rem',
              height: '100%'
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.6rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <span className={getMaturityClass(project.maturity)}>
                    {project.maturity.toUpperCase()}
                  </span>
                  <span className="glass-pill">{project.platform}</span>
                </div>
              </div>

              <div>
                <h2 style={{ fontSize: 'clamp(1.3rem, 2.4vw, 1.55rem)', letterSpacing: '-0.025em', marginBottom: '0.55rem' }}>
                  {project.title}
                </h2>
                <p style={{ fontSize: '0.94rem', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
                  {project.desc}
                </p>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                {project.tech.map((tech) => (
                  <span key={tech} className="glass-pill" style={{ fontSize: '0.72rem', opacity: 0.9 }}>
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.65rem',
                flexWrap: 'wrap',
                paddingTop: '1rem',
                borderTop: '1px solid var(--glass-border)'
              }}
            >
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-btn glass-btn-primary"
                  style={{ padding: '0.52rem 1.05rem', fontSize: '0.82rem' }}
                >
                  Live App <ArrowUpRight size={14} />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-btn"
                  style={{ padding: '0.52rem 1.05rem', fontSize: '0.82rem' }}
                >
                  GitHub <ArrowUpRight size={14} />
                </a>
              )}
            </div>
          </motion.article>
        ))}
      </div>

      <div
        className="liquid-card responsive-card"
        style={{
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.85rem'
        }}
      >
        <FolderGit2 size={22} color="#a855f7" />
        <h3 style={{ fontSize: '1.15rem' }}>More Releases Incoming</h3>
        <p style={{ color: 'var(--text-secondary)', maxWidth: 520, fontSize: '0.92rem', lineHeight: 1.65 }}>
          Additional AI/ML, cybersecurity, cloud, and Linux utilities are being curated for this catalog.
        </p>
      </div>
    </motion.div>
  );
}
