import type { Metadata } from 'next';
import { ResultView } from '@/features/results/ResultView';

export const metadata: Metadata = {
  title: 'Attempt review',
  robots: { index: false, follow: false },
};

export default async function ResultPage({ params }: { params: Promise<{ attempt: string }> }) {
  const { attempt } = await params;
  return <ResultView attemptId={attempt} />;
}
