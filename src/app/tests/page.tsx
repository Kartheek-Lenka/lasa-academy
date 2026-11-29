import type { Metadata } from 'next';
import Link from 'next/link';
import { Clock } from 'lucide-react';
import { PageHeader } from '@/components/PageHeader';
import { Reveal } from '@/components/Reveal';
import { Container } from '@/components/primitives/Container';
import { Card, CardDescription, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { mockTests } from '@/lib/data/tests';
import { getExam } from '@/lib/data/exams';

export const metadata: Metadata = {
  title: 'Demo mock tests',
  description: 'Timed demo papers built entirely from sample questions.',
};

export default function TestsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Mock tests"
        title="Test what actually stayed"
        description="Timed demo papers with autosave and a real review screen. These are not official papers."
        crumbs={[{ label: 'Mock tests' }]}
      />
      <Container className="py-14">
        <div className="grid gap-5 md:grid-cols-2">
          {mockTests.map((test, index) => (
            <Reveal key={test.id} delay={index * 0.06}>
              <Card glass className="h-full">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-caption text-ink-muted">{getExam(test.examId)?.shortName}</p>
                    <CardTitle className="mt-3">{test.title}</CardTitle>
                  </div>
                  <Clock size={18} aria-hidden="true" className="text-ink-muted" />
                </div>
                <CardDescription className="mt-4">{test.note}</CardDescription>
                <dl className="mt-6 flex gap-8 text-small">
                  <div>
                    <dt className="text-ink-muted">Questions</dt>
                    <dd className="m-0 font-mono">{test.questionIds.length}</dd>
                  </div>
                  <div>
                    <dt className="text-ink-muted">Time</dt>
                    <dd className="m-0 font-mono">{test.durationMinutes} min</dd>
                  </div>
                </dl>
                <Button asChild className="mt-6">
                  <Link href={`/tests/${test.id}`}>View instructions</Link>
                </Button>
              </Card>
            </Reveal>
          ))}
        </div>
      </Container>
    </>
  );
}
