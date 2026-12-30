import { Component, Suspense, lazy, useEffect, useRef, useState, type ReactNode } from 'react';
import { motion } from 'motion/react';
import { Cpu, Radio, Compass } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { useCanRender3D } from '../hooks/useCanRender3D';
import { useReducedMotionPref } from '../hooks/useReducedMotionPref';

const HeroScene3D = lazy(() => import('./HeroScene3D'));

// Automatically displays portrait if src/assets/images/portrait.webp is supplied
const portraitModules = import.meta.glob('../assets/images/portrait.webp', {
  eager: true,
  import: 'default',
}) as Record<string, string>;
const portraitUrl = Object.values(portraitModules)[0];

interface ErrorBoundaryState {
  hasError: boolean;
}

class SceneErrorBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function StaticRoboticsFallback() {
  if (portraitUrl) {
    return (
      <div className="relative w-full h-full flex items-center justify-center p-6">
        <div className="relative w-full max-w-[340px] aspect-[4/5] rounded-[24px] overflow-hidden border border-white/15 shadow-[0_24px_70px_rgba(0,0,0,0.5)]">
          <img
            src={portraitUrl}
            alt="Portrait of Abin Jose"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#07090F]/70 via-transparent to-transparent" />
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full flex items-center justify-center p-6">
      <svg
        viewBox="0 0 360 360"
        className="w-full max-w-[320px] h-auto"
        role="img"
        aria-label="Stylised robotics schematic with AJ monogram"
      >
        <defs>
          <radialGradient id="ajGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#368BFF" stopOpacity="0.28" />
            <stop offset="55%" stopColor="#8B5CFF" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#07090F" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#368BFF" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#8B5CFF" stopOpacity="0.45" />
          </linearGradient>
        </defs>
        <circle cx="180" cy="180" r="165" fill="url(#ajGlow)" />
        <circle cx="180" cy="180" r="134" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="1" strokeDasharray="4 8" />
        <circle cx="180" cy="180" r="106" fill="none" stroke="url(#ringGrad)" strokeWidth="1.5" />
        <circle cx="180" cy="180" r="78" fill="#0C101A" fillOpacity="0.75" stroke="rgba(255,255,255,0.16)" strokeWidth="1.2" />
        <path d="M180 46v56M180 258v56M46 180h56M258 180h56" stroke="#368BFF" strokeOpacity="0.45" strokeWidth="1.4" />
        <path d="M84 84l36 36M240 240l36 36M276 84l-36 36M120 240l-36 36" stroke="#8B5CFF" strokeOpacity="0.35" strokeWidth="1.2" />
        <circle cx="180" cy="46" r="4" fill="#368BFF" />
        <circle cx="180" cy="314" r="4" fill="#8B5CFF" />
        <circle cx="46" cy="180" r="4" fill="#368BFF" />
        <circle cx="314" cy="180" r="4" fill="#8B5CFF" />
        <text
          x="180"
          y="196"
          textAnchor="middle"
          fontFamily="'Space Grotesk', system-ui, sans-serif"
          fontSize="52"
          fontWeight="700"
          letterSpacing="-0.04em"
          fill="#F5F7FF"
        >
          {PROFILE.monogram}
        </text>
      </svg>
    </div>
  );
}

export function HeroVisual() {
  const reducedMotion = useReducedMotionPref();
  const canRender3D = useCanRender3D(reducedMotion);
  const containerRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setInView(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (reducedMotion || !canRender3D) return;
    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      pointerRef.current.x = Math.max(-1, Math.min(1, nx));
      pointerRef.current.y = Math.max(-1, Math.min(1, ny));
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, [reducedMotion, canRender3D]);

  return (
    <div
      ref={containerRef}
      className="relative w-full aspect-square max-w-[490px] mx-auto select-none"
    >
      <div className="glass-base relative w-full h-full overflow-hidden flex items-center justify-center">
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 50% 42%, rgba(54,139,255,0.16) 0%, rgba(139,92,255,0.09) 40%, transparent 72%)',
          }}
        />

        {canRender3D && !portraitUrl ? (
          <SceneErrorBoundary fallback={<StaticRoboticsFallback />}>
            <Suspense fallback={<StaticRoboticsFallback />}>
              <HeroScene3D pointerRef={pointerRef} active={inView} />
            </Suspense>
          </SceneErrorBoundary>
        ) : (
          <StaticRoboticsFallback />
        )}

        {canRender3D && !portraitUrl ? (
          <div className="absolute bottom-5 left-5 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#07090F]/75 border border-white/15 backdrop-blur-md">
            <span className="font-display font-bold text-xs text-[#F5F7FF] tracking-tight">
              {PROFILE.monogram}
            </span>
            <span className="font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[#929BAF]">
              Robotics Lab
            </span>
          </div>
        ) : null}
      </div>

      <motion.div
        animate={reducedMotion ? undefined : { y: [0, -7, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        className="glass-floating hidden sm:flex items-center gap-2.5 px-3.5 py-2 absolute z-20 -top-3 left-2 lg:-left-5"
      >
        <Cpu className="w-3.5 h-3.5 text-[#6BAAFF]" aria-hidden="true" />
        <span className="font-mono-tech text-[11px] tracking-[0.06em] text-[#F5F7FF]">
          STM32 · PIC16F877A
        </span>
      </motion.div>

      <motion.div
        animate={reducedMotion ? undefined : { y: [0, 8, 0] }}
        transition={{ duration: 6.2, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
        className="glass-floating hidden sm:flex items-center gap-2.5 px-3.5 py-2 absolute z-20 top-1/2 -right-2 lg:-right-6 -translate-y-1/2"
      >
        <Radio className="w-3.5 h-3.5 text-[#B594FF]" aria-hidden="true" />
        <span className="font-mono-tech text-[11px] tracking-[0.06em] text-[#F5F7FF]">
          ROS 2 · Learning
        </span>
      </motion.div>

      <motion.div
        animate={reducedMotion ? undefined : { y: [0, -6, 0] }}
        transition={{ duration: 5.8, repeat: Infinity, ease: 'easeInOut', delay: 0.9 }}
        className="glass-floating hidden sm:flex items-center gap-2.5 px-3.5 py-2 absolute z-20 -bottom-3 right-6"
      >
        <Compass className="w-3.5 h-3.5 text-[#6BAAFF]" aria-hidden="true" />
        <span className="font-mono-tech text-[11px] tracking-[0.06em] text-[#F5F7FF]">
          Kerala, India
        </span>
      </motion.div>
    </div>
  );
}