import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { PageHeader } from '@/components/PageHeader';
import { Reveal } from '@/components/Reveal';
import { Container } from '@/components/primitives/Container';
import { Card, CardDescription, CardTitle } from '@/components/ui/card';
import { exams } from '@/lib/data/exams';
import { PLACEHOLDERS } from '@/lib/data/site';

export const metadata: Metadata = {
  title: 'Exam tracks',
  description: 'Choose a TG EAPCET, AP EAPCET or JEE Main practice track.',
};

export default function ExamsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Exam tracks"
        title="Pick the exam you are preparing for"
        description="Three tracks, one method. Official years and patterns are placeholders until confirmed from the notified source."
        crumbs={[{ label: 'Exams' }]}
      />
      <Container className="py-14">
        <div className="grid gap-5 md:grid-cols-3">
          {exams.map((exam, index) => (
            <Reveal key={exam.id} delay={index * 0.08}>
              <Link href={`/exams/${exam.id}`} className="block h-full no-underline">
                <Card glass className="h-full">
                  <p className="text-caption uppercase tracking-[0.14em] text-ink-muted">
                    {exam.region}
                  </p>
                  <CardTitle className="mt-4">{exam.name}</CardTitle>
                  <CardDescription className="mt-3">{exam.summary}</CardDescription>
                  <dl className="mt-6 space-y-2 text-small">
                    <div className="flex justify-between gap-3">
                      <dt className="text-ink-muted">Exam year</dt>
                      <dd className="m-0">{exam.year}</dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="text-ink-muted">Pattern</dt>
                      <dd className="m-0 text-right">{exam.officialPattern}</dd>
                    </div>
                  </dl>
                  <p className="text-small mt-6 flex items-center gap-2 text-link">
                    View track <ArrowRight size={16} aria-hidden="true" />
                  </p>
                </Card>
              </Link>
            </Reveal>
          ))}
        </div>
        <p className="text-caption mt-10 text-ink-muted">
          Lasa Academy is not affiliated with NTA, TGCHE or APSCHE. Exam details:{' '}
          {PLACEHOLDERS.official}.
        </p>
      </Container>
    </>
  );
}
