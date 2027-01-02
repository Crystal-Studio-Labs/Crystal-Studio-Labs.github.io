import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, m } from 'framer-motion';
import { Command, Github, Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { NAV_ROUTES, STUDIO } from '../data/studio';

interface NavbarProps {
  onOpenPalette: () => void;
}

const EASE_APPLE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

function isRouteActive(pathname: string, target: string): boolean {
  if (target === '/') return pathname === '/';
  return pathname === target || pathname.startsWith(`${target}/`);
}

function useIsMobile(query = '(max-width: 820px)'): boolean {
  const [matches, setMatches] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia(query).matches : false
  );

  useEffect(() => {
    const media = window.matchMedia(query);
    const onChange = (e: MediaQueryListEvent) => setMatches(e.matches);
    setMatches(media.matches);
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, [query]);

  return matches;
}

function CrystalFallbackMark({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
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
  );
}

export function Navbar({ onOpenPalette }: NavbarProps) {
  const location = useLocation();
  const isMobile = useIsMobile('(max-width: 820px)');
  const [imgError, setImgError] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [coreUnlocked, setCoreUnlocked] = useState(false);

  const clickCountRef = useRef(0);
  const streakTimerRef = useRef<number | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const drawerRef = useRef<HTMLDivElement | null>(null);
  const prevMobileOpenRef = useRef(false);

  useEffect(() => {
    return () => {
      if (streakTimerRef.current !== null) window.clearTimeout(streakTimerRef.current);
      if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, isMobile]);

  useEffect(() => {
    if (!mobileOpen) {
      if (prevMobileOpenRef.current) {
        menuButtonRef.current?.focus();
      }
      prevMobileOpenRef.current = false;
      return;
    }

    prevMobileOpenRef.current = true;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      const first = drawerRef.current?.querySelector<HTMLElement>(FOCUSABLE_SELECTOR);
      first?.focus();
    }, 30);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setMobileOpen(false);
        return;
      }
      if (e.key !== 'Tab' || !drawerRef.current) return;
      const focusable = Array.from(
        drawerRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
      ).filter((el) => el.offsetParent !== null);
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileOpen]);

  const handleBrandClick = () => {
    clickCountRef.current += 1;
    if (streakTimerRef.current !== null) {
      window.clearTimeout(streakTimerRef.current);
    }
    streakTimerRef.current = window.setTimeout(() => {
      clickCountRef.current = 0;
      streakTimerRef.current = null;
    }, 2000);

    if (clickCountRef.current >= 5) {
      clickCountRef.current = 0;
      setCoreUnlocked(true);
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
      toastTimerRef.current = window.setTimeout(() => {
        setCoreUnlocked(false);
        toastTimerRef.current = null;
      }, 4200);
    }
  };

  return (
    <>
      <header className="navbar">
        <nav className="navbar-inner" aria-label="Primary navigation">
          <Link
            to="/"
            onClick={handleBrandClick}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.6rem',
              color: 'var(--text-primary)',
              fontWeight: 600,
              fontSize: '0.94rem',
              letterSpacing: '-0.02em',
              whiteSpace: 'nowrap',
              flexShrink: 0,
              minHeight: 40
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
                <CrystalFallbackMark size={16} />
              ) : (
                <img
                  src="/csl-mark-96.png"
                  alt=""
                  width={28}
                  height={28}
                  decoding="async"
                  onError={() => setImgError(true)}
                  style={{ width: 28, height: 28, objectFit: 'cover' }}
                />
              )}
            </span>
            <span>{STUDIO.name}</span>
          </Link>

          {!isMobile && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.15rem'
              }}
            >
              {NAV_ROUTES.map((item) => {
                const active = isRouteActive(location.pathname, item.path);
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    aria-current={active ? 'page' : undefined}
                    style={{
                      position: 'relative',
                      padding: '0.42rem 0.85rem',
                      borderRadius: 'var(--radius-pill)',
                      color: active ? 'var(--text-primary)' : 'var(--text-muted)',
                      fontSize: '0.86rem',
                      fontWeight: 500,
                      whiteSpace: 'nowrap',
                      minHeight: 36,
                      display: 'inline-flex',
                      alignItems: 'center',
                      transition: 'color 0.18s var(--ease-apple)'
                    }}
                  >
                    {active && (
                      <m.span
                        layoutId="nav-active-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        style={{
                          position: 'absolute',
                          inset: 0,
                          borderRadius: 'var(--radius-pill)',
                          background: 'rgba(255, 255, 255, 0.09)',
                          border: '1px solid rgba(255, 255, 255, 0.12)',
                          zIndex: 0
                        }}
                      />
                    )}
                    <span style={{ position: 'relative', zIndex: 1 }}>{item.label}</span>
                  </Link>
                );
              })}
            </div>
          )}

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              flexShrink: 0
            }}
          >
            <button
              type="button"
              onClick={onOpenPalette}
              aria-label="Open Command Palette"
              className="btn btn-ghost"
              style={{
                minHeight: isMobile ? 40 : 36,
                padding: '0.35rem 0.68rem',
                fontSize: '0.8rem',
                gap: '0.3rem',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-pill)'
              }}
            >
              <Command size={13} aria-hidden="true" />
              <span className="mono">K</span>
            </button>

            {!isMobile ? (
              <Link
                to="/contact"
                className="btn btn-primary"
                style={{ minHeight: 36, padding: '0.4rem 0.95rem', fontSize: '0.84rem' }}
              >
                Contact
              </Link>
            ) : (
              <button
                ref={menuButtonRef}
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileOpen}
                aria-controls="mobile-nav-drawer"
                className="btn btn-ghost"
                style={{
                  minWidth: 40,
                  minHeight: 40,
                  padding: 0,
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-pill)'
                }}
              >
                {mobileOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
              </button>
            )}
          </div>
        </nav>
      </header>

      <div
        aria-live="polite"
        role="status"
        style={{
          position: 'fixed',
          top: '4.5rem',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 150,
          pointerEvents: 'none',
          width: 'max-content',
          maxWidth: 'calc(100vw - 2rem)'
        }}
      >
        <AnimatePresence>
          {coreUnlocked && (
            <m.div
              initial={{ opacity: 0, y: -8, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.97 }}
              transition={{ duration: 0.25, ease: EASE_APPLE }}
              className="pill mono"
              style={{
                padding: '0.55rem 1rem',
                background: 'var(--bg-modal)',
                border: '1px solid var(--border-hover)',
                color: 'var(--accent-violet)',
                fontSize: '0.76rem',
                boxShadow: '0 12px 32px rgba(0, 0, 0, 0.5)'
              }}
            >
              Crystal Core unlocked — press ⌘K / Ctrl+K anytime for the Studio Console.
            </m.div>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <m.div
            id="mobile-nav-drawer"
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="mobile-drawer"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: EASE_APPLE }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingBottom: '0.9rem',
                borderBottom: '1px solid var(--border-subtle)'
              }}
            >
              <span style={{ fontWeight: 600, fontSize: '0.95rem' }}>{STUDIO.name}</span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="btn btn-ghost"
                style={{ minWidth: 44, minHeight: 44, padding: 0 }}
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile routes" style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', padding: '0.75rem 0' }}>
              {NAV_ROUTES.map((item) => {
                const active = isRouteActive(location.pathname, item.path);
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    aria-current={active ? 'page' : undefined}
                    onClick={() => setMobileOpen(false)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      minHeight: 46,
                      padding: '0.55rem 0.75rem',
                      borderRadius: 'var(--radius-inner)',
                      background: active ? 'rgba(255,255,255,0.08)' : 'transparent',
                      color: active ? 'var(--text-primary)' : 'var(--text-secondary)',
                      fontSize: '1rem',
                      fontWeight: active ? 600 : 500
                    }}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <Link
                to="/security"
                aria-current={isRouteActive(location.pathname, '/security') ? 'page' : undefined}
                onClick={() => setMobileOpen(false)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  minHeight: 46,
                  padding: '0.55rem 0.75rem',
                  borderRadius: 'var(--radius-inner)',
                  background: isRouteActive(location.pathname, '/security')
                    ? 'rgba(255,255,255,0.08)'
                    : 'transparent',
                  color: 'var(--text-secondary)',
                  fontSize: '1rem',
                  fontWeight: 500
                }}
              >
                Security
              </Link>
            </nav>

            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '0.6rem',
                marginTop: 'auto',
                paddingTop: '1rem',
                borderTop: '1px solid var(--border-subtle)'
              }}
            >
              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="btn btn-primary"
                style={{ width: '100%', justifyContent: 'center' }}
              >
                Contact
              </Link>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenPalette();
                  }}
                  className="btn btn-secondary"
                  style={{ width: '100%', justifyContent: 'center' }}
                >
                  <Command size={14} aria-hidden="true" />
                  Search
                </button>
                <a
                  href={STUDIO.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                  style={{ width: '100%', justifyContent: 'center' }}
                >
                  <Github size={14} aria-hidden="true" />
                  GitHub
                </a>
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
