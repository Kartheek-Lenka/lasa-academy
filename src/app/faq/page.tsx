import type { Metadata } from 'next';
import { PageHeader } from '@/components/PageHeader';
import { Container } from '@/components/primitives/Container';
import { faqItems } from '@/lib/data/catalog';

export const metadata: Metadata = {
  title: 'FAQ',
  description: 'Honest answers about exams, demo data and payments.',
};

export default function FaqPage() {
  return (
    <>
      <PageHeader
        eyebrow="FAQ"
        title="Straight answers"
        description="What this local build does, what it does not, and what still needs confirmation."
        crumbs={[{ label: 'FAQ' }]}
      />
      <Container className="py-14">
        <div className="mx-auto max-w-3xl space-y-4">
          {faqItems.map((item) => (
            <details key={item.question} className="surface group p-6">
              <summary className="cursor-pointer text-body font-medium marker:text-link">
                {item.question}
              </summary>
              <p className="text-small mt-4 text-ink-muted">{item.answer}</p>
            </details>
          ))}
        </div>
      </Container>
    </>
  );
}
