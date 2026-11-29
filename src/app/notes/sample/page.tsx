import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHeader } from '@/components/PageHeader';
import { Container } from '@/components/primitives/Container';
import { Button } from '@/components/ui/button';
import SampleNote from '../../../content/notes/sample.mdx';

export const metadata: Metadata = {
  title: 'Sample note',
  robots: { index: false, follow: false },
};

export default function SampleNotePage() {
  return (
    <>
      <PageHeader
        eyebrow="MDX + KaTeX"
        title="Sample chapter note"
        description="A rendering demo for the note system. Content is illustrative, not from an official syllabus."
        crumbs={[{ label: 'Subjects', href: '/subjects' }, { label: 'Sample note' }]}
      />
      <Container className="py-14">
        <article className="surface prose-note p-6 md:p-10">
          <SampleNote />
        </article>
        <div className="mt-8">
          <Button asChild variant="outline">
            <Link href="/practice">Test this idea</Link>
          </Button>
        </div>
      </Container>
    </>
  );
}
