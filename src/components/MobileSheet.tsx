'use client';

import * as Dialog from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import Link from 'next/link';
import type { NavLink } from '@/lib/data/site';
import { cn } from '@/lib/utils';

interface MobileSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  links: NavLink[];
  activePath: string;
}

export function MobileSheet({ open, onOpenChange, links, activePath }: MobileSheetProps) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[90] bg-[color-mix(in_srgb,var(--ink)_45%,transparent)] backdrop-blur-sm" />
        <Dialog.Content className="fixed inset-y-0 right-0 z-[95] w-[min(340px,88vw)] overflow-y-auto border-l border-border bg-bg-elev p-6 shadow-glass focus:outline-none">
          <div className="flex items-center justify-between gap-4">
            <Dialog.Title className="text-h3">Menu</Dialog.Title>
            <Dialog.Close className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-control)] border border-control-border text-ink-muted hover:text-ink">
              <X size={20} aria-hidden="true" />
              <span className="sr-only">Close menu</span>
            </Dialog.Close>
          </div>
          <Dialog.Description className="text-small mt-2 text-ink-muted">
            Move between exams, practice and your dashboard.
          </Dialog.Description>
          <nav aria-label="Mobile navigation" className="mt-8 flex flex-col gap-1">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => onOpenChange(false)}
                aria-current={activePath === link.href ? 'page' : undefined}
                className={cn(
                  'flex min-h-12 items-center rounded-[var(--radius-control)] px-4 text-body text-ink no-underline hover:bg-primary-soft',
                  activePath === link.href && 'bg-primary-soft font-medium',
                )}
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-8 flex flex-col gap-3 border-t border-border pt-6">
            <Link
              href="/login"
              onClick={() => onOpenChange(false)}
              className="inline-flex min-h-11 items-center justify-center text-small text-link no-underline"
            >
              Log in
            </Link>
            <Link
              href="/tests"
              onClick={() => onOpenChange(false)}
              className="inline-flex min-h-11 items-center justify-center rounded-[var(--radius-control)] bg-primary px-5 text-small font-medium text-on-primary no-underline"
            >
              Start free
            </Link>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
