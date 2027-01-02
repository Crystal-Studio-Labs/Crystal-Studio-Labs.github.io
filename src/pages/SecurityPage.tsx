import { m } from 'framer-motion';
import {
  Activity,
  ArrowUpRight,
  EyeOff,
  Scale,
  ShieldCheck
} from 'lucide-react';
import { CopyCommand } from '../components/CopyCommand';
import { PageMeta } from '../components/PageMeta';
import { Reveal } from '../components/Reveal';
import { ROUTE_META, STUDIO } from '../data/studio';

const EASE = [0.22, 1, 0.36, 1] as const;

export function SecurityPage() {
  const meta = ROUTE_META['/security'];

  return (
    <m.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: EASE }}
    >
      <PageMeta
        title={meta.title}
        description={meta.description}
        canonicalPath="/security"
      />

      <section className="section" aria-labelledby="security-heading">
        <div className="container" style={{ maxWidth: 920 }}>
          <div className="section-header" style={{ maxWidth: 720 }}>
            <p className="eyebrow" style={{ marginBottom: '0.8rem' }}>
              SECURITY · PRIVACY · LICENSING
            </p>
            <h1 id="security-heading" className="display-h1" style={{ marginBottom: '1rem' }}>
              Security &amp; Trust
            </h1>
            <p className="lead-text">
              Clear vulnerability reporting, minimal data collection, and explicit licensing across
              Crystal Studio Labs software and commissioned work.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {/* Responsible Vulnerability Disclosure */}
            <Reveal>
              <article
                className="surface-panel"
                style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                  <ShieldCheck size={20} aria-hidden="true" style={{ color: 'var(--accent-blue)' }} />
                  <h2 style={{ fontSize: '1.3rem' }}>Responsible Vulnerability Disclosure</h2>
                </div>
                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.68 }}>
                  If you discover a security vulnerability in any Crystal Studio Labs website,
                  package, or application, please report it privately instead of opening a public
                  GitHub issue. Include reproduction steps, affected version, and potential impact
                  so we can verify and patch quickly.
                </p>

                <CopyCommand command={STUDIO.email} label="Security Contact" />

                <div>
                  <a
                    href={STUDIO.links.securityDoc}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary"
                  >
                    Read SECURITY.md
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </div>
              </article>
            </Reveal>

            {/* Privacy & Data Stance */}
            <Reveal delay={0.04}>
              <article
                className="card"
                style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                  <EyeOff size={20} aria-hidden="true" style={{ color: 'var(--accent-green)' }} />
                  <h2 style={{ fontSize: '1.3rem' }}>Privacy &amp; Data Stance</h2>
                </div>
                <ul
                  style={{
                    margin: 0,
                    paddingLeft: '1.2rem',
                    color: 'var(--text-secondary)',
                    display: 'grid',
                    gap: '0.5rem',
                    lineHeight: 1.65
                  }}
                >
                  <li>
                    This studio portal runs zero invasive analytics, zero ad pixels, and zero
                    third-party behavioral trackers.
                  </li>
                  <li>
                    The project brief builder operates entirely in your browser and never stores
                    form entries on a remote server.
                  </li>
                  <li>
                    Commissioned engineering engagements are delivered inside isolated private
                    repositories with strict access separation from public open-source code.
                  </li>
                </ul>
              </article>
            </Reveal>

            {/* Licensing Summary */}
            <Reveal delay={0.08}>
              <article
                className="card"
                style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                  <Scale size={20} aria-hidden="true" style={{ color: 'var(--accent-violet)' }} />
                  <h2 style={{ fontSize: '1.3rem' }}>Licensing Summary</h2>
                </div>
                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.68 }}>
                  License terms are verified per repository and displayed on every project detail
                  page. Never assume a single blanket license applies to every studio build.
                </p>

                <div className="hairline-list">
                  <div
                    className="index-row"
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '1rem',
                      flexWrap: 'wrap'
                    }}
                  >
                    <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>
                      Default Open-Source Releases
                    </span>
                    <span className="pill pill-released">MIT License</span>
                  </div>
                  <div
                    className="index-row"
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '1rem',
                      flexWrap: 'wrap'
                    }}
                  >
                    <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>
                      InkMD (Web, Desktop &amp; Mobile)
                    </span>
                    <span className="pill pill-active">PolyForm Noncommercial 1.0.0</span>
                  </div>
                  <div
                    className="index-row"
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '1rem',
                      flexWrap: 'wrap'
                    }}
                  >
                    <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>
                      Commissioned Engineering Builds
                    </span>
                    <span className="pill pill-neutral">Custom / Client Owned</span>
                  </div>
                </div>
              </article>
            </Reveal>

            {/* Live Service Status */}
            <Reveal delay={0.12}>
              <article
                className="surface-panel"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '1.25rem'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                  <Activity
                    size={20}
                    aria-hidden="true"
                    style={{ color: 'var(--accent-green)', marginTop: '0.2rem', flexShrink: 0 }}
                  />
                  <div>
                    <h2 style={{ fontSize: '1.2rem', marginBottom: '0.25rem' }}>
                      Live Service Status
                    </h2>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
                      Monitor live availability, probes, and latency via Crystal Heimdall.
                    </p>
                  </div>
                </div>

                <a
                  href={STUDIO.links.status}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  Open Status Page
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </article>
            </Reveal>
          </div>
        </div>
      </section>
    </m.div>
  );
}
