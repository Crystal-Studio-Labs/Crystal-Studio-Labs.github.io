import { m } from 'framer-motion';
import { ArrowLeft, Compass } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageMeta } from '../components/PageMeta';
import { STUDIO } from '../data/studio';

const EASE = [0.22, 1, 0.36, 1] as const;

export function NotFoundPage() {
  return (
    <m.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: EASE }}
    >
      <PageMeta
        title={`Page Not Found — ${STUDIO.name}`}
        description="The page you requested could not be found on Crystal Studio Labs."
        canonicalPath="/"
      />

      <section className="section">
        <div className="container" style={{ maxWidth: 680 }}>
          <div
            className="surface-panel"
            style={{
              textAlign: 'center',
              padding: 'clamp(2.5rem, 6vw, 4rem) clamp(1.5rem, 4vw, 2.5rem)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '1.15rem'
            }}
          >
            <p className="mono tabular" style={{ fontSize: '0.8rem', color: 'var(--accent-blue)' }}>
              ERROR 404
            </p>
            <h1 className="display-h1" style={{ fontSize: 'clamp(2rem, 5vw, 3rem)' }}>
              Page not found.
            </h1>
            <p className="lead-text" style={{ maxWidth: 480 }}>
              The path you opened doesn&apos;t match an active route on this site. Jump back to the
              studio overview or browse the project catalog.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', justifyContent: 'center', marginTop: '0.5rem' }}>
              <Link to="/" className="btn btn-primary">
                <ArrowLeft size={16} aria-hidden="true" />
                Back Home
              </Link>
              <Link to="/projects" className="btn btn-secondary">
                <Compass size={16} aria-hidden="true" />
                Explore Projects
              </Link>
            </div>
          </div>
        </div>
      </section>
    </m.div>
  );
}
