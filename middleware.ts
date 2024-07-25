import { NextRequest, NextResponse } from 'next/server';
import {
  authMiddleware,
  redirectToHome,
  redirectToLogin,
} from 'next-firebase-auth-edge';

import { clientConfig, serverConfig } from '@lib/firebase';

const PUBLIC_PATHS = ['/login', '/signup'];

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
    default-src 'self' aitherapy.care *.aitherapy.care;
    script-src 'self' 'nonce-${nonce}' 'strict-dynamic';
    style-src 'self' 'nonce-${nonce}';
    img-src *;
    object-src 'none';
    base-uri 'self';
    form-action 'self';
    frame-ancestors 'none';
    upgrade-insecure-requests;
`;
  // Replace newline characters and spaces
  const contentSecurityPolicyHeaderValue = cspHeader
    .replace(/\s{2,}/g, ' ')
    .trim();

  const responseHeaders = new Headers(response.headers);

  responseHeaders.set('x-nonce', nonce);
  responseHeaders.set(
    'Content-Security-Policy',
    contentSecurityPolicyHeaderValue,
  );

  const newResponse = NextResponse.next({
    request: {
      headers: responseHeaders,
    },
  });

  return newResponse;
};

export async function middleware(request: NextRequest) {
  return authMiddleware(request, {
    loginPath: '/api/login',
    logoutPath: '/api/logout',
    ...commonOptions,
    handleValidToken: async (_tokens, headers) => {
      let response = NextResponse.next();

      if (PUBLIC_PATHS.includes(request.nextUrl.pathname)) {
        response = redirectToHome(request);
      }

      return setCSPHeadersToResponse(response);
    },
    handleInvalidToken: async reason => {
      console.info('Missing or malformed credentials', { reason });
      let response = NextResponse.next();
      if (PUBLIC_PATHS.includes(request.nextUrl.pathname)) {
        response = redirectToLogin(request, {
          path: '/login',
          publicPaths: PUBLIC_PATHS,
        });
      }

      return setCSPHeadersToResponse(response);
    },
    handleError: async error => {
      console.error('Unhandled authentication error', { error });

      return setCSPHeadersToResponse(
        redirectToLogin(request, {
          path: '/login',
          publicPaths: PUBLIC_PATHS,
        }),
      );
    },
  });
}

export const config = {
  matcher: ['/', '/((?!_next|api|.*\\.).*)', '/api/login', '/api/logout'],
};
