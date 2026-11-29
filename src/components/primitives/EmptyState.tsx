import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export interface EmptyStateProps {
  title: string;
  description: string;
  action?: ReactNode;
  className?: string;
}

export function EmptyState({ title, description, action, className }: EmptyStateProps) {
  return (
    <div className={cn('surface flex flex-col items-start gap-3 p-8', className)} role="status">
      <h3 className="text-h3">{title}</h3>
      <p className="text-small text-ink-muted">{description}</p>
      {action}
    </div>
  );
}
