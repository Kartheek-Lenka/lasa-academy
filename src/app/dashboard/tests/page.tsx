import type { Metadata } from 'next';
import { ActivityLog } from '@/features/dashboard/ActivityLog';

export const metadata: Metadata = {
  title: 'Test log',
  robots: { index: false, follow: false },
};

export default function TestLogPage() {
  return <ActivityLog mode="tests" />;
}
