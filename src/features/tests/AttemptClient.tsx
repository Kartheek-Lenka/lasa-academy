'use client';

import { Clock, Flag, Send } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { saveAttempt } from '@/lib/demo-store';
import type { MockTest, Question } from '@/lib/data/types';
import { cn } from '@/lib/utils';

interface AttemptClientProps {
  test: MockTest;
  questions: Question[];
}

const draftSchema = {
  answers: 'answers',
} as const;

export function AttemptClient({ test, questions }: AttemptClientProps) {
  const router = useRouter();
  const totalSeconds = test.durationMinutes * 60;
  const [secondsLeft, setSecondsLeft] = useState(totalSeconds);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [current, setCurrent] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const draftKey = `lasa.draft.${test.id}`;

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(draftKey);
      if (raw) {
        const parsed: unknown = JSON.parse(raw);
        if (
          typeof parsed === 'object' &&
          parsed !== null &&
          typeof (parsed as { answers?: unknown }).answers === 'object'
        ) {
          setAnswers((parsed as { answers: Record<string, number> }).answers);
        }
      }
    } catch {
      // A corrupt draft is ignored; the attempt starts fresh.
    }
  }, [draftKey]);

  useEffect(() => {
    window.localStorage.setItem(
      draftKey,
      JSON.stringify({ [draftSchema.answers]: answers, savedAt: Date.now() }),
    );
  }, [answers, draftKey]);

  useEffect(() => {
    if (submitted) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((value) => Math.max(0, value - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [submitted]);

  const submit = useCallback(() => {
    if (submitted) return;
    setSubmitted(true);
    const score = questions.reduce((total, question) => {
      return total + (answers[question.id] === question.answerIndex ? 1 : 0);
    }, 0);
    const attempt = {
      id: `attempt_${Date.now().toString(36)}`,
      testId: test.id,
      answers,
      score,
      total: questions.length,
      secondsTaken: totalSeconds - secondsLeft,
      submittedAt: new Date().toISOString(),
    };
    saveAttempt(attempt);
    window.localStorage.removeItem(draftKey);
    router.push(`/results/${attempt.id}`);
  }, [answers, draftKey, questions, router, secondsLeft, submitted, test.id, totalSeconds]);

  useEffect(() => {
    if (secondsLeft === 0 && !submitted) submit();
  }, [secondsLeft, submit, submitted]);

  const question = questions[current];
  if (!question) {
    return (
      <div className="surface p-8">
        <p className="text-body">This demo test has no questions yet.</p>
      </div>
    );
  }

  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;
  const answered = Object.keys(answers).length;

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_280px]">
      <div className="surface p-6 md:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-caption text-ink-muted">Demo test</p>
            <h1 className="text-h3 mt-1">{test.title}</h1>
          </div>
          <div
            className="flex items-center gap-2 rounded-[var(--radius-control)] border border-control-border px-4 py-2 font-mono text-small"
            aria-live="off"
          >
            <Clock size={16} aria-hidden="true" />
            {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
          </div>
        </div>

        <p className="text-small mt-8 font-medium">{question.prompt}</p>
        <div
          role="group"
          aria-label={`Options for question ${current + 1}`}
          className="mt-5 grid gap-3"
        >
          {question.options.map((option, index) => (
            <button
              key={option}
              type="button"
              onClick={() =>
                setAnswers((currentAnswers) => ({ ...currentAnswers, [question.id]: index }))
              }
              aria-pressed={answers[question.id] === index}
              className={cn(
                'flex min-h-12 items-center gap-3 rounded-[var(--radius-control)] border border-control-border px-4 text-left text-small transition-colors duration-150 hover:bg-primary-soft',
                answers[question.id] === index && 'border-primary bg-primary-soft font-medium',
              )}
            >
              <span className="font-mono text-caption text-ink-muted">
                {String.fromCharCode(65 + index)}
              </span>
              {option}
            </button>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
          <Button
            variant="outline"
            onClick={() => setCurrent((value) => Math.max(0, value - 1))}
            disabled={current === 0}
          >
            Previous
          </Button>
          {current === questions.length - 1 ? (
            <Button onClick={submit}>
              <Send size={16} aria-hidden="true" />
              Submit test
            </Button>
          ) : (
            <Button onClick={() => setCurrent((value) => value + 1)}>Next</Button>
          )}
        </div>
      </div>

      <aside className="surface h-fit p-6" aria-label="Question palette">
        <div className="flex items-center justify-between">
          <h2 className="text-body font-medium">Questions</h2>
          <span className="text-caption text-ink-muted">
            {answered}/{questions.length}
          </span>
        </div>
        <div className="mt-5 grid grid-cols-5 gap-2">
          {questions.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setCurrent(index)}
              aria-current={index === current ? 'true' : undefined}
              aria-label={`Go to question ${index + 1}${answers[item.id] === undefined ? ', unanswered' : ', answered'}`}
              className={cn(
                'grid h-10 place-items-center rounded-[var(--radius-control)] border border-control-border font-mono text-caption text-ink',
                answers[item.id] !== undefined && 'bg-primary-soft',
                index === current && 'border-primary bg-primary text-on-primary',
              )}
            >
              {index + 1}
            </button>
          ))}
        </div>
        <p className="text-caption mt-6 flex items-start gap-2 text-ink-muted">
          <Flag size={14} aria-hidden="true" className="mt-0.5 shrink-0" />
          Answers autosave on this device. Leaving the page keeps your progress.
        </p>
      </aside>
    </div>
  );
}
