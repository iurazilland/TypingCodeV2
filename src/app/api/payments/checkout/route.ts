import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { createServiceClient } from '@/lib/supabase/admin';
import {
  BILLING_PLANS,
  calculatePlanAmount,
  type BillingCurrency,
  type PlanCode,
} from '@/lib/billing/plans';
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
    const planCode = String(body?.planCode || '') as PlanCode;
    const currency: BillingCurrency = body?.currency === 'USD' ? 'USD' : 'KRW';
    const requestedSeats = Number(body?.seats) || 1;
    const orgId = typeof body?.orgId === 'string' && body.orgId.trim() ? body.orgId.trim() : null;

    if (!BILLING_PLANS[planCode] || planCode === 'free') {
      return NextResponse.json({ error: '유효한 유료 요금제를 선택해주세요.' }, { status: 400 });
    }

    const { amount, seats, plan } = calculatePlanAmount(planCode, currency, requestedSeats);
    if (plan.audience === 'b2b' && !orgId) {
      return NextResponse.json(
        { error: 'B2B 결제는 연결된 기관(Organization) ID가 필요합니다.' },
        { status: 400 }
      );
    }

    const service = createServiceClient();
    if (!service) {
      return NextResponse.json(
        { error: '서버 결제 환경변수(SUPABASE_SERVICE_ROLE_KEY)가 설정되지 않았습니다.' },
        { status: 500 }
      );
    }

    const orderId = `TC_${Date.now()}_${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
    const provider = getPaymentProvider();

    const { error: insertErr } = await service.from('payments').insert({
      order_id: orderId,
      user_id: user.id,
      org_id: plan.audience === 'b2b' ? orgId : null,
      plan_code: plan.code,
      seats,
      amount,
      currency,
      status: 'pending',
      provider: provider.id,
    });

    if (insertErr) {
      return NextResponse.json(
        { error: `주문 생성 실패: ${insertErr.message}` },
        { status: 500 }
      );
    }

    const session = await provider.createCheckout({
      orderId,
      planCode: plan.code,
      amount,
      currency,
      seats,
      customerEmail: user.email,
      customerName:
        (typeof user.user_metadata?.name === 'string' && user.user_metadata.name) ||
        user.email?.split('@')[0],
    });

    return NextResponse.json({ ok: true, session });
  } catch (err: any) {
    return NextResponse.json(
      { error: err?.message || '결제 세션 생성에 실패했습니다.' },
      { status: 400 }
    );
  }
}
