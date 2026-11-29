import type { Metadata } from 'next';
import Link from 'next/link';
import { BookOpen } from 'lucide-react';
import { PageHeader } from '@/components/PageHeader';
import { Reveal } from '@/components/Reveal';
import { SubjectChip } from '@/components/SubjectChip';
import { Button } from '@/components/ui/button';
import { Card, CardDescription, CardTitle } from '@/components/ui/card';
import { Container } from '@/components/primitives/Container';
import { materialEntries } from '@/lib/data/library';

export const metadata: Metadata = {
  title: 'Study materials',
  description: 'Sample notes, chapter maps and practice material for the local demo.',
};

export default function MaterialsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Study materials"
        title="Everything you need, in one place"
        description="Sample notes, chapter maps and review views. Official syllabus details stay as placeholders until they are confirmed."
        crumbs={[{ label: 'Materials' }]}
      />
      <Container className="py-10 md:py-12">
        <div className="grid gap-4 md:grid-cols-2">
          {materialEntries.map((material, index) => (
            <Reveal key={material.id} delay={index * 0.05}>
              <Card className="h-full">
                <div className="flex items-start justify-between gap-4">
                  <SubjectChip label={material.kind} tone={material.tone} />
                  <BookOpen size={18} aria-hidden="true" className="text-ink-muted" />
                </div>
                <CardTitle className="mt-5">{material.title}</CardTitle>
                <CardDescription className="mt-3">{material.description}</CardDescription>
                <Button asChild variant="outline" size="sm" className="mt-6">
                  <Link href={material.href}>Open material</Link>
                </Button>
              </Card>
            </Reveal>
          ))}
        </div>
      </Container>
    </>
  );
}
