'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Container } from '@/components/primitives/Container';
import { EmptyState } from '@/components/primitives/EmptyState';
import { SubjectChip } from '@/components/SubjectChip';
import { Button } from '@/components/ui/button';
import { loadAttempts, type DemoAttempt } from '@/lib/demo-store';
import { getQuestion } from '@/lib/data/questions';
import { subjects } from '@/lib/data/subjects';

export function ReadinessClient() {
  const [attempts, setAttempts] = useState<DemoAttempt[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setAttempts(loadAttempts());
    setReady(true);
  }, []);

  const rows = subjects.map((subject) => {
    let correct = 0;
    let total = 0;
    attempts.forEach((attempt) => {
      Object.entries(attempt.answers).forEach(([questionId, answer]) => {
        const question = getQuestion(questionId);
        if (question?.subjectId !== subject.id) return;
        total += 1;
        if (answer === question.answerIndex) correct += 1;
      });
    });
    return { ...subject, correct, total };
  });

  return (
    <Container className="py-12">
      <Breadcrumbs items={[{ label: 'Dashboard', href: '/dashboard' }, { label: 'Readiness' }]} />
      <h1 className="text-hero mt-8">Readiness detail</h1>
      <p className="text-body mt-4 text-ink-muted">
        Built only from answers you gave in local demo tests. No projected rank or exam score is
        shown.
      </p>

      {!ready ? (
        <p className="text-small mt-10 text-ink-muted">Loading…</p>
      ) : attempts.length === 0 ? (
        <EmptyState
          className="mt-10"
          title="No answers yet"
          description="Complete one demo test to create your first readiness view."
          action={
            <Button asChild>
              <Link href="/tests">Browse tests</Link>
            </Button>
          }
        />
      ) : (
        <div className="mt-10 space-y-4">
          {rows.map((row) => {
            const percentage = row.total > 0 ? Math.round((row.correct / row.total) * 100) : 0;
            return (
              <div key={row.id} className="surface p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <SubjectChip label={row.name} tone={row.tone} />
                  <span className="font-mono text-small text-ink-muted">
                    {row.total > 0 ? `${percentage}%` : '—'}
                  </span>
                </div>
                <div
                  className="mt-5 h-2 w-full overflow-hidden rounded-[var(--radius-pill)] bg-bg-sunken"
                  role="progressbar"
                  aria-label={`${row.name} demo accuracy`}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={percentage}
                >
                  <div className="h-full bg-primary" style={{ width: `${percentage}%` }} />
                </div>
                <p className="text-caption mt-3 text-ink-muted">
                  {row.correct} correct of {row.total} demo answers
                </p>
              </div>
            );
          })}
          <p className="text-caption text-ink-muted">
            Accuracy on sample questions is practice feedback, not a prediction of exam performance.
          </p>
        </div>
      )}
    </Container>
  );
}
