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
    return await getAuth().verifyIdToken(token);
  } catch (error) {
    console.error('Error verifying Firebase token: ', error);
    return null;
  }
};

export const getAuthenticatedUser = async (req: NextRequest, uid: string) => {
  console.log('req.cookies :>> ', req.cookies);
  const tokens = await getTokens(req.cookies, {
    apiKey: clientConfig.apiKey,
    cookieName: serverConfig.cookieName,
    cookieSignatureKeys: serverConfig.cookieSignatureKeys,
    serviceAccount: serverConfig.serviceAccount,
  });

  if (tokens && tokens.decodedToken.uid === uid) {
    return {
      uid: tokens.decodedToken.uid,
      email: tokens.decodedToken.email,
      name: tokens.decodedToken.name,
      token: tokens.token,
    };
  }

  const token = getTokenFromHeader(req);

  if (token) {
    const verifiedToken = await verifyFirebaseToken(token);
    if (verifiedToken?.uid === uid) {
      return {
        uid: verifiedToken.uid,
        email: verifiedToken.email,
        token,
      };
    }
  }

  return null;
};
