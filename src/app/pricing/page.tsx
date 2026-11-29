import type { Metadata } from 'next';
import Link from 'next/link';
import { Check } from 'lucide-react';
import { PageHeader } from '@/components/PageHeader';
import { Reveal } from '@/components/Reveal';
import { Container } from '@/components/primitives/Container';
import { Card, CardDescription, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { plans } from '@/lib/data/catalog';
import { PLACEHOLDERS } from '@/lib/data/site';

export const metadata: Metadata = {
  title: 'Pricing',
  description: 'Plans with honest placeholder pricing.',
};

export default function PricingPage() {
  return (
    <>
      <PageHeader
        eyebrow="Pricing"
        title="Clear plans, honest placeholders"
        description="Paid prices are pending confirmation. The free path includes real practice and a demo test."
        crumbs={[{ label: 'Pricing' }]}
      />
      <Container className="py-14">
        <div className="grid gap-5 md:grid-cols-3">
          {plans.map((plan, index) => (
            <Reveal key={plan.id} delay={index * 0.08}>
              <Card
                glass={plan.featured}
                className={`h-full ${plan.featured ? 'border-primary' : ''}`}
              >
                {plan.featured && (
                  <p className="text-caption font-medium uppercase tracking-[0.14em] text-link">
                    Most useful
                  </p>
                )}
                <CardTitle className="mt-3">{plan.name}</CardTitle>
                <p className="text-h3 mt-5">{plan.price}</p>
                <CardDescription className="mt-2">{plan.summary}</CardDescription>
                <ul className="mt-6 space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex gap-2 text-small">
                      <Check
                        size={16}
                        aria-hidden="true"
                        className="mt-0.5 shrink-0 text-success"
                      />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button asChild className="mt-8" variant={plan.featured ? 'primary' : 'outline'}>
                  <Link href={`/checkout?plan=${plan.id}`}>
                    {plan.price === '₹0' ? 'Start free' : 'Continue'}
                  </Link>
                </Button>
              </Card>
            </Reveal>
          ))}
        </div>
        <p className="text-caption mt-10 text-ink-muted">
          Prices shown as {PLACEHOLDERS.price} are not quotes. Confirm before publishing publicly.
        </p>
      </Container>
    </>
  );
}
