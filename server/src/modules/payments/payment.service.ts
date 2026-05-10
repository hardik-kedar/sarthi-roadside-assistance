import { Payment } from './payment.model.js';

export async function createPaymentOrder(userId: string, payload: unknown) {
  return {
    userId,
    payload,
    providerOrderId: null,
    message: 'Payment order scaffolded'
  };
}

export async function handlePaymentWebhook(_payload: unknown) {
  return Payment;
}
