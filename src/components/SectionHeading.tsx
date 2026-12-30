import { motion } from 'motion/react';
import { useReducedMotionPref } from '../hooks/useReducedMotionPref';

export interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  accent?: 'blue' | 'violet';
  headingId?: string;
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  subtitle,
  align = 'left',
  accent = 'blue',
  headingId,
}: SectionHeadingProps) {
  const reducedMotion = useReducedMotionPref();
  const accentColor = accent === 'violet' ? 'bg-[#8B5CFF]' : 'bg-[#368BFF]';
  const textAccent = accent === 'violet' ? 'text-[#B594FF]' : 'text-[#6BAAFF]';
  const alignClass = align === 'center' ? 'text-center items-center mx-auto' : 'text-left items-start';

  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`flex flex-col max-w-2xl mb-12 md:mb-14 ${alignClass}`}
    >
      <div className="inline-flex items-center gap-3 mb-4">
        <span
          className={`w-2 h-2 rounded-full ${accentColor} shadow-[0_0_12px_rgba(54,139,255,0.75)]`}
          aria-hidden="true"
        />
        <span className={`font-mono-tech text-xs tracking-[0.2em] uppercase ${textAccent}`}>
          {index} / {eyebrow}
        </span>
      </div>
      <h2
        id={headingId}
        className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-[-0.025em] leading-[1.12] text-[#F5F7FF]"
      >
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#929BAF] max-w-xl">
          {subtitle}
        </p>
      ) : null}
    </motion.div>
  );
}