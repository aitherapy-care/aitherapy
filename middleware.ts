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

export async function middleware(request: NextRequest) {
  return authMiddleware(request, {
    loginPath: '/api/login',
    logoutPath: '/api/logout',
    ...commonOptions,
    handleValidToken: async (_tokens, headers) => {
      if (PUBLIC_PATHS.includes(request.nextUrl.pathname)) {
        return redirectToHome(request);
      }

      // Refresh credentials here depending on a condition
      // https://next-firebase-auth-edge-docs.vercel.app/docs/usage/refresh-credentials#refreshcredentials

      return NextResponse.next({
        request: {
          headers,
        },
      });
    },
    handleInvalidToken: async reason => {
      console.info('Missing or malformed credentials', { reason });
      if (PUBLIC_PATHS.includes(request.nextUrl.pathname)) {
        return redirectToLogin(request, {
          path: '/login',
          publicPaths: PUBLIC_PATHS,
        });
      }

      return NextResponse.next();
    },
    handleError: async error => {
      console.error('Unhandled authentication error', { error });

      return redirectToLogin(request, {
        path: '/login',
        publicPaths: PUBLIC_PATHS,
      });
    },
  });
}

export const config = {
  matcher: ['/', '/((?!_next|api|.*\\.).*)', '/api/login', '/api/logout'],
};
