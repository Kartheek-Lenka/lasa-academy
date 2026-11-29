'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { appNav } from '@/lib/data/site';
import { cn } from '@/lib/utils';

export function DashboardNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Student navigation" className="overflow-x-auto pb-1">
      <ul className="m-0 flex min-w-max list-none gap-2 p-0">
        {appNav.map((link) => {
          const active = pathname === link.href;
          return (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'inline-flex min-h-11 items-center rounded-[var(--radius-control)] border border-control-border px-4 text-small no-underline transition-colors duration-150',
                  active
                    ? 'border-primary bg-primary-soft font-medium text-ink'
                    : 'bg-bg-elev text-ink-muted hover:bg-primary-soft hover:text-ink',
                )}
              >
                {link.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
