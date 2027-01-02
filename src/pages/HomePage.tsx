import { m } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AnimeStagger } from '../components/AnimeStagger';
import { CopyCommand } from '../components/CopyCommand';
import { FaqAccordion } from '../components/FaqAccordion';
import { HeroCarousel } from '../components/HeroCarousel';
import { PageMeta } from '../components/PageMeta';
import { ProjectCard } from '../components/ProjectCard';
import { ProjectLedgerRow } from '../components/ProjectLedgerRow';
import { Reveal } from '../components/Reveal';
import { CATALOG_PROJECTS, FLAGSHIP_PROJECTS } from '../data/projects';
import { DELIVERY_STEPS, FAQ_ITEMS, ROUTE_META, STUDIO } from '../data/studio';

const EASE = [0.22, 1, 0.36, 1] as const;
const TOP_CATALOG_SLUGS = ['argus', 'krishisetu-ai', 'orion-net', 'crystal-auth'];

function getBentoSpanClass(span: number | undefined, index: number): string {
  if (span === 8) return 'bento-span-8';
  if (span === 4) return 'bento-span-4';
  if (span === 6) return 'bento-span-6';
  // Balanced fallback so 6 items form clean 12-col desktop rows (8+4, 6+6, 4+8)
  const pattern = ['bento-span-8', 'bento-span-4', 'bento-span-6', 'bento-span-6', 'bento-span-4', 'bento-span-8'];
  return pattern[index % pattern.length];
}

export function HomePage() {
  const meta = ROUTE_META['/'];
  const featuredCatalog = CATALOG_PROJECTS.filter((project) =>
    TOP_CATALOG_SLUGS.includes(project.slug)
  );
  const crystalsystem = CATALOG_PROJECTS.find((project) => project.slug === 'crystalsystem-js');

  return (
    <m.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: EASE }}
    >
      <PageMeta title={meta.title} description={meta.description} canonicalPath="/" />

      {/* Full-Bleed Hero with Background Carousel (OSCC-inspired structure, Apple Liquid Glass B&W) */}
      <section className="hero-stage" aria-labelledby="hero-heading">
        <HeroCarousel />
        <div className="container hero-foreground">
          <AnimeStagger delay={60} staggerMs={80} duration={700} translateY={22}>
            <div style={{ maxWidth: 780 }}>
              <p className="eyebrow" data-anime style={{ marginBottom: '1.25rem' }}>
                STUDIO · COMMISSIONED ENGINEERING · OPEN SOURCE
              </p>

              <h1 id="hero-heading" className="display-h1" data-anime style={{ marginBottom: '1.35rem' }}>
                Engineering software with clarity, speed, and restraint.
              </h1>

              <p className="lead-text" data-anime style={{ maxWidth: 620, marginBottom: '2.25rem' }}>
                Crystal Studio Labs is a focused engineering studio ({STUDIO.teamSize}) pairing private
                commissioned systems with public open-source releases across AI/ML, web &amp;
                cross-platform apps, security, cloud, and Linux.
              </p>

              <div data-anime style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', alignItems: 'center' }}>
                <Link to="/projects" className="btn btn-primary">
                  Explore Projects
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <Link to="/contact" className="btn btn-secondary">
                  Contact &amp; Quote
                </Link>
              </div>
            </div>
          </AnimeStagger>
        </div>
      </section>

      {/* Flagship Bento Grid */}
      <section className="section-tight" aria-labelledby="flagship-heading">
        <div className="container">
          <Reveal>
            <div className="section-header section-header-row">
              <div>
                <p className="eyebrow" style={{ marginBottom: '0.65rem' }}>
                  FLAGSHIP RELEASES
                </p>
                <h2 id="flagship-heading" className="section-h2">
                  Built to ship and hold up.
                </h2>
              </div>
              <Link to="/projects" className="btn-link">
                View full catalog
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="bento-grid">
            {FLAGSHIP_PROJECTS.map((project, index) => (
              <Reveal
                key={project.slug}
                delay={index * 0.04}
                className={getBentoSpanClass(project.bentoSpan, index)}
                style={{ display: 'flex', flexDirection: 'column' }}
              >
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Open-Source Ecosystem Strip */}
      <section className="section" aria-labelledby="ecosystem-heading">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <p className="eyebrow" style={{ marginBottom: '0.65rem' }}>
                OPEN-SOURCE ECOSYSTEM
              </p>
              <h2 id="ecosystem-heading" className="section-h2" style={{ marginBottom: '0.8rem' }}>
                Packages, actions, and active R&amp;D.
              </h2>
              <p className="lead-text" style={{ maxWidth: 640 }}>
                Lightweight libraries, GitHub Actions, and applied experiments published openly for
                developers to inspect, run, and build on.
              </p>
            </div>
          </Reveal>

          {crystalsystem && (
            <Reveal delay={0.05}>
              <div
                className="surface-panel"
                style={{
                  marginBottom: '2rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1rem'
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: '0.75rem'
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem', flexWrap: 'wrap' }}>
                      <span className="pill pill-released">{crystalsystem.maturity}</span>
                      <span className="pill pill-neutral">{crystalsystem.license}</span>
                    </div>
                    <h3 style={{ fontSize: '1.25rem', color: 'var(--text-primary)' }}>
                      {crystalsystem.title}
                    </h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginTop: '0.25rem' }}>
                      {crystalsystem.tagline}
                    </p>
                  </div>
                  <Link to={`/projects/${crystalsystem.slug}`} className="btn-link">
                    Package details
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </div>

                <CopyCommand
                  command={
                    crystalsystem.installCmd ?? 'npm install @crystal-studio-labs/crystalsystem.js'
                  }
                  label="Install"
                />
              </div>
            </Reveal>
          )}

          <Reveal delay={0.08}>
            <div className="hairline-list">
              {featuredCatalog.map((project) => (
                <ProjectLedgerRow key={project.slug} project={project} />
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* How We Engineer & Deliver */}
      <section className="section-tight" aria-labelledby="delivery-heading">
        <div className="container">
          <Reveal>
            <div className="section-header section-header-row">
              <div>
                <p className="eyebrow" style={{ marginBottom: '0.65rem' }}>
                  PROCESS &amp; DELIVERY
                </p>
                <h2 id="delivery-heading" className="section-h2">
                  How we engineer and deliver.
                </h2>
              </div>
              <Link to="/engineering" className="btn-link">
                Engineering practices
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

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
                  <h3 style={{ fontSize: '1.1rem', color: 'var(--text-primary)' }}>{item.title}</h3>
                  <p style={{ fontSize: '0.93rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                    {item.summary}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Studio FAQ (1:1 mirror of FAQPage JSON-LD) */}
      <section className="section" aria-labelledby="faq-heading">
        <div className="container" style={{ maxWidth: 860 }}>
          <Reveal>
            <div className="section-header">
              <p className="eyebrow" style={{ marginBottom: '0.65rem' }}>
                FREQUENTLY ASKED
              </p>
              <h2 id="faq-heading" className="section-h2">
                Straight answers.
              </h2>
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <FaqAccordion items={FAQ_ITEMS} />
          </Reveal>
        </div>
      </section>

      {/* Calm Bottom CTA */}
      <section className="section-tight" aria-labelledby="cta-heading">
        <div className="container">
          <Reveal>
            <div
              className="surface-panel"
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '1.5rem',
                maxWidth: 860,
                margin: '0 auto',
                textAlign: 'left'
              }}
            >
              <div>
                <p className="eyebrow" style={{ marginBottom: '0.65rem' }}>
                  COMMISSIONED ENGINEERING · CONSULTING
                </p>
                <h2 id="cta-heading" className="section-h2" style={{ marginBottom: '0.75rem' }}>
                  Have a system to build or audit?
                </h2>
                <p className="lead-text" style={{ maxWidth: 600 }}>
                  Share a scope and target timeline to receive a structured project brief and
                  milestone-based invoice estimate.
                </p>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', alignItems: 'center' }}>
                <Link to="/connect" className="btn btn-primary">
                  Start a Brief
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <CopyCommand command={STUDIO.email} label="Email" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </m.div>
  );
}
