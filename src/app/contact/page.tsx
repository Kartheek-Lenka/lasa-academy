import type { Metadata } from 'next';
import { PageHeader } from '@/components/PageHeader';
import { Container } from '@/components/primitives/Container';
import { ContactForm } from '@/features/contact/ContactForm';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Contact the Lasa Academy team once real contact details are confirmed.',
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Say something concrete"
        description="This local demo does not send email. The form shows the intended flow until verified contact details are published."
        crumbs={[{ label: 'Contact' }]}
      />
      <Container className="py-14">
        <div className="grid gap-8 md:grid-cols-[1fr_1fr]">
          <ContactForm />
          <div className="surface h-fit p-6 md:p-8">
            <h2 className="text-h3">Before publishing</h2>
            <p className="text-small mt-3 text-ink-muted">
              Replace this panel with verified contact details. No phone number, address or email is
              invented in this build.
            </p>
            <dl className="mt-6 space-y-3 text-small">
              <div className="flex justify-between gap-4">
                <dt className="text-ink-muted">Email</dt>
                <dd className="m-0">[CONFIRM CONTACT DETAILS]</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-ink-muted">Response time</dt>
                <dd className="m-0">[CONFIRM CONTACT DETAILS]</dd>
              </div>
            </dl>
          </div>
        </div>
      </Container>
    </>
  );
}
