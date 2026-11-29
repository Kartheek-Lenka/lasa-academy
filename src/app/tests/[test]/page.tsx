import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PageHeader } from '@/components/PageHeader';
import { Container } from '@/components/primitives/Container';
import { Button } from '@/components/ui/button';
import { getMockTest, mockTests } from '@/lib/data/tests';
import { getExam } from '@/lib/data/exams';

interface TestPageProps {
  params: Promise<{ test: string }>;
}

export function generateStaticParams() {
  return mockTests.map((test) => ({ test: test.id }));
}

export async function generateMetadata({ params }: TestPageProps): Promise<Metadata> {
  const { test: id } = await params;
  return { title: getMockTest(id)?.title ?? 'Demo test' };
}

export default async function TestPage({ params }: TestPageProps) {
  const { test: id } = await params;
  const test = getMockTest(id);
  if (!test) notFound();

  return (
    <>
      <PageHeader
        eyebrow="Demo test instructions"
        title={test.title}
        description={test.note}
        crumbs={[{ label: 'Mock tests', href: '/tests' }, { label: test.title }]}
      />
      <Container className="py-14">
        <div className="surface max-w-2xl p-6 md:p-8">
          <h2 className="text-h3">Before you begin</h2>
          <ul className="mt-5 space-y-3 text-small">
            <li>{test.questionIds.length} sample questions.</li>
            <li>{test.durationMinutes} minutes. The timer starts when you open the attempt.</li>
            <li>Answers autosave to this device only.</li>
            <li>You will see explanations after you submit.</li>
          </ul>
          <p className="text-caption mt-6 text-ink-muted">
            Track: {getExam(test.examId)?.name}. No official exam paper is reproduced here.
          </p>
          <Button asChild className="mt-6">
            <Link href={`/attempt/${test.id}`}>Start demo test</Link>
          </Button>
        </div>
      </Container>
    </>
  );
}
