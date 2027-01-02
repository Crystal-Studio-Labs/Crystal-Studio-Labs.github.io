import { m } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  FileCode2,
  Lock,
  ShieldCheck,
  Unlock,
  Users
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageMeta } from '../components/PageMeta';
import { Reveal } from '../components/Reveal';
import { getProjectBySlug } from '../data/projects';
import { DELIVERY_STEPS, DISCIPLINES, ROUTE_META, STUDIO } from '../data/studio';

const EASE = [0.22, 1, 0.36, 1] as const;

const GOVERNANCE_LINKS = [
  {
    icon: FileCode2,
    title: 'Contributing Guide',
    description: 'Pull request workflow, coding standards, and repository conventions.',
    href: STUDIO.links.contributingDoc
  },
  {
    icon: Users,
    title: 'Code of Conduct',
    description: 'Community expectations across public repositories and discussions.',
    href: STUDIO.links.codeOfConductDoc
  },
  {
    icon: ShieldCheck,
    title: 'Security Policy',
    description: 'Responsible disclosure instructions and response scope.',
    href: STUDIO.links.securityDoc
  }
];

export function EngineeringPage() {
  const meta = ROUTE_META['/engineering'];

  return (
    <m.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: EASE }}
    >
      <PageMeta
        title={meta.title}
        description={meta.description}
        canonicalPath="/engineering"
      />

      {/* Intro */}
      <section className="section" aria-labelledby="engineering-heading">
        <div className="container">
          <div className="section-header" style={{ maxWidth: 740 }}>
            <p className="eyebrow" style={{ marginBottom: '0.8rem' }}>
              DISCIPLINES · DELIVERY · GOVERNANCE
            </p>
            <h1 id="engineering-heading" className="display-h1" style={{ marginBottom: '1rem' }}>
              Engineering
            </h1>
            <p className="lead-text">
              We take software from discovery through production deployment with clean
              architecture, explicit licensing, and predictable milestone invoicing.
            </p>
          </div>

          {/* Core Disciplines */}
          <div className="section-tight">
            <h2 className="section-h2" style={{ marginBottom: '1.5rem' }}>
              Core Disciplines
            </h2>
            <div className="two-col">
              {DISCIPLINES.map((discipline, idx) => (
                <Reveal key={discipline.title} delay={idx * 0.04}>
                  <article
                    className="card"
                    style={{ height: '100%', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}
                  >
                    <h3 style={{ fontSize: '1.25rem', color: 'var(--text-primary)' }}>
                      {discipline.title}
                    </h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.96rem', lineHeight: 1.65 }}>
                      {discipline.summary}
                    </p>
                    {discipline.capabilities && discipline.capabilities.length > 0 && (
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', paddingTop: '0.25rem' }}>
                        {discipline.capabilities.map((cap) => (
                          <span key={cap} className="pill pill-neutral">
                            {cap}
                          </span>
                        ))}
                      </div>
                    )}
                    {discipline.projectSlugs && discipline.projectSlugs.length > 0 && (
                      <div
                        style={{
                          marginTop: 'auto',
                          paddingTop: '0.9rem',
                          borderTop: '1px solid var(--border-subtle)',
                          display: 'flex',
                          alignItems: 'center',
                          flexWrap: 'wrap',
                          gap: '0.5rem'
                        }}
                      >
                        <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                          VERIFIED IN:
                        </span>
                        {discipline.projectSlugs.map((slug) => {
                          const proj = getProjectBySlug(slug);
                          if (!proj) return null;
                          return (
                            <Link
                              key={slug}
                              to={`/projects/${slug}`}
                              className="btn-link"
                              style={{ fontSize: '0.82rem', minHeight: 28 }}
                            >
                              {proj.title}
                              <ArrowRight size={12} aria-hidden="true" />
                            </Link>
                          );
                        })}
                      </div>
                    )}
                  </article>
                </Reveal>
              ))}
            </div>
          </div>

          {/* 4-Step Delivery & Invoicing Process */}
          <section className="section-tight" aria-labelledby="eng-process-heading">
            <div className="section-header">
              <p className="eyebrow" style={{ marginBottom: '0.55rem' }}>
                COMMISSIONED ENGINEERING
              </p>
              <h2 id="eng-process-heading" className="section-h2">
                Delivery &amp; Invoicing Process
              </h2>
            </div>

            <div className="four-col">
              {DELIVERY_STEPS.map((item, idx) => (
                <Reveal key={item.step} delay={idx * 0.04}>
                  <article
                    className="card"
                    style={{ height: '100%', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}
                  >
                    <span className="mono tabular" style={{ fontSize: '0.78rem', color: 'var(--accent-blue)' }}>
                      STEP {item.step}
                    </span>
                    <h3 style={{ fontSize: '1.1rem' }}>{item.title}</h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.93rem', lineHeight: 1.6 }}>
                      {item.summary}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </section>

          {/* Hybrid Model Comparison */}
          <section className="section-tight" aria-labelledby="eng-hybrid-heading">
            <div className="section-header">
              <p className="eyebrow" style={{ marginBottom: '0.55rem' }}>
                HYBRID MODEL
              </p>
              <h2 id="eng-hybrid-heading" className="section-h2">
                Private Core vs. Public Commons
              </h2>
            </div>

            <div className="two-col">
              <Reveal>
                <article
                  className="surface-panel"
                  style={{ height: '100%', display: 'flex', flexDirection: 'column', gap: '1rem' }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                    <Lock size={19} aria-hidden="true" style={{ color: 'var(--accent-blue)' }} />
                    <h3 style={{ fontSize: '1.25rem' }}>Private Core</h3>
                  </div>
                  <p style={{ color: 'var(--text-secondary)', lineHeight: 1.65 }}>
                    Tailored software delivered for consulting and commissioned engineering
                    engagements inside isolated private repositories.
                  </p>
                  <ul
                    style={{
                      margin: 0,
                      paddingLeft: '1.15rem',
                      color: 'var(--text-secondary)',
                      display: 'grid',
                      gap: '0.45rem',
                      lineHeight: 1.55
                    }}
                  >
                    <li>Clear written scope, deliverables, and milestone invoicing</li>
                    <li>Isolated private repositories with full source-code handoff</li>
                    <li>Security hygiene, verification checks, and documentation</li>
                  </ul>
                </article>
              </Reveal>

              <Reveal delay={0.05}>
                <article
                  className="surface-panel"
                  style={{ height: '100%', display: 'flex', flexDirection: 'column', gap: '1rem' }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                    <Unlock size={19} aria-hidden="true" style={{ color: 'var(--accent-green)' }} />
                    <h3 style={{ fontSize: '1.25rem' }}>Public Commons</h3>
                  </div>
                  <p style={{ color: 'var(--text-secondary)', lineHeight: 1.65 }}>
                    Reusable tools, packages, GitHub Actions, and experiments published openly under
                    transparent license terms.
                  </p>
                  <ul
                    style={{
                      margin: 0,
                      paddingLeft: '1.15rem',
                      color: 'var(--text-secondary)',
                      display: 'grid',
                      gap: '0.45rem',
                      lineHeight: 1.55
                    }}
                  >
                    <li>MIT license by default across open-source releases</li>
                    <li>Explicit exceptions noted per project (e.g., InkMD PolyForm Noncommercial 1.0.0)</li>
                    <li>Open issue tracking, pull requests, and community review</li>
                  </ul>
                </article>
              </Reveal>
            </div>
          </section>

          {/* Open-Source Governance */}
          <section className="section-tight" aria-labelledby="governance-heading">
            <div className="section-header section-header-row">
              <div>
                <p className="eyebrow" style={{ marginBottom: '0.55rem' }}>
                  OPEN-SOURCE GOVERNANCE
                </p>
                <h2 id="governance-heading" className="section-h2">
                  Policies &amp; standards.
                </h2>
              </div>
              <a
                href={STUDIO.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-link"
              >
                GitHub Organization
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>

            <div className="hairline-list">
              {GOVERNANCE_LINKS.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.title}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="index-row"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '1rem',
                      textDecoration: 'none'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.9rem' }}>
                      <Icon
                        size={19}
                        aria-hidden="true"
                        style={{ color: 'var(--accent-blue)', marginTop: '0.2rem', flexShrink: 0 }}
                      />
                      <div>
                        <h3 style={{ fontSize: '1.08rem', color: 'var(--text-primary)', marginBottom: '0.2rem' }}>
                          {item.title}
                        </h3>
                        <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
                          {item.description}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight size={16} aria-hidden="true" style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
                  </a>
                );
              })}
            </div>
          </section>

          {/* CTA */}
          <Reveal>
            <div
              className="surface-panel"
              style={{
                marginTop: '2.5rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '1.25rem'
              }}
            >
              <div>
                <h2 style={{ fontSize: '1.4rem', marginBottom: '0.35rem' }}>
                  Ready to scope a project?
                </h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.96rem' }}>
                  Send requirements and target dates for a consulting proposal and invoice quote.
                </p>
              </div>
              <Link to="/connect" className="btn btn-primary">
                Request Quote
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </m.div>
  );
}
