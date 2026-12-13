import { Github, Linkedin, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer style={{ position: 'relative', zIndex: 1, padding: '2rem 0 3rem' }}>
      <div className="container">
        <div className="liquid-glass" style={{ padding: '2rem' }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '2rem',
              paddingBottom: '1.5rem',
              borderBottom: '1px solid var(--glass-border)'
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.6rem' }}>
                <svg width="20" height="20" viewBox="0 0 64 64" fill="none" aria-hidden="true">
                  <path d="M32 8L52 20V44L32 56L12 44V20L32 8Z" stroke="#FFFFFF" strokeWidth="4" strokeLinejoin="round" />
                  <path d="M32 8V32M32 32L52 44M32 32L12 44" stroke="#C4B5FD" strokeWidth="3.5" strokeLinecap="round" />
                </svg>
                <h3 style={{ fontSize: '1.05rem' }}>Crystal Studio Labs</h3>
              </div>
              <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                Independent developer studio &amp; engineering collective. Commissioned AI/ML,
                cloud, security, and Linux systems.
              </p>
            </div>

            <div>
              <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.65rem' }}>
                NAVIGATION
              </span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', fontSize: '0.88rem' }}>
                <Link to="/">Studio</Link>
                <Link to="/projects">Projects</Link>
                <Link to="/experiments">Experiments</Link>
                <Link to="/about">About</Link>
                <Link to="/connect">Connect</Link>
              </div>
            </div>

            <div>
              <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.65rem' }}>
                CONNECT
              </span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.88rem' }}>
                <a
                  href="https://github.com/Crystal-Studio-Labs"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}
                >
                  <Github size={14} /> GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/shuvransu-sekhar-sahoo/"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}
                >
                  <Linkedin size={14} /> LinkedIn
                </a>
                <a
                  href="mailto:connect.crystalstudio@gmail.com"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}
                >
                  <Mail size={14} /> Email
                </a>
              </div>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1rem',
              flexWrap: 'wrap',
              paddingTop: '1.25rem'
            }}
          >
            <span className="mono" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              © 2026 Crystal Studio Labs · Private Org &amp; Open Source
            </span>
            <span className="glass-pill">Press ⌘K for Console</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
