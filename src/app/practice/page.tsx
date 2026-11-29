import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHeader } from '@/components/PageHeader';
import { Reveal } from '@/components/Reveal';
import { SubjectChip } from '@/components/SubjectChip';
import { Container } from '@/components/primitives/Container';
import { Card, CardDescription, CardTitle } from '@/components/ui/card';
import { questions } from '@/lib/data/questions';
import { subjects } from '@/lib/data/subjects';

export const metadata: Metadata = {
  title: 'Practice labs',
  description: 'Short, clearly labelled sample question sets by subject.',
};

export default function PracticePage() {
  return (
    <>
      <PageHeader
        eyebrow="Practice labs"
        title="Answer something small, today"
        description="Every question here is a sample written for this interface. Answers are saved locally and explained immediately."
        crumbs={[{ label: 'Practice' }]}
      />
      <Container className="py-14">
        <div className="grid gap-5 md:grid-cols-3">
          {subjects.map((subject, index) => (
            <Reveal key={subject.id} delay={index * 0.08}>
              <Link href={`/practice/${subject.id}`} className="block h-full no-underline">
                <Card glass className="h-full">
                  <SubjectChip label={subject.name} tone={subject.tone} />
                  <CardTitle className="mt-5">
                    {questions.filter((question) => question.subjectId === subject.id).length}{' '}
                    sample questions
                  </CardTitle>
                  <CardDescription className="mt-3">{subject.summary}</CardDescription>
                  <p className="text-small mt-6 text-link">Start practising →</p>
                </Card>
              </Link>
            </Reveal>
          ))}
        </div>
        <p className="text-caption mt-10 text-ink-muted">
          Sample questions are not from any official exam paper.
        </p>
      </Container>
    </>
  );
}
