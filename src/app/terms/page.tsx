import type { Metadata } from 'next';
import { PageHeader } from '@/components/PageHeader';
import { Container } from '@/components/primitives/Container';

export const metadata: Metadata = {
  title: 'Terms',
  robots: { index: false, follow: false },
};

const sections = [
  {
    title: 'Demo only',
    body: 'This build exists to demonstrate the interface and learning loop. Practice questions, tests, lessons, prices and dates are samples or placeholders. No payment is taken.',
  },
  {
    title: 'No exam authority affiliation',
    body: 'Lasa Academy is not affiliated with NTA, TGCHE or APSCHE. Official exam facts must be confirmed from the relevant notification before publication.',
  },
  {
    title: 'Production terms',
    body: 'Binding terms, refund rules, service scope and jurisdiction must be drafted and reviewed with real business details. They are deliberately not invented in this demo.',
  },
];

export default function TermsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Terms"
        description="The boundaries of this local demo, stated plainly."
        crumbs={[{ label: 'Terms' }]}
      />
      <Container className="py-14">
        <div className="mx-auto max-w-3xl space-y-4">
          {sections.map((section) => (
            <section key={section.title} className="surface p-6 md:p-8">
              <h2 className="text-h3">{section.title}</h2>
              <p className="text-small mt-3 text-ink-muted">{section.body}</p>
            </section>
          ))}
          <p className="text-caption text-ink-muted">Effective date: [CONFIRM DATE]</p>
        </div>
      </Container>
    </>
  );
}
