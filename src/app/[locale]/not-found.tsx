import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/primitives/Container';

export default function NotFound() {
  return (
    <Container className="py-24">
      <div className="surface p-8">
        <h1 className="text-h3">Page not found</h1>
        <p className="text-small mt-3 text-ink-muted">This link does not lead anywhere.</p>
        <Button asChild className="mt-6">
          <Link href="/en">Go home</Link>
        </Button>
      </div>
    </Container>
  );
}
