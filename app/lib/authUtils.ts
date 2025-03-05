'use server';

import type { NextRequest } from 'next/server';
import { getTokens } from 'next-firebase-auth-edge';

import { getAuth } from 'firebase-admin/auth';

import { clientConfig, serverConfig } from '@lib/firebase';

import { initAdmin } from './firebase/admin/firebase';

const getTokenFromHeader = (req: NextRequest) => {
  try {
    const requestHeaders = new Headers(req.headers);
    const authHeader = requestHeaders.get('Authorization');

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return null;
    }

    const token = authHeader.split(' ')[1];

    if (!token) {
      return null;
    }

    return token;
  } catch (error) {
    console.error('Error extracting token from header: ', error);
    return null;
  }
};

const verifyFirebaseToken = async (token: string) => {
  try {
    await initAdmin();
    const decodedToken = await getAuth().verifyIdToken(token);

    return {
      uid: decodedToken.uid,
    };
  } catch (error) {
    console.error('Error verifying Firebase token: ', error);
    return null;
  }
};

export const getAuthenticatedUser = async (req: NextRequest, uid: string) => {
  const tokens = await getTokens(req.cookies, {
    apiKey: clientConfig.apiKey,
    cookieName: serverConfig.cookieName,
    cookieSignatureKeys: serverConfig.cookieSignatureKeys,
    serviceAccount: serverConfig.serviceAccount,
  });

  if (tokens && tokens.decodedToken.uid === uid) {
    return tokens.decodedToken;
  }

  const token = getTokenFromHeader(req);

  if (token) {
    return await verifyFirebaseToken(token);
  }

  return null;
};
