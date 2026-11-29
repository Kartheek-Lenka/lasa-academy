import Link from 'next/link';
import { Container } from './primitives/Container';
import { footerNav, SITE_NAME } from '@/lib/data/site';
import { PLACEHOLDERS } from '@/lib/data/site';

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-bg-elev py-14">
      <Container>
        <div className="grid gap-10 md:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="font-display text-h3">{SITE_NAME}</p>
            <p className="text-small mt-3 max-w-[52ch] text-ink-muted">
              Know where you stand before the exam does. Practice and mock tests for TG EAPCET, AP
              EAPCET and JEE Main.
            </p>
            <p className="text-caption mt-6 text-ink-muted">
              Not affiliated with NTA, TGCHE or APSCHE. Exam dates follow the official notification{' '}
              {PLACEHOLDERS.year}.
            </p>
          </div>
          <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-x-6 gap-y-2">
            {footerNav.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="min-h-11 inline-flex items-center text-small text-ink-muted no-underline hover:text-link"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
        <p className="text-caption mt-10 border-t border-border pt-6 text-ink-muted">
          © {new Date().getFullYear()} {SITE_NAME}. Local demo build — no real payments or exam
          data.
        </p>
      </Container>
    </footer>
  );
}
