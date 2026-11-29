import type { Metadata } from 'next';
import { PageHeader } from '@/components/PageHeader';
import { Container } from '@/components/primitives/Container';

export const metadata: Metadata = {
  title: 'Privacy',
  robots: { index: false, follow: false },
};

const sections = [
  {
    title: 'What the local demo stores',
    body: 'In this build, profile choices, practice answers, test attempts and demo orders are stored only in your browser localStorage. Nothing is sent to a server and no analytics are loaded.',
  },
  {
    title: 'What you control',
    body: 'You can clear all locally stored demo data from the Profile page. Signing out of the local demo session does not by itself clear localStorage.',
  },
  {
    title: 'Before public release',
    body: 'A production privacy notice must be written against the real data flows, retention period, hosting location, payment processor and contact address. Those details are not invented here.',
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Privacy"
        description="A plain description of what this local demo does with data. Not a production privacy notice."
        crumbs={[{ label: 'Privacy' }]}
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
