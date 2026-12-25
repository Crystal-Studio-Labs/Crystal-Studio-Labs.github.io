import { useEffect, useState } from 'react';
import { HashRouter, Route, Routes } from 'react-router-dom';
import { LiquidBackground } from './components/LiquidBackground';
import { FloatingNav } from './components/FloatingNav';
import { CommandPalette } from './components/CommandPalette';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ExperimentsPage } from './pages/ExperimentsPage';
import { AboutPage } from './pages/AboutPage';
import { ConnectPage } from './pages/ConnectPage';

export default function App() {
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    let rafId = 0;
    let pendingEvent: PointerEvent | null = null;

    const updateCardGlow = () => {
      rafId = 0;
      const e = pendingEvent;
      pendingEvent = null;
      if (!e) return;
      const target = e.target as HTMLElement | null;
      const card = target?.closest('.liquid-card') as HTMLElement | null;
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    };

    const onPointerMove = (e: PointerEvent) => {
      pendingEvent = e;
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateCardGlow);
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
    <HashRouter>
      <LiquidBackground />
      <FloatingNav onOpenPalette={() => setPaletteOpen(true)} />
      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />

      <main className="main-shell">
        <div className="container">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/experiments" element={<ExperimentsPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/connect" element={<ConnectPage />} />
          </Routes>
        </div>
      </main>

      <Footer />
    </HashRouter>
  );
}
