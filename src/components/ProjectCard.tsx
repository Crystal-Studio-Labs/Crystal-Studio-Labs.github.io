import { ArrowRight, ArrowUpRight, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Maturity, Project } from '../data/projects';

interface ProjectCardProps {
  project: Project;
  className?: string;
}

export function maturityPillClass(maturity: Maturity): string {
  switch (maturity) {
    case 'Released':
      return 'pill pill-released';
    case 'Active Dev':
      return 'pill pill-active';
    case 'Lab R&D':
      return 'pill pill-rd';
  }
}

export function ProjectCard({ project, className }: ProjectCardProps) {
  const hasExplicitSpan = className?.includes('bento-span-');
  const spanClass =
    !hasExplicitSpan && project.bentoSpan ? `bento-span-${project.bentoSpan}` : '';
  const classes = ['card', 'card-interactive', spanClass, className]
    .filter(Boolean)
    .join(' ');
  const visibleStack = project.stack.slice(0, 4);
  const showGithub = !project.websiteOnly && Boolean(project.githubUrl);

  return (
    <article
      className={classes}
      style={{
        gap: '1rem',
        minWidth: 0,
        height: '100%',
        flex: 1
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.75rem',
          flexWrap: 'wrap'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
          <span className={maturityPillClass(project.maturity)}>{project.maturity}</span>
          <span
            className="mono"
            style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}
          >
            {project.category}
          </span>
        </div>

        <div
          className="mono tabular"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.6rem',
            fontSize: '0.75rem',
            color: 'var(--text-muted)'
          }}
        >
          {project.version && <span>v{project.version.replace(/^v/, '')}</span>}
          {typeof project.stars === 'number' && project.stars > 0 && (
            <span
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}
              aria-label={`${project.stars} GitHub stars`}
            >
              <Star size={12} aria-hidden="true" />
              {project.stars}
            </span>
          )}
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
        <h3
          style={{
            margin: 0,
            fontSize: '1.35rem',
            fontWeight: 600,
            letterSpacing: '-0.025em',
            lineHeight: 1.25,
            color: 'var(--text-primary)'
          }}
        >
          <Link
            to={`/projects/${project.slug}`}
            style={{ color: 'inherit', textDecoration: 'none' }}
          >
            {project.title}
          </Link>
        </h3>
        <p
          style={{
            margin: 0,
            fontSize: '0.94rem',
            fontWeight: 500,
            color: 'var(--text-secondary)',
            lineHeight: 1.45
          }}
        >
          {project.tagline}
        </p>
        <p
          style={{
            margin: '0.15rem 0 0',
            fontSize: '0.9rem',
            color: 'var(--text-muted)',
            lineHeight: 1.6
          }}
        >
          {project.summary}
        </p>
      </div>

      {visibleStack.length > 0 && (
        <div
          style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}
          aria-label={`${project.title} technology stack`}
        >
          {visibleStack.map((tech) => (
            <span key={tech} className="pill pill-neutral">
              {tech}
            </span>
          ))}
        </div>
      )}

      <div
        style={{
          marginTop: 'auto',
          paddingTop: '0.9rem',
          borderTop: '1px solid var(--border-subtle)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.75rem',
          flexWrap: 'wrap'
        }}
      >
        <span
          className="mono"
          style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}
        >
          {project.license}
        </span>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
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
                color: 'var(--text-secondary)',
                textDecoration: 'none'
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
                color: 'var(--text-secondary)',
                textDecoration: 'none'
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
      </div>
    </article>
  );
}
