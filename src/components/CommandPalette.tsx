import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Command, Sparkles, Terminal, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const navigate = useNavigate();
  const [output, setOutput] = useState<string | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (open) onClose();
      }
      if (e.key === 'Escape' && open) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const go = (path: string) => {
    navigate(path);
    setOutput(null);
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 200,
            background: 'rgba(3, 4, 7, 0.72)',
            backdropFilter: 'blur(12px)',
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'center',
            padding: '6.5rem 1rem 1rem'
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -12 }}
            transition={{ type: 'spring', stiffness: 340, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="liquid-glass-elevated"
            style={{ width: '100%', maxWidth: 540, overflow: 'hidden' }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0.9rem 1.2rem',
                borderBottom: '1px solid var(--glass-border)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                <Command size={15} color="#a855f7" />
                <span className="mono" style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  CRYSTAL.STUDIO // COMMAND PALETTE
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--text-muted)',
                  cursor: 'pointer'
                }}
              >
                <X size={16} />
              </button>
            </div>

            <div style={{ padding: '0.75rem', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
              {[
                { label: 'Go to Studio Home', action: () => go('/') },
                { label: 'Go to Projects', action: () => go('/projects') },
                { label: 'Go to Experiments Lab', action: () => go('/experiments') },
                { label: 'Go to About & Founder Profile', action: () => go('/about') },
                { label: 'Go to Consulting & Invoicing', action: () => go('/connect') },
                {
                  label: 'Run studio.whoami()',
                  icon: <Terminal size={14} color="#60a5fa" />,
                  action: () =>
                    setOutput(
                      'Shuvransu Sekhar Sahoo — AI/ML Student & Founder of Crystal Studio Labs. Building commissioned systems & open-source experiments.'
                    )
                },
                {
                  label: 'Run studio.team()',
                  icon: <Sparkles size={14} color="#a855f7" />,
                  action: () =>
                    setOutput(
                      'Crystal Studio Labs — Compact 1–5 person engineering studio building AI/ML systems, cloud/DevOps, security, and Linux utilities.'
                    )
                }
              ].map((cmd) => (
                <button
                  key={cmd.label}
                  type="button"
                  onClick={cmd.action}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.6rem',
                    width: '100%',
                    textAlign: 'left',
                    padding: '0.7rem 0.9rem',
                    borderRadius: '12px',
                    border: '1px solid transparent',
                    background: 'rgba(255,255,255,0.03)',
                    color: '#ffffff',
                    fontSize: '0.88rem',
                    fontWeight: 500,
                    cursor: 'pointer'
                  }}
                >
                  {cmd.icon}
                  <span>{cmd.label}</span>
                </button>
              ))}

              {output && (
                <div
                  className="mono"
                  style={{
                    marginTop: '0.4rem',
                    padding: '0.85rem 1rem',
                    borderRadius: '12px',
                    background: 'rgba(168, 85, 247, 0.1)',
                    border: '1px solid rgba(168, 85, 247, 0.28)',
                    fontSize: '0.78rem',
                    color: '#e9d5ff',
                    lineHeight: 1.55
                  }}
                >
                  &gt; {output}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
