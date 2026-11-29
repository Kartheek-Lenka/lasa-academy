import type { Metadata } from 'next';
import Link from 'next/link';
import { FileText } from 'lucide-react';
import { PageHeader } from '@/components/PageHeader';
import { Reveal } from '@/components/Reveal';
import { Button } from '@/components/ui/button';
import { Card, CardDescription, CardTitle } from '@/components/ui/card';
import { Container } from '@/components/primitives/Container';
import { getExam } from '@/lib/data/exams';
import { paperEntries } from '@/lib/data/library';
import { PLACEHOLDERS } from '@/lib/data/site';

export const metadata: Metadata = {
  title: 'Previous question papers',
  description: 'Demo paper previews built from the local sample question bank.',
};

export default function PapersPage() {
  return (
    <>
      <PageHeader
        eyebrow="Previous papers"
        title="Previous papers, clearly labelled"
        description="Preview how past papers will sit beside your practice. Every entry here is a demo built from sample questions, not an official paper."
        crumbs={[{ label: 'Papers' }]}
      />
      <Container className="py-10 md:py-12">
        <div className="grid gap-4 md:grid-cols-2">
          {paperEntries.map((paper, index) => (
            <Reveal key={paper.id} delay={index * 0.05}>
              <Card className="h-full">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-caption text-ink-muted">
                      {getExam(paper.examId)?.shortName} ·{' '}
                      <span className="font-mono">{paper.year}</span>
                    </p>
                    <CardTitle className="mt-3">{paper.title}</CardTitle>
                  </div>
                  <FileText size={18} aria-hidden="true" className="text-ink-muted" />
                </div>
                <CardDescription className="mt-3">{paper.note}</CardDescription>
                <Button asChild variant="glass" size="sm" className="mt-6">
                  <Link href={`/tests/${paper.testId}`}>Open demo paper</Link>
                </Button>
              </Card>
            </Reveal>
          ))}
        </div>
        <p className="text-small mt-8 text-ink-muted">
          Verified papers can be added here once the year and pattern are confirmed from official
          notifications {PLACEHOLDERS.official}.
        </p>
      </Container>
    </>
  );
}
