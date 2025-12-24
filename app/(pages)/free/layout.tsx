import type { ReactNode } from 'react';

import { Metadata } from 'next';

import { AuthProvider } from '@providers/authProvider';
import { ConvexClientProvider } from '@providers/convexClientProvider';

import { getAuthenticatedUserData } from '@actions';

export const metadata: Metadata = {
  title: 'Free AI Therapist | AI Therapy Helps You Feel Better',
  description:
    'Get free daily support from Aitherapy, your CBT based and HIPAA aligned AI therapist. Manage anxiety, talk anytime, and feel better with private and compassionate support.',
  alternates: {
    canonical: 'https://www.aitherapy.care/free',
  },
};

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
