import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHeader } from '@/components/PageHeader';
import { Reveal } from '@/components/Reveal';
import { Container } from '@/components/primitives/Container';
import { Card, CardDescription, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
  title: 'About',
  description: 'Why Lasa Academy exists and what it refuses to claim.',
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="An honest view of preparation"
        description="Lasa is built around one idea: you deserve to know what is actually working before the exam does."
        crumbs={[{ label: 'About' }]}
      />
      <Container className="py-14">
        <Reveal>
          <p className="text-body max-w-[68ch] text-ink-muted">
            Students already have videos, notes and question banks. What they often lack is a calm,
            reliable signal about their own recall. Lasa turns small practice sessions into a clear
            chapter-by-chapter picture, without inventing ranks, scores or authority.
          </p>
        </Reveal>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {[
            [
              'Truth over theatre',
              'No fake toppers, ratings or statistics. Placeholders stay visible until real data exists.',
            ],
            ['Recall over coverage', 'Short checks show what you can use, not what you have seen.'],
            [
              'English, clearly',
              'This build uses one language so the interface stays simple and readable.',
            ],
          ].map(([title, body]) => (
            <Reveal key={title}>
              <Card>
                <CardTitle>{title}</CardTitle>
                <CardDescription className="mt-3">{body}</CardDescription>
              </Card>
            </Reveal>
          ))}
        </div>
        <div className="mt-10">
          <Button asChild>
            <Link href="/roadmap">See the method</Link>
          </Button>
        </div>
      </Container>
    </>
  );
}
