import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Mail } from 'lucide-react';

export function ConnectPage() {
  const [selectedService, setSelectedService] = useState('AI / ML Integration');
  const [selectedTimeline, setSelectedTimeline] = useState('2–4 Weeks');

  const invoiceMailto = `mailto:connect.crystalstudio@gmail.com?subject=${encodeURIComponent(
    `[Studio Inquiry / Quote] ${selectedService} (${selectedTimeline})`
  )}&body=${encodeURIComponent(
    `Hi Crystal Studio Labs,\n\nI'd like to request a project scope & invoice for:\n- Service: ${selectedService}\n- Target Timeline: ${selectedTimeline}\n\nProject Details:\n`
  )}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 220, damping: 24 }}
      style={{ paddingTop: '2.5rem', paddingBottom: '2rem' }}
    >
      <div
        className="liquid-glass-elevated responsive-card"
        style={{
          maxWidth: 880,
          margin: '1rem auto',
          display: 'flex',
          flexDirection: 'column',
          gap: 'clamp(1.5rem, 3vw, 2.1rem)'
        }}
      >
        <div>
          <span className="glass-pill glass-pill-purple" style={{ marginBottom: '0.85rem' }}>
            CONSULTING · INVOICING · COMMUNITY
          </span>
          <h1 style={{ fontSize: 'clamp(1.9rem, 4vw, 2.8rem)', letterSpacing: '-0.035em', marginBottom: '0.5rem' }}>
            Start a Project or Request an Invoice
          </h1>
          <p style={{ color: 'var(--text-secondary)', maxWidth: 580, lineHeight: 1.65 }}>
            Select your scope and target timeline below to generate a direct project brief &amp;
            invoice request for our studio.
          </p>
        </div>

        <div
          className="liquid-glass responsive-card"
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '1.5rem',
            background: 'rgba(255, 255, 255, 0.03)'
          }}
        >
          <div>
            <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.6rem' }}>
              1. SELECT SERVICE SCOPE
            </span>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              {[
                'AI / ML Integration',
                'Web & DevOps Build',
                'Cloud Architecture',
                'Cybersecurity Audit',
                'Linux Utility / CLI'
              ].map((srv) => (
                <button
                  key={srv}
                  type="button"
                  onClick={() => setSelectedService(srv)}
                  className="glass-pill"
                  style={{
                    cursor: 'pointer',
                    background: selectedService === srv ? '#ffffff' : 'rgba(255,255,255,0.06)',
                    color: selectedService === srv ? '#030407' : '#ffffff',
                    borderColor: selectedService === srv ? '#ffffff' : 'rgba(255,255,255,0.16)'
                  }}
                >
                  {selectedService === srv && <CheckCircle2 size={13} />}
                  {srv}
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.6rem' }}>
              2. TARGET TIMELINE
            </span>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              {['1–2 Weeks', '2–4 Weeks', '1–2 Months', 'Ongoing Retainer'].map((tl) => (
                <button
                  key={tl}
                  type="button"
                  onClick={() => setSelectedTimeline(tl)}
                  className="glass-pill"
                  style={{
                    cursor: 'pointer',
                    background: selectedTimeline === tl ? '#ffffff' : 'rgba(255,255,255,0.06)',
                    color: selectedTimeline === tl ? '#030407' : '#ffffff',
                    borderColor: selectedTimeline === tl ? '#ffffff' : 'rgba(255,255,255,0.16)'
                  }}
                >
                  {tl}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap' }}>
          <a href={invoiceMailto} className="glass-btn glass-btn-primary">
            <Mail size={16} />
            Send Scope &amp; Request Invoice
          </a>
          <a
            href="https://github.com/Crystal-Studio-Labs"
            target="_blank"
            rel="noopener noreferrer"
            className="glass-btn"
          >
            GitHub Organization
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </motion.div>
  );
}
