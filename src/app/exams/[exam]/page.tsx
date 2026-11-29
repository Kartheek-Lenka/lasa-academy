import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PageHeader } from '@/components/PageHeader';
import { Reveal } from '@/components/Reveal';
import { SubjectChip } from '@/components/SubjectChip';
import { Container } from '@/components/primitives/Container';
import { Card, CardDescription, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { exams, getExam } from '@/lib/data/exams';
import { getSubject } from '@/lib/data/subjects';
import { PLACEHOLDERS } from '@/lib/data/site';

interface ExamPageProps {
  params: Promise<{ exam: string }>;
}

export function generateStaticParams() {
  return exams.map((exam) => ({ exam: exam.id }));
}

export async function generateMetadata({ params }: ExamPageProps): Promise<Metadata> {
  const { exam: id } = await params;
  const exam = getExam(id);
  return { title: exam?.shortName ?? 'Exam track' };
}

export default async function ExamPage({ params }: ExamPageProps) {
  const { exam: id } = await params;
  const exam = getExam(id);
  if (!exam) notFound();

  return (
    <>
      <PageHeader
        eyebrow={`${exam.region} · Exam track`}
        title={exam.name}
        description={exam.summary}
        crumbs={[{ label: 'Exams', href: '/exams' }, { label: exam.shortName }]}
      />
      <Container className="py-14">
        <div className="grid gap-4 md:grid-cols-2">
          <Reveal>
            <Card>
              <CardTitle>Official details</CardTitle>
              <CardDescription className="mt-4">
                This build never guesses exam facts. Confirm every item from the official
                notification.
              </CardDescription>
              <dl className="mt-6 space-y-3 text-small">
                <div className="flex justify-between gap-3">
                  <dt className="text-ink-muted">Exam year</dt>
                  <dd className="m-0">{exam.year}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-ink-muted">Pattern</dt>
                  <dd className="m-0">{exam.officialPattern}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-ink-muted">Dates</dt>
                  <dd className="m-0">{PLACEHOLDERS.year}</dd>
                </div>
              </dl>
            </Card>
          </Reveal>
          <Reveal delay={0.08}>
            <Card glass>
              <CardTitle>Subjects in this track</CardTitle>
              <CardDescription className="mt-4">
                Practice labs use sample questions, clearly labelled as interface demos.
              </CardDescription>
              <div className="mt-6 flex flex-wrap gap-2">
                {exam.subjectIds.map((subjectId) => {
                  const subject = getSubject(subjectId);
                  if (!subject) return null;
                  return <SubjectChip key={subject.id} label={subject.name} tone={subject.tone} />;
                })}
              </div>
              <Button asChild className="mt-6">
                <Link href="/practice">Open practice labs</Link>
              </Button>
            </Card>
          </Reveal>
        </div>

        <div className="mt-12">
          <h2 className="text-h3">Next steps</h2>
          <div className="mt-5 flex flex-wrap gap-3">
            <Button asChild variant="outline">
              <Link href="/tests">Take a demo test</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/roadmap">See the roadmap</Link>
            </Button>
          </div>
        </div>
      </Container>
    </>
  );
}
