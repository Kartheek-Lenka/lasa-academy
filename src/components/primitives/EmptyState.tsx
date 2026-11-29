import type { ReactNode } from 'react';

export interface EmptyStateProps {
  title: string;
  description: string;
  action?: ReactNode;
}

export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <div className="surface flex flex-col items-start gap-3 p-8" role="status">
      <h3 className="text-h3">{title}</h3>
      <p className="text-small text-ink-muted">{description}</p>
      {action}
    </div>
  );
}
