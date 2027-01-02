import { m } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageMeta } from '../components/PageMeta';
import { ProjectLedgerRow } from '../components/ProjectLedgerRow';
import { Reveal } from '../components/Reveal';
import { CATALOG_PROJECTS, FLAGSHIP_PROJECTS, getProjectBySlug } from '../data/projects';
import { LAB_TRACKS, ROUTE_META } from '../data/studio';

const EASE = [0.22, 1, 0.36, 1] as const;

const RD_SLUGS = [
  'orion-net',
  'orion-deck',
  'krishisetu-ai',
  'crystal-scrims-manager',
  'campus-relay'
];

export function ExperimentsPage() {
  const meta = ROUTE_META['/lab'];
  const allProjects = [...FLAGSHIP_PROJECTS, ...CATALOG_PROJECTS];

  const rdProjects = RD_SLUGS.map((slug) =>
    allProjects.find((project) => project.slug === slug)
  ).filter((project): project is NonNullable<typeof project> => Boolean(project));

  return (
    <m.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: EASE }}
    >
      <PageMeta
        title={meta.title}
        description={meta.description}
        canonicalPath="/lab"
      />

      <section className="section" aria-labelledby="lab-heading">
        <div className="container">
          <div className="section-header" style={{ maxWidth: 720 }}>
            <p className="eyebrow" style={{ marginBottom: '0.8rem' }}>
              RESEARCH &amp; PROTOTYPES
            </p>
            <h1 id="lab-heading" className="display-h1" style={{ marginBottom: '1rem' }}>
              Experiments Lab
            </h1>
            <p className="lead-text">
              Active prototypes exploring offline AI inference, defensive security tooling, and
              resilient operations systems. Only real, inspectable builds are listed here.
            </p>
          </div>

          {/* Active Research Tracks */}
          <section className="section-tight" aria-labelledby="tracks-heading">
            <h2 id="tracks-heading" className="section-h2" style={{ marginBottom: '1.5rem' }}>
              Active R&amp;D Tracks
            </h2>
            <div className="two-col">
              {LAB_TRACKS.map((track, idx) => (
                <Reveal key={track.title} delay={idx * 0.04}>
                  <article
                    className="card"
                    style={{ height: '100%', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', flexWrap: 'wrap' }}>
                      <span className="pill pill-rd">{track.status}</span>
                    </div>
                    <h3 style={{ fontSize: '1.2rem', color: 'var(--text-primary)' }}>
                      {track.title}
                    </h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', lineHeight: 1.65 }}>
                      {track.summary}
                    </p>
                    <div
                      style={{
                        marginTop: 'auto',
                        paddingTop: '0.85rem',
                        borderTop: '1px solid var(--border-subtle)',
                        display: 'flex',
                        alignItems: 'center',
                        flexWrap: 'wrap',
                        gap: '0.55rem'
                      }}
                    >
                      <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                        REPOS:
                      </span>
                      {track.relatedSlugs.map((slug) => {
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
                  </article>
                </Reveal>
              ))}
            </div>
          </section>

          {/* R&D Prototypes Ledger */}
          <section className="section-tight" aria-labelledby="prototypes-heading">
            <div className="section-header section-header-row">
              <div>
                <p className="eyebrow" style={{ marginBottom: '0.55rem' }}>
                  ACTIVE BUILDS
                </p>
                <h2 id="prototypes-heading" className="section-h2">
                  Current Prototypes
                </h2>
              </div>
              <Link to="/projects" className="btn-link">
                Browse full catalog
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>

            <Reveal>
              <div className="hairline-list">
                {rdProjects.map((project) => (
                  <ProjectLedgerRow key={project.slug} project={project} />
                ))}
              </div>
            </Reveal>
          </section>
        </div>
      </section>
    </m.div>
  );
}
