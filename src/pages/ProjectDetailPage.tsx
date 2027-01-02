import { m } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ExternalLink,
  GitBranch,
  Star
} from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { CopyCommand } from '../components/CopyCommand';
import { PageMeta } from '../components/PageMeta';
import { ProjectLedgerRow } from '../components/ProjectLedgerRow';
import { Reveal } from '../components/Reveal';
import {
  CATALOG_PROJECTS,
  FLAGSHIP_PROJECTS,
  getProjectBySlug,
  type Maturity
} from '../data/projects';
import { STUDIO } from '../data/studio';

const EASE = [0.22, 1, 0.36, 1] as const;

function getMaturityPillClass(maturity: Maturity): string {
  if (maturity === 'Released') return 'pill pill-released';
  if (maturity === 'Active Dev') return 'pill pill-active';
  return 'pill pill-rd';
}

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProjectBySlug(slug) : undefined;

  if (!project) {
    return (
      <m.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: EASE }}
      >
        <PageMeta
          title={`Project Not Found — ${STUDIO.name}`}
          description="The requested project listing could not be found in the Crystal Studio Labs catalog."
          canonicalPath="/projects"
        />
        <section className="section">
          <div className="container" style={{ maxWidth: 680 }}>
            <div className="surface-panel" style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
              <p className="eyebrow">NOT FOUND</p>
              <h1 className="section-h2">Project listing not found</h1>
              <p className="lead-text">
                That project slug does not match a published entry in our catalog.
              </p>
              <div>
                <Link to="/projects" className="btn btn-primary">
                  <ArrowLeft size={16} aria-hidden="true" />
                  Back to Projects
                </Link>
              </div>
            </div>
          </div>
        </section>
      </m.div>
    );
  }

  const allProjects = [...FLAGSHIP_PROJECTS, ...CATALOG_PROJECTS];
  const related = [
    ...allProjects.filter((item) => item.slug !== project.slug && item.category === project.category),
    ...allProjects.filter((item) => item.slug !== project.slug && item.category !== project.category)
  ].slice(0, 3);

  const canShowGithub = !project.websiteOnly && Boolean(project.githubUrl);

  return (
    <m.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: EASE }}
    >
      <PageMeta
        title={`${project.title} — ${STUDIO.name}`}
        description={project.summary}
        canonicalPath={`/projects/${project.slug}`}
      />

      <section className="section" aria-labelledby="project-title">
        <div className="container">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" style={{ marginBottom: '2rem' }}>
            <Link to="/projects" className="btn-link">
              <ArrowLeft size={15} aria-hidden="true" />
              All Projects
            </Link>
          </nav>

          {/* Header */}
          <div style={{ maxWidth: 820, marginBottom: '2.5rem' }}>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.5rem',
                marginBottom: '1.15rem',
                alignItems: 'center'
              }}
            >
              <span className={getMaturityPillClass(project.maturity)}>{project.maturity}</span>
              <span className="pill pill-neutral">{project.category}</span>
              <span className="pill pill-neutral">{project.license}</span>
              {project.version && (
                <span className="pill pill-neutral mono tabular">{project.version}</span>
              )}
              {typeof project.stars === 'number' && project.stars > 0 && (
                <span className="pill pill-neutral tabular">
                  <Star size={12} aria-hidden="true" />
                  {project.stars}
                </span>
              )}
            </div>

            <h1 id="project-title" className="display-h1" style={{ marginBottom: '1rem' }}>
              {project.title}
            </h1>

            <p className="lead-text" style={{ marginBottom: '1.75rem' }}>
              {project.tagline}
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center' }}>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  Live App
                  <ExternalLink size={15} aria-hidden="true" />
                </a>
              )}
              {project.docsUrl && (
                <a
                  href={project.docsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  <BookOpen size={15} aria-hidden="true" />
                  Docs
                </a>
              )}
              {canShowGithub && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  <GitBranch size={15} aria-hidden="true" />
                  GitHub
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              )}
              {project.storeUrl && (
                <a
                  href={project.storeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  {project.storeLabel ?? 'Download'}
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              )}
            </div>

            {project.installCmd && (
              <div style={{ marginTop: '1.5rem', maxWidth: 600 }}>
                <CopyCommand command={project.installCmd} label="Install" />
              </div>
            )}
          </div>

          {/* Main 2-Column Content & Specs Sidebar */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
              gap: '2rem',
              alignItems: 'start'
            }}
          >
            {/* Left Overview / Highlights / Architecture */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2.25rem' }}>
              <Reveal>
                <div className="prose">
                  <h2 style={{ fontSize: '1.45rem', marginBottom: '0.85rem' }}>Overview</h2>
                  <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                    {project.overview}
                  </p>
                </div>
              </Reveal>

              {project.highlights.length > 0 && (
                <Reveal delay={0.04}>
                  <div>
                    <h2 style={{ fontSize: '1.45rem', marginBottom: '1rem' }}>Key Highlights</h2>
                    <ul className="hairline-list" style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                      {project.highlights.map((item) => (
                        <li
                          key={item}
                          className="index-row"
                          style={{ display: 'block', color: 'var(--text-secondary)', lineHeight: 1.6 }}
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              )}

              {project.architecture.length > 0 && (
                <Reveal delay={0.08}>
                  <div>
                    <h2 style={{ fontSize: '1.45rem', marginBottom: '1rem' }}>Architecture</h2>
                    <ul className="hairline-list" style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                      {project.architecture.map((item) => (
                        <li
                          key={item}
                          className="index-row"
                          style={{ display: 'block', color: 'var(--text-secondary)', lineHeight: 1.6 }}
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              )}
            </div>

            {/* Right Specs Sidebar */}
            <Reveal delay={0.06}>
              <aside
                className="surface-panel"
                aria-label="Project specifications"
                style={{ display: 'flex', flexDirection: 'column', gap: '1.35rem' }}
              >
                <h2 style={{ fontSize: '1.15rem' }}>Specifications</h2>

                <dl style={{ display: 'grid', gap: '1rem', margin: 0 }}>
                  <div>
                    <dt className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>
                      STATUS
                    </dt>
                    <dd style={{ margin: 0, color: 'var(--text-primary)' }}>{project.maturity}</dd>
                  </div>

                  <div>
                    <dt className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>
                      CATEGORY
                    </dt>
                    <dd style={{ margin: 0, color: 'var(--text-primary)' }}>{project.category}</dd>
                  </div>

                  <div>
                    <dt className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>
                      PLATFORMS
                    </dt>
                    <dd style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.93rem' }}>
                      {project.platforms.join(' · ')}
                    </dd>
                  </div>

                  <div>
                    <dt className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>
                      LICENSE
                    </dt>
                    <dd style={{ margin: 0, color: 'var(--text-primary)' }}>{project.license}</dd>
                  </div>

                  <div>
                    <dt className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginBottom: '0.45rem' }}>
                      STACK
                    </dt>
                    <dd style={{ margin: 0, display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                      {project.stack.map((tech) => (
                        <span key={tech} className="pill pill-neutral">
                          {tech}
                        </span>
                      ))}
                    </dd>
                  </div>
                </dl>

                {project.externalNote && (
                  <p
                    style={{
                      fontSize: '0.88rem',
                      color: 'var(--text-secondary)',
                      lineHeight: 1.55,
                      paddingTop: '1rem',
                      borderTop: '1px solid var(--border-subtle)'
                    }}
                  >
                    {project.externalNote}
                  </p>
                )}

                {project.companionNote && (
                  <p
                    style={{
                      fontSize: '0.88rem',
                      color: 'var(--text-secondary)',
                      lineHeight: 1.55,
                      paddingTop: '1rem',
                      borderTop: '1px solid var(--border-subtle)'
                    }}
                  >
                    {project.companionNote}
                  </p>
                )}

                <div style={{ paddingTop: '1rem', borderTop: '1px solid var(--border-subtle)' }}>
                  <Link to="/connect" className="btn-link">
                    Commission similar work
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              </aside>
            </Reveal>
          </div>

          {/* Related Projects */}
          {related.length > 0 && (
            <section
              className="section-tight"
              style={{ marginTop: '3rem' }}
              aria-labelledby="related-heading"
            >
              <div className="section-header">
                <p className="eyebrow" style={{ marginBottom: '0.5rem' }}>
                  MORE FROM THE CATALOG
                </p>
                <h2 id="related-heading" className="section-h2">
                  Related projects
                </h2>
              </div>
              <div className="hairline-list">
                {related.map((item) => (
                  <ProjectLedgerRow key={item.slug} project={item} />
                ))}
              </div>
            </section>
          )}
        </div>
      </section>
    </m.div>
  );
}
