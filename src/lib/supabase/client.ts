import { createBrowserClient } from '@supabase/ssr';
import { getSupabaseEnv } from './env';
import { getBrowserCookies, setBrowserSessionCookies } from './sessionCookie';

export function createClient() {
  const { url, key } = getSupabaseEnv();
  return createBrowserClient(url, key, {
    cookies: {
      getAll() {
        return getBrowserCookies();
      },
      setAll(cookiesToSet) {
        setBrowserSessionCookies(cookiesToSet);
      },
    },
  });
}

