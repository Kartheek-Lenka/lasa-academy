'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Container } from '@/components/primitives/Container';
import { EmptyState } from '@/components/primitives/EmptyState';
import { Button } from '@/components/ui/button';
import { loadOrders, type DemoOrder } from '@/lib/demo-store';

export function OrdersClient() {
  const [orders, setOrders] = useState<DemoOrder[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setOrders(loadOrders());
    setReady(true);
  }, []);

  return (
    <Container className="py-12">
      <Breadcrumbs items={[{ label: 'Pricing', href: '/pricing' }, { label: 'Orders' }]} />
      <h1 className="text-hero mt-8">Demo orders</h1>
      <p className="text-body mt-4 text-ink-muted">
        These records are created by the local checkout. No payment was processed.
      </p>

      {!ready ? (
        <p className="text-small mt-10 text-ink-muted">Loading…</p>
      ) : orders.length === 0 ? (
        <EmptyState
          className="mt-10"
          title="No demo orders yet"
          description="Choose a plan to create a local order record."
          action={
            <Button asChild>
              <Link href="/pricing">View plans</Link>
            </Button>
          }
        />
      ) : (
        <ul className="mt-10 space-y-3">
          {orders.map((order) => (
            <li
              key={order.id}
              className="surface flex flex-wrap items-center justify-between gap-4 p-5"
            >
              <div>
                <p className="text-small font-medium">{order.planId}</p>
                <p className="text-caption mt-1 font-mono text-ink-muted">{order.id}</p>
              </div>
              <div className="text-right">
                <p className="text-small">{order.amountLabel}</p>
                <p className="text-caption mt-1 text-success">Demo complete</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </Container>
  );
}
