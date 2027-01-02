import { m } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CopyCommand } from '../components/CopyCommand';
import { PageMeta } from '../components/PageMeta';
import { Reveal } from '../components/Reveal';
import { ROUTE_META, STUDIO } from '../data/studio';

const EASE = [0.22, 1, 0.36, 1] as const;

export function PrivacyPage() {
  const meta = ROUTE_META['/privacy'];

  return (
    <m.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: EASE }}
    >
      <PageMeta title={meta.title} description={meta.description} canonicalPath="/privacy" />

      <section className="section" aria-labelledby="privacy-heading">
        <div className="container" style={{ maxWidth: 860 }}>
          <div className="section-header" style={{ maxWidth: 700 }}>
            <p className="eyebrow" style={{ marginBottom: '0.8rem' }}>
              LEGAL &amp; DATA POSTURE
            </p>
            <h1 id="privacy-heading" className="display-h1" style={{ marginBottom: '1rem' }}>
              Privacy Policy
            </h1>
            <p className="lead-text">
              How this website and Crystal Studio Labs handle visitor data, contact briefs, and
              product-specific privacy policies.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <Reveal>
              <article className="surface-panel" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <h2 style={{ fontSize: '1.25rem' }}>This Website (crystal-studio-labs.github.io)</h2>
                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.68 }}>
                  This portal is a static site hosted on GitHub Pages. It does not set advertising
                  cookies, run third-party analytics trackers, or transmit form data to a backend
                  database.
                </p>
                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.68 }}>
                  External requests made by your browser include Google Fonts (if loaded) and any
                  external links or avatars you view (such as GitHub&rsquo;s avatar CDN on the About
                  page).
                </p>
              </article>
            </Reveal>

            <Reveal delay={0.04}>
              <article className="surface-panel" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <h2 style={{ fontSize: '1.25rem' }}>Contact Briefs &amp; Email Inquiries</h2>
                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.68 }}>
                  The brief builder on the{' '}
                  <Link to="/contact" className="btn-link" style={{ minHeight: 'auto' }}>
                    Contact page
                  </Link>{' '}
                  runs entirely inside your browser to compose a <code className="mono">mailto:</code>{' '}
                  link or clipboard text. Nothing is stored or sent until you choose to email us.
                </p>
                <CopyCommand command={STUDIO.email} label="Privacy Contact" />
              </article>
            </Reveal>

            <Reveal delay={0.08}>
              <article className="surface-panel" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <h2 style={{ fontSize: '1.25rem' }}>Individual Products &amp; Private Work</h2>
                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.68 }}>
                  Standalone products (such as InkMD, which supports optional user-owned Google
                  Drive sync under the <code className="mono">drive.file</code> scope) maintain their
                  own product-level privacy policies. Commissioned engineering engagements stay
                  isolated in private repositories governed by project-specific agreements.
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', paddingTop: '0.25rem' }}>
                  <a
                    href="https://ink-md.vercel.app/privacy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary"
                  >
                    InkMD Privacy Policy
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                  <Link to="/security" className="btn btn-ghost">
                    Security &amp; Disclosure
                  </Link>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </section>
    </m.div>
  );
}
