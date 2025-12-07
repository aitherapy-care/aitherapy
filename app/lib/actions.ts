'use server';

import { revalidatePath } from 'next/cache';
import { cookies } from 'next/headers';
import {
  getFirebaseAuth,
  getTokens,
  type Tokens,
} from 'next-firebase-auth-edge';

import { UserRecord } from 'firebase-admin/auth';

import { clientConfig, serverConfig } from './firebase';

export async function revalidateHome() {
  revalidatePath('/', 'page');
}

export async function getAuthenticatedUserData(): Promise<{
  user: UserRecord | null;
  tokens: Tokens | null;
}> {
  try {
    const tokens = await getTokens(await cookies(), {
      apiKey: clientConfig.apiKey,
      cookieName: serverConfig.cookieName,
      cookieSignatureKeys: serverConfig.cookieSignatureKeys,
      serviceAccount: serverConfig.serviceAccount,
    });

    if (!tokens) {
      return { tokens: null, user: null };
    }

    const { getUser } = getFirebaseAuth({
      apiKey: clientConfig.apiKey,
      serviceAccount: serverConfig.serviceAccount,
    });

    const userRecord = await getUser(tokens.decodedToken.uid);

    const user = userRecord?.toJSON() as UserRecord;

    return {
      tokens,
      user,
    };
  } catch (error) {
    console.error(error);
  }

  return { tokens: null, user: null };
}
