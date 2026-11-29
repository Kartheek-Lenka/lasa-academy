import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export interface EyebrowProps {
  children: ReactNode;
  className?: string;
}

export function Eyebrow({ children, className }: EyebrowProps) {
  return (
    <p
      className={cn(
        'text-caption font-medium uppercase tracking-[0.18em] text-ink-muted',
        className,
      )}
    >
      {children}
    </p>
  );
}
