import { m } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  Gamepad2,
  Github,
  Globe,
  Linkedin,
  Lock,
  Mail,
  MessageSquare,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { CopyCommand } from '../components/CopyCommand';
import { PageMeta } from '../components/PageMeta';
import { Reveal } from '../components/Reveal';
import { ROUTE_META, SERVICE_SCOPES, STUDIO, TIMELINES } from '../data/studio';

const EASE = [0.22, 1, 0.36, 1] as const;

const ORG_CHANNELS = [
  {
    icon: Github,
    label: 'GitHub Organization',
    handle: 'Crystal-Studio-Labs',
    href: STUDIO.links.github,
  },
  {
    icon: Linkedin,
    label: 'LinkedIn Company',
    handle: 'crystal-studio-labs',
    href: STUDIO.links.linkedin,
  },
  {
    icon: MessageSquare,
    label: 'Discord Community',
    handle: 'discord.gg/EdbUJHNv9J',
    href: STUDIO.links.discord,
  },
  {
    icon: Gamepad2,
    label: 'itch.io Releases',
    handle: 'crystalstudiolabs.itch.io',
    href: STUDIO.links.itch,
  },
];

const FOUNDER_CHANNELS = [
  {
    icon: Github,
    label: 'Founder GitHub',
    handle: '@SahooShuvranshu',
    href: STUDIO.founder.github,
  },
  {
    icon: Linkedin,
    label: 'Founder LinkedIn',
    handle: 'shuvransu-sekhar-sahoo',
    href: STUDIO.founder.linkedin,
  },
  {
    icon: Globe,
    label: 'Founder Portfolio',
    handle: 'sahooshuvranshu.is-a.dev',
    href: STUDIO.founder.portfolio,
  },
];

export function ConnectPage() {
  const [selectedScopeId, setSelectedScopeId] = useState<string>(
    SERVICE_SCOPES[0]?.id ?? 'commissioned-build'
  );
  const [selectedTimeline, setSelectedTimeline] = useState<string>(TIMELINES[1] ?? '2–4 Weeks');
  const [notes, setNotes] = useState('');
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  const meta = ROUTE_META['/connect'];
  const selectedScope =
    SERVICE_SCOPES.find((scope) => scope.id === selectedScopeId) ?? SERVICE_SCOPES[0];

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const subject = `[Studio Inquiry / Quote] ${selectedScope.label} (${selectedTimeline})`;

  const briefText = useMemo(() => {
    const details = notes.trim() || '(Add your project goals, stack preferences, or links here.)';
    return [
      'Hi Crystal Studio Labs,',
      '',
      "I'd like to request a project scope & milestone invoice estimate for:",
      `- Service Scope: ${selectedScope.label}`,
      `- Target Timeline: ${selectedTimeline}`,
      '',
      'Project Notes:',
      details,
    ].join('\n');
  }, [notes, selectedScope.label, selectedTimeline]);

  const mailtoHref = `mailto:${STUDIO.email}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(briefText)}`;

  const handleCopyBrief = async () => {
    const payload = `To: ${STUDIO.email}\nSubject: ${subject}\n\n${briefText}`;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(payload);
      } else {
        const helper = document.createElement('textarea');
        helper.value = payload;
        helper.setAttribute('readonly', '');
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.select();
        document.execCommand('copy');
        document.body.removeChild(helper);
      }
      setCopied(true);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <m.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: EASE }}
    >
      <PageMeta title={meta.title} description={meta.description} canonicalPath="/connect" />

      <section className="section" aria-labelledby="connect-heading">
        <div className="container" style={{ maxWidth: 960 }}>
          <div className="section-header" style={{ maxWidth: 720 }}>
            <p className="eyebrow" style={{ marginBottom: '0.8rem' }}>
              CONTACT · SOCIALS · COMMISSIONED ENGINEERING
            </p>
            <h1 id="connect-heading" className="display-h1" style={{ marginBottom: '1rem' }}>
              Contact &amp; Channels.
            </h1>
            <p className="lead-text">
              Reach Crystal Studio Labs through our official channels below, or build a structured
              project brief and milestone invoice request directly.
            </p>
          </div>

          {/* Official Organization Socials */}
          <section className="section-tight" aria-labelledby="org-socials-heading">
            <div className="section-header" style={{ marginBottom: '1.25rem' }}>
              <p className="eyebrow" style={{ marginBottom: '0.35rem' }}>
                ORGANIZATION
              </p>
              <h2 id="org-socials-heading" className="section-h2" style={{ fontSize: 'clamp(1.4rem, 2.4vw, 1.85rem)' }}>
                Official Socials &amp; Platforms
              </h2>
            </div>

            <div className="social-grid" style={{ marginBottom: '1rem' }}>
              {ORG_CHANNELS.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-card"
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', minWidth: 0 }}>
                      <Icon size={18} aria-hidden="true" style={{ color: 'var(--text-primary)', flexShrink: 0 }} />
                      <div style={{ minWidth: 0 }}>
                        <p style={{ fontSize: '0.92rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                          {item.label}
                        </p>
                        <p
                          className="mono"
                          style={{
                            fontSize: '0.76rem',
                            color: 'var(--text-muted)',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          {item.handle}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight size={15} aria-hidden="true" style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
                  </a>
                );
              })}
            </div>

            <CopyCommand command={STUDIO.email} label="Direct Email" />
          </section>

          {/* Founder Channels */}
          <section className="section-tight" aria-labelledby="founder-socials-heading">
            <div className="section-header" style={{ marginBottom: '1.25rem' }}>
              <p className="eyebrow" style={{ marginBottom: '0.35rem' }}>
                FOUNDER
              </p>
              <h2 id="founder-socials-heading" className="section-h2" style={{ fontSize: 'clamp(1.3rem, 2.2vw, 1.65rem)' }}>
                {STUDIO.founder.name}
              </h2>
            </div>

            <div className="social-grid">
              {FOUNDER_CHANNELS.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-card"
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', minWidth: 0 }}>
                      <Icon size={18} aria-hidden="true" style={{ color: 'var(--text-secondary)', flexShrink: 0 }} />
                      <div style={{ minWidth: 0 }}>
                        <p style={{ fontSize: '0.92rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                          {item.label}
                        </p>
                        <p
                          className="mono"
                          style={{
                            fontSize: '0.76rem',
                            color: 'var(--text-muted)',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          {item.handle}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight size={15} aria-hidden="true" style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
                  </a>
                );
              })}
            </div>
          </section>

          {/* Project Brief & Invoice Builder */}
          <section className="section-tight" aria-labelledby="brief-heading">
            <div className="section-header" style={{ marginBottom: '1.25rem' }}>
              <p className="eyebrow" style={{ marginBottom: '0.35rem' }}>
                CONSULTING &amp; INVOICING
              </p>
              <h2 id="brief-heading" className="section-h2" style={{ fontSize: 'clamp(1.4rem, 2.4vw, 1.85rem)' }}>
                Start a project brief.
              </h2>
            </div>

            <div className="surface-panel" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <div>
                <p
                  id="scope-label"
                  className="mono"
                  style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.75rem' }}
                >
                  01 · SELECT SERVICE SCOPE
                </p>
                <div
                  role="group"
                  aria-labelledby="scope-label"
                  style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}
                >
                  {SERVICE_SCOPES.map((scope) => (
                    <button
                      key={scope.id}
                      type="button"
                      className="pill pill-filter"
                      aria-pressed={selectedScopeId === scope.id}
                      onClick={() => setSelectedScopeId(scope.id)}
                    >
                      {scope.label}
                    </button>
                  ))}
                </div>
                <p style={{ marginTop: '0.65rem', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                  {selectedScope.summary}
                </p>
              </div>

              <div>
                <p
                  id="timeline-label"
                  className="mono"
                  style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.75rem' }}
                >
                  02 · TARGET TIMELINE
                </p>
                <div
                  role="group"
                  aria-labelledby="timeline-label"
                  style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}
                >
                  {TIMELINES.map((timeline) => (
                    <button
                      key={timeline}
                      type="button"
                      className="pill pill-filter"
                      aria-pressed={selectedTimeline === timeline}
                      onClick={() => setSelectedTimeline(timeline)}
                    >
                      {timeline}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="project-notes"
                  className="mono"
                  style={{
                    display: 'block',
                    fontSize: '0.75rem',
                    color: 'var(--text-muted)',
                    marginBottom: '0.75rem',
                  }}
                >
                  03 · PROJECT NOTES (OPTIONAL)
                </label>
                <textarea
                  id="project-notes"
                  className="textarea"
                  rows={4}
                  style={{ width: '100%' }}
                  placeholder="Share objectives, preferred stack, existing repository links, or key constraints…"
                  value={notes}
                  onChange={(event) => setNotes(event.target.value)}
                />
              </div>

              <div
                style={{
                  borderTop: '1px solid var(--border-subtle)',
                  paddingTop: '1.5rem',
                }}
              >
                <p
                  className="mono"
                  style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.6rem' }}
                >
                  LIVE BRIEF PREVIEW
                </p>
                <pre
                  className="mono"
                  style={{
                    margin: 0,
                    padding: '1rem 1.15rem',
                    borderRadius: 'var(--radius-inner)',
                    background: 'rgba(0, 0, 0, 0.45)',
                    border: '1px solid var(--border-subtle)',
                    color: 'var(--text-secondary)',
                    fontSize: '0.82rem',
                    lineHeight: 1.6,
                    whiteSpace: 'pre-wrap',
                    overflowWrap: 'anywhere',
                  }}
                >
                  {`Subject: ${subject}\n\n${briefText}`}
                </pre>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center' }}>
                <a href={mailtoHref} className="btn btn-primary">
                  <Mail size={16} aria-hidden="true" />
                  Send via Email
                </a>

                <button type="button" className="btn btn-secondary" onClick={handleCopyBrief}>
                  {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
                  {copied ? 'Brief Copied' : 'Copy Brief to Clipboard'}
                </button>

                <span className="sr-only" aria-live="polite">
                  {copied ? 'Project brief copied to clipboard.' : ''}
                </span>
              </div>
            </div>

            <Reveal delay={0.05}>
              <div
                className="card"
                style={{
                  marginTop: '1.5rem',
                  display: 'flex',
                  flexDirection: 'row',
                  alignItems: 'flex-start',
                  gap: '0.85rem',
                }}
              >
                <Lock
                  size={18}
                  aria-hidden="true"
                  style={{ color: 'var(--text-primary)', marginTop: '0.2rem', flexShrink: 0 }}
                />
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.93rem', lineHeight: 1.65 }}>
                  Commissioned Engineering &amp; Consulting engagements run in isolated private
                  repositories with formal milestone invoicing and full source-code ownership upon
                  handoff.
                </p>
              </div>
            </Reveal>
          </section>
        </div>
      </section>
    </m.div>
  );
}
