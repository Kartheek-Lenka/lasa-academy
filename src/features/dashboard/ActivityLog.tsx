'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Container } from '@/components/primitives/Container';
import { EmptyState } from '@/components/primitives/EmptyState';
import { Button } from '@/components/ui/button';
import {
  loadAttempts,
  loadPracticeEvents,
  type DemoAttempt,
  type DemoPracticeEvent,
} from '@/lib/demo-store';
import { getMockTest } from '@/lib/data/tests';
import { getQuestion } from '@/lib/data/questions';

interface ActivityLogProps {
  mode: 'practice' | 'tests';
}

export function ActivityLog({ mode }: ActivityLogProps) {
  const [attempts, setAttempts] = useState<DemoAttempt[]>([]);
  const [events, setEvents] = useState<DemoPracticeEvent[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setAttempts(loadAttempts());
    setEvents(loadPracticeEvents());
    setReady(true);
  }, []);

  const isPractice = mode === 'practice';
  const empty = isPractice ? events.length === 0 : attempts.length === 0;

  return (
    <Container className="py-12">
      <Breadcrumbs
        items={[
          { label: 'Dashboard', href: '/dashboard' },
          { label: isPractice ? 'Practice log' : 'Test log' },
        ]}
      />
      <h1 className="text-hero mt-8">{isPractice ? 'Practice log' : 'Test log'}</h1>
      <p className="text-body mt-4 text-ink-muted">
        {isPractice
          ? 'Each answer you submitted in a practice lab, saved on this device.'
          : 'Demo tests you completed, with a link to the full review.'}
      </p>

      {!ready ? (
        <p className="text-small mt-10 text-ink-muted">Loading…</p>
      ) : empty ? (
        <EmptyState
          className="mt-10"
          title="Nothing logged yet"
          description="Your real activity will appear here after you answer questions."
          action={
            <Button asChild>
              <Link href={isPractice ? '/practice' : '/tests'}>
                {isPractice ? 'Open practice labs' : 'Browse tests'}
              </Link>
            </Button>
          }
        />
      ) : (
        <ul className="mt-10 space-y-3">
          {isPractice
            ? events.map((event) => {
                const question = getQuestion(event.questionId);
                return (
                  <li
                    key={event.id}
                    className="surface flex flex-wrap items-center justify-between gap-4 p-5"
                  >
                    <div>
                      <p className="text-small font-medium">
                        {question?.prompt ?? event.questionId}
                      </p>
                      <p className="text-caption mt-1 text-ink-muted">
                        {new Date(event.completedAt).toLocaleString('en-IN')}
                      </p>
                    </div>
                    <span
                      className={
                        event.correct ? 'text-small text-success' : 'text-small text-danger'
                      }
                    >
                      {event.correct ? 'Correct' : 'Review'}
                    </span>
                  </li>
                );
              })
            : attempts.map((attempt) => (
                <li
                  key={attempt.id}
                  className="surface flex flex-wrap items-center justify-between gap-4 p-5"
                >
                  <div>
                    <p className="text-small font-medium">
                      {getMockTest(attempt.testId)?.title ?? attempt.testId}
                    </p>
                    <p className="text-caption mt-1 text-ink-muted">
                      {new Date(attempt.submittedAt).toLocaleString('en-IN')}
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-mono text-small">
                      {attempt.score}/{attempt.total}
                    </span>
                    <Button asChild variant="outline" size="sm">
                      <Link href={`/results/${attempt.id}`}>Review</Link>
                    </Button>
                  </div>
                </li>
              ))}
        </ul>
      )}
    </Container>
  );
}
