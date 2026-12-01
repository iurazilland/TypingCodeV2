import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { createServiceClient } from '@/lib/supabase/admin';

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
    const subscriptionId = String(body?.subscriptionId || '').trim();
    if (!subscriptionId) {
      return NextResponse.json({ error: 'subscriptionId가 필요합니다.' }, { status: 400 });
    }

    const service = createServiceClient();
    if (!service) {
      return NextResponse.json({ error: '서버 결제 환경변수가 설정되지 않았습니다.' }, { status: 500 });
    }

    const { data: sub, error } = await service
      .from('subscriptions')
      .select('id, user_id, org_id, status')
      .eq('id', subscriptionId)
      .maybeSingle();

    if (error || !sub) {
      return NextResponse.json({ error: '구독 정보를 찾을 수 없습니다.' }, { status: 404 });
    }

    if (sub.user_id !== user.id) {
      return NextResponse.json({ error: '본인의 구독만 해지 예약할 수 있습니다.' }, { status: 403 });
    }

    const { error: updErr } = await service
      .from('subscriptions')
      .update({ cancel_at_period_end: true })
      .eq('id', sub.id);

    if (updErr) {
      return NextResponse.json({ error: updErr.message }, { status: 500 });
    }

    return NextResponse.json({ ok: true, cancelAtPeriodEnd: true });
  } catch (err: any) {
    return NextResponse.json(
      { error: err?.message || '구독 해지 처리에 실패했습니다.' },
      { status: 500 }
    );
  }
}
