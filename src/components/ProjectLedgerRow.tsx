import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Project } from '../data/projects';
import { maturityPillClass } from './ProjectCard';

interface ProjectLedgerRowProps {
  project: Project;
  className?: string;
}

export function ProjectLedgerRow({ project, className }: ProjectLedgerRowProps) {
  const showGithub = !project.websiteOnly && Boolean(project.githubUrl);
  const stackSnippet = project.stack.slice(0, 3).join(' · ');

  return (
    <article className={className ? `index-row ${className}` : 'index-row'}>
      <div style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
        <h3
          style={{
            margin: 0,
            fontSize: '1.04rem',
            fontWeight: 600,
            letterSpacing: '-0.015em',
            color: 'var(--text-primary)'
          }}
        >
          <Link to={`/projects/${project.slug}`}>{project.title}</Link>
        </h3>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
          <span className={maturityPillClass(project.maturity)}>{project.maturity}</span>
          <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
            {project.license}
          </span>
        </div>
      </div>

      <div style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
        <p
          style={{
            margin: 0,
            fontSize: '0.9rem',
            color: 'var(--text-secondary)',
            lineHeight: 1.55
          }}
        >
          {project.summary}
        </p>
        {stackSnippet && (
          <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
            {stackSnippet}
          </span>
        )}
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.95rem',
          flexWrap: 'wrap',
          justifyContent: 'flex-end'
        }}
      >
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.2rem',
              fontSize: '0.84rem',
              color: 'var(--text-secondary)'
            }}
          >
            Live
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        )}
        {showGithub && project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.2rem',
              fontSize: '0.84rem',
              color: 'var(--text-secondary)'
            }}
          >
            GitHub
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        )}
        <Link to={`/projects/${project.slug}`} className="btn-link">
          Details
          <ArrowRight size={14} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
