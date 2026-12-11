import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';
import { getSupabaseEnv, isSupabaseConfigured } from './env';
import {
  BROWSER_SESSION_MARKER_COOKIE,
  toSessionCookieOptions,
} from './sessionCookie';

const LOCAL_GUEST_ALLOWED_PREFIXES = [
  '/practice',
  '/problems',
  '/code-typing',
  '/challenges',
  '/compiler',
];

const PROTECTED_PREFIXES = [...LOCAL_GUEST_ALLOWED_PREFIXES, '/profile'];

const LOCAL_HOSTNAMES = new Set(['localhost', '127.0.0.1', '::1', '[::1]']);

function isLocalServerRequest(request: NextRequest): boolean {
  if (process.env.NODE_ENV === 'development') return true;
  if (process.env.VERCEL) return false;
  const host = (request.nextUrl.hostname || '').toLowerCase();
  return LOCAL_HOSTNAMES.has(host) || host.endsWith('.local');
}

function isLocalGuestAllowedPathname(pathname: string): boolean {
  return LOCAL_GUEST_ALLOWED_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );
}

export function isProtectedPathname(pathname: string): boolean {
  return PROTECTED_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );
}

function copySupabaseCookies(from: NextResponse, to: NextResponse): NextResponse {
  from.cookies.getAll().forEach((cookie) => {
    to.cookies.set(toSessionCookieOptions(cookie));
  });
  for (const header of ['cache-control', 'expires', 'pragma']) {
    const val = from.headers.get(header);
    if (val) {
      to.headers.set(header, val);
    }
  }
  return to;
}

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request });

  if (!isSupabaseConfigured()) {
    return supabaseResponse;
  }

  const { url, key } = getSupabaseEnv();

  const supabase = createServerClient(url, key, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet, headers) {
        cookiesToSet.forEach(({ name, value }) => {
          request.cookies.set(name, value);
        });
        supabaseResponse = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) => {
          supabaseResponse.cookies.set(name, value, toSessionCookieOptions(options));
        });
        Object.entries(headers).forEach(([headerKey, headerVal]) => {
          supabaseResponse.headers.set(headerKey, headerVal);
        });
      },
    },
  });

  // Verify JWT signature via getClaims() — never trust getSession() on server.
  const { data } = await supabase.auth.getClaims();
  const claims = data?.claims;

  // Convert any legacy 400-day persistent Supabase cookies into browser-session cookies immediately
  if (claims && request.cookies.get(BROWSER_SESSION_MARKER_COOKIE)?.value !== '1') {
    const alreadySet = new Set(supabaseResponse.cookies.getAll().map((c) => c.name));
    const secure = request.nextUrl.protocol === 'https:';
    request.cookies.getAll().forEach((c) => {
      if (c.name.startsWith('sb-') && !alreadySet.has(c.name)) {
        supabaseResponse.cookies.set(c.name, c.value, {
          path: '/',
          sameSite: 'lax',
          httpOnly: false,
          secure,
        });
      }
    });
    supabaseResponse.cookies.set(BROWSER_SESSION_MARKER_COOKIE, '1', {
      path: '/',
      sameSite: 'lax',
      httpOnly: true,
      secure,
    });
  }

  const { pathname, search } = request.nextUrl;

  const allowLocalGuest =
    isLocalServerRequest(request) && isLocalGuestAllowedPathname(pathname);

  if (!claims && isProtectedPathname(pathname) && !allowLocalGuest) {
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname = '/login';
    redirectUrl.search = '';
    redirectUrl.searchParams.set('next', `${pathname}${search}`);

    return copySupabaseCookies(supabaseResponse, NextResponse.redirect(redirectUrl));
  }

  if (claims && pathname === '/login' && request.nextUrl.searchParams.get('mode') !== 'reset') {
    const rawNext = request.nextUrl.searchParams.get('next');
    const safeNext =
      rawNext && rawNext.startsWith('/') && !rawNext.startsWith('//')
        ? rawNext
        : '/languages';
    const targetUrl = new URL(safeNext, request.url);
    return copySupabaseCookies(supabaseResponse, NextResponse.redirect(targetUrl));
  }

  return supabaseResponse;
}
