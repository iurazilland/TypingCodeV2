import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { createServiceClient } from '@/lib/supabase/admin';
import { B2B_MIN_SEATS } from '@/lib/billing/plans';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const orgName = String(body?.orgName || '').trim();
    const orgType = ['school', 'academy', 'company', 'government'].includes(body?.orgType)
      ? body.orgType
      : 'academy';
    const contactName = String(body?.contactName || '').trim();
    const contactEmail = String(body?.contactEmail || '').trim();
    const contactPhone = body?.contactPhone ? String(body.contactPhone).trim().slice(0, 40) : null;
    const seats = Math.max(B2B_MIN_SEATS, Math.min(10000, Number(body?.seats) || B2B_MIN_SEATS));
    const billingCycle = body?.billingCycle === 'monthly' ? 'monthly' : 'yearly';
    const message = body?.message ? String(body.message).trim().slice(0, 1000) : null;

    if (!orgName || !contactName || !contactEmail || !contactEmail.includes('@')) {
      return NextResponse.json(
        { error: '기관명, 담당자명, 유효한 이메일을 모두 입력해주세요.' },
        { status: 400 }
      );
    }

    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    const writer = createServiceClient() || supabase;
    const { data, error } = await writer
      .from('b2b_inquiries')
      .insert({
        user_id: user?.id ?? null,
        org_name: orgName.slice(0, 100),
        org_type: orgType,
        contact_name: contactName.slice(0, 60),
        contact_email: contactEmail.slice(0, 120),
        contact_phone: contactPhone,
        seats,
        billing_cycle: billingCycle,
        message,
        status: 'new',
      })
      .select('id, created_at')
      .single();

    if (error) {
      return NextResponse.json(
        { error: `문의 접수 중 오류가 발생했습니다: ${error.message}` },
        { status: 500 }
      );
    }

    return NextResponse.json({ ok: true, inquiryId: data?.id });
  } catch (err: any) {
    return NextResponse.json(
      { error: err?.message || '잘못된 요청입니다.' },
      { status: 400 }
    );
  }
}
