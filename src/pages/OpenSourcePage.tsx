import { m } from 'framer-motion';
import { ArrowRight, ArrowUpRight, FileCode2, GitPullRequest, ShieldCheck, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CopyCommand } from '../components/CopyCommand';
import { PageMeta } from '../components/PageMeta';
import { ProjectLedgerRow } from '../components/ProjectLedgerRow';
import { Reveal } from '../components/Reveal';
import { CATALOG_PROJECTS, FLAGSHIP_PROJECTS } from '../data/projects';
import { ROUTE_META, STUDIO } from '../data/studio';

const EASE = [0.22, 1, 0.36, 1] as const;

const CONTRIBUTE_LINKS = [
  {
    icon: FileCode2,
    title: 'Contributing Guide',
    description: 'Branch naming, PR standards, and review workflow across public repositories.',
    href: STUDIO.links.contributingDoc,
  },
  {
    icon: Users,
    title: 'Code of Conduct',
    description: 'Standards for respectful collaboration in issues, discussions, and pull requests.',
    href: STUDIO.links.codeOfConductDoc,
  },
  {
    icon: ShieldCheck,
    title: 'Security Policy',
    description: 'Private vulnerability reporting rules via connect.crystalstudio@gmail.com.',
    href: STUDIO.links.securityDoc,
  },
];

export function OpenSourcePage() {
  const meta = ROUTE_META['/open-source'];
  const publicProjects = [...FLAGSHIP_PROJECTS, ...CATALOG_PROJECTS].filter(
    (project) => !project.websiteOnly && Boolean(project.githubUrl)
  );
  const installable = publicProjects.filter((project) => Boolean(project.installCmd));

  return (
    <m.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: EASE }}
    >
      <PageMeta title={meta.title} description={meta.description} canonicalPath="/open-source" />

      <section className="section" aria-labelledby="oss-heading">
        <div className="container">
          <div className="section-header" style={{ maxWidth: 740 }}>
            <p className="eyebrow" style={{ marginBottom: '0.8rem' }}>
              PUBLIC COMMONS · PACKAGES · CONTRIBUTIONS
            </p>
            <h1 id="oss-heading" className="display-h1" style={{ marginBottom: '1rem' }}>
              Open Source
            </h1>
            <p className="lead-text">
              Standalone tools, npm packages, GitHub Actions, and R&amp;D builds published openly on
              GitHub under explicit licenses. Pull requests, bug reports, and focused improvements
              are welcome.
            </p>
          </div>

          {/* Quick Install Snippets (real packages only) */}
          {installable.length > 0 && (
            <section className="section-tight" aria-labelledby="install-heading">
              <h2 id="install-heading" className="section-h2" style={{ marginBottom: '1.35rem' }}>
                Installable Packages &amp; Tools
              </h2>
              <div className="two-col">
                {installable.map((project, idx) => (
                  <Reveal key={project.slug} delay={idx * 0.04}>
                    <article
                      className="card"
                      style={{ height: '100%', display: 'flex', flexDirection: 'column', gap: '0.9rem' }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', flexWrap: 'wrap' }}>
                        <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                          <span className="pill pill-released">
                            <span className="status-dot" data-status={project.maturity} aria-hidden="true" />
                            {project.maturity}
                          </span>
                          <span className="pill pill-neutral">{project.license}</span>
                        </div>
                        <Link to={`/projects/${project.slug}`} className="btn-link" style={{ fontSize: '0.82rem', minHeight: 28 }}>
                          Details
                          <ArrowRight size={13} aria-hidden="true" />
                        </Link>
                      </div>
                      <h3 style={{ fontSize: '1.18rem', color: 'var(--text-primary)' }}>{project.title}</h3>
                      <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                        {project.tagline}
                      </p>
                      <div style={{ marginTop: 'auto', paddingTop: '0.25rem' }}>
                        <CopyCommand command={project.installCmd!} label="Install" />
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </section>
          )}

          {/* Full Public Repositories Ledger */}
          <section className="section-tight" aria-labelledby="public-repos-heading">
            <div className="section-header section-header-row">
              <div>
                <p className="eyebrow" style={{ marginBottom: '0.55rem' }}>
                  PUBLIC REPOSITORIES ({publicProjects.length})
                </p>
                <h2 id="public-repos-heading" className="section-h2">
                  All Listed Open-Source Code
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

            <Reveal>
              <div className="hairline-list">
                {publicProjects.map((project) => (
                  <ProjectLedgerRow key={project.slug} project={project} />
                ))}
              </div>
            </Reveal>
          </section>

          {/* How to Contribute */}
          <section className="section-tight" aria-labelledby="contribute-heading">
            <div className="section-header">
              <p className="eyebrow" style={{ marginBottom: '0.55rem' }}>
                GET INVOLVED
              </p>
              <h2 id="contribute-heading" className="section-h2">
                Contributor Guidelines
              </h2>
            </div>

            <div className="hairline-list" style={{ marginBottom: '1.75rem' }}>
              {CONTRIBUTE_LINKS.map((item) => {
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
                      textDecoration: 'none',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.9rem' }}>
                      <Icon size={18} aria-hidden="true" style={{ color: 'var(--text-primary)', marginTop: '0.2rem', flexShrink: 0 }} />
                      <div>
                        <h3 style={{ fontSize: '1.05rem', color: 'var(--text-primary)', marginBottom: '0.2rem' }}>
                          {item.title}
                        </h3>
                        <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                          {item.description}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight size={16} aria-hidden="true" style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
                  </a>
                );
              })}
            </div>

            <div className="surface-panel" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                <GitPullRequest size={19} aria-hidden="true" style={{ color: 'var(--text-primary)', flexShrink: 0 }} />
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.93rem' }}>
                  Found a bug or want to propose a focused PR? Open an issue on the matching repository or join our Discord.
                </p>
              </div>
              <a
                href={STUDIO.links.discord}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                Join Discord
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </section>
        </div>
      </section>
    </m.div>
  );
}
