import type { Metadata } from 'next';
import { ReadinessClient } from '@/features/dashboard/ReadinessClient';

export const metadata: Metadata = {
  title: 'Readiness',
  robots: { index: false, follow: false },
};

export default function ReadinessPage() {
  return <ReadinessClient />;
}
