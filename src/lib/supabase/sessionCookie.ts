export const BROWSER_SESSION_MARKER_COOKIE = 'tc_sc';

export interface CookieLikeOptions {
  domain?: string;
  expires?: Date | number;
  httpOnly?: boolean;
  maxAge?: number;
  path?: string;
  sameSite?: true | false | 'lax' | 'strict' | 'none' | 'Lax' | 'Strict' | 'None';
  secure?: boolean;
  priority?: 'low' | 'medium' | 'high';
  partitioned?: boolean;
}

/**
 * Strips persistent cookie lifetimes (`maxAge` / `expires`) so Supabase auth cookies
 * become browser-session cookies that automatically expire when the browser closes.
 * Explicit deletions (`maxAge <= 0`) are preserved untouched.
 */
export function toSessionCookieOptions<T extends CookieLikeOptions | undefined>(
  options: T
): T {
  if (!options) return options;
  if (typeof options.maxAge === 'number' && options.maxAge <= 0) {
    return options;
  }
  const next = { ...options };
  delete next.maxAge;
  delete next.expires;
  return next;
}

export function getBrowserCookies(): { name: string; value: string }[] {
  if (typeof document === 'undefined' || !document.cookie) return [];
  const list: { name: string; value: string }[] = [];
  const pairs = document.cookie.split(';');
  for (const pair of pairs) {
    const idx = pair.indexOf('=');
    if (idx <= 0) continue;
    const name = pair.slice(0, idx).trim();
    let value = pair.slice(idx + 1).trim();
    if (value.startsWith('"') && value.endsWith('"')) {
      value = value.slice(1, -1);
    }
    try {
      value = decodeURIComponent(value);
    } catch {
      // Keep raw value if not URI-encoded
    }
    list.push({ name, value });
  }
  return list;
}

export function setBrowserSessionCookies(
  cookiesToSet: { name: string; value: string; options?: CookieLikeOptions }[]
): void {
  if (typeof document === 'undefined') return;
  for (const { name, value, options } of cookiesToSet) {
    const opts = toSessionCookieOptions(options);
    const parts = [`${name}=${encodeURIComponent(value)}`];
    parts.push(`Path=${opts?.path || '/'}`);
    if (opts?.domain) {
      parts.push(`Domain=${opts.domain}`);
    }
    if (typeof opts?.maxAge === 'number' && opts.maxAge <= 0) {
      parts.push('Max-Age=0');
    }
    if (opts?.sameSite) {
      const s = opts.sameSite === true ? 'Strict' : String(opts.sameSite);
      parts.push(`SameSite=${s.charAt(0).toUpperCase()}${s.slice(1).toLowerCase()}`);
    }
    if (opts?.secure) {
      parts.push('Secure');
    }
    document.cookie = parts.join('; ');
  }
}
