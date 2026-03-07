import { NextRequest, NextResponse } from 'next/server';
import { authMiddleware, redirectToHome } from 'next-firebase-auth-edge';
import { refreshCredentials } from 'next-firebase-auth-edge/lib/next/cookies';

import { clientConfig, serverConfig } from '@lib/firebase';

const PUBLIC_PATHS = ['/login', '/signup'];

const welcomePageSeenCookieName = 'ait_wel_sn';

const commonOptions = {
  apiKey: clientConfig.apiKey,
  cookieName: serverConfig.cookieName,
  cookieSignatureKeys: serverConfig.cookieSignatureKeys,
  cookieSerializeOptions: serverConfig.cookieSerializeOptions,
  serviceAccount: serverConfig.serviceAccount,
};

const setCSPHeadersToResponse = (response: NextResponse) => {
  const nonce = Buffer.from(crypto.randomUUID()).toString('base64');

  const cspHeader = `
    frame-ancestors 'none';
    script-src 'self' 'nonce-${nonce}' 'unsafe-eval' 'strict-dynamic';
`;
  // Replace newline characters and spaces
  const contentSecurityPolicyHeaderValue = cspHeader
    .replace(/\s{2,}/g, ' ')
    .trim();

  const newResponse = response.clone();

  newResponse.headers.append('x-nonce', nonce);
  newResponse.headers.append(
    'Content-Security-Policy',
    contentSecurityPolicyHeaderValue,
  );

  return newResponse as NextResponse;
};

export async function middleware(request: NextRequest) {
  return authMiddleware(request, {
    loginPath: '/api/login',
    logoutPath: '/api/logout',
    refreshTokenPath: '/api/refresh-token',
    ...commonOptions,
    handleValidToken: async ({ decodedToken }) => {
      const isServerAction =
        request.headers.has('next-action') || request.headers.has('x-action');

      if (isServerAction) {
        return NextResponse.next();
      }

      let response = NextResponse.next({ headers: request.headers });

      if (request.nextUrl.pathname === '/welcome') {
        const welcomeSeenCookie = request.cookies.get(
          welcomePageSeenCookieName,
        );
        if (!welcomeSeenCookie) {
          response.cookies.set({
            name: welcomePageSeenCookieName,
            value: Date.now().toString(),
          });
          return setCSPHeadersToResponse(response);
        } else {
          return redirectToHome(request);
        }
      }

      if (
        request.nextUrl.pathname.includes('admin') &&
        !decodedToken?.isAdmin
      ) {
        return redirectToHome(request);
      }

      if (request.nextUrl.pathname === '/earn') {
        return redirectToHome(request);
      }

      if (
        PUBLIC_PATHS.includes(request.nextUrl.pathname) ||
        request.nextUrl.pathname === '/free'
      ) {
        response = redirectToHome(request);
      }

      if (request.nextUrl.searchParams.get('checkoutSuccess') === 'true') {
        return refreshCredentials(request, commonOptions, ({ headers }) => {
          const response = NextResponse.next({ headers });

          return setCSPHeadersToResponse(response);
        });
      }

      return setCSPHeadersToResponse(response);
    },
    handleInvalidToken: async reason => {
      console.info('Missing or malformed credentials', { reason });
      let response = NextResponse.next();

      const ua = request.headers.get('user-agent') || '';
      if (ua.includes('Googlebot')) {
        return setCSPHeadersToResponse(NextResponse.next());
      }

      if (
        request.nextUrl.pathname === '/welcome' ||
        request.nextUrl.pathname === '/earn' ||
        request.nextUrl.pathname.includes('admin')
      ) {
        return setCSPHeadersToResponse(redirectToHome(request));
      }

      request.cookies
        .getAll()
        .forEach(cookie => response.cookies.set(cookie.name, cookie.value));

      return setCSPHeadersToResponse(response);
    },
    handleError: async error => {
      console.error('Unhandled authentication error', { error });

      const response = redirectToHome(request);
      response.cookies.delete(commonOptions.cookieName);

      return setCSPHeadersToResponse(response);
    },
  });
}

export const config = {
  matcher: [
    '/',
    '/admin/:path*',
    '/earn',
    '/welcome',
    '/((?!_next|favicon.ico|__/auth|__/firebase|api|.*\\.).*)',
    '/api/login',
    '/api/logout',
    '/api/refresh-token',
  ],
};
