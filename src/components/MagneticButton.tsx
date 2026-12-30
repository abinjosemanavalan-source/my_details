import { useRef, useState, type ReactNode, type MouseEvent } from 'react';
import { motion } from 'motion/react';
import { useReducedMotionPref } from '../hooks/useReducedMotionPref';

export interface MagneticButtonProps {
  href?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
  disabled?: boolean;
  variant?: 'primary' | 'secondary' | 'ghost';
  external?: boolean;
  className?: string;
  children: ReactNode;
  ariaLabel?: string;
}

const VARIANT_CLASSES = {
  primary:
    'bg-[#368BFF] hover:bg-[#4997FF] text-[#F5F7FF] border border-[#6BAAFF]/40 shadow-[0_10px_32px_rgba(54,139,255,0.32)]',
  secondary:
    'bg-white/[0.06] hover:bg-white/[0.11] text-[#F5F7FF] border border-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]',
  ghost:
    'bg-transparent hover:bg-white/[0.06] text-[#D7DEEE] border border-white/10',
} as const;

export function MagneticButton({
  href,
  onClick,
  type = 'button',
  disabled = false,
  variant = 'primary',
  external = false,
  className = '',
  children,
  ariaLabel,
}: MagneticButtonProps) {
  const reducedMotion = useReducedMotionPref();
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || disabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
    const y = (e.clientY - (rect.top + rect.height / 2)) * 0.16;
    setOffset({ x, y });
  };

  const handleLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const baseClass = `inline-flex items-center justify-center gap-2 min-h-[46px] px-6 rounded-full text-sm font-medium tracking-[0.01em] transition-colors duration-200 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed ${VARIANT_CLASSES[variant]} ${className}`;

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      animate={reducedMotion ? undefined : { x: offset.x, y: offset.y }}
      transition={{ type: 'spring', stiffness: 320, damping: 24, mass: 0.4 }}
      className="inline-block"
    >
      {href ? (
        <a
          href={href}
          aria-label={ariaLabel}
          onClick={onClick}
          target={external ? '_blank' : undefined}
          rel={external ? 'noopener noreferrer' : undefined}
          className={baseClass}
        >
          {children}
        </a>
      ) : (
        <button
          type={type}
          onClick={onClick}
          disabled={disabled}
          aria-label={ariaLabel}
          className={baseClass}
        >
          {children}
        </button>
      )}
    </motion.div>
  );
}