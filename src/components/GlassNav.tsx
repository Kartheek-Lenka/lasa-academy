'use client';

import { Menu } from 'lucide-react';
import { useSession } from 'next-auth/react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { ThemeToggle } from './ThemeToggle';
import { MobileSheet } from './MobileSheet';
import { primaryNav } from '@/lib/data/site';
import { cn } from '@/lib/utils';

export function GlassNav() {
  const pathname = usePathname();
  const { data: session } = useSession();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-[80] border-b border-glass-border bg-bg/80 backdrop-blur-xl">
      <div className="container-page flex min-h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2 no-underline">
          <span className="grid h-9 w-9 place-items-center rounded-[var(--radius-control)] bg-primary font-display text-small font-semibold text-on-primary">
            L
          </span>
          <span className="font-display text-body font-medium text-ink">Lasa Academy</span>
          <span className="sr-only">Home</span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {primaryNav.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={
                pathname === link.href || pathname.startsWith(`${link.href}/`) ? 'page' : undefined
              }
              className={cn(
                'inline-flex min-h-11 items-center rounded-[var(--radius-control)] px-3 text-small text-ink-muted no-underline transition-colors duration-150 hover:bg-primary-soft hover:text-ink',
                (pathname === link.href || pathname.startsWith(`${link.href}/`)) &&
                  'bg-primary-soft font-medium text-ink',
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle className="hidden sm:inline-flex" />
          {session ? (
            <Link
              href="/dashboard"
              className="hidden min-h-11 items-center rounded-[var(--radius-control)] border border-control-border px-4 text-small text-ink no-underline hover:bg-primary-soft sm:inline-flex"
            >
              Dashboard
            </Link>
          ) : (
            <Link
              href="/login"
              className="hidden min-h-11 items-center rounded-[var(--radius-control)] border border-control-border px-4 text-small text-ink no-underline hover:bg-primary-soft sm:inline-flex"
            >
              Log in
            </Link>
          )}
          <Link
            href="/tests"
            className="hidden min-h-11 items-center rounded-[var(--radius-control)] bg-primary px-4 text-small font-medium text-on-primary no-underline hover:bg-primary-hover md:inline-flex"
          >
            Start free
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-control)] border border-control-border text-ink md:hidden"
          >
            <Menu size={20} aria-hidden="true" />
          </button>
        </div>
      </div>
      <MobileSheet
        open={menuOpen}
        onOpenChange={setMenuOpen}
        links={primaryNav}
        activePath={pathname}
      />
    </header>
  );
}
