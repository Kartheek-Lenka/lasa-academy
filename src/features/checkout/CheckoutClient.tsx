'use client';

import { ShieldCheck } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Container } from '@/components/primitives/Container';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/Toast';
import { saveOrder } from '@/lib/demo-store';
import { demoPaymentProvider } from '@/lib/payments';

interface CheckoutClientProps {
  planId: string;
  planName: string;
  amountLabel: string;
}

export function CheckoutClient({ planId, planName, amountLabel }: CheckoutClientProps) {
  const router = useRouter();
  const { toast } = useToast();
  const [pending, setPending] = useState(false);

  function handleCheckout() {
    setPending(true);
    const { order, message } = demoPaymentProvider.createOrder(planId, amountLabel);
    saveOrder(order);
    toast(message, 'success');
    router.push('/orders');
  }

  return (
    <Container className="py-12">
      <Breadcrumbs items={[{ label: 'Pricing', href: '/pricing' }, { label: 'Demo checkout' }]} />
      <h1 className="text-hero mt-8">Demo checkout</h1>
      <p className="text-body mt-4 text-ink-muted">
        This checkout creates a local order only. No card is requested and no payment is taken.
      </p>

      <div className="surface mt-8 max-w-xl p-6 md:p-8">
        <div className="flex items-center justify-between gap-4 border-b border-border pb-5">
          <div>
            <p className="text-caption text-ink-muted">Selected plan</p>
            <p className="text-h3 mt-2">{planName}</p>
          </div>
          <p className="text-h3">{amountLabel}</p>
        </div>
        <div className="mt-6 flex items-start gap-3 rounded-[var(--radius-control)] border border-border bg-bg-sunken p-4">
          <ShieldCheck size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-success" />
          <p className="text-small text-ink-muted">
            Production uses a Razorpay order with a verified webhook. This build keeps that boundary
            behind a provider interface so the swap does not touch the UI.
          </p>
        </div>
        <Button className="mt-6" onClick={handleCheckout} disabled={pending}>
          {pending ? 'Creating demo order…' : 'Complete demo checkout'}
        </Button>
      </div>
    </Container>
  );
}
