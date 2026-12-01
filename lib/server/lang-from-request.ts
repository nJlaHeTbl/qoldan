import { LANG_COOKIE, parseLang, type Lang } from '@/lib/ui-copy';

/**
 * Interface language for API route handlers, read from the Cookie header of the Request (Russian by default).
 * Separate from request-lang.ts on purpose: no `next/headers`, so route tests can load it directly.
 */
export function langFromRequest(request: Request): Lang {
  const header = request.headers.get('cookie') || '';
  const match = header.split(/;\s*/).find((part) => part.startsWith(`${LANG_COOKIE}=`));
  return parseLang(match ? decodeURIComponent(match.slice(LANG_COOKIE.length + 1)) : undefined);
}
