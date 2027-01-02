import { m } from 'framer-motion';
import { Lock, RotateCcw, Search, Unlock } from 'lucide-react';
import { useMemo, useState } from 'react';
import { PageMeta } from '../components/PageMeta';
import { ProjectCard } from '../components/ProjectCard';
import { ProjectLedgerRow } from '../components/ProjectLedgerRow';
import { Reveal } from '../components/Reveal';
import {
  CATALOG_PROJECTS,
  FLAGSHIP_PROJECTS,
  type Maturity,
  type Project,
  type ProjectCategory
} from '../data/projects';
import { ROUTE_META } from '../data/studio';

const EASE = [0.22, 1, 0.36, 1] as const;

type FilterValue = 'All' | Maturity | ProjectCategory;

const MATURITY_FILTERS: Maturity[] = ['Released', 'Active Dev', 'Lab R&D'];
const CATEGORY_FILTERS: ProjectCategory[] = [
  'Web & Apps',
  'Developer Tools',
  'AI / ML',
  'Monitoring',
  'Linux & Systems',
  'Full-Stack & Ops',
  'Security'
];

function getBentoSpanClass(span: number | undefined, index: number): string {
  if (span === 8) return 'bento-span-8';
  if (span === 4) return 'bento-span-4';
  if (span === 6) return 'bento-span-6';
  const pattern = ['bento-span-6', 'bento-span-6'];
  return pattern[index % pattern.length];
}

function matchesProject(project: Project, filter: FilterValue, query: string): boolean {
  if (filter !== 'All' && project.maturity !== filter && project.category !== filter) {
    return false;
  }

  const normalized = query.trim().toLowerCase();
  if (!normalized) return true;

  const haystack = [
    project.title,
    project.tagline,
    project.summary,
    project.category,
    project.maturity,
    project.license,
    ...project.stack
  ]
    .join(' ')
    .toLowerCase();

  return haystack.includes(normalized);
}

export function ProjectsPage() {
  const [query, setQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<FilterValue>('All');

  const meta = ROUTE_META['/projects'];

  const availableCategories = useMemo(() => {
    const present = new Set(
      [...FLAGSHIP_PROJECTS, ...CATALOG_PROJECTS].map((project) => project.category)
    );
    return CATEGORY_FILTERS.filter((category) => present.has(category));
  }, []);

  const filters: FilterValue[] = useMemo(
    () => ['All', ...MATURITY_FILTERS, ...availableCategories],
    [availableCategories]
  );

  const matchingFlagship = useMemo(
    () => FLAGSHIP_PROJECTS.filter((project) => matchesProject(project, activeFilter, query)),
    [activeFilter, query]
  );

  const matchingCatalog = useMemo(
    () => CATALOG_PROJECTS.filter((project) => matchesProject(project, activeFilter, query)),
    [activeFilter, query]
  );

  const totalCount = FLAGSHIP_PROJECTS.length + CATALOG_PROJECTS.length;
  const matchCount = matchingFlagship.length + matchingCatalog.length;

  const resetFilters = () => {
    setQuery('');
    setActiveFilter('All');
  };

  return (
    <m.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: EASE }}
    >
      <PageMeta
        title={meta.title}
        description={meta.description}
        canonicalPath="/projects"
      />

      <section className="section" aria-labelledby="projects-heading">
        <div className="container">
          <div className="section-header" style={{ maxWidth: 720 }}>
            <p className="eyebrow" style={{ marginBottom: '0.8rem' }}>
              CATALOG &amp; REPOSITORIES
            </p>
            <h1 id="projects-heading" className="display-h1" style={{ marginBottom: '1rem' }}>
              Projects
            </h1>
            <p className="lead-text">
              Flagship releases, open-source packages, and active R&amp;D prototypes. Every listing
              reflects its verified maturity status and license.
            </p>
          </div>

          {/* Search & Filter Bar */}
          <div
            className="surface-panel"
            style={{
              marginBottom: 'clamp(2.25rem, 4vw, 3.25rem)',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.15rem'
            }}
          >
            <div style={{ position: 'relative' }}>
              <label htmlFor="project-search" className="sr-only">
                Search projects by name, description, stack, or category
              </label>
              <Search
                size={16}
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  left: '1rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--text-muted)',
                  pointerEvents: 'none'
                }}
              />
              <input
                id="project-search"
                type="search"
                className="input"
                style={{ paddingLeft: '2.65rem', width: '100%' }}
                placeholder="Search title, stack, category, or license…"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '0.85rem'
              }}
            >
              <div
                role="group"
                aria-label="Filter projects by status or category"
                style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}
              >
                {filters.map((filter) => (
                  <button
                    key={filter}
                    type="button"
                    className="pill pill-filter"
                    aria-pressed={activeFilter === filter}
                    onClick={() => setActiveFilter(filter)}
                  >
                    {filter}
                  </button>
                ))}
              </div>

              <span
                className="mono tabular"
                aria-live="polite"
                style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}
              >
                Showing {matchCount} of {totalCount}
              </span>
            </div>
          </div>

          {/* Empty State */}
          {matchCount === 0 && (
            <div
              className="surface-panel"
              style={{ textAlign: 'center', padding: '3rem 1.5rem', marginBottom: '3rem' }}
            >
              <h2 style={{ fontSize: '1.35rem', marginBottom: '0.5rem' }}>
                No matching projects
              </h2>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
                Try another search term or clear your active filter.
              </p>
              <button type="button" className="btn btn-secondary" onClick={resetFilters}>
                <RotateCcw size={15} aria-hidden="true" />
                Reset filters
              </button>
            </div>
          )}

          {/* Section 1: Flagship Releases & Platforms */}
          {matchingFlagship.length > 0 && (
            <section className="section-tight" aria-labelledby="flagship-section-heading">
              <div className="section-header">
                <p className="eyebrow" style={{ marginBottom: '0.5rem' }}>
                  TIER 01
                </p>
                <h2 id="flagship-section-heading" className="section-h2">
                  Flagship Releases &amp; Platforms
                </h2>
              </div>

              <div className="bento-grid">
                {matchingFlagship.map((project, index) => (
                  <Reveal
                    key={project.slug}
                    delay={index * 0.03}
                    style={{ display: 'flex', flexDirection: 'column' }}
                    className={
                      matchingFlagship.length === FLAGSHIP_PROJECTS.length
                        ? getBentoSpanClass(project.bentoSpan, index)
                        : 'bento-span-6'
                    }
                  >
                    <ProjectCard project={project} />
                  </Reveal>
                ))}
              </div>
            </section>
          )}

          {/* Section 2: Open-Source Packages, Actions & R&D */}
          {matchingCatalog.length > 0 && (
            <section className="section-tight" aria-labelledby="catalog-section-heading">
              <div className="section-header">
                <p className="eyebrow" style={{ marginBottom: '0.5rem' }}>
                  TIER 02
                </p>
                <h2 id="catalog-section-heading" className="section-h2">
                  Open-Source Packages, Actions &amp; R&amp;D
                </h2>
              </div>

              <div className="hairline-list">
                {matchingCatalog.map((project) => (
                  <ProjectLedgerRow key={project.slug} project={project} />
                ))}
              </div>
            </section>
          )}

          {/* Section 3: Compact Hybrid Operating Model Note */}
          <section className="section-tight" aria-labelledby="hybrid-model-heading">
            <div className="section-header">
              <p className="eyebrow" style={{ marginBottom: '0.5rem' }}>
                OPERATING MODEL
              </p>
              <h2 id="hybrid-model-heading" className="section-h2">
                Hybrid by design.
              </h2>
            </div>

            <div className="two-col">
              <article className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <Lock size={18} aria-hidden="true" style={{ color: 'var(--accent-blue)' }} />
                  <h3 style={{ fontSize: '1.15rem' }}>Private Core</h3>
                </div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.65 }}>
                  Commissioned engineering systems and internal studio infrastructure run inside
                  isolated private repositories with scoped deliverables and milestone invoicing.
                </p>
              </article>

              <article className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <Unlock size={18} aria-hidden="true" style={{ color: 'var(--accent-green)' }} />
                  <h3 style={{ fontSize: '1.15rem' }}>Public Commons</h3>
                </div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.65 }}>
                  Developer tools, cross-platform apps, and research builds published openly with
                  clear licenses — MIT by default, or PolyForm Noncommercial 1.0.0 where specified.
                </p>
              </article>
            </div>
          </section>
        </div>
      </section>
    </m.div>
  );
}
