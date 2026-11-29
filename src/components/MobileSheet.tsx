'use client';

import * as Dialog from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import Link from 'next/link';
import type { NavLink } from '@/lib/data/site';
import { cn } from '@/lib/utils';
import { ThemeToggle } from './ThemeToggle';

interface MobileSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  links: NavLink[];
  activePath: string;
}

export function MobileSheet({ open, onOpenChange, links, activePath }: MobileSheetProps) {
  const isActive = (href: string) => activePath === href || activePath.startsWith(`${href}/`);

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[90] bg-[color-mix(in_srgb,var(--ink)_45%,transparent)] backdrop-blur-sm" />
        <Dialog.Content className="fixed inset-y-0 right-0 z-[95] w-[min(340px,88vw)] overflow-y-auto border-l border-glass-border bg-bg-elev/95 p-5 shadow-glass backdrop-blur-xl focus:outline-none">
          <div className="flex items-center justify-between gap-4">
            <Dialog.Title className="text-h3">Menu</Dialog.Title>
            <Dialog.Close className="nav-link inline-flex h-11 w-11 justify-center">
              <X size={18} aria-hidden="true" />
              <span className="sr-only">Close menu</span>
            </Dialog.Close>
          </div>
          <Dialog.Description className="text-small mt-2 text-ink-muted">
            Move between exams, papers, materials and your dashboard.
          </Dialog.Description>
          <nav aria-label="Mobile navigation" className="mt-6 flex flex-col gap-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => onOpenChange(false)}
                aria-current={isActive(link.href) ? 'page' : undefined}
                className={cn(
                  'nav-link w-full text-body',
                  isActive(link.href) && 'nav-link-active',
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="mt-6 flex flex-col gap-3 border-t border-border pt-5">
            <ThemeToggle className="w-fit" />
            <Link
              href="/login"
              onClick={() => onOpenChange(false)}
              className="nav-link justify-center text-small text-link"
            >
              Log in
            </Link>
            <Link
              href="/tests"
              onClick={() => onOpenChange(false)}
              className="inline-flex min-h-11 items-center justify-center rounded-[var(--radius-control)] bg-primary px-5 text-small font-medium text-on-primary no-underline shadow-[0_6px_18px_color-mix(in_srgb,var(--primary)_28%,transparent)] transition-[transform,box-shadow,background-color] duration-[250ms] ease-[var(--ease-out)] hover:-translate-y-px hover:bg-primary-hover hover:shadow-[0_10px_26px_color-mix(in_srgb,var(--primary)_36%,transparent)] active:translate-y-0"
            >
              Start free
            </Link>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
