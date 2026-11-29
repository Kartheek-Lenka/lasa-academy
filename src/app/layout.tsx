import type { Metadata } from 'next';
import { ViewTransitions } from 'next-view-transitions';
import { Footer } from '@/components/Footer';
import { GlassNav } from '@/components/GlassNav';
import { ProgressBar } from '@/components/ProgressBar';
import { Providers } from '@/components/Providers';
import { SmoothScroll } from '@/components/SmoothScroll';
import { fontVariables } from '@/fonts';
import { SITE_NAME, SITE_TAGLINE } from '@/lib/data/site';
import '@/styles/globals.css';
import 'katex/dist/katex.min.css';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'),
  title: {
    default: `${SITE_NAME} — ${SITE_TAGLINE}`,
    template: `%s · ${SITE_NAME}`,
  },
  description:
    'Honest, chapter-by-step readiness for TG EAPCET, AP EAPCET and JEE Main. Practice and demo mock tests in English.',
  alternates: { canonical: '/' },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <ViewTransitions>
      <html lang="en" className={fontVariables} suppressHydrationWarning>
        <body>
          <Providers>
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[110] focus:rounded-[var(--radius-control)] focus:bg-bg-elev focus:p-3 focus:text-ink"
            >
              Skip to content
            </a>
            <ProgressBar />
            <SmoothScroll />
            <GlassNav />
            <main id="main-content" className="min-h-[60vh]">
              {children}
            </main>
            <Footer />
          </Providers>
        </body>
      </html>
    </ViewTransitions>
  );
}
