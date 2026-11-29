import type { Metadata } from 'next';
import Link from 'next/link';
import { ProfileClient } from '@/features/profile/ProfileClient';
import { Container } from '@/components/primitives/Container';

export const metadata: Metadata = {
  title: 'Profile',
  robots: { index: false, follow: false },
};

export default function ProfilePage() {
  return (
    <>
      <Container className="pt-6">
        <Link href="/dashboard" className="text-small text-link no-underline">
          ← Back to dashboard
        </Link>
      </Container>
      <ProfileClient />
    </>
  );
}
