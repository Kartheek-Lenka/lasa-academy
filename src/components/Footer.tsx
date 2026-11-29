import Link from 'next/link';
import { Container } from './primitives/Container';
import { footerNav, SITE_NAME, SITE_TAGLINE } from '@/lib/data/site';

export function Footer() {
  return (
    <footer className="mt-12 border-t border-border bg-bg-elev py-6">
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="font-display text-body font-medium">{SITE_NAME}</p>
            <p className="text-caption mt-1 text-ink-muted">
              Demo build — no real payments or exam data.
            </p>
          </div>
          <nav aria-label="Footer navigation" className="grid grid-cols-3 gap-x-4 gap-y-0">
            {footerNav.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="inline-flex min-h-11 items-center text-caption text-ink-muted no-underline transition-colors duration-150 hover:text-link"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
        <p className="text-caption mt-4 border-t border-border pt-3 text-ink-muted">
          © {new Date().getFullYear()} {SITE_NAME} · {SITE_TAGLINE}
        </p>
      </Container>
    </footer>
  );
}
