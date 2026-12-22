import { NextResponse } from 'next/server';

const privatePrefixes = ['/dashboard', '/companion', '/trips', '/groups', '/passport', '/memory', '/profile', '/settings', '/saved', '/subscription', '/admin', '/offline/settings', '/onboarding', '/verify-email', '/forgot-password', '/reset-password', '/login', '/register'];
export function middleware(request) {
  const path = request.nextUrl.pathname;
  if (privatePrefixes.some((prefix) => path === prefix || path.startsWith(`${prefix}/`))) {
    const response = NextResponse.next();
    response.headers.set('X-Robots-Tag', 'noindex, nofollow, noarchive');
    return response;
  }
  return NextResponse.next();
}
export const config = { matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'] };
