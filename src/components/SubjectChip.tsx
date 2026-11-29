import type { Tone } from '@/lib/data/types';
import { cn } from '@/lib/utils';

const toneClass: Record<Tone, string> = {
  physics: 'text-physics',
  chemistry: 'text-chemistry',
  maths: 'text-maths',
};

interface SubjectChipProps {
  label: string;
  tone?: Tone;
  className?: string;
}

export function SubjectChip({ label, tone = 'maths', className }: SubjectChipProps) {
  return (
    <span
      className={cn(
        'inline-flex min-h-8 items-center rounded-[var(--radius-pill)] border border-control-border bg-bg-elev px-3 text-caption font-medium',
        toneClass[tone],
        className,
      )}
    >
      {label}
    </span>
  );
}
