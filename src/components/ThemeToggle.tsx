'use client';

import { useEffect, useState } from 'react';
import { Monitor, Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import { cn } from '@/lib/utils';

const options = [
  { value: 'light', label: 'Light', Icon: Sun },
  { value: 'dark', label: 'Dark', Icon: Moon },
  { value: 'system', label: 'System', Icon: Monitor },
] as const;

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div
      className={cn(
        'inline-flex items-center gap-0.5 rounded-[var(--radius-pill)] glass p-0.5',
        className,
      )}
      role="group"
      aria-label="Theme"
    >
      {options.map(({ value, label, Icon }) => (
        <button
          key={value}
          type="button"
          onClick={() => setTheme(value)}
          aria-pressed={mounted && theme === value}
          aria-label={`Theme: ${label}`}
          className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-pill)] text-ink-muted transition-[background-color,color,transform] duration-[250ms] ease-[var(--ease-out)] hover:-translate-y-px hover:bg-primary-soft hover:text-ink aria-pressed:bg-primary aria-pressed:text-on-primary"
        >
          <Icon size={16} strokeWidth={1.5} aria-hidden="true" />
        </button>
      ))}
    </div>
  );
}
