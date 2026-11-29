import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { Container } from './Container';

export interface SectionProps {
  id?: string;
  children: ReactNode;
  className?: string;
  labelledBy?: string;
}

export function Section({ id, children, className, labelledBy }: SectionProps) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn('section-space', className)}>
      <Container>{children}</Container>
    </section>
  );
}
