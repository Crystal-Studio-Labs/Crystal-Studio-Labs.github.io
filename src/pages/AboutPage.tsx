import { m } from 'framer-motion';
import {
  ArrowUpRight,
  Github,
  Layers,
  Linkedin,
  Mail,
  Shield,
  Terminal,
  Users
} from 'lucide-react';
import { useState } from 'react';
import { PageMeta } from '../components/PageMeta';
import { Reveal } from '../components/Reveal';
import { PRINCIPLES, ROUTE_META, STUDIO, type Principle } from '../data/studio';

const EASE = [0.22, 1, 0.36, 1] as const;

function getPrincipleIcon(icon: Principle['icon']) {
  switch (icon) {
    case 'terminal':
      return Terminal;
    case 'layers':
      return Layers;
    case 'shield':
      return Shield;
    case 'users':
      return Users;
  }
}

const ORG_PRESENCE = [
  {
    label: 'GitHub Organization',
    value: 'github.com/Crystal-Studio-Labs',
    href: STUDIO.links.github
  },
  {
    label: 'LinkedIn Company Page',
    value: 'Crystal Studio Labs',
    href: STUDIO.links.linkedin
  },
  {
    label: 'Discord Community',
    value: 'discord.gg/EdbUJHNv9J',
    href: STUDIO.links.discord
  },
  {
    label: 'Itch.io Releases',
    value: 'crystalstudiolabs.itch.io',
    href: STUDIO.links.itch
  },
  {
    label: 'Direct Email',
    value: STUDIO.email,
    href: `mailto:${STUDIO.email}`
  }
];

export function AboutPage() {
  const [avatarError, setAvatarError] = useState(false);
  const meta = ROUTE_META['/about'];

  return (
    <m.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: EASE }}
    >
      <PageMeta
        title={meta.title}
        description={meta.description}
        canonicalPath="/about"
      />

      <section className="section" aria-labelledby="about-heading">
        <div className="container">
          {/* Studio Manifesto */}
          <div className="section-header" style={{ maxWidth: 740 }}>
            <p className="eyebrow" style={{ marginBottom: '0.8rem' }}>
              ABOUT THE STUDIO
            </p>
            <h1 id="about-heading" className="display-h1" style={{ marginBottom: '1.1rem' }}>
              Small by choice. Engineered with discipline.
            </h1>
            <p className="lead-text">
              Crystal Studio Labs is a hybrid engineering studio ({STUDIO.teamSize}) based in{' '}
              {STUDIO.location}. We pair focused commissioned engineering in private repositories
              with practical open-source software shipped publicly under clear licenses.
            </p>
          </div>

          {/* 4 Engineering Principles */}
          <section className="section-tight" aria-labelledby="principles-heading">
            <h2 id="principles-heading" className="section-h2" style={{ marginBottom: '1.5rem' }}>
              Engineering Principles
            </h2>

            <div className="two-col">
              {PRINCIPLES.map((principle, idx) => {
                const Icon = getPrincipleIcon(principle.icon);
                return (
                  <Reveal key={principle.title} delay={idx * 0.04}>
                    <article
                      className="card"
                      style={{
                        height: '100%',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.85rem'
                      }}
                    >
                      <div
                        style={{
                          width: 40,
                          height: 40,
                          borderRadius: '10px',
                          background: 'var(--bg-raised)',
                          border: '1px solid var(--border-subtle)',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: 'var(--text-primary)'
                        }}
                      >
                        <Icon size={18} aria-hidden="true" />
                      </div>
                      <h3 style={{ fontSize: '1.18rem', color: 'var(--text-primary)' }}>
                        {principle.title}
                      </h3>
                      <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.65 }}>
                        {principle.description}
                      </p>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </section>

          {/* Founder Card (Founder ONLY per privacy policy) */}
          <section className="section-tight" aria-labelledby="founder-heading">
            <h2 id="founder-heading" className="section-h2" style={{ marginBottom: '1.5rem' }}>
              Founder
            </h2>

            <Reveal>
              <article
                className="surface-panel"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 'clamp(1.25rem, 3vw, 2rem)',
                  flexWrap: 'wrap'
                }}
              >
                {!avatarError ? (
                  <img
                    src={STUDIO.founder.avatar}
                    alt={STUDIO.founder.name}
                    width={88}
                    height={88}
                    loading="lazy"
                    decoding="async"
                    onError={() => setAvatarError(true)}
                    style={{
                      borderRadius: '50%',
                      border: '1px solid var(--border-hover)',
                      objectFit: 'cover',
                      flexShrink: 0,
                      background: 'var(--bg-raised)'
                    }}
                  />
                ) : (
                  <div
                    role="img"
                    aria-label={STUDIO.founder.name}
                    style={{
                      width: 88,
                      height: 88,
                      borderRadius: '50%',
                      border: '1px solid var(--border-hover)',
                      background: 'var(--bg-raised)',
                      color: 'var(--text-primary)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '1.5rem',
                      fontWeight: 600,
                      flexShrink: 0
                    }}
                  >
                    SS
                  </div>
                )}

                <div style={{ flex: 1, minWidth: 240 }}>
                  <p className="eyebrow" style={{ marginBottom: '0.45rem' }}>
                    {STUDIO.founder.role}
                  </p>
                  <h3 style={{ fontSize: '1.55rem', marginBottom: '0.45rem' }}>
                    {STUDIO.founder.name}
                  </h3>
                  <p
                    style={{
                      color: 'var(--text-secondary)',
                      fontSize: '0.96rem',
                      lineHeight: 1.65,
                      maxWidth: 620,
                      marginBottom: '1.25rem'
                    }}
                  >
                    Founder of Crystal Studio Labs — leading commissioned AI/ML and systems
                    engineering while maintaining open-source developer tools across security,
                    cloud, and Linux.
                  </p>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
                    <a
                      href={STUDIO.founder.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary"
                    >
                      <Github size={15} aria-hidden="true" />
                      GitHub
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                    <a
                      href={STUDIO.founder.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary"
                    >
                      <Linkedin size={15} aria-hidden="true" />
                      LinkedIn
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                    <a
                      href={STUDIO.founder.portfolio}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary"
                    >
                      Portfolio
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          </section>

          {/* Organization Presence Row */}
          <section className="section-tight" aria-labelledby="presence-heading">
            <h2 id="presence-heading" className="section-h2" style={{ marginBottom: '1.5rem' }}>
              Organization Presence
            </h2>

            <Reveal>
              <div className="hairline-list">
                {ORG_PRESENCE.map((item) => {
                  const isMail = item.href.startsWith('mailto:');
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target={isMail ? undefined : '_blank'}
                      rel={isMail ? undefined : 'noopener noreferrer'}
                      className="index-row"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '1rem',
                        flexWrap: 'wrap',
                        textDecoration: 'none'
                      }}
                    >
                      <span style={{ fontWeight: 500, color: 'var(--text-primary)' }}>
                        {item.label}
                      </span>
                      <span
                        className="mono"
                        style={{
                          fontSize: '0.84rem',
                          color: 'var(--text-muted)',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.45rem'
                        }}
                      >
                        {item.value}
                        {isMail ? (
                          <Mail size={14} aria-hidden="true" />
                        ) : (
                          <ArrowUpRight size={14} aria-hidden="true" />
                        )}
                      </span>
                    </a>
                  );
                })}
              </div>
            </Reveal>
          </section>
        </div>
      </section>
    </m.div>
  );
}
