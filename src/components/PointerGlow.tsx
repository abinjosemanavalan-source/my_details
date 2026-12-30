import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { useReducedMotionPref } from '../hooks/useReducedMotionPref';

export function PointerGlow() {
  const reducedMotion = useReducedMotionPref();
  const [enabled, setEnabled] = useState(false);

  const mouseX = useMotionValue(-600);
  const mouseY = useMotionValue(-600);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 26, mass: 0.5 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 26, mass: 0.5 });

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') {
      setEnabled(false);
      return;
    }
    const mq = window.matchMedia('(pointer: fine)');
    if (!mq.matches) {
      setEnabled(false);
      return;
    }
    setEnabled(true);

    const onMove = (e: PointerEvent) => {
      mouseX.set(e.clientX - 240);
      mouseY.set(e.clientY - 240);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [reducedMotion, mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-0 w-[480px] h-[480px] rounded-full opacity-45"
      style={{
        x: smoothX,
        y: smoothY,
        background:
          'radial-gradient(circle, rgba(54,139,255,0.16) 0%, rgba(139,92,255,0.08) 42%, transparent 72%)',
      }}
    />
  );
}