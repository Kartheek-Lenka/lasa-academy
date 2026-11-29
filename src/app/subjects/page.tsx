import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHeader } from '@/components/PageHeader';
import { Reveal } from '@/components/Reveal';
import { SubjectChip } from '@/components/SubjectChip';
import { Container } from '@/components/primitives/Container';
import { Card, CardDescription, CardTitle } from '@/components/ui/card';
import { subjects } from '@/lib/data/subjects';

export const metadata: Metadata = {
  title: 'Subjects',
  description: 'Physics, Chemistry and Mathematics practice labs.',
};

export default function SubjectsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Subjects"
        title="Three subjects. One clear view."
        description="Each lab shows what you recalled, not how long you studied. Chapter names below are samples for the demo interface."
        crumbs={[{ label: 'Subjects' }]}
      />
      <Container className="py-14">
        <div className="grid gap-5 md:grid-cols-3">
          {subjects.map((subject, index) => (
            <Reveal key={subject.id} delay={index * 0.08}>
              <Link href={`/subjects/${subject.id}`} className="block h-full no-underline">
                <Card className="h-full">
                  <SubjectChip label={`${subject.symbol} · ${subject.name}`} tone={subject.tone} />
                  <CardTitle className="mt-5">{subject.chapters.length} sample chapters</CardTitle>
                  <CardDescription className="mt-3">{subject.summary}</CardDescription>
                  <p className="text-small mt-6 text-link">Open subject →</p>
                </Card>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </>
  );
}
