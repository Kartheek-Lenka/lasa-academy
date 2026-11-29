import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { AttemptClient } from '@/features/tests/AttemptClient';
import { getMockTest, mockTests } from '@/lib/data/tests';
import { getQuestion } from '@/lib/data/questions';

interface AttemptPageProps {
  params: Promise<{ test: string }>;
}

export function generateStaticParams() {
  return mockTests.map((test) => ({ test: test.id }));
}

export async function generateMetadata({ params }: AttemptPageProps): Promise<Metadata> {
  const { test: id } = await params;
  return { title: `Attempt · ${getMockTest(id)?.title ?? 'Demo test'}` };
}

export default async function AttemptPage({ params }: AttemptPageProps) {
  const { test: id } = await params;
  const test = getMockTest(id);
  if (!test) notFound();

  const questions = test.questionIds
    .map((questionId) => getQuestion(questionId))
    .filter((question): question is NonNullable<typeof question> => Boolean(question));

  return (
    <div className="container-page py-10">
      <AttemptClient test={test} questions={questions} />
    </div>
  );
}
