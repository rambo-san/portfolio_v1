import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  const hostname = request.headers.get('host') || '';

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
      return NextResponse.rewrite(url);
    }
  }

  return NextResponse.next();
}

export const middleware = proxy;
export default proxy;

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
    '/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|mp3|wav|ogg)).*)',
  ],
};
