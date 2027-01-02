import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useLocation, type Location } from 'react-router-dom';

const ROUTE_LABELS: Record<string, string> = {
  '/': 'STUDIO',
  '/projects': 'PROJECTS',
  '/open-source': 'OPEN SOURCE',
  '/releases': 'RELEASES',
  '/engineering': 'ENGINEERING',
  '/lab': 'LAB & R&D',
  '/about': 'ABOUT',
  '/connect': 'CONTACT',
  '/contact': 'CONTACT',
  '/security': 'SECURITY',
  '/privacy': 'PRIVACY',
  '/terms': 'TERMS',
};

const BLADE_COUNT = 5;

type Phase = 'idle' | 'entering' | 'hold' | 'leaving';

interface PageTransitionProps {
  children: (location: Location) => ReactNode;
}

function getRouteLabel(pathname: string): string {
  if (ROUTE_LABELS[pathname]) return ROUTE_LABELS[pathname];
  if (pathname.startsWith('/projects/')) return 'PROJECT SPEC';
  return 'CRYSTAL STUDIO LABS';
}

/**
 * Sleek 5-blade obsidian glass shutter transition (compositor-only scaleY).
 * Distinct from OSCC's pixel-tile wipe: fast vertical smoked-glass curtains
 * with hairline silver seams and a calm editorial route stamp (~780ms total).
 */
export function PageTransition({ children }: PageTransitionProps) {
  const location = useLocation();
  const [displayedLocation, setDisplayedLocation] = useState<Location>(location);
  const [phase, setPhase] = useState<Phase>('idle');
  const [label, setLabel] = useState<string>(() => getRouteLabel(location.pathname));

  const timersRef = useRef<number[]>([]);
  const isFirstRef = useRef(true);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    if (isFirstRef.current) {
      isFirstRef.current = false;
      return;
    }

    if (location.pathname === displayedLocation.pathname) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplayedLocation(location);
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    clearTimers();
    setLabel(getRouteLabel(location.pathname));
    setPhase('entering');

    // Swap route under full blade cover (~280ms)
    timersRef.current.push(
      window.setTimeout(() => {
        setDisplayedLocation(location);
        window.scrollTo({ top: 0, behavior: 'auto' });
        setPhase('hold');
      }, 280)
    );

    // Retract blades smoothly upward
    timersRef.current.push(
      window.setTimeout(() => {
        setPhase('leaving');
      }, 430)
    );

    // Unmount overlay cleanly
    timersRef.current.push(
      window.setTimeout(() => {
        setPhase('idle');
      }, 780)
    );

    return clearTimers;
  }, [location, displayedLocation.pathname]);

  const active = phase !== 'idle';

  return (
    <>
      <div key={displayedLocation.pathname} className="route-stage">
        {children(displayedLocation)}
      </div>

      {active && (
        <div className={`shutter-overlay shutter-${phase}`} aria-hidden="true">
          <div className="shutter-blades">
            {Array.from({ length: BLADE_COUNT }).map((_, i) => (
              <span
                key={i}
                className="shutter-blade"
                style={{ animationDelay: `${i * 34}ms` }}
              />
            ))}
          </div>

          <div className="shutter-stamp">
            <span className="shutter-eyebrow mono">CRYSTAL STUDIO LABS</span>
            <span className="shutter-label">{label}</span>
          </div>
        </div>
      )}
    </>
  );
}
