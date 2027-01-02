import { m } from 'framer-motion';
import { Link } from 'react-router-dom';
import { PageMeta } from '../components/PageMeta';
import { Reveal } from '../components/Reveal';
import { ROUTE_META } from '../data/studio';

const EASE = [0.22, 1, 0.36, 1] as const;

export function TermsPage() {
  const meta = ROUTE_META['/terms'];

  return (
    <m.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: EASE }}
    >
      <PageMeta title={meta.title} description={meta.description} canonicalPath="/terms" />

      <section className="section" aria-labelledby="terms-heading">
        <div className="container" style={{ maxWidth: 860 }}>
          <div className="section-header" style={{ maxWidth: 700 }}>
            <p className="eyebrow" style={{ marginBottom: '0.8rem' }}>
              TERMS &amp; LICENSING
            </p>
            <h1 id="terms-heading" className="display-h1" style={{ marginBottom: '1rem' }}>
              Terms &amp; Licensing
            </h1>
            <p className="lead-text">
              Clear software license terms, commissioned engineering boundaries, and general portal
              terms for Crystal Studio Labs.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <Reveal>
              <article className="surface-panel" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <h2 style={{ fontSize: '1.25rem' }}>Open-Source &amp; Source-Available Licenses</h2>
                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.68 }}>
                  Most public Crystal Studio Labs repositories are distributed under the{' '}
                  <strong style={{ color: 'var(--text-primary)' }}>MIT License</strong>. Always
                  confirm the <code className="mono">LICENSE</code> file inside the specific
                  repository before redistributing or modifying code.
                </p>
                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.68 }}>
                  <strong style={{ color: 'var(--text-primary)' }}>InkMD</strong> is licensed under{' '}
                  <strong style={{ color: 'var(--text-primary)' }}>PolyForm Noncommercial 1.0.0</strong>.
                  Commercial use requires separate written permission.
                </p>
              </article>
            </Reveal>

            <Reveal delay={0.04}>
              <article className="surface-panel" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <h2 style={{ fontSize: '1.25rem' }}>Commissioned Engineering &amp; Consulting</h2>
                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.68 }}>
                  Paid software builds and consulting engagements are governed strictly by the
                  written scope, milestone schedule, ownership transfer, and formal invoice agreed
                  for that project — never by default open-source licenses.
                </p>
              </article>
            </Reveal>

            <Reveal delay={0.08}>
              <article className="surface-panel" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <h2 style={{ fontSize: '1.25rem' }}>As-Is Disclaimer</h2>
                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.68 }}>
                  Information and public tools on this portal are provided &ldquo;as is&rdquo;
                  without warranty of any kind, unless explicitly covered under a separate written
                  service agreement.
                </p>
                <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', paddingTop: '0.25rem' }}>
                  <Link to="/privacy" className="btn btn-secondary">
                    Privacy Policy
                  </Link>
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
