import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { domAnimation, LazyMotion, MotionConfig } from 'framer-motion';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { CommandPalette } from './components/CommandPalette';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { PageTransition } from './components/PageTransition';
import { PlasmaBackground } from './components/PlasmaBackground';
import { ScrollToTop } from './components/ScrollToTop';

const HomePage = lazy(() =>
  import('./pages/HomePage').then((mod) => ({ default: mod.HomePage }))
);
const ProjectsPage = lazy(() =>
  import('./pages/ProjectsPage').then((mod) => ({ default: mod.ProjectsPage }))
);
const ProjectDetailPage = lazy(() =>
  import('./pages/ProjectDetailPage').then((mod) => ({ default: mod.ProjectDetailPage }))
);
const EngineeringPage = lazy(() =>
  import('./pages/EngineeringPage').then((mod) => ({ default: mod.EngineeringPage }))
);
const ExperimentsPage = lazy(() =>
  import('./pages/ExperimentsPage').then((mod) => ({ default: mod.ExperimentsPage }))
);
const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((mod) => ({ default: mod.AboutPage }))
);
const ConnectPage = lazy(() =>
  import('./pages/ConnectPage').then((mod) => ({ default: mod.ConnectPage }))
);
const SecurityPage = lazy(() =>
  import('./pages/SecurityPage').then((mod) => ({ default: mod.SecurityPage }))
);
const OpenSourcePage = lazy(() =>
  import('./pages/OpenSourcePage').then((mod) => ({ default: mod.OpenSourcePage }))
);
const ReleasesPage = lazy(() =>
  import('./pages/ReleasesPage').then((mod) => ({ default: mod.ReleasesPage }))
);
const PrivacyPage = lazy(() =>
  import('./pages/PrivacyPage').then((mod) => ({ default: mod.PrivacyPage }))
);
const TermsPage = lazy(() =>
  import('./pages/TermsPage').then((mod) => ({ default: mod.TermsPage }))
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((mod) => ({ default: mod.NotFoundPage }))
);

function RouteFallback() {
  return (
    <div className="route-fallback" role="status" aria-live="polite">
      <span className="mono">Loading…</span>
    </div>
  );
}

export default function App() {
  const [paletteOpen, setPaletteOpen] = useState(false);

  const openPalette = useCallback(() => setPaletteOpen(true), []);
  const closePalette = useCallback(() => setPaletteOpen(false), []);

  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    let rafId = 0;
    let pendingEvent: PointerEvent | null = null;

    const updateSpotlight = () => {
      rafId = 0;
      const e = pendingEvent;
      pendingEvent = null;
      if (!e) return;
      const target = e.target as HTMLElement | null;
      const card = target?.closest('.card-interactive') as HTMLElement | null;
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    };

    const onPointerMove = (e: PointerEvent) => {
      pendingEvent = e;
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateSpotlight);
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };

    if (!isTouch) {
      document.addEventListener('pointermove', onPointerMove, { passive: true });
    }
    window.addEventListener('keydown', onKeyDown);

    return () => {
      if (!isTouch) {
        document.removeEventListener('pointermove', onPointerMove);
      }
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <LazyMotion features={domAnimation}>
          <BrowserRouter>
            <PlasmaBackground />
            <ScrollToTop />
            <a href="#main-content" className="skip-link">
              Skip to main content
            </a>
            <Navbar onOpenPalette={openPalette} />
            <CommandPalette open={paletteOpen} onClose={closePalette} />

            <main id="main-content" tabIndex={-1}>
              <Suspense fallback={<RouteFallback />}>
                <PageTransition>
                  {(displayLocation) => (
                    <Routes location={displayLocation}>
                      <Route path="/" element={<HomePage />} />
                      <Route path="/projects" element={<ProjectsPage />} />
                      <Route path="/projects/:slug" element={<ProjectDetailPage />} />
                      <Route path="/engineering" element={<EngineeringPage />} />
                      <Route path="/lab" element={<ExperimentsPage />} />
                      <Route path="/experiments" element={<Navigate to="/lab" replace />} />
                      <Route path="/about" element={<AboutPage />} />
                      <Route path="/connect" element={<ConnectPage />} />
                      <Route path="/contact" element={<ConnectPage />} />
                      <Route path="/open-source" element={<OpenSourcePage />} />
                      <Route path="/get-involved" element={<Navigate to="/open-source" replace />} />
                      <Route path="/releases" element={<ReleasesPage />} />
                      <Route path="/changelog" element={<Navigate to="/releases" replace />} />
                      <Route path="/security" element={<SecurityPage />} />
                      <Route path="/privacy" element={<PrivacyPage />} />
                      <Route path="/terms" element={<TermsPage />} />
                      <Route path="*" element={<NotFoundPage />} />
                    </Routes>
                  )}
                </PageTransition>
              </Suspense>
            </main>

            <Footer onOpenPalette={openPalette} />
          </BrowserRouter>
        </LazyMotion>
      </MotionConfig>
    </ErrorBoundary>
  );
}
