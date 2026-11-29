'use client';

import { Check, X } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Container } from '@/components/primitives/Container';
import { EmptyState } from '@/components/primitives/EmptyState';
import { Button } from '@/components/ui/button';
import { loadAttempts, type DemoAttempt } from '@/lib/demo-store';
import { getMockTest } from '@/lib/data/tests';
import { getQuestion } from '@/lib/data/questions';
import { cn } from '@/lib/utils';

export function ResultView({ attemptId }: { attemptId: string }) {
  const [attempt, setAttempt] = useState<DemoAttempt | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setAttempt(loadAttempts().find((item) => item.id === attemptId) ?? null);
    setReady(true);
  }, [attemptId]);

  if (!ready) {
    return (
      <Container className="py-16">
        <p className="text-small text-ink-muted">Loading your result…</p>
      </Container>
    );
  }

  if (!attempt) {
    return (
      <Container className="py-16">
        <EmptyState
          title="Result not found on this device"
          description="Demo results are stored locally. Take another test to generate a result here."
          action={
            <Button asChild>
              <Link href="/tests">Browse demo tests</Link>
            </Button>
          }
        />
      </Container>
    );
  }

  const test = getMockTest(attempt.testId);
  const percentage = attempt.total > 0 ? Math.round((attempt.score / attempt.total) * 100) : 0;

  return (
    <Container className="py-12">
      <Breadcrumbs
        items={[
          { label: 'Dashboard', href: '/dashboard' },
          { label: 'Test log', href: '/dashboard/tests' },
          { label: 'Result' },
        ]}
      />
      <h1 className="text-hero mt-8">Attempt review</h1>
      <p className="text-body mt-4 text-ink-muted">
        {test?.title ?? 'Demo test'} · {new Date(attempt.submittedAt).toLocaleString('en-IN')}
      </p>

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        <div className="surface p-6">
          <p className="text-caption text-ink-muted">Correct</p>
          <p className="text-section mt-2">
            {attempt.score}/{attempt.total}
          </p>
        </div>
        <div className="surface p-6">
          <p className="text-caption text-ink-muted">Accuracy</p>
          <p className="text-section mt-2">{percentage}%</p>
        </div>
        <div className="surface p-6">
          <p className="text-caption text-ink-muted">Time used</p>
          <p className="text-section mt-2">{Math.round(attempt.secondsTaken / 60)} min</p>
        </div>
      </div>

      <div className="mt-8 surface p-6">
        <h2 className="text-h3">Question by question</h2>
        <ul className="mt-6 space-y-5">
          {Object.entries(attempt.answers).map(([questionId, answer]) => {
            const question = getQuestion(questionId);
            if (!question) return null;
            const correct = answer === question.answerIndex;
            return (
              <li key={questionId} className="border-b border-border pb-5 last:border-0 last:pb-0">
                <div className="flex items-start gap-3">
                  {correct ? (
                    <Check size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-success" />
                  ) : (
                    <X size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-danger" />
                  )}
                  <div>
                    <p className="text-small font-medium">{question.prompt}</p>
                    <p className={cn('text-small mt-2', correct ? 'text-success' : 'text-danger')}>
                      You chose: {question.options[answer] ?? 'No answer'}
                    </p>
                    {!correct && (
                      <p className="text-small mt-1 text-ink-muted">
                        Correct: {question.options[question.answerIndex]}
                      </p>
                    )}
                    <p className="text-caption mt-2 text-ink-muted">{question.explanation}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      <p className="text-caption mt-6 text-ink-muted">
        This result comes from a local demo test. It is not an exam score or a readiness prediction.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Button asChild>
          <Link href="/tests">Take another test</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/dashboard/readiness">View readiness</Link>
        </Button>
      </div>
    </Container>
  );
}
