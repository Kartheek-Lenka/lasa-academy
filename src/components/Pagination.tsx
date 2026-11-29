import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PaginationProps {
  page: number;
  totalPages: number;
  hrefForPage: (page: number) => string;
  label?: string;
}

export function Pagination({ page, totalPages, hrefForPage, label = 'Results' }: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

  return (
    <nav
      aria-label={`${label} pagination`}
      className="mt-10 flex flex-wrap items-center justify-center gap-2"
    >
      <Link
        href={hrefForPage(Math.max(1, page - 1))}
        aria-label="Previous page"
        aria-disabled={page === 1}
        className={cn(
          'inline-flex h-11 min-w-11 items-center justify-center rounded-[var(--radius-control)] border border-control-border no-underline',
          page === 1 ? 'pointer-events-none opacity-40' : 'text-ink hover:bg-primary-soft',
        )}
      >
        <ChevronLeft size={18} aria-hidden="true" />
      </Link>
      {pages.map((value) => (
        <Link
          key={value}
          href={hrefForPage(value)}
          aria-current={value === page ? 'page' : undefined}
          className={cn(
            'inline-flex h-11 min-w-11 items-center justify-center rounded-[var(--radius-control)] border border-control-border px-3 text-small no-underline',
            value === page ? 'bg-primary text-on-primary' : 'text-ink hover:bg-primary-soft',
          )}
        >
          {value}
        </Link>
      ))}
      <Link
        href={hrefForPage(Math.min(totalPages, page + 1))}
        aria-label="Next page"
        aria-disabled={page === totalPages}
        className={cn(
          'inline-flex h-11 min-w-11 items-center justify-center rounded-[var(--radius-control)] border border-control-border no-underline',
          page === totalPages ? 'pointer-events-none opacity-40' : 'text-ink hover:bg-primary-soft',
        )}
      >
        <ChevronRight size={18} aria-hidden="true" />
      </Link>
    </nav>
  );
}
