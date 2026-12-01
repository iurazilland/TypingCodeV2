import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { createServiceClient } from '@/lib/supabase/admin';
import { BILLING_PLANS, type BillingCurrency, type PlanCode } from '@/lib/billing/plans';
import { getPaymentProvider } from '@/lib/billing/provider';

export async function POST(req: NextRequest) {
  try {
    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: '로그인이 필요합니다.' }, { status: 401 });
    }

    const body = await req.json();
    const orderId = String(body?.orderId || '').trim();
    const paymentKey = String(body?.paymentKey || '').trim();
    const clientAmount = Number(body?.amount);

    if (!orderId || !paymentKey) {
      return NextResponse.json({ error: 'orderId와 paymentKey가 필요합니다.' }, { status: 400 });
    }

    const service = createServiceClient();
    if (!service) {
      return NextResponse.json({ error: '서버 결제 환경변수가 설정되지 않았습니다.' }, { status: 500 });
    }

    const { data: paymentRow, error: fetchErr } = await service
      .from('payments')
      .select('*')
      .eq('order_id', orderId)
      .maybeSingle();

    if (fetchErr || !paymentRow) {
      return NextResponse.json({ error: '주문 정보를 찾을 수 없습니다.' }, { status: 404 });
    }

    if (paymentRow.user_id !== user.id) {
      return NextResponse.json({ error: '본인의 주문만 승인할 수 있습니다.' }, { status: 403 });
    }

    // Idempotent: already confirmed
    if (paymentRow.status === 'paid') {
      return NextResponse.json({ ok: true, alreadyPaid: true, subscriptionId: paymentRow.subscription_id });
    }

    // Strict server-side amount verification (prevents price tampering)
    if (Number.isFinite(clientAmount) && clientAmount !== Number(paymentRow.amount)) {
      return NextResponse.json(
        { error: '결제 금액이 서버 주문 금액과 일치하지 않습니다.' },
        { status: 400 }
      );
    }

    const provider = getPaymentProvider();
    const confirmRes = await provider.confirmPayment({
      orderId,
      paymentKey,
      expectedAmount: Number(paymentRow.amount),
      currency: paymentRow.currency as BillingCurrency,
    });

    if (!confirmRes.ok) {
      await service
        .from('payments')
        .update({
          status: 'failed',
          fail_reason: confirmRes.errorMessage || 'PG approval failed',
          raw_payload: confirmRes.rawPayload || {},
        })
        .eq('id', paymentRow.id);

      return NextResponse.json(
        { error: confirmRes.errorMessage || '결제 승인에 실패했습니다.' },
        { status: 402 }
      );
    }

    const plan = BILLING_PLANS[paymentRow.plan_code as PlanCode];
    const periodDays = plan?.periodDays || 30;
    const now = new Date();
    const isB2B = Boolean(paymentRow.org_id);

    // Extend existing active subscription if present, otherwise create a new one
    let existingQuery = service
      .from('subscriptions')
      .select('id, current_period_end')
      .in('status', ['active', 'trialing'])
      .gt('current_period_end', now.toISOString())
      .order('current_period_end', { ascending: false })
      .limit(1);

    existingQuery = isB2B
      ? existingQuery.eq('org_id', paymentRow.org_id)
      : existingQuery.eq('user_id', user.id);

    const { data: existingSubs } = await existingQuery;
    const existingSub = existingSubs?.[0];

    const baseDate = existingSub ? new Date(existingSub.current_period_end) : now;
    const newPeriodEnd = new Date(baseDate.getTime() + periodDays * 24 * 60 * 60 * 1000);

    let subscriptionId: string;
    if (existingSub) {
      const { error: subUpdErr } = await service
        .from('subscriptions')
        .update({
          plan_code: paymentRow.plan_code,
          status: 'active',
          seats: paymentRow.seats,
          current_period_end: newPeriodEnd.toISOString(),
          cancel_at_period_end: false,
          provider: confirmRes.provider,
        })
        .eq('id', existingSub.id);
      if (subUpdErr) throw subUpdErr;
      subscriptionId = existingSub.id;
    } else {
      const { data: createdSub, error: subInsErr } = await service
        .from('subscriptions')
        .insert({
          user_id: isB2B ? null : user.id,
          org_id: isB2B ? paymentRow.org_id : null,
          plan_code: paymentRow.plan_code,
          status: 'active',
          seats: paymentRow.seats,
          current_period_start: now.toISOString(),
          current_period_end: newPeriodEnd.toISOString(),
          cancel_at_period_end: false,
          provider: confirmRes.provider,
        })
        .select('id')
        .single();
      if (subInsErr || !createdSub) throw subInsErr || new Error('구독 생성 실패');
      subscriptionId = createdSub.id;
    }

    if (isB2B && paymentRow.org_id) {
      await service
        .from('organizations')
        .update({ max_seats: paymentRow.seats, is_active: true })
        .eq('id', paymentRow.org_id);
    }

    await service
      .from('payments')
      .update({
        status: 'paid',
        payment_key: confirmRes.paymentKey,
        receipt_url: confirmRes.receiptUrl ?? null,
        subscription_id: subscriptionId,
        paid_at: now.toISOString(),
        raw_payload: confirmRes.rawPayload || {},
      })
      .eq('id', paymentRow.id);

    return NextResponse.json({
      ok: true,
      subscriptionId,
      currentPeriodEnd: newPeriodEnd.toISOString(),
    });
  } catch (err: any) {
    return NextResponse.json(
      { error: err?.message || '결제 승인 처리 중 오류가 발생했습니다.' },
      { status: 500 }
    );
  }
}
