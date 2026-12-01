import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { createServiceClient } from '@/lib/supabase/admin';

export const dynamic = 'force-dynamic';

function extractClientIp(req: NextRequest): string {
  const forwarded = req.headers.get('x-forwarded-for');
  if (forwarded) {
    const first = forwarded.split(',')[0]?.trim();
    if (first) return first;
  }
  const realIp = req.headers.get('x-real-ip')?.trim();
  if (realIp) return realIp;
  return '127.0.0.1';
}

/**
 * B2B Same-IP Access Policy Endpoint.
 * - While billing_settings.b2b_block_same_ip_enabled is FALSE (default during test period),
 *   immediately returns { allowed: true, enforced: false } without blocking anyone.
 * - When turned ON in /admin (or per-organization block_same_ip = true), checks whether
 *   another active account in the same B2B organization is concurrently connected from the same IP
 *   within the active 10-minute window.
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const trackId = typeof body?.trackId === 'string' ? body.trackId : null;
    const ip = extractClientIp(req);

    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ allowed: true, enforced: false, ip });
    }

    const service = createServiceClient();
    if (!service) {
      return NextResponse.json({ allowed: true, enforced: false, ip });
    }

    const { data: settings, error: settingsErr } = await service
      .from('billing_settings')
      .select('b2b_block_same_ip_enabled')
      .eq('id', 1)
      .maybeSingle();

    if (settingsErr || !settings) {
      return NextResponse.json({ allowed: true, enforced: false, ip });
    }

    // Check user's active B2B organization membership via RPC
    const { data: ent } = await supabase.rpc('get_my_entitlement');
    const orgSub = ent?.org_subscription as { org_id?: string; block_same_ip?: boolean } | null;
    const orgId = orgSub?.org_id ?? null;

    const shouldEnforce =
      Boolean(settings.b2b_block_same_ip_enabled) || Boolean(orgSub?.block_same_ip);

    // Record heartbeat even while non-enforcing if user belongs to a B2B org
    if (orgId) {
      await service.from('active_course_sessions').upsert(
        {
          user_id: user.id,
          org_id: orgId,
          ip_address: ip,
          track_id: trackId,
          last_seen_at: new Date().toISOString(),
        },
        { onConflict: 'user_id' }
      );
    }

    if (!shouldEnforce || !orgId) {
      return NextResponse.json({ allowed: true, enforced: false, ip });
    }

    // Enforcement active: check if another user in the same org is active from the same IP within 10 mins
    const cutoffIso = new Date(Date.now() - 10 * 60 * 1000).toISOString();
    const { data: conflicts } = await service
      .from('active_course_sessions')
      .select('user_id')
      .eq('org_id', orgId)
      .eq('ip_address', ip)
      .neq('user_id', user.id)
      .gte('last_seen_at', cutoffIso)
      .limit(1);

    if (conflicts && conflicts.length > 0) {
      return NextResponse.json(
        {
          allowed: false,
          enforced: true,
          ip,
          reason: 'SAME_IP_CONCURRENT_BLOCK',
          message_ko:
            'B2B 동일 IP 중복 접속 차단 정책이 적용되어 있습니다. 다른 계정에서 동일 IP로 강좌를 이용 중입니다.',
          message_en:
            'B2B same-IP concurrent access is currently blocked because another account is active from this IP.',
        },
        { status: 403 }
      );
    }

    return NextResponse.json({ allowed: true, enforced: true, ip });
  } catch {
    return NextResponse.json({ allowed: true, enforced: false });
  }
}
