import { NextRequest, NextResponse } from 'next/server';
import { createServiceClient } from '@/lib/supabase/admin';
import { getPaymentProvider } from '@/lib/billing/provider';

/**
 * Idempotent PG Webhook Receiver.
 * Deduplicates incoming webhook events via public.webhook_events(event_id PK)
 * and updates public.payments / public.subscriptions safely.
 */
export async function POST(req: NextRequest) {
  try {
    const rawBody = await req.text();
    const provider = getPaymentProvider();
    const verified = await provider.verifyWebhook(rawBody, req.headers);

    if (!verified.valid || !verified.eventId) {
      return NextResponse.json({ error: 'Invalid webhook signature or payload' }, { status: 400 });
    }

    const service = createServiceClient();
    if (!service) {
      return NextResponse.json({ error: 'Service client unavailable' }, { status: 500 });
    }

    // Deduplicate event_id
    const { data: existing } = await service
      .from('webhook_events')
      .select('event_id')
      .eq('event_id', verified.eventId)
      .maybeSingle();

    if (existing) {
      return NextResponse.json({ ok: true, deduplicated: true });
    }

    await service.from('webhook_events').insert({
      event_id: verified.eventId,
      provider: provider.id,
      event_type: verified.eventType,
      status: 'processed',
      payload: verified.payload,
    });

    if (verified.orderId && verified.status) {
      const updates: Record<string, unknown> = {
        status: verified.status,
        raw_payload: verified.payload,
      };
      if (verified.status === 'refunded') {
        updates.refunded_at = new Date().toISOString();
      }
      const { data: payRow } = await service
        .from('payments')
        .update(updates)
        .eq('order_id', verified.orderId)
        .select('subscription_id')
        .maybeSingle();

      if (payRow?.subscription_id && (verified.status === 'refunded' || verified.status === 'canceled')) {
        await service
          .from('subscriptions')
          .update({ status: 'canceled' })
          .eq('id', payRow.subscription_id);
      }
    }

    return NextResponse.json({ ok: true, eventId: verified.eventId });
  } catch (err: any) {
    return NextResponse.json(
      { error: err?.message || 'Webhook processing error' },
      { status: 500 }
    );
  }
}
