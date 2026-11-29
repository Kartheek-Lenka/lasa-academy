import type { Metadata } from 'next';
import { hasLocale } from 'next-intl';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server';
import { ViewTransitions } from 'next-view-transitions';
import { ThemeProvider } from 'next-themes';
import { notFound } from 'next/navigation';
import { ProgressBar } from '@/components/ProgressBar';
import { RouteTransition } from '@/components/RouteTransition';
import { fontVariables } from '@/fonts';
import { routing } from '@/i18n/routing';
import { env } from '@/lib/env';
import '@/styles/globals.css';

interface LocaleLayoutProps {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LocaleLayoutProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Meta' });

  return {
    metadataBase: new URL(env.NEXT_PUBLIC_SITE_URL),
    title: t('title'),
    description: t('description'),
    alternates: {
      canonical: `/${locale}`,
      languages: {
        en: '/en',
        te: '/te',
        hi: '/hi',
      },
    },
  };
}

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();
  const common = await getTranslations({ locale, namespace: 'Common' });

  return (
    <ViewTransitions>
      <html lang={locale} className={fontVariables} suppressHydrationWarning>
        <body>
          <ThemeProvider attribute="data-theme" defaultTheme="system" enableSystem>
            <NextIntlClientProvider messages={messages}>
              <a
                href="#main-content"
                className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[110] focus:rounded-[var(--radius-control)] focus:bg-bg-elev focus:p-3 focus:text-ink"
              >
                {common('skipToContent')}
              </a>
              <ProgressBar />
              <RouteTransition>
                <main id="main-content">{children}</main>
              </RouteTransition>
            </NextIntlClientProvider>
          </ThemeProvider>
        </body>
      </html>
    </ViewTransitions>
  );
}
