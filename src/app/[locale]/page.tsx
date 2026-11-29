import { getTranslations, setRequestLocale } from 'next-intl/server';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { ThemeToggle } from '@/components/ThemeToggle';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/primitives/Container';
import { Eyebrow } from '@/components/primitives/Eyebrow';
import { Link } from '@/i18n/navigation';

interface HomePageProps {
  params: Promise<{ locale: string }>;
}

export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'Home' });
  const common = await getTranslations({ locale, namespace: 'Common' });

  return (
    <>
      <section className="aurora noise-overlay relative">
        <Container className="relative z-10">
          <div className="flex flex-wrap items-center justify-between gap-4 py-8">
            <p className="text-small font-medium text-ink-muted">Lasa Academy</p>
            <div className="flex items-center gap-2">
              <LanguageSwitcher />
              <ThemeToggle />
            </div>
          </div>

          <div className="grid gap-12 pb-24 pt-16 md:grid-cols-[1.1fr_0.9fr] md:items-center md:pb-32 md:pt-24">
            <div>
              <Eyebrow>{t('eyebrow')}</Eyebrow>
              <h1 className="text-hero mt-5 max-w-[16ch]">
                <span className="block">{t('line1')}</span>
                <span className="block text-link">{t('line2')}</span>
              </h1>
              <p className="text-body mt-6 max-w-[58ch] text-ink-muted">{t('subtitle')}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild variant="primary" size="lg">
                  <Link href="#sample-screen">{t('ctaDiagnostic')}</Link>
                </Button>
                <Button asChild variant="ghost" size="lg">
                  <Link href="#how-it-works">{t('ctaHow')}</Link>
                </Button>
              </div>
            </div>

            <div id="sample-screen" className="glass aurora-arc rounded-[var(--radius-panel)] p-6">
              <p className="text-caption uppercase tracking-[0.16em] text-ink-muted">
                {t('sampleScreen')}
              </p>
              <h2 className="text-h3 mt-2">{t('readiness')}</h2>
              <ul className="mt-6 space-y-3">
                {['P · Physics', 'C · Chemistry', 'M · Maths'].map((label) => (
                  <li
                    key={label}
                    className="flex items-center justify-between rounded-[var(--radius-control)] border border-border bg-bg-sunken px-4 py-3 text-small"
                  >
                    <span>{label}</span>
                    <span className="text-ink-muted">—</span>
                  </li>
                ))}
              </ul>
              <p className="text-small mt-6 text-ink-muted">{t('readinessNote')}</p>
            </div>
          </div>
        </Container>
      </section>

      <section id="how-it-works" className="section-space">
        <Container>
          <Eyebrow>Learn · Practice · Test</Eyebrow>
          <h2 className="text-section mt-3">{t('line1')}</h2>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {['Learn', 'Practice', 'Test'].map((step, index) => (
              <div key={step} className="surface p-6">
                <p className="text-caption font-mono text-ink-muted">0{index + 1}</p>
                <h3 className="text-h3 mt-2">{step}</h3>
                <p className="text-small mt-2 text-ink-muted">{common('disclaimer')}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <footer className="border-t border-border py-10">
        <Container>
          <p className="text-small text-ink-muted">{common('disclaimer')}</p>
          <div className="mt-4 flex flex-wrap gap-4 text-small text-link">
            <Link href="/en/design" locale={locale as 'en' | 'te' | 'hi'}>
              /design
            </Link>
            <Link href="/en" locale={locale as 'en' | 'te' | 'hi'}>
              /{locale}
            </Link>
          </div>
        </Container>
      </footer>
    </>
  );
}
