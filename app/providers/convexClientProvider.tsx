'use client';

import { type ReactNode, useEffect } from 'react';

import { ConvexProviderWithAuth, ConvexReactClient } from 'convex/react';

const convex = new ConvexReactClient(process.env.NEXT_PUBLIC_CONVEX_URL!);

export function ConvexClientProvider({ children }: { children: ReactNode; }) {
  useEffect(() => {
    if (firebaseToken) {
      convex.setAuth("");
    }
  }, [firebaseToken]);
  return <ConvexProviderWithAuth client={convex}>{children}</ConvexProviderWithAuth>;
}
