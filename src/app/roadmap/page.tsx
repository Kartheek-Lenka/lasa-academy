import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHeader } from '@/components/PageHeader';
import { Reveal } from '@/components/Reveal';
import { Container } from '@/components/primitives/Container';
import { Button } from '@/components/ui/button';
import { roadmapSteps } from '@/lib/data/catalog';

export const metadata: Metadata = {
  title: 'Study roadmap',
  description: 'A repeatable baseline, practise, test and review loop.',
};

export default function RoadmapPage() {
  return (
    <>
      <PageHeader
        eyebrow="Roadmap"
        title="A loop you can repeat"
        description="No mystery system. Four steps, each with a visible output you can check."
        crumbs={[{ label: 'Roadmap' }]}
      />
      <Container className="py-14">
        <ol className="mx-auto max-w-3xl space-y-4">
          {roadmapSteps.map((step, index) => (
            <Reveal
              as="li"
              key={step.phase}
              delay={index * 0.08}
              className="surface flex gap-6 p-6 md:p-8"
            >
              <span className="font-mono text-small text-ink-muted">{step.phase}</span>
              <div>
                <h2 className="text-h3">{step.title}</h2>
                <p className="text-small mt-3 text-ink-muted">{step.description}</p>
              </div>
            </Reveal>
          ))}
        </ol>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Button asChild>
            <Link href="/tests">Start with a baseline test</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/practice">Go straight to practice</Link>
          </Button>
        </div>
      </Container>
    </>
  );
}
