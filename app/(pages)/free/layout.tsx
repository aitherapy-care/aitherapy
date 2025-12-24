import type { ReactNode } from 'react';

import { Metadata } from 'next';
import { cookies } from 'next/headers';
import {
  getFirebaseAuth,
  getTokens,
  type Tokens,
} from 'next-firebase-auth-edge';

import type { UserRecord } from 'firebase-admin/auth';

import { clientConfig, serverConfig } from '@lib/firebase';

import { AuthProvider } from '@providers/authProvider';
import { ConvexClientProvider } from '@providers/convexClientProvider';

export const metadata: Metadata = {
  title: 'Free AI Therapist | AI Therapy Helps You Feel Better',
  description:
    'Get free daily support from Aitherapy, your CBT based and HIPAA aligned AI therapist. Manage anxiety, talk anytime, and feel better with private and compassionate support.',
  alternates: {
    canonical: 'https://www.aitherapy.care/free',
  },
};

async function getAuthenticatedUserData(): Promise<{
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

export default async function FreeLayout({
  children,
}: {
  children: ReactNode;
}) {
  const { tokens, user } = await getAuthenticatedUserData();

  return (
    <AuthProvider user={user} tokens={tokens}>
      <ConvexClientProvider>{children}</ConvexClientProvider>
    </AuthProvider>
  );
}
