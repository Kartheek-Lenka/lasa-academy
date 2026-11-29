import Link from 'next/link';

interface StickyCTAProps {
  href: string;
  label: string;
}

/** Mobile-only conversion bar. Hidden for reduced-motion users is not required; it has no motion. */
export function StickyCTA({ href, label }: StickyCTAProps) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-[70] border-t border-glass-border bg-bg-elev/95 p-3 backdrop-blur-xl md:hidden">
      <Link
        href={href}
        className="flex min-h-12 items-center justify-center rounded-[var(--radius-control)] bg-primary px-5 text-small font-medium text-on-primary no-underline"
      >
        {label}
      </Link>
    </div>
  );
}
