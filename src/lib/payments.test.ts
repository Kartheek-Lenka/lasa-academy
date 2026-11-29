import { describe, expect, it } from 'vitest';
import { demoPaymentProvider } from './payments';

describe('demo payment provider', () => {
  it('creates a local demo order without taking payment', () => {
    const { order, message } = demoPaymentProvider.createOrder('plus', '[YOUR PRICE]');

    expect(order).toMatchObject({
      planId: 'plus',
      amountLabel: '[YOUR PRICE]',
      status: 'demo-complete',
    });
    expect(order.id).toMatch(/^demo_/);
    expect(message).toContain('No payment was taken');
  });
});
