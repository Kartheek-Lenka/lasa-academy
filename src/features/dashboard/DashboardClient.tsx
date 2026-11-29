'use client';

import { useSession } from 'next-auth/react';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Container } from '@/components/primitives/Container';
import { EmptyState } from '@/components/primitives/EmptyState';
import { SubjectChip } from '@/components/SubjectChip';
import { Button } from '@/components/ui/button';
import {
  loadAttempts,
  loadOrders,
  loadPracticeEvents,
  loadProfile,
  type DemoAttempt,
  type DemoOrder,
  type DemoPracticeEvent,
  type DemoProfile,
} from '@/lib/demo-store';
import { getQuestion } from '@/lib/data/questions';
import { getExam } from '@/lib/data/exams';
import { subjects } from '@/lib/data/subjects';

interface SubjectStat {
  subjectId: 'physics' | 'chemistry' | 'maths';
  correct: number;
  total: number;
}

function statsFromAttempts(attempts: DemoAttempt[]): SubjectStat[] {
  return subjects.map((subject) => {
    let correct = 0;
    let total = 0;
    attempts.forEach((attempt) => {
      Object.entries(attempt.answers).forEach(([questionId, answer]) => {
        const question = getQuestion(questionId);
        if (!question || question.subjectId !== subject.id) return;
        total += 1;
        if (answer === question.answerIndex) correct += 1;
      });
    });
    return { subjectId: subject.id, correct, total };
  });
}

export function DashboardClient() {
  const { data: session } = useSession();
  const [profile, setProfile] = useState<DemoProfile | null>(null);
  const [attempts, setAttempts] = useState<DemoAttempt[]>([]);
  const [events, setEvents] = useState<DemoPracticeEvent[]>([]);
  const [orders, setOrders] = useState<DemoOrder[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setProfile(loadProfile());
    setAttempts(loadAttempts());
    setEvents(loadPracticeEvents());
    setOrders(loadOrders());
    setReady(true);
  }, []);

  const stats = statsFromAttempts(attempts);

  return (
    <Container className="py-12">
      <Breadcrumbs items={[{ label: 'Dashboard' }]} />
      <div className="mt-8 flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="text-caption uppercase tracking-[0.14em] text-ink-muted">
            Student dashboard
          </p>
          <h1 className="text-hero mt-2">
            Welcome{session?.user?.name ? `, ${session.user.name}` : ''}.
          </h1>
          <p className="text-body mt-4 text-ink-muted">
            {profile
              ? `${getExam(profile.exam)?.shortName ?? profile.exam} · ${profile.dailyHours} hours a day`
              : 'Finish onboarding to personalise this view.'}
          </p>
        </div>
        {!profile && (
          <Button asChild variant="outline">
            <Link href="/onboarding">Set up profile</Link>
          </Button>
        )}
      </div>

      {!ready ? (
        <p className="text-small mt-10 text-ink-muted">Loading your local data…</p>
      ) : attempts.length === 0 ? (
        <EmptyState
          className="mt-10"
          title="Your readiness is still empty"
          description="That is intentional. Take one demo test and real answers will appear here."
          action={
            <Button asChild>
              <Link href="/tests">Take a demo test</Link>
            </Button>
          }
        />
      ) : (
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {stats.map((stat) => {
            const subject = subjects.find((item) => item.id === stat.subjectId);
            if (!subject) return null;
            const percentage = stat.total > 0 ? Math.round((stat.correct / stat.total) * 100) : 0;
            return (
              <div key={stat.subjectId} className="surface p-6">
                <SubjectChip label={subject.name} tone={subject.tone} />
                <p className="text-section mt-5">{stat.total > 0 ? `${percentage}%` : '—'}</p>
                <p className="text-small mt-1 text-ink-muted">
                  {stat.total > 0
                    ? `${stat.correct} of ${stat.total} demo answers correct`
                    : 'No answers yet'}
                </p>
              </div>
            );
          })}
        </div>
      )}

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {[
          { label: 'Demo tests', value: attempts.length, href: '/dashboard/tests' },
          { label: 'Practice answers', value: events.length, href: '/dashboard/practice' },
          { label: 'Demo orders', value: orders.length, href: '/orders' },
        ].map((card) => (
          <Link key={card.label} href={card.href} className="no-underline">
            <div className="surface h-full transition-transform duration-200 hover:-translate-y-1">
              <p className="text-caption text-ink-muted">{card.label}</p>
              <p className="text-h3 mt-3 text-ink">{card.value}</p>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-10 flex flex-wrap gap-3">
        <Button asChild>
          <Link href="/practice">Practise a chapter</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/dashboard/readiness">Readiness detail</Link>
        </Button>
      </div>
    </Container>
  );
}
