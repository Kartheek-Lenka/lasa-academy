'use client';

import { Button } from '@/components/ui/button';
import { Container } from '@/components/primitives/Container';

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <Container className="py-24">
      <div className="surface p-8">
        <h1 className="text-h3">Something went wrong</h1>
        <p className="text-small mt-3 text-ink-muted">
          Try again. If it keeps happening, check the service status.
        </p>
        <Button className="mt-6" onClick={reset}>
          Try again
        </Button>
      </div>
    </Container>
  );
}
