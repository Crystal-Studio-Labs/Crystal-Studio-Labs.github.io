import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { AnimatePresence, m } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Command,
  Copy,
  Search,
  Sparkles,
  Terminal,
  X
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { CATALOG_PROJECTS, FLAGSHIP_PROJECTS } from '../data/projects';
import { NAV_ROUTES, STUDIO } from '../data/studio';
import { maturityPillClass } from './ProjectCard';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

type CommandGroup = 'Navigation' | 'Projects' | 'Actions';

interface PaletteItem {
  id: string;
  group: CommandGroup;
  label: string;
  subtitle?: string;
  tag?: string;
  tagClass?: string;
  keywords: string;
  icon: 'route' | 'external' | 'copy' | 'terminal' | 'sparkles';
  run: () => void;
}

const EASE_APPLE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';
const INSTALL_CMD = 'npm install @crystal-studio-labs/crystalsystem.js';

async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall through to legacy copy
  }
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    textarea.style.pointerEvents = 'none';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const navigate = useNavigate();
  const listboxId = useId();
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [output, setOutput] = useState<string | null>(null);

  const panelRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const allItems = useMemo<PaletteItem[]>(() => {
    const go = (path: string) => {
      navigate(path);
      onClose();
    };

    const routeItems: PaletteItem[] = [
      ...NAV_ROUTES.map((route) => ({
        id: `route-${route.path}`,
        group: 'Navigation' as const,
        label: route.label,
        subtitle: route.path,
        keywords: `navigate page ${route.label} ${route.path}`.toLowerCase(),
        icon: 'route' as const,
        run: () => go(route.path)
      })),
      {
        id: 'route-/open-source',
        group: 'Navigation',
        label: 'Open Source',
        subtitle: '/open-source',
        keywords: 'open source oss packages repositories contribute get involved',
        icon: 'route',
        run: () => go('/open-source')
      },
      {
        id: 'route-/releases',
        group: 'Navigation',
        label: 'Releases',
        subtitle: '/releases',
        keywords: 'releases changelog versions tags downloads',
        icon: 'route',
        run: () => go('/releases')
      },
      {
        id: 'route-/contact',
        group: 'Navigation',
        label: 'Contact & Socials',
        subtitle: '/contact',
        keywords: 'contact socials connect consulting commissioned engineering invoice email discord linkedin',
        icon: 'route',
        run: () => go('/contact')
      },
      {
        id: 'route-/security',
        group: 'Navigation',
        label: 'Security & Trust',
        subtitle: '/security',
        keywords: 'security disclosure vulnerability policy',
        icon: 'route',
        run: () => go('/security')
      },
      {
        id: 'route-/privacy',
        group: 'Navigation',
        label: 'Privacy Policy',
        subtitle: '/privacy',
        keywords: 'privacy data policy cookies tracking',
        icon: 'route',
        run: () => go('/privacy')
      },
      {
        id: 'route-/terms',
        group: 'Navigation',
        label: 'Terms & Licensing',
        subtitle: '/terms',
        keywords: 'terms license mit polyform legal',
        icon: 'route',
        run: () => go('/terms')
      }
    ];

    const projectItems: PaletteItem[] = [...FLAGSHIP_PROJECTS, ...CATALOG_PROJECTS].map(
      (project) => ({
        id: `project-${project.slug}`,
        group: 'Projects',
        label: project.title,
        subtitle: project.tagline,
        tag: project.maturity,
        tagClass: maturityPillClass(project.maturity),
        keywords: [
          project.title,
          project.slug,
          project.category,
          project.maturity,
          project.license,
          project.summary,
          ...project.stack
        ]
          .join(' ')
          .toLowerCase(),
        icon: 'route',
        run: () => go(`/projects/${project.slug}`)
      })
    );

    const actionItems: PaletteItem[] = [
      {
        id: 'action-copy-email',
        group: 'Actions',
        label: 'Copy studio email',
        subtitle: STUDIO.email,
        keywords: 'copy email contact mail connect.crystalstudio@gmail.com',
        icon: 'copy',
        run: () => {
          void copyText(STUDIO.email).then((ok) => {
            setOutput(
              ok
                ? `Copied studio email: ${STUDIO.email}`
                : `Studio email: ${STUDIO.email}`
            );
          });
        }
      },
      {
        id: 'action-copy-crystalsystem',
        group: 'Actions',
        label: 'Copy crystalsystem.js install',
        subtitle: INSTALL_CMD,
        keywords: 'copy npm install crystalsystem.js package',
        icon: 'copy',
        run: () => {
          void copyText(INSTALL_CMD).then((ok) => {
            setOutput(ok ? `Copied: ${INSTALL_CMD}` : INSTALL_CMD);
          });
        }
      },
      {
        id: 'action-github-org',
        group: 'Actions',
        label: 'Open GitHub Org',
        subtitle: 'github.com/Crystal-Studio-Labs',
        keywords: 'github org open source repositories',
        icon: 'external',
        run: () => {
          window.open(STUDIO.links.github, '_blank', 'noopener,noreferrer');
          onClose();
        }
      },
      {
        id: 'action-whoami',
        group: 'Actions',
        label: 'studio.whoami()',
        subtitle: 'Founder profile summary',
        keywords: 'whoami founder shuvransu console terminal',
        icon: 'terminal',
        run: () => {
          setOutput(
            `${STUDIO.founder.name} — ${STUDIO.founder.role} at ${STUDIO.name}. Building commissioned engineering systems and open-source software.`
          );
        }
      },
      {
        id: 'action-team',
        group: 'Actions',
        label: 'studio.team()',
        subtitle: 'Studio footprint & model',
        keywords: 'team studio size employees hybrid console terminal',
        icon: 'sparkles',
        run: () => {
          setOutput(
            `${STUDIO.name} — ${STUDIO.teamSize}. Hybrid private commissioned engineering studio and open-source collective across AI/ML, web, security, cloud, and Linux.`
          );
        }
      }
    ];

    return [...routeItems, ...projectItems, ...actionItems];
  }, [navigate, onClose]);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allItems;
    return allItems.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        (item.subtitle?.toLowerCase().includes(q) ?? false) ||
        item.keywords.includes(q)
    );
  }, [allItems, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) {
      setQuery('');
      setOutput(null);
      if (lastFocusedRef.current?.isConnected) {
        lastFocusedRef.current.focus();
      }
      lastFocusedRef.current = null;
      return;
    }

    lastFocusedRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 20);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === 'Tab' && panelRef.current) {
        const focusable = Array.from(
          panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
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
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;
    itemRefs.current[activeIndex]?.scrollIntoView({ block: 'nearest' });
  }, [activeIndex, open]);

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (filteredItems.length === 0) return;
      setActiveIndex((prev) => (prev + 1) % filteredItems.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (filteredItems.length === 0) return;
      setActiveIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
    } else if (e.key === 'Enter') {
      const activeItem = filteredItems[activeIndex];
      if (activeItem) {
        e.preventDefault();
        activeItem.run();
      }
    }
  };

  const renderIcon = (kind: PaletteItem['icon']) => {
    switch (kind) {
      case 'copy':
        return <Copy size={14} aria-hidden="true" />;
      case 'external':
        return <ArrowUpRight size={14} aria-hidden="true" />;
      case 'terminal':
        return <Terminal size={14} aria-hidden="true" />;
      case 'sparkles':
        return <Sparkles size={14} aria-hidden="true" />;
      default:
        return <ArrowRight size={14} aria-hidden="true" />;
    }
  };

  const grouped: Array<{ group: CommandGroup; entries: Array<{ item: PaletteItem; index: number }> }> = [];
  filteredItems.forEach((item, index) => {
    const existing = grouped.find((g) => g.group === item.group);
    if (existing) {
      existing.entries.push({ item, index });
    } else {
      grouped.push({ group: item.group, entries: [{ item, index }] });
    }
  });

  const activeItem = filteredItems[activeIndex];

  return (
    <AnimatePresence>
      {open && (
        <m.div
          className="dialog-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
        >
          <m.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Studio Command Palette"
            className="dialog-panel"
            initial={{ opacity: 0, scale: 0.97, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -10 }}
            transition={{ duration: 0.2, ease: EASE_APPLE }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.65rem',
                padding: '0.9rem 1.1rem',
                borderBottom: '1px solid var(--border-subtle)'
              }}
            >
              <Search size={16} aria-hidden="true" style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
              <input
                ref={inputRef}
                type="text"
                role="combobox"
                aria-expanded="true"
                aria-controls={listboxId}
                aria-activedescendant={activeItem ? `${listboxId}-${activeItem.id}` : undefined}
                aria-label="Search routes, projects, and actions"
                placeholder="Search routes, projects, or studio actions…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleInputKeyDown}
                style={{
                  flex: 1,
                  minWidth: 0,
                  background: 'transparent',
                  border: 'none',
                  outline: 'none',
                  color: 'var(--text-primary)',
                  fontSize: '0.95rem',
                  fontFamily: 'inherit'
                }}
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="btn btn-ghost"
                style={{ minWidth: 34, minHeight: 34, padding: 0, flexShrink: 0 }}
              >
                <X size={16} aria-hidden="true" />
              </button>
            </div>

            <div
              id={listboxId}
              role="listbox"
              aria-label="Command palette results"
              style={{
                maxHeight: '55vh',
                overflowY: 'auto',
                padding: '0.55rem'
              }}
            >
              {grouped.length === 0 ? (
                <div
                  style={{
                    padding: '2rem 1rem',
                    textAlign: 'center',
                    color: 'var(--text-muted)',
                    fontSize: '0.9rem'
                  }}
                >
                  No matches for &ldquo;{query}&rdquo;.
                </div>
              ) : (
                grouped.map(({ group, entries }) => (
                  <div key={group} style={{ marginBottom: '0.6rem' }}>
                    <div
                      className="mono"
                      style={{
                        padding: '0.45rem 0.7rem 0.3rem',
                        fontSize: '0.7rem',
                        letterSpacing: '0.06em',
                        textTransform: 'uppercase',
                        color: 'var(--text-muted)'
                      }}
                    >
                      {group}
                    </div>
                    {entries.map(({ item, index }) => {
                      const selected = index === activeIndex;
                      return (
                        <button
                          key={item.id}
                          id={`${listboxId}-${item.id}`}
                          ref={(el) => {
                            itemRefs.current[index] = el;
                          }}
                          type="button"
                          role="option"
                          aria-selected={selected}
                          onMouseEnter={() => setActiveIndex(index)}
                          onClick={item.run}
                          style={{
                            width: '100%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: '0.75rem',
                            padding: '0.62rem 0.75rem',
                            borderRadius: 'var(--radius-inner)',
                            border: 'none',
                            background: selected ? 'rgba(255,255,255,0.08)' : 'transparent',
                            color: 'var(--text-primary)',
                            textAlign: 'left',
                            cursor: 'pointer'
                          }}
                        >
                          <div
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: '0.65rem',
                              minWidth: 0,
                              flex: 1
                            }}
                          >
                            <span
                              style={{
                                color: selected ? 'var(--accent-cyan)' : 'var(--text-muted)',
                                display: 'inline-flex',
                                flexShrink: 0
                              }}
                            >
                              {renderIcon(item.icon)}
                            </span>
                            <div style={{ minWidth: 0, flex: 1 }}>
                              <div
                                style={{
                                  fontSize: '0.9rem',
                                  fontWeight: 500,
                                  color: 'var(--text-primary)'
                                }}
                              >
                                {item.label}
                              </div>
                              {item.subtitle && (
                                <div
                                  style={{
                                    fontSize: '0.78rem',
                                    color: 'var(--text-muted)',
                                    overflow: 'hidden',
                                    textOverflow: 'ellipsis',
                                    whiteSpace: 'nowrap'
                                  }}
                                >
                                  {item.subtitle}
                                </div>
                              )}
                            </div>
                          </div>

                          {item.tag && (
                            <span className={item.tagClass ?? 'pill pill-neutral'} style={{ flexShrink: 0 }}>
                              {item.tag}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                ))
              )}
            </div>

            <div aria-live="polite" role="status">
              {output && (
                <div
                  className="mono"
                  style={{
                    margin: '0 0.75rem 0.75rem',
                    padding: '0.75rem 0.9rem',
                    borderRadius: 'var(--radius-inner)',
                    background: 'rgba(192, 132, 252, 0.08)',
                    border: '1px solid rgba(192, 132, 252, 0.25)',
                    color: 'var(--text-primary)',
                    fontSize: '0.78rem',
                    lineHeight: 1.55
                  }}
                >
                  &gt; {output}
                </div>
              )}
            </div>

            <div
              className="mono"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.75rem',
                flexWrap: 'wrap',
                padding: '0.65rem 1rem',
                borderTop: '1px solid var(--border-subtle)',
                fontSize: '0.72rem',
                color: 'var(--text-muted)'
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                <Command size={12} aria-hidden="true" />
                Navigate with ↑↓ · Enter to select · Esc to close
              </span>
              <span>{STUDIO.teamSize}</span>
            </div>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
