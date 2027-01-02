import { useEffect } from 'react';
import { STUDIO } from '../data/studio';

interface PageMetaProps {
  title: string;
  description: string;
  canonicalPath?: string;
}

function upsertMeta(selector: string, attrs: Record<string, string>, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    for (const [key, value] of Object.entries(attrs)) {
      el.setAttribute(key, value);
    }
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function buildCanonicalUrl(canonicalPath?: string): string {
  const base = STUDIO.url.replace(/\/$/, '');
  const rawPath = canonicalPath ?? window.location.pathname;
  if (!rawPath || rawPath === '/') {
    return `${base}/`;
  }
  const normalized = rawPath.startsWith('/') ? rawPath : `/${rawPath}`;
  return `${base}${normalized.replace(/\/+$/, '')}`;
}

export function PageMeta({ title, description, canonicalPath }: PageMetaProps) {
  useEffect(() => {
    const canonical = buildCanonicalUrl(canonicalPath);
    document.title = title;
    upsertMeta('meta[name="description"]', { name: 'description' }, description);
    upsertMeta('meta[property="og:title"]', { property: 'og:title' }, title);
    upsertMeta('meta[property="og:description"]', { property: 'og:description' }, description);
    upsertMeta('meta[property="og:url"]', { property: 'og:url' }, canonical);
    upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title' }, title);
    upsertMeta('meta[name="twitter:description"]', { name: 'twitter:description' }, description);
    upsertMeta('meta[name="twitter:url"]', { name: 'twitter:url' }, canonical);
    upsertCanonical(canonical);
  }, [title, description, canonicalPath]);

  return null;
}
