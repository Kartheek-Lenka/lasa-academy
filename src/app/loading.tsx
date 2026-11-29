import { Container } from '@/components/primitives/Container';
import { Skeleton } from '@/components/primitives/Skeleton';

export default function Loading() {
  return (
    <Container className="py-16">
      <Skeleton className="h-4 w-40" />
      <Skeleton className="mt-6 h-14 w-2/3" />
      <Skeleton className="mt-4 h-4 w-1/2" />
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        <Skeleton className="h-40" />
        <Skeleton className="h-40" />
        <Skeleton className="h-40" />
      </div>
    </Container>
  );
}
