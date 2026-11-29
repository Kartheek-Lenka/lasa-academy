import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PageHeader } from '@/components/PageHeader';
import { SubjectChip } from '@/components/SubjectChip';
import { PracticeClient } from '@/features/practice/PracticeClient';
import { questionsForSubject } from '@/lib/data/questions';
import { getSubject, subjects } from '@/lib/data/subjects';

interface PracticeSubjectPageProps {
  params: Promise<{ subject: string }>;
}

export function generateStaticParams() {
  return subjects.map((subject) => ({ subject: subject.id }));
}

export async function generateMetadata({ params }: PracticeSubjectPageProps): Promise<Metadata> {
  const { subject: id } = await params;
  return { title: `Practice · ${getSubject(id)?.name ?? 'Subject'}` };
}

export default async function PracticeSubjectPage({ params }: PracticeSubjectPageProps) {
  const { subject: id } = await params;
  const subject = getSubject(id);
  if (!subject) notFound();

  const questions = questionsForSubject(subject.id);

  return (
    <>
      <PageHeader
        eyebrow="Practice lab"
        title={`${subject.name} practice`}
        description="Short sample questions with immediate feedback. No timer, no invented score."
        crumbs={[{ label: 'Practice', href: '/practice' }, { label: subject.name }]}
        aside={<SubjectChip label={`${subject.symbol} · ${subject.name}`} tone={subject.tone} />}
      />
      <div className="container-page py-12">
        <PracticeClient questions={questions} subjectId={subject.id} subjectName={subject.name} />
      </div>
    </>
  );
}
