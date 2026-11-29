import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { ThemeToggle } from '@/components/ThemeToggle';
import { EmptyState } from '@/components/primitives/EmptyState';
import { Eyebrow } from '@/components/primitives/Eyebrow';
import { Skeleton } from '@/components/primitives/Skeleton';
import { Button } from '@/components/ui/button';
import { Card, CardDescription, CardTitle } from '@/components/ui/card';
import { Container } from '@/components/primitives/Container';
import { routing } from '@/i18n/routing';

interface DesignPageProps {
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const metadata: Metadata = {
  title: 'Component workbench — Lasa Academy',
  robots: { index: false, follow: false },
};

export default async function DesignPage({ params }: DesignPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'Design' });

  return (
    <div className="section-space">
      <Container>
        <header className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow>/design · local workbench</Eyebrow>
            <h1 className="text-hero mt-3">{t('title')}</h1>
            <p className="text-body mt-4 text-ink-muted">{t('description')}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <LanguageSwitcher />
            <ThemeToggle />
          </div>
        </header>

        <section aria-labelledby="design-typography" className="mt-14">
          <h2 id="design-typography" className="text-section">
            {t('typography')}
          </h2>
          <div className="surface mt-6 grid gap-6 p-6 md:grid-cols-2">
            <div>
              <p className="text-hero">Everyone is studying.</p>
              <p className="text-section mt-4">Know where you stand.</p>
              <p className="text-h3 mt-4">Chapter by chapter.</p>
            </div>
            <div>
              <p className="text-body">Body · 16px · Onest</p>
              <p className="text-small mt-2 text-ink-muted">Small · 14px · muted ink</p>
              <p className="text-caption mt-2 text-ink-muted">Caption · 13px</p>
              <p className="text-small mt-4 font-mono">01:59:59 · JetBrains Mono</p>
            </div>
            <div className="md:col-span-2 border-t border-border pt-6">
              <p lang="te" className="text-body">
                అందరూ చదువుతున్నారు. కానీ ఇది పని చేస్తుందా అని ఎవరూ చూడటం లేదు.
              </p>
              <p lang="hi" className="text-body mt-3">
                सब पढ़ रहे हैं। कम लोग जानते हैं कि यह काम कर रहा है या नहीं।
              </p>
            </div>
          </div>
        </section>

        <section aria-labelledby="design-buttons" className="mt-14">
          <h2 id="design-buttons" className="text-section">
            {t('buttons')}
          </h2>
          <div className="surface mt-6 flex flex-wrap items-center gap-3 p-6">
            <Button variant="primary">{t('primary')}</Button>
            <Button variant="accent">{t('accent')}</Button>
            <Button variant="ghost">{t('ghost')}</Button>
            <Button variant="glass">{t('glass')}</Button>
            <Button variant="outline">{t('selected')}</Button>
            <Button disabled>{t('disabled')}</Button>
          </div>
        </section>

        <section aria-labelledby="design-surfaces" className="mt-14">
          <h2 id="design-surfaces" className="text-section">
            {t('surfaces')}
          </h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <Card glass>
              <CardTitle>{t('glass')}</CardTitle>
              <CardDescription>blur(16px) saturate(140%) · 1px border</CardDescription>
            </Card>
            <Card>
              <CardTitle>Surface</CardTitle>
              <CardDescription>Opaque elevated background</CardDescription>
            </Card>
            <Card className="aurora-arc">
              <CardTitle>Subject chips</CardTitle>
              <div className="mt-4 flex flex-wrap gap-2 text-small">
                <span className="rounded-[var(--radius-pill)] border border-control-border bg-bg-elev px-3 py-1 text-physics">
                  P · Physics
                </span>
                <span className="rounded-[var(--radius-pill)] border border-control-border bg-bg-elev px-3 py-1 text-chemistry">
                  C · Chemistry
                </span>
                <span className="rounded-[var(--radius-pill)] border border-control-border bg-bg-elev px-3 py-1 text-maths">
                  M · Maths
                </span>
              </div>
            </Card>
          </div>
        </section>

        <section aria-labelledby="design-states" className="mt-14">
          <h2 id="design-states" className="text-section">
            {t('states')}
          </h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="surface p-6">
              <Skeleton className="h-8 w-1/2" />
              <Skeleton className="mt-4 h-4 w-3/4" />
              <Skeleton className="mt-2 h-4 w-2/3" />
              <Skeleton className="mt-6 h-24 w-full" />
            </div>
            <EmptyState
              title="Nothing here yet"
              description="Your real results will appear after your first test."
              action={<Button variant="outline">Take a free mock</Button>}
            />
          </div>
        </section>
      </Container>
    </div>
  );
}
