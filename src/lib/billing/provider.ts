import type { BillingCurrency, PaymentProviderId, PlanCode } from './plans';

export interface CheckoutSessionInput {
  orderId: string;
  planCode: PlanCode;
  amount: number;
  currency: BillingCurrency;
  seats: number;
  customerEmail?: string | null;
  customerName?: string | null;
}

export interface CheckoutSessionResult {
  provider: PaymentProviderId;
  orderId: string;
  amount: number;
  currency: BillingCurrency;
  mode: 'mock' | 'redirect' | 'sdk';
  checkoutUrl?: string;
  clientPayload?: Record<string, unknown>;
}

export interface ConfirmPaymentInput {
  orderId: string;
  paymentKey: string;
  expectedAmount: number;
  currency: BillingCurrency;
}

export interface ConfirmPaymentResult {
  ok: boolean;
  provider: PaymentProviderId;
  paymentKey: string;
  receiptUrl?: string;
  rawPayload?: Record<string, unknown>;
  errorMessage?: string;
}

export interface WebhookVerifyResult {
  valid: boolean;
  eventId: string;
  eventType: string;
  orderId?: string;
  status?: 'paid' | 'canceled' | 'refunded' | 'failed';
  payload: Record<string, unknown>;
}

export interface PaymentProvider {
  readonly id: PaymentProviderId;
  createCheckout(input: CheckoutSessionInput): Promise<CheckoutSessionResult>;
  confirmPayment(input: ConfirmPaymentInput): Promise<ConfirmPaymentResult>;
  verifyWebhook(rawBody: string, headers: Headers): Promise<WebhookVerifyResult>;
}

/**
 * Built-in test/mock provider used before real PG (Toss Payments / PortOne / Stripe) keys are configured.
 * Swap PAYMENT_PROVIDER env var and register the real adapter below once PG onboarding finishes.
 */
class MockPaymentProvider implements PaymentProvider {
  readonly id: PaymentProviderId = 'mock';

  async createCheckout(input: CheckoutSessionInput): Promise<CheckoutSessionResult> {
    return {
      provider: 'mock',
      orderId: input.orderId,
      amount: input.amount,
      currency: input.currency,
      mode: 'mock',
      clientPayload: {
        mockPaymentKey: `mock_pay_${input.orderId}`,
      },
    };
  }

  async confirmPayment(input: ConfirmPaymentInput): Promise<ConfirmPaymentResult> {
    return {
      ok: true,
      provider: 'mock',
      paymentKey: input.paymentKey || `mock_pay_${input.orderId}`,
      receiptUrl: undefined,
      rawPayload: {
        mode: 'mock',
        orderId: input.orderId,
        amount: input.expectedAmount,
        currency: input.currency,
        confirmedAt: new Date().toISOString(),
      },
    };
  }

  async verifyWebhook(rawBody: string): Promise<WebhookVerifyResult> {
    let parsed: Record<string, unknown> = {};
    try {
      parsed = JSON.parse(rawBody || '{}');
    } catch {
      return { valid: false, eventId: '', eventType: 'invalid_json', payload: {} };
    }
    const eventId = String(parsed.eventId || parsed.id || `mock_evt_${Date.now()}`);
    const eventType = String(parsed.eventType || parsed.type || 'payment.updated');
    const orderId = parsed.orderId ? String(parsed.orderId) : undefined;
    const status = parsed.status as WebhookVerifyResult['status'];
    return {
      valid: true,
      eventId,
      eventType,
      orderId,
      status,
      payload: parsed,
    };
  }
}

/**
 * Factory returning the active payment provider.
 * Future real PG integration (Toss Payments / PortOne V2 / Stripe):
 * implement PaymentProvider in a dedicated adapter and switch on process.env.PAYMENT_PROVIDER.
 */
export function getPaymentProvider(): PaymentProvider {
  const configured = (process.env.PAYMENT_PROVIDER || 'mock').toLowerCase();
  switch (configured) {
    case 'mock':
    default:
      return new MockPaymentProvider();
  }
}
