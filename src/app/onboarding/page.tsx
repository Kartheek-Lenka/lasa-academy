import type { Metadata } from 'next';
import { OnboardingForm } from '@/features/auth/OnboardingForm';

export const metadata: Metadata = {
  title: 'Set your starting point',
  robots: { index: false, follow: false },
};

export default function OnboardingPage() {
  return <OnboardingForm />;
}
