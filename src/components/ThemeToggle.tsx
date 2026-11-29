'use client';

import { useEffect, useState } from 'react';
import { Monitor, Moon, Sun } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useTheme } from 'next-themes';
import { cn } from '@/lib/utils';

const options = [
  { value: 'light', label: 'Light', Icon: Sun },
  { value: 'dark', label: 'Dark', Icon: Moon },
  { value: 'system', label: 'System', Icon: Monitor },
] as const;

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, setTheme } = useTheme();
  const t = useTranslations('Design');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div
      className={cn(
        'inline-flex items-center gap-1 rounded-[var(--radius-pill)] glass p-1',
        className,
      )}
      role="group"
      aria-label={t('theme')}
    >
      {options.map(({ value, label, Icon }) => (
        <button
          key={value}
          type="button"
          onClick={() => setTheme(value)}
          aria-pressed={mounted && theme === value}
          aria-label={`${t('theme')}: ${label}`}
          className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-pill)] text-ink-muted transition-colors duration-150 hover:bg-primary-soft hover:text-ink aria-pressed:bg-primary aria-pressed:text-on-primary"
        >
          <Icon size={18} strokeWidth={1.5} aria-hidden="true" />
        </button>
      ))}
    </div>
  );
}
