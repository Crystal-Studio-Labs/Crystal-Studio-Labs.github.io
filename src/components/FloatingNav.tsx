import { useState } from 'react';
import { motion } from 'framer-motion';
import { Command, Github } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

interface FloatingNavProps {
  onOpenPalette: () => void;
}

const ITEMS = [
  { path: '/', label: 'Studio' },
  { path: '/projects', label: 'Projects' },
  { path: '/experiments', label: 'Experiments' },
  { path: '/about', label: 'About' },
  { path: '/connect', label: 'Connect' }
];

export function FloatingNav({ onOpenPalette }: FloatingNavProps) {
  const location = useLocation();
  const [clicks, setClicks] = useState(0);
  const [unlocked, setUnlocked] = useState(false);

  const handleCrystalClick = () => {
    const next = clicks + 1;
    setClicks(next);
    if (next >= 5) {
      setUnlocked(true);
      setTimeout(() => setUnlocked(false), 4000);
      setClicks(0);
    }
  };

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 260, damping: 24 }}
      style={{
        position: 'fixed',
        top: '1rem',
        left: 0,
        right: 0,
        zIndex: 100,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '0 1rem',
        pointerEvents: 'none'
      }}
    >
      <nav
        className="liquid-glass-elevated"
        aria-label="Primary Navigation"
        style={{
          pointerEvents: 'auto',
          width: '100%',
          maxWidth: 920,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.75rem',
          padding: '0.45rem 0.65rem 0.45rem 0.9rem',
          borderRadius: '9999px'
        }}
      >
        <button
          type="button"
          onClick={handleCrystalClick}
          title="Crystal Studio Labs"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.55rem',
            background: 'none',
            border: 'none',
            color: 'var(--text-primary)',
            fontWeight: 700,
            fontSize: '0.94rem',
            letterSpacing: '-0.02em',
            cursor: 'pointer',
            whiteSpace: 'nowrap'
          }}
        >
          <span
            style={{
              width: 30,
              height: 30,
              borderRadius: '50%',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'rgba(255,255,255,0.1)',
              border: '1px solid rgba(255,255,255,0.28)'
            }}
          >
            <svg width="16" height="16" viewBox="0 0 64 64" fill="none" aria-hidden="true">
              <path d="M32 8L52 20V44L32 56L12 44V20L32 8Z" stroke="#FFFFFF" stroke-width="4" stroke-linejoin="round" />
              <path d="M32 8V32M32 32L52 44M32 32L12 44" stroke="#C4B5FD" stroke-width="3.5" stroke-linecap="round" />
            </svg>
          </span>
          <span>Crystal Studio Labs</span>
        </button>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.2rem',
            padding: '0.2rem',
            borderRadius: '9999px',
            background: 'rgba(255, 255, 255, 0.04)',
            border: '1px solid rgba(255, 255, 255, 0.12)',
            overflowX: 'auto'
          }}
        >
          {ITEMS.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                style={{
                  position: 'relative',
                  padding: '0.42rem 0.95rem',
                  borderRadius: '9999px',
                  color: isActive ? '#030407' : 'var(--text-secondary)',
                  fontSize: '0.84rem',
                  fontWeight: 600,
                  whiteSpace: 'nowrap',
                  transition: 'color 0.2s ease'
                }}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeGlassPill"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    style={{
                      position: 'absolute',
                      inset: 0,
                      borderRadius: '9999px',
                      background: '#ffffff',
                      zIndex: 0
                    }}
                  />
                )}
                <span style={{ position: 'relative', zIndex: 1 }}>{item.label}</span>
              </Link>
            );
          })}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Open Command Palette"
            className="glass-pill"
            style={{ cursor: 'pointer', padding: '0.36rem 0.65rem' }}
          >
            <Command size={13} />
            <span>K</span>
          </button>
          <a
            href="https://github.com/Crystal-Studio-Labs"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Crystal Studio Labs on GitHub"
            style={{
              width: 34,
              height: 34,
              borderRadius: '50%',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'rgba(255,255,255,0.08)',
              border: '1px solid rgba(255,255,255,0.18)',
              color: '#ffffff',
              flexShrink: 0
            }}
          >
            <Github size={16} />
          </a>
        </div>
      </nav>

      {unlocked && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="liquid-glass mono"
          style={{
            pointerEvents: 'auto',
            marginTop: '0.6rem',
            padding: '0.55rem 1rem',
            fontSize: '0.76rem',
            color: '#e9d5ff'
          }}
        >
          ✦ CRYSTAL CORE UNLOCKED — Press ⌘K / Ctrl+K anytime for the Studio Console.
        </motion.div>
      )}
    </motion.header>
  );
}
