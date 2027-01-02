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
const STAGGER_MS = 55;
const BLADE_IN_MS = 200;
const SWAP_AT_MS = (BLADE_COUNT - 1) * STAGGER_MS + BLADE_IN_MS + 16; // 436ms (all blades closed one-by-one)
const HOLD_MS = 100;
const LEAVE_AT_MS = SWAP_AT_MS + HOLD_MS; // 536ms
const BLADE_OUT_MS = 200;
const IDLE_AT_MS = LEAVE_AT_MS + (BLADE_COUNT - 1) * STAGGER_MS + BLADE_OUT_MS + 24; // 980ms (all blades gone)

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
 * Fast, gap-free 5-blade obsidian glass shutter transition (~660ms total).
 * Uses a ref for displayed pathname so swapping the route under cover never
 * re-runs the effect or cancels pending leave/idle timers.
 */
export function PageTransition({ children }: PageTransitionProps) {
  const location = useLocation();
  const [displayedLocation, setDisplayedLocation] = useState<Location>(location);
  const [phase, setPhase] = useState<Phase>('idle');
  const [label, setLabel] = useState<string>(() => getRouteLabel(location.pathname));

  const displayedPathRef = useRef<string>(location.pathname);
  const timersRef = useRef<number[]>([]);
  const isFirstRef = useRef(true);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    return clearTimers;
  }, []);

  useEffect(() => {
    if (isFirstRef.current) {
      isFirstRef.current = false;
      displayedPathRef.current = location.pathname;
      return;
    }

    if (location.pathname === displayedPathRef.current) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      clearTimers();
      displayedPathRef.current = location.pathname;
      setDisplayedLocation(location);
      setPhase('idle');
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    clearTimers();
    const nextLocation = location;
    setLabel(getRouteLabel(nextLocation.pathname));
    setPhase('entering');

    timersRef.current.push(
      window.setTimeout(() => {
        displayedPathRef.current = nextLocation.pathname;
        setDisplayedLocation(nextLocation);
        window.scrollTo({ top: 0, behavior: 'auto' });
        setPhase('hold');
      }, SWAP_AT_MS)
    );

    timersRef.current.push(
      window.setTimeout(() => {
        setPhase('leaving');
      }, LEAVE_AT_MS)
    );

    timersRef.current.push(
      window.setTimeout(() => {
        setPhase('idle');
      }, IDLE_AT_MS)
    );
  }, [location]);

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
                style={{ animationDelay: `${i * STAGGER_MS}ms` }}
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
