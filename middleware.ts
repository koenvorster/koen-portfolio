import { NextResponse, type NextFetchEvent, type NextRequest } from 'next/server';
import { withAuth } from 'next-auth/middleware';
import {
  getLocalizedPath,
  getLocaleFromPathname,
  getPreferredLocale,
  isPublicPath,
  localeHeaderName,
} from '@/lib/locale-routing';

const adminAuthMiddleware = withAuth({
  pages: {
    signIn: '/auth/signin',
  },
});

export default function middleware(request: NextRequest, event: NextFetchEvent) {
  const { pathname } = request.nextUrl;

  if (pathname.startsWith('/admin')) {
    return adminAuthMiddleware(request as Parameters<typeof adminAuthMiddleware>[0], event);
  }

  if (!isPublicPath(pathname)) {
    return NextResponse.next();
  }

  const localeFromPath = getLocaleFromPathname(pathname);

  if (!localeFromPath) {
    const preferredLocale = getPreferredLocale(request.cookies.get('locale')?.value);
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname = getLocalizedPath(pathname, preferredLocale);

    const response = NextResponse.redirect(redirectUrl);
    response.cookies.set('locale', preferredLocale, {
      path: '/',
      maxAge: 60 * 60 * 24 * 365,
      sameSite: 'lax',
    });

    return response;
  }

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set(localeHeaderName, localeFromPath);

  const response = NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });

  response.headers.set('Content-Language', localeFromPath);
  response.cookies.set('locale', localeFromPath, {
    path: '/',
    maxAge: 60 * 60 * 24 * 365,
    sameSite: 'lax',
  });

  return response;
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)'],
};

