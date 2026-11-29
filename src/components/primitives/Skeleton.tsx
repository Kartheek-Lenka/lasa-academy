import { cn } from '@/lib/utils';

export interface SkeletonProps {
  className?: string;
  label?: string;
}

export function Skeleton({ className, label = 'Loading' }: SkeletonProps) {
  return (
    <div
      role="status"
      aria-label={label}
      className={cn('skeleton h-4 w-full rounded-[var(--radius-control)]', className)}
    />
  );
}
