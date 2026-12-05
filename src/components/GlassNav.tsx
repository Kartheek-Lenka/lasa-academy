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
    <header className="sticky top-0 z-[80] border-b border-glass-border bg-[color-mix(in_srgb,var(--bg)_82%,transparent)] backdrop-blur-xl">
      <div className="container-page flex min-h-14 items-center justify-between gap-3">
        <Link href="/" className="flex items-center gap-2 no-underline">
          <span className="grid h-8 w-8 place-items-center rounded-[var(--radius-control)] bg-primary text-caption font-semibold text-on-primary shadow-[0_4px_14px_color-mix(in_srgb,var(--primary)_35%,transparent)]">
            L
          </span>
          <span className="font-display text-small font-medium text-ink">Lasa Academy</span>
          <span className="sr-only">Home</span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-0.5 xl:flex">
          {primaryNav.map((link) => {
            const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? 'page' : undefined}
                className={cn('nav-link text-small', active && 'nav-link-active')}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-1.5">
          <ThemeToggle />
          <Link
            href={session ? '/dashboard' : '/login'}
            className="relative inline-flex h-8 items-center justify-center rounded-full border border-glass-border glass px-2.5 text-caption font-medium text-ink no-underline transition-[color,transform,border-color] duration-200 ease-[var(--ease-out)] after:absolute after:-inset-1 after:content-[''] hover:-translate-y-px hover:text-link"
          >
            {session ? 'Dashboard' : 'Login / Signup'}
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            className="nav-link inline-flex h-11 w-11 justify-center text-ink xl:hidden"
          >
            <Menu size={18} aria-hidden="true" />
          </button>
        </div>
      </div>
      <MobileSheet
        open={menuOpen}
        onOpenChange={setMenuOpen}
        links={primaryNav}
        activePath={pathname}
        ctaHref={session ? '/dashboard' : '/login'}
        ctaLabel={session ? 'Dashboard' : 'Login / Signup'}
      />
    </header>
  );
}
