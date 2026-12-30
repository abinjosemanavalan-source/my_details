import type { HTMLAttributes, ReactNode } from 'react';

export type GlassLevel = 'base' | 'raised' | 'floating';

export interface GlassPanelProps extends HTMLAttributes<HTMLDivElement> {
  level?: GlassLevel;
  children: ReactNode;
  className?: string;
}

const LEVEL_CLASS: Record<GlassLevel, string> = {
  base: 'glass-base',
  raised: 'glass-raised',
  floating: 'glass-floating',
};

export function GlassPanel({
  level = 'raised',
  children,
  className = '',
  ...rest
}: GlassPanelProps) {
  return (
    <div className={`${LEVEL_CLASS[level]} ${className}`.trim()} {...rest}>
      {children}
    </div>
  );
}