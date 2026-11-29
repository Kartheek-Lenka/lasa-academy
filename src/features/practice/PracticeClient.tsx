'use client';

import { Check, ChevronRight, X } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { savePracticeEvent } from '@/lib/demo-store';
import type { Question, SubjectId } from '@/lib/data/types';
import { cn } from '@/lib/utils';

interface PracticeClientProps {
  questions: Question[];
  subjectId: SubjectId;
  subjectName: string;
}

export function PracticeClient({ questions, subjectId, subjectName }: PracticeClientProps) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);

  const question = questions[index];
  if (!question) {
    return (
      <div className="surface p-8">
        <h2 className="text-h3">No sample questions here yet</h2>
        <p className="text-small mt-2 text-ink-muted">
          Try another chapter while this one is being prepared.
        </p>
        <Button asChild variant="outline" className="mt-6">
          <Link href="/practice">Back to practice labs</Link>
        </Button>
      </div>
    );
  }

  function choose(optionIndex: number) {
    if (selected !== null || !question) return;
    setSelected(optionIndex);
    const correct = optionIndex === question.answerIndex;
    if (correct) setCorrectCount((count) => count + 1);
    savePracticeEvent({
      id: `${question.id}-${Date.now()}`,
      subjectId,
      chapterId: question.chapterId,
      questionId: question.id,
      correct,
      completedAt: new Date().toISOString(),
    });
  }

  function next() {
    if (index + 1 >= questions.length) {
      setFinished(true);
      return;
    }
    setIndex((value) => value + 1);
    setSelected(null);
  }

  function restart() {
    setIndex(0);
    setSelected(null);
    setFinished(false);
    setCorrectCount(0);
  }

  if (finished) {
    return (
      <div className="surface p-8" role="status">
        <h2 className="text-section">Session complete</h2>
        <p className="text-body mt-4">
          You answered {correctCount} of {questions.length} sample questions correctly.
        </p>
        <p className="text-small mt-2 text-ink-muted">
          This is practice feedback, not a readiness score. Your dashboard log has been updated on
          this device.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button onClick={restart}>Practise again</Button>
          <Button asChild variant="outline">
            <Link href="/dashboard/practice">View practice log</Link>
          </Button>
        </div>
      </div>
    );
  }

  const isCorrect = selected === question.answerIndex;

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_260px]">
      <div className="surface p-6 md:p-8">
        <div className="flex items-center justify-between gap-4">
          <p className="text-caption text-ink-muted">
            Question {index + 1} of {questions.length}
          </p>
          <p className="text-caption text-ink-muted">{subjectName}</p>
        </div>
        <div
          className="mt-3 h-1.5 w-full overflow-hidden rounded-[var(--radius-pill)] bg-bg-sunken"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={questions.length}
          aria-valuenow={index + 1}
          aria-label="Practice progress"
        >
          <div
            className="h-full bg-primary transition-[width] duration-200"
            style={{ width: `${((index + 1) / questions.length) * 100}%` }}
          />
        </div>

        <h2 className="text-h3 mt-8">{question.prompt}</h2>
        <div role="group" aria-label="Answer options" className="mt-6 grid gap-3">
          {question.options.map((option, optionIndex) => {
            const chosen = selected === optionIndex;
            const revealCorrect = selected !== null && optionIndex === question.answerIndex;
            return (
              <button
                key={option}
                type="button"
                onClick={() => choose(optionIndex)}
                disabled={selected !== null}
                aria-pressed={chosen}
                className={cn(
                  'flex min-h-12 items-center gap-3 rounded-[var(--radius-control)] border border-control-border px-4 text-left text-small text-ink transition-colors duration-150',
                  'hover:bg-primary-soft disabled:cursor-default disabled:opacity-100',
                  chosen && !isCorrect && 'border-danger bg-danger-soft',
                  revealCorrect && 'border-success bg-success-soft',
                )}
              >
                <span className="font-mono text-caption text-ink-muted">
                  {String.fromCharCode(65 + optionIndex)}
                </span>
                <span className="flex-1">{option}</span>
                {revealCorrect ? (
                  <Check size={16} aria-hidden="true" className="text-success" />
                ) : chosen && !isCorrect ? (
                  <X size={16} aria-hidden="true" className="text-danger" />
                ) : null}
              </button>
            );
          })}
        </div>

        {selected !== null && (
          <div
            className="mt-6 rounded-[var(--radius-control)] border border-border bg-bg-sunken p-5"
            role="status"
          >
            <p className="text-small font-medium">{isCorrect ? 'Correct' : 'Not quite'}</p>
            <p className="text-small mt-2 text-ink-muted">{question.explanation}</p>
            <Button className="mt-5" onClick={next}>
              {index + 1 >= questions.length ? 'Finish' : 'Next question'}
              <ChevronRight size={16} aria-hidden="true" />
            </Button>
          </div>
        )}
      </div>

      <aside className="surface h-fit p-6">
        <h3 className="text-body font-medium">Why this feels different</h3>
        <p className="text-small mt-3 text-ink-muted">
          Every answer here is saved locally so your practice log reflects real attempts only.
        </p>
        <ul className="mt-5 space-y-3 text-small">
          <li className="flex gap-2">
            <Check size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-success" />
            Immediate explanation
          </li>
          <li className="flex gap-2">
            <Check size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-success" />
            No invented score
          </li>
          <li className="flex gap-2">
            <Check size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-success" />
            Saved on this device
          </li>
        </ul>
      </aside>
    </div>
  );
}
