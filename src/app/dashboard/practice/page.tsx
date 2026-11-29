import type { Metadata } from 'next';
import { ActivityLog } from '@/features/dashboard/ActivityLog';

export const metadata: Metadata = {
  title: 'Practice log',
  robots: { index: false, follow: false },
};

export default function PracticeLogPage() {
  return <ActivityLog mode="practice" />;
}
