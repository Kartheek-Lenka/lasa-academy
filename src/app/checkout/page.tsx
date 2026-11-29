import type { Metadata } from 'next';
import { CheckoutClient } from '@/features/checkout/CheckoutClient';
import { getPlan } from '@/lib/data/catalog';

export const metadata: Metadata = {
  title: 'Demo checkout',
  robots: { index: false, follow: false },
};

export default async function CheckoutPage({
  searchParams,
}: {
  searchParams: Promise<{ plan?: string }>;
}) {
  const { plan } = await searchParams;
  const selected = getPlan(plan ?? '') ?? getPlan('free');

  return (
    <CheckoutClient
      planId={selected?.id ?? 'free'}
      planName={selected?.name ?? 'Free'}
      amountLabel={selected?.price ?? '₹0'}
    />
  );
}
