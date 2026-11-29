import type { DemoOrder } from './demo-store';

export interface CheckoutResult {
  order: DemoOrder;
  message: string;
}

/**
 * Payment boundary. The local provider creates a demo order and never contacts
 * Razorpay. Production swaps in a signed order + verified webhook behind this
 * same interface.
 */
export interface PaymentProvider {
  createOrder(planId: string, amountLabel: string): CheckoutResult;
}

export const demoPaymentProvider: PaymentProvider = {
  createOrder(planId, amountLabel) {
    return {
      order: {
        id: `demo_${Date.now().toString(36)}`,
        planId,
        amountLabel,
        createdAt: new Date().toISOString(),
        status: 'demo-complete',
      },
      message: 'Demo checkout only. No payment was taken.',
    };
  },
};
