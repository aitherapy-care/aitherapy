'use client';

import { type ReactNode } from 'react';

import { ConvexProviderWithAuth, ConvexReactClient } from 'convex/react';

import { useAuth } from './authProvider';

const convex = new ConvexReactClient(process.env.NEXT_PUBLIC_CONVEX_URL!);

export function ConvexClientProvider({ children }: { children: ReactNode }) {
  return (
    <ConvexProviderWithAuth client={convex} useAuth={useAuth}>
      {children}
    </ConvexProviderWithAuth>
  );
}
