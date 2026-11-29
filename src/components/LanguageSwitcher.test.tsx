import type { ReactNode } from 'react';
import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { LanguageSwitcher } from './LanguageSwitcher';

vi.mock('next-intl', () => ({
  useLocale: () => 'en',
  useTranslations: () => (key: string) => key,
}));

vi.mock('@/i18n/navigation', () => ({
  usePathname: () => '/design',
  Link: ({ href, locale, children }: { href: string; locale: string; children: ReactNode }) => (
    <a href={`/${locale}${href}`}>{children}</a>
  ),
}));

describe('LanguageSwitcher', () => {
  it('links to the same path in all three locales with native labels', () => {
    render(<LanguageSwitcher />);

    expect(screen.getByRole('link', { name: 'English' })).toHaveAttribute('href', '/en/design');
    expect(screen.getByRole('link', { name: 'తెలుగు' })).toHaveAttribute('href', '/te/design');
    expect(screen.getByRole('link', { name: 'हिन्दी' })).toHaveAttribute('href', '/hi/design');
  });
});
