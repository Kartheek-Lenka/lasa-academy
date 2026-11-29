'use client';

import { useLocale, useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';
import { cn } from '@/lib/utils';

const languageOptions = [
  { locale: 'en', label: 'EN', nativeName: 'English' },
  { locale: 'te', label: 'తె', nativeName: 'తెలుగు' },
  { locale: 'hi', label: 'हि', nativeName: 'हिन्दी' },
] as const;

export function LanguageSwitcher({ className }: { className?: string }) {
  const activeLocale = useLocale();
  const pathname = usePathname();
  const t = useTranslations('Design');

  return (
    <nav
      aria-label={t('language')}
      className={cn(
        'inline-flex items-center gap-1 rounded-[var(--radius-pill)] glass p-1',
        className,
      )}
    >
      {languageOptions.map((option) => (
        <Link
          key={option.locale}
          href={pathname}
          locale={option.locale}
          hrefLang={option.locale}
          aria-current={activeLocale === option.locale ? 'true' : undefined}
          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-[var(--radius-pill)] px-2 text-small text-ink-muted transition-colors duration-150 hover:bg-primary-soft hover:text-ink aria-[current=true]:bg-primary aria-[current=true]:text-on-primary"
        >
          <span lang={option.locale} aria-label={option.nativeName}>
            {option.label}
          </span>
        </Link>
      ))}
    </nav>
  );
}
