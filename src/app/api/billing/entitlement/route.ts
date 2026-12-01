import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { DEFAULT_ENTITLEMENT, type UserEntitlement } from '@/lib/billing/plans';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const supabase = createClient();
    const { data, error } = await supabase.rpc('get_my_entitlement');

    if (error || !data || typeof data !== 'object') {
      // Graceful fallback before billing SQL migration is applied
      return NextResponse.json({
        entitlement: DEFAULT_ENTITLEMENT,
        schemaReady: false,
      });
    }

    return NextResponse.json({
      entitlement: data as UserEntitlement,
      schemaReady: true,
    });
  } catch {
    return NextResponse.json({
      entitlement: DEFAULT_ENTITLEMENT,
      schemaReady: false,
    });
  }
}
