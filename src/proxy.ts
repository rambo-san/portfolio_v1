import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  const hostname = (request.headers.get('host') || '').toLowerCase().split(':')[0];
  const requestHeaders = new Headers(request.headers);
  // This internal marker selects presentation, never authorization.
  requestHeaders.set('x-app-surface',
    url.pathname === '/gift' || url.pathname.startsWith('/gift/') || hostname.startsWith('gift.')
      ? 'gift' : 'portfolio');
  const options = { request: { headers: requestHeaders } };
  if (hostname.startsWith('gift.') && !/\.[a-z0-9]+$/i.test(url.pathname) &&
      !/^\/(?:api|_next)(?:\/|$)/.test(url.pathname) &&
      url.pathname !== '/gift' && !url.pathname.startsWith('/gift/')) {
    url.pathname = url.pathname === '/' ? '/gift' : `/gift${url.pathname}`;
    return NextResponse.rewrite(url, options);
  }

  // Check if request is coming from the wedding subdomain (e.g. anjanawedsjishnu.rambox.in, anjanawedsjishnu.localhost:3000, etc.)
  const isWeddingSubdomain =
    hostname.startsWith('anjanawedsjishnu.') ||
    hostname.startsWith('anjana-jishnu.') ||
    hostname.startsWith('wedding.');

  // If accessed via the subdomain and visiting root path '/'
  if (isWeddingSubdomain) {
    // Avoid rewriting static files, api routes, or if already on /anjanawedsjishnu
    if (
      url.pathname === '/' ||
      url.pathname === ''
    ) {
      url.pathname = '/anjanawedsjishnu';
      return NextResponse.rewrite(url, options);
    }
  }

  return NextResponse.next(options);
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - static assets with extensions (.png, .jpg, .jpeg, .svg, .webp, .mp3, .ico)
     */
    '/((?!api(?:/|$)|_next(?:/|$)|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|mp3|mp4|webm|wav|ogg|woff2?|ttf|otf|css|js|map)$).*)',
  ],
};
