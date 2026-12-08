import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { getSupabaseEnv } from './env';
import { toSessionCookieOptions } from './sessionCookie';

export function createClient() {
  const cookieStore = cookies();
  const { url, key } = getSupabaseEnv();

  return createServerClient(url, key, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) => {
            cookieStore.set(name, value, toSessionCookieOptions(options));
          });
        } catch {
          // Server Components cannot write cookies directly; middleware refreshes them.
        }
      },
    },
  });
}

