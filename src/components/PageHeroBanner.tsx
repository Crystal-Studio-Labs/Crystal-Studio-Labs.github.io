import type { ReactNode } from 'react';

interface PageHeroBannerProps {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  image: '/hero-1.jpg' | '/hero-2.jpg' | '/hero-3.jpg';
  children?: ReactNode;
}

/**
 * Reusable full-bleed monochrome hero backdrop for sub-pages,
 * matching the home HeroCarousel visual language (Apple Liquid Glass B&W).
 */
export function PageHeroBanner({
  id,
  eyebrow,
  title,
  description,
  image,
  children,
}: PageHeroBannerProps) {
  return (
    <section className="page-hero-stage" aria-labelledby={id}>
      <img
        src={image}
        alt=""
        aria-hidden="true"
        className="page-hero-bg"
        loading="eager"
        decoding="async"
      />
      <div className="hero-bg-scrim" aria-hidden="true" />
      <div className="container page-hero-content">
        <div style={{ maxWidth: 740 }}>
          <p className="eyebrow" style={{ marginBottom: '0.85rem' }}>
            {eyebrow}
          </p>
          <h1 id={id} className="display-h1" style={{ marginBottom: '1rem' }}>
            {title}
          </h1>
          <p className="lead-text" style={{ maxWidth: 640 }}>
            {description}
          </p>
          {children && <div style={{ marginTop: '1.65rem' }}>{children}</div>}
        </div>
      </div>
    </section>
  );
}
