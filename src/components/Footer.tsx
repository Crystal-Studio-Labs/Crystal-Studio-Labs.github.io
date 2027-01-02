import { useState } from 'react';
import { ArrowUpRight, Command } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FLAGSHIP_PROJECTS } from '../data/projects';
import { NAV_ROUTES, STUDIO } from '../data/studio';

interface FooterProps {
  onOpenPalette?: () => void;
}

export function Footer({ onOpenPalette }: FooterProps) {
  const [imgError, setImgError] = useState(false);
  const flagshipLinks = FLAGSHIP_PROJECTS.slice(0, 5);
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 190px), 1fr))',
            gap: '2.5rem 2rem',
            paddingBottom: '2.5rem',
            borderBottom: '1px solid var(--border-subtle)'
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <Link
              to="/"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.6rem',
                color: 'var(--text-primary)',
                textDecoration: 'none',
                fontWeight: 600,
                fontSize: '0.96rem',
                letterSpacing: '-0.02em'
              }}
            >
              <span
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: 8,
                  overflow: 'hidden',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'var(--bg-raised)',
                  border: '1px solid var(--border-subtle)',
                  flexShrink: 0
                }}
              >
                {imgError ? (
                  <svg width="16" height="16" viewBox="0 0 64 64" fill="none" aria-hidden="true">
                    <path
                      d="M32 8L52 20V44L32 56L12 44V20L32 8Z"
                      stroke="currentColor"
                      strokeWidth="4"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M32 8V32M32 32L52 44M32 32L12 44"
                      stroke="var(--accent-violet)"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />
                  </svg>
                ) : (
                  <img
                    src="/csl-mark-96.png"
                    alt=""
                    width={28}
                    height={28}
                    loading="lazy"
                    decoding="async"
                    onError={() => setImgError(true)}
                    style={{ width: 28, height: 28, objectFit: 'cover', display: 'block' }}
                  />
                )}
              </span>
              <span>{STUDIO.name}</span>
            </Link>

            <p
              style={{
                margin: 0,
                fontSize: '0.86rem',
                color: 'var(--text-muted)',
                lineHeight: 1.6,
                maxWidth: '28ch'
              }}
            >
              Hybrid engineering studio ({STUDIO.teamSize}) building commissioned systems and
              open-source software.
            </p>

            <a
              href={STUDIO.links.status}
              target="_blank"
              rel="noopener noreferrer"
              className="mono"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                fontSize: '0.76rem',
                color: 'var(--text-primary)',
                textDecoration: 'none',
                width: 'fit-content'
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: '50%',
                  background: '#ffffff',
                  boxShadow: '0 0 8px rgba(255,255,255,0.65)'
                }}
              />
              Live status
              <ArrowUpRight size={12} aria-hidden="true" />
            </a>
          </div>

          <div>
            <p
              className="mono"
              style={{
                margin: '0 0 0.85rem',
                fontSize: '0.72rem',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                color: 'var(--text-muted)'
              }}
            >
              Studio
            </p>
            <ul
              style={{
                listStyle: 'none',
                margin: 0,
                padding: 0,
                display: 'flex',
                flexDirection: 'column',
                gap: '0.55rem',
                fontSize: '0.88rem'
              }}
            >
              {NAV_ROUTES.map((route) => (
                <li key={route.path}>
                  <Link
                    to={route.path}
                    style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}
                  >
                    {route.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/open-source"
                  style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}
                >
                  Open Source
                </Link>
              </li>
              <li>
                <Link
                  to="/releases"
                  style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}
                >
                  Releases
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p
              className="mono"
              style={{
                margin: '0 0 0.85rem',
                fontSize: '0.72rem',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                color: 'var(--text-muted)'
              }}
            >
              Flagship
            </p>
            <ul
              style={{
                listStyle: 'none',
                margin: 0,
                padding: 0,
                display: 'flex',
                flexDirection: 'column',
                gap: '0.55rem',
                fontSize: '0.88rem'
              }}
            >
              {flagshipLinks.map((project) => (
                <li key={project.slug}>
                  <Link
                    to={`/projects/${project.slug}`}
                    style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}
                  >
                    {project.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p
              className="mono"
              style={{
                margin: '0 0 0.85rem',
                fontSize: '0.72rem',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                color: 'var(--text-muted)'
              }}
            >
              Governance &amp; Social
            </p>
            <ul
              style={{
                listStyle: 'none',
                margin: 0,
                padding: 0,
                display: 'flex',
                flexDirection: 'column',
                gap: '0.55rem',
                fontSize: '0.88rem'
              }}
            >
              <li>
                <Link
                  to="/security"
                  style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}
                >
                  Security
                </Link>
              </li>
              <li>
                <Link
                  to="/privacy"
                  style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/terms"
                  style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}
                >
                  Terms &amp; Licensing
                </Link>
              </li>
              <li>
                <a
                  href={STUDIO.links.contributingDoc}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}
                >
                  Contributing
                </a>
              </li>
              <li>
                <a
                  href={STUDIO.links.codeOfConductDoc}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}
                >
                  Code of Conduct
                </a>
              </li>
              <li>
                <a
                  href={STUDIO.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href={STUDIO.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={STUDIO.links.discord}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}
                >
                  Discord
                </a>
              </li>
              <li>
                <a
                  href={STUDIO.links.itch}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}
                >
                  Itch.io
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${STUDIO.email}`}
                  style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}
                >
                  Email
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
            flexWrap: 'wrap',
            paddingTop: '1.5rem'
          }}
        >
          <span
            className="mono"
            style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}
          >
            © {year} {STUDIO.name} · 1–5 Employees
          </span>

          {onOpenPalette ? (
            <button
              type="button"
              onClick={onOpenPalette}
              className="pill pill-neutral mono"
              style={{
                cursor: 'pointer',
                gap: '0.35rem',
                fontSize: '0.74rem',
                minHeight: 32,
                padding: '0.25rem 0.7rem'
              }}
            >
              <Command size={12} aria-hidden="true" />
              ⌘K / Ctrl+K
            </button>
          ) : (
            <span className="pill pill-neutral mono" style={{ fontSize: '0.74rem' }}>
              ⌘K / Ctrl+K
            </span>
          )}
        </div>
      </div>
    </footer>
  );
}
