import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PageHeader } from '@/components/PageHeader';
import { SubjectChip } from '@/components/SubjectChip';
import { Container } from '@/components/primitives/Container';
import { Button } from '@/components/ui/button';
import { getSubject, subjects } from '@/lib/data/subjects';

interface SubjectPageProps {
  params: Promise<{ subject: string }>;
}

export function generateStaticParams() {
  return subjects.map((subject) => ({ subject: subject.id }));
}

export async function generateMetadata({ params }: SubjectPageProps): Promise<Metadata> {
  const { subject: id } = await params;
  return { title: getSubject(id)?.name ?? 'Subject' };
}

export default async function SubjectPage({ params }: SubjectPageProps) {
  const { subject: id } = await params;
  const subject = getSubject(id);
  if (!subject) notFound();

  return (
    <>
      <PageHeader
        eyebrow="Subject"
        title={subject.name}
        description={subject.summary}
        crumbs={[{ label: 'Subjects', href: '/subjects' }, { label: subject.name }]}
        aside={<SubjectChip label={`${subject.symbol} · ${subject.name}`} tone={subject.tone} />}
      />
      <Container className="py-14">
        <h2 className="text-h3">Sample chapters</h2>
        <p className="text-small mt-2 text-ink-muted">
          These names demonstrate the interface and are not an official syllabus.
        </p>
        <ol className="mt-6 grid gap-3 md:grid-cols-2">
          {subject.chapters.map((chapter, index) => (
            <li key={chapter.id} className="surface flex items-start gap-4 p-5">
              <span className="font-mono text-caption text-ink-muted">
                {String(index + 1).padStart(2, '0')}
              </span>
              <div>
                <h3 className="text-body font-medium">{chapter.name}</h3>
                <p className="text-small mt-1 text-ink-muted">{chapter.focus}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild>
            <Link href={`/practice/${subject.id}`}>Practise this subject</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/tests">Take a mixed demo test</Link>
          </Button>
        </div>
      </Container>
    </>
  );
}
