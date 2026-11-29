import type { Metadata } from 'next';
import { OrdersClient } from '@/features/checkout/OrdersClient';

export const metadata: Metadata = {
  title: 'Demo orders',
  robots: { index: false, follow: false },
};

export default function OrdersPage() {
  return <OrdersClient />;
}
