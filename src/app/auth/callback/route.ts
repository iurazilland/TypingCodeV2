import { NextResponse, type NextRequest } from 'next/server';
import { createServerClient } from '@supabase/ssr';
import type { EmailOtpType } from '@supabase/supabase-js';
import { getSupabaseEnv } from '@/lib/supabase/env';
import { toSessionCookieOptions } from '@/lib/supabase/sessionCookie';

function sanitizeNextPath(rawNext: string | null): string {
  if (!rawNext || !rawNext.startsWith('/') || rawNext.startsWith('//')) {
    return '/languages';
  }
  return rawNext;
}

export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get('code');
  const tokenHash = searchParams.get('token_hash');
  const type = searchParams.get('type') as EmailOtpType | null;
  const nextPath = sanitizeNextPath(searchParams.get('next'));

  const redirectTo = new URL(nextPath, origin);
  const response = NextResponse.redirect(redirectTo);

  const { url, key } = getSupabaseEnv();
  const supabase = createServerClient(url, key, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet, headers) {
        cookiesToSet.forEach(({ name, value, options }) => {
          response.cookies.set(name, value, toSessionCookieOptions(options));
        });
        Object.entries(headers).forEach(([headerKey, headerVal]) => {
          response.headers.set(headerKey, headerVal);
        });
      },
    },
  });

  if (code) {
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      return response;
    }
  } else if (tokenHash && type) {
    const { error } = await supabase.auth.verifyOtp({
      type,
      token_hash: tokenHash,
    });
    if (!error) {
      return response;
    }
  }

  const errorUrl = new URL('/login?error=oauth', origin);
  return NextResponse.redirect(errorUrl);
}
