import { ACCESS_TOKEN_COOKIE } from '@e30alex/insuretech-insurance-core-client/helpers/constants';
import { PROTECTED_ROUTES } from '@e30alex/insuretech-insurance-core-client/helpers/routes';
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname, origin } = request.nextUrl;

  const referer = request.headers.get('referer');

  // Check if user has auth cookies
  const accessToken = request.cookies.get(ACCESS_TOKEN_COOKIE);

  const isAuthenticated = !!accessToken;

  // Redirect unauthenticated users from protected routes
  if (
    PROTECTED_ROUTES.some(route => pathname.startsWith(route)) &&
    !isAuthenticated
  ) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  // Redirect authenticated users away from login and register
  if ((pathname === '/login' || pathname === '/register') && isAuthenticated) {
    if (referer) {
      return NextResponse.redirect(
        new URL(referer.replace(origin, ''), request.url),
      );
    } else {
      return NextResponse.redirect(new URL('/', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
