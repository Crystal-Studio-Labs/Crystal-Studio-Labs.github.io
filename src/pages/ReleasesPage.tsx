import { m } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageHeroBanner } from '../components/PageHeroBanner';
import { PageMeta } from '../components/PageMeta';
import { Reveal } from '../components/Reveal';
import { CATALOG_PROJECTS, FLAGSHIP_PROJECTS } from '../data/projects';
import { ROUTE_META } from '../data/studio';

const EASE = [0.22, 1, 0.36, 1] as const;

export function ReleasesPage() {
  const meta = ROUTE_META['/releases'];
  const versioned = [...FLAGSHIP_PROJECTS, ...CATALOG_PROJECTS].filter((project) =>
    Boolean(project.version)
  );

  return (
    <m.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: EASE }}
    >
      <PageMeta title={meta.title} description={meta.description} canonicalPath="/releases" />

      <PageHeroBanner
        id="releases-heading"
        eyebrow="VERSIONED RELEASES · ZERO SYNTHETIC CHANGELOGS"
        title="Releases"
        description="Tagged releases currently published across Crystal Studio Labs products and packages. Full commit histories and release binaries live on each project's official page."
        image="/hero-2.jpg"
      />

      <section className="section-tight" aria-label="Tagged releases">
        <div className="container" style={{ maxWidth: 960 }}>

          <div className="hairline-list">
            {versioned.map((project, idx) => (
              <Reveal key={project.slug} delay={idx * 0.04}>
                <article className="index-row">
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                      <h2 style={{ fontSize: '1.12rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                        {project.title}
                      </h2>
                      <span className="pill pill-released tabular">v{project.version}</span>
                    </div>
                    <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                      {project.license} · {project.maturity}
                    </span>
                  </div>

                  <div>
                    <p style={{ fontSize: '0.93rem', color: 'var(--text-secondary)', lineHeight: 1.58 }}>
                      {project.tagline}
                    </p>
                    <p className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-muted)', marginTop: '0.35rem' }}>
                      {project.platforms.join(' · ')}
                    </p>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                    {!project.websiteOnly && project.githubUrl && (
                      <a
                        href={`${project.githubUrl}/releases`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-link"
                        style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}
                      >
                        GitHub Releases
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-link"
                        style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}
                      >
                        Live
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </a>
                    )}
                    <Link to={`/projects/${project.slug}`} className="btn-link" style={{ fontSize: '0.84rem' }}>
                      Details
                      <ArrowRight size={13} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.08}>
            <div className="surface-panel" style={{ marginTop: '2.5rem' }}>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.93rem', lineHeight: 1.65 }}>
                Active development and Lab R&amp;D repositories without formal version tags yet are
                listed under{' '}
                <Link to="/projects" className="btn-link" style={{ minHeight: 'auto' }}>
                  Projects
                </Link>{' '}
                and{' '}
                <Link to="/lab" className="btn-link" style={{ minHeight: 'auto' }}>
                  Lab
                </Link>
                .
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </m.div>
  );
}
