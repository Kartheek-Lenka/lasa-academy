'use client';

import { signOut, useSession } from 'next-auth/react';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Container } from '@/components/primitives/Container';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/Toast';
import { clearDemoData, loadProfile, type DemoProfile } from '@/lib/demo-store';
import { getExam } from '@/lib/data/exams';

export function ProfileClient() {
  const { data: session } = useSession();
  const { toast } = useToast();
  const [profile, setProfile] = useState<DemoProfile | null>(null);

  useEffect(() => {
    setProfile(loadProfile());
  }, []);

  function handleReset() {
    clearDemoData();
    setProfile(null);
    toast('Local demo data cleared.', 'success');
  }

  return (
    <Container className="py-12">
      <Breadcrumbs items={[{ label: 'Dashboard', href: '/dashboard' }, { label: 'Profile' }]} />
      <h1 className="text-hero mt-8">Profile and consent</h1>
      <p className="text-body mt-4 text-ink-muted">
        Everything below is stored in this browser for the demo. Clearing data removes your local
        attempts too.
      </p>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <section className="surface p-6">
          <h2 className="text-h3">Account</h2>
          <dl className="mt-5 space-y-3 text-small">
            <div className="flex justify-between gap-4">
              <dt className="text-ink-muted">Name</dt>
              <dd className="m-0">{session?.user?.name ?? 'Not signed in'}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-ink-muted">Email</dt>
              <dd className="m-0">{session?.user?.email ?? '—'}</dd>
            </div>
          </dl>
          <div className="mt-6 flex flex-wrap gap-3">
            {session ? (
              <Button variant="outline" onClick={() => void signOut({ callbackUrl: '/' })}>
                Sign out
              </Button>
            ) : (
              <Button asChild variant="outline">
                <Link href="/login">Log in</Link>
              </Button>
            )}
          </div>
        </section>

        <section className="surface p-6">
          <h2 className="text-h3">Learning preferences</h2>
          {profile ? (
            <dl className="mt-5 space-y-3 text-small">
              <div className="flex justify-between gap-4">
                <dt className="text-ink-muted">Exam</dt>
                <dd className="m-0">{getExam(profile.exam)?.shortName ?? profile.exam}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-ink-muted">Class</dt>
                <dd className="m-0">{profile.classGrade}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-ink-muted">Daily hours</dt>
                <dd className="m-0">{profile.dailyHours}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-ink-muted">Guardian consent</dt>
                <dd className="m-0">{profile.guardianConsent ? 'Recorded' : 'Not required'}</dd>
              </div>
            </dl>
          ) : (
            <p className="text-small mt-5 text-ink-muted">No preferences saved yet.</p>
          )}
          <Button asChild variant="outline" className="mt-6">
            <Link href="/onboarding">Update preferences</Link>
          </Button>
        </section>
      </div>

      <section className="surface mt-4 p-6">
        <h2 className="text-h3">Your data</h2>
        <p className="text-small mt-3 text-ink-muted">
          Demos, attempts, orders and preferences live only in localStorage. Clearing them is
          permanent.
        </p>
        <Button variant="outline" className="mt-5" onClick={handleReset}>
          Clear local demo data
        </Button>
      </section>
    </Container>
  );
}
