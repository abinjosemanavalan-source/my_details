import { motion, useScroll, useSpring } from 'motion/react';
import { useReducedMotionPref } from '../hooks/useReducedMotionPref';

interface CircuitTraceProps {
  activeSection: string;
}

const NODES = [
  { id: 'home', label: 'INIT' },
  { id: 'about', label: 'CORE' },
  { id: 'skills', label: 'STACK' },
  { id: 'projects', label: 'BUILD' },
  { id: 'journey', label: 'ROS 2' },
  { id: 'experience', label: 'EXP' },
  { id: 'contact', label: 'LINK' },
] as const;

export function CircuitTrace({ activeSection }: CircuitTraceProps) {
  const reducedMotion = useReducedMotionPref();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  const activeIndex = Math.max(
    0,
    NODES.findIndex((n) => n.id === activeSection)
  );

  return (
    <aside
      aria-hidden="true"
      className="pointer-events-none fixed left-4 xl:left-8 top-0 bottom-0 z-20 hidden lg:flex flex-col items-center justify-center"
    >
      <div className="relative h-[66vh] w-[2px] bg-white/10 rounded-full overflow-visible">
        <motion.div
          className="absolute top-0 left-0 w-full origin-top rounded-full"
          style={{
            height: '100%',
            scaleY: reducedMotion ? (activeIndex + 1) / NODES.length : smoothProgress,
            background: 'linear-gradient(180deg, #368BFF 0%, #6D72FF 55%, #8B5CFF 100%)',
            boxShadow: '0 0 10px rgba(54,139,255,0.55)',
          }}
        />
        <div className="absolute inset-0 flex flex-col justify-between items-center py-0">
          {NODES.map((node, i) => {
            const isActive = node.id === activeSection;
            const isPassed = i <= activeIndex;
            return (
              <div key={node.id} className="relative flex items-center">
                <span
                  className={`block rounded-full transition-all duration-300 ${
                    isActive
                      ? 'w-3 h-3 bg-[#368BFF] ring-4 ring-[#368BFF]/25 shadow-[0_0_14px_rgba(54,139,255,0.85)]'
                      : isPassed
                        ? 'w-2 h-2 bg-[#8B5CFF]/90'
                        : 'w-2 h-2 bg-[#0C101A] border border-white/25'
                  }`}
                />
                <span
                  className={`absolute left-5 font-mono-tech text-[10px] tracking-[0.18em] whitespace-nowrap transition-opacity duration-300 ${
                    isActive ? 'opacity-90 text-[#F5F7FF]' : 'opacity-0'
                  }`}
                >
                  {node.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </aside>
  );
}