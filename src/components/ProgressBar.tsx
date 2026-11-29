'use client';

import { useEffect, useState } from 'react';
import { usePathname } from '@/i18n/navigation';

export function ProgressBar() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
    const timer = window.setTimeout(() => setVisible(false), 450);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-[100] h-[2px]">
      <div
        className="h-full w-full origin-left bg-accent transition-transform duration-[450ms] ease-[var(--ease-out)]"
        style={{ transform: visible ? 'scaleX(1)' : 'scaleX(0)' }}
      />
    </div>
  );
}
